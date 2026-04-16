from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import cloudpickle
import numpy as np
import os
from typing import Optional, List, Dict
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Loan Approval Prediction API",
    description="ML-powered loan approval prediction with feature importance analysis",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================================
# Global Model & Scaler Loading
# ============================================================================
_model = None
_scaler = None
_feature_names = ["month_duration", "credit_amount", "payment_to_income_ratio", "age"]

def get_model():
    """Load model using cloudpickle for robust loading."""
    global _model
    if _model is None:
        model_path = "geman_model.pkl"
        if not os.path.exists(model_path):
            raise FileNotFoundError(f"Model file not found: {model_path}")
        try:
            with open(model_path, "rb") as f:
                _model = cloudpickle.load(f)
            logger.info("✅ Model loaded successfully")
        except Exception as e:
            logger.error(f"Failed to load model: {str(e)}")
            raise RuntimeError(f"Failed to load model: {str(e)}")
    return _model

def get_scaler():
    """Load scaler using cloudpickle."""
    global _scaler
    if _scaler is None:
        scaler_path = "german_scaler.pkl"
        if not os.path.exists(scaler_path):
            logger.warning(f"⚠️ Scaler file not found")
            return None
        try:
            with open(scaler_path, "rb") as f:
                _scaler = cloudpickle.load(f)
            logger.info("✅ Scaler loaded successfully")
        except Exception as e:
            logger.error(f"Failed to load scaler: {str(e)}")
            return None
    return _scaler

# ============================================================================
# Pydantic Input Validation Models
# ============================================================================
class LoanPredictionRequest(BaseModel):
    """Validated input for loan prediction."""
    month_duration: float = Field(..., ge=0, description="Loan duration in months")
    credit_amount: float = Field(..., ge=0, description="Credit amount in USD")
    payment_to_income_ratio: float = Field(..., ge=0, description="Payment to income ratio")
    age: int = Field(..., ge=18, le=120, description="Age in years")
    
    class Config:
        json_schema_extra = {
            "example": {
                "month_duration": 12,
                "credit_amount": 5000,
                "payment_to_income_ratio": 0.25,
                "age": 35
            }
        }

class FeatureImportance(BaseModel):
    """Feature importance info."""
    feature: str
    importance: float
    influence: str

class PredictionResponse(BaseModel):
    """Structured prediction response."""
    decision: str
    confidence: float
    probability_approved: float
    probability_rejected: float
    explanation: str
    risk_factors: List[str]
    feature_importances: Optional[List[FeatureImportance]] = None

# ============================================================================
# Helper Functions
# ============================================================================
def extract_feature_importance(model, input_features: np.ndarray) -> List[FeatureImportance]:
    """Extract feature importance from the model."""
    importances_list = []
    
    try:
        if hasattr(model, 'feature_importances_'):
            importances = model.feature_importances_
            sorted_indices = np.argsort(importances)[::-1]
            
            for idx in sorted_indices:
                importance = float(importances[idx])
                if importance > 0.01:
                    influence = "Strong" if importance > 0.3 else "Moderate" if importance > 0.1 else "Weak"
                    importances_list.append(FeatureImportance(
                        feature=_feature_names[idx],
                        importance=importance,
                        influence=influence
                    ))
    except Exception as e:
        logger.warning(f"Could not extract feature importance: {str(e)}")
    
    return importances_list

# ============================================================================
# API Endpoints
# ============================================================================
@app.get("/health")
def health_check():
    """Health check endpoint."""
    try:
        model_loaded = False
        scaler_loaded = False
        
        try:
            get_model()
            model_loaded = True
        except Exception as e:
            logger.error(f"Model check failed: {str(e)}")
        
        try:
            get_scaler()
            scaler_loaded = True
        except Exception:
            pass
        
        return {
            "status": "healthy" if model_loaded else "unhealthy",
            "model_loaded": model_loaded,
            "scaler_loaded": scaler_loaded,
            "prediction_ready": model_loaded and scaler_loaded
        }
    except Exception as e:
        return {"status": "unhealthy", "error": str(e)}

@app.post("/predict", response_model=PredictionResponse)
def predict(request: LoanPredictionRequest) -> PredictionResponse:
    """
    Predict loan approval.
    
    Input features:
    - month_duration: Loan duration in months
    - credit_amount: Credit amount in USD
    - payment_to_income_ratio: Payment to income ratio
    - age: Applicant age
    
    Returns: Decision, confidence, and explanation
    """
    try:
        # Load model and scaler
        model = get_model()
        scaler = get_scaler()
        
        # Prepare features
        features_array = np.array([
            request.month_duration,
            request.credit_amount,
            request.payment_to_income_ratio,
            request.age
        ]).reshape(1, -1)
        
        # Scale if scaler available
        if scaler is not None:
            features_array = scaler.transform(features_array)
            logger.info("Features scaled")
        
        # Predict
        prediction = model.predict(features_array)[0]
        
        # Get probabilities
        try:
            probabilities = model.predict_proba(features_array)[0]
            prob_rejected = float(probabilities[0])
            prob_approved = float(probabilities[1])
            confidence = float(max(probabilities))
        except:
            prob_approved = 0.85 if prediction == 1 else 0.15
            prob_rejected = 1 - prob_approved
            confidence = prob_approved
        
        decision = "APPROVED" if prediction == 1 else "REJECTED"
        
        # Feature importance
        feature_importances = extract_feature_importance(model, features_array)
        
        # Generate explanation
        risk_factors = []
        if request.age > 65:
            risk_factors.append("Age over 65")
        if request.payment_to_income_ratio > 0.4:
            risk_factors.append("High payment to income ratio")
        if request.credit_amount > 10000:
            risk_factors.append("Large credit amount")
        
        explanation = f"{decision} - Confidence: {confidence:.0%}\n"
        if decision == "APPROVED":
            explanation += "Your application meets approval criteria."
        else:
            if risk_factors:
                explanation += f"Risk factors: {', '.join(risk_factors)}"
        
        return PredictionResponse(
            decision=decision,
            confidence=confidence,
            probability_approved=prob_approved,
            probability_rejected=prob_rejected,
            explanation=explanation,
            risk_factors=risk_factors,
            feature_importances=feature_importances if feature_importances else None
        )
    
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        raise HTTPException(status_code=400, detail=f"Prediction failed: {str(e)}")

@app.get("/")
def root():
    """Root endpoint."""
    return {
        "message": "Loan Approval Prediction API",
        "docs_url": "/docs",
        "endpoints": {
            "health": "GET /health",
            "predict": "POST /predict"
        }
    }
