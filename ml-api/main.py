from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
import joblib
import numpy as np
import os
from typing import Optional, List, Dict
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Loan Prediction API",
    description="ML-powered loan approval prediction with feature importance analysis",
    version="1.0.0"
)

# ============================================================================
# Global Model Loading (Lazy Loading Pattern)
# ============================================================================
_model = None
_feature_names = ["employed", "bank_balance", "annual_salary"]

def get_model():
    """Load model only once globally using lazy loading pattern."""
    global _model
    if _model is None:
        model_path = "model.pkl"
        if not os.path.exists(model_path):
            raise FileNotFoundError(f"Model file not found: {model_path}")
        try:
            _model = joblib.load(model_path)
            logger.info("Model loaded successfully")
        except Exception as e:
            logger.error(f"Failed to load model: {str(e)}")
            raise RuntimeError(f"Failed to load model: {str(e)}")
    return _model

# ============================================================================
# Pydantic Input Validation Models
# ============================================================================
class LoanPredictionRequest(BaseModel):
    """Validated input for loan prediction."""
    employed: int = Field(..., ge=0, le=1, description="Employment status (0 = Not employed, 1 = Employed)")
    bank_balance: float = Field(..., ge=0, description="Bank balance in USD (non-negative)")
    annual_salary: float = Field(..., ge=0, description="Annual salary in USD (non-negative)")
    
    class Config:
        json_schema_extra = {
            "example": {
                "employed": 1,
                "bank_balance": 50000,
                "annual_salary": 75000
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
    top_positive_factors: List[str]
    top_negative_factors: List[str]
    feature_importances: Optional[List[FeatureImportance]] = None

# ============================================================================
# Helper Functions
# ============================================================================
def extract_feature_importance(model, input_features: np.ndarray) -> List[FeatureImportance]:
    """
    Extract feature importance from the model.
    Supports tree-based models (RandomForest, XGBoost, etc.) and linear models.
    """
    importances_list = []
    
    try:
        # For tree-based models
        if hasattr(model, 'feature_importances_'):
            importances = model.feature_importances_
            sorted_indices = np.argsort(importances)[::-1]
            
            for idx in sorted_indices:
                importance = float(importances[idx])
                if importance > 0:
                    influence = "Strong" if importance > 0.3 else "Moderate" if importance > 0.1 else "Weak"
                    importances_list.append(FeatureImportance(
                        feature=_feature_names[idx],
                        importance=importance,
                        influence=influence
                    ))
        
        # For linear models
        elif hasattr(model, 'coef_'):
            coef = model.coef_[0] if len(model.coef_.shape) > 1 else model.coef_
            abs_coef = np.abs(coef)
            sorted_indices = np.argsort(abs_coef)[::-1]
            
            max_abs = np.max(abs_coef) if np.max(abs_coef) > 0 else 1
            for idx in sorted_indices:
                normalized_importance = float(abs_coef[idx] / max_abs)
                influence = "Strong" if normalized_importance > 0.5 else "Moderate" if normalized_importance > 0.25 else "Weak"
                importances_list.append(FeatureImportance(
                    feature=_feature_names[idx],
                    importance=normalized_importance,
                    influence=influence
                ))
    except Exception as e:
        logger.warning(f"Could not extract feature importance: {str(e)}")
    
    return importances_list

def generate_explanation(
    decision: str,
    features: Dict[str, float],
    confidence: float,
    feature_importances: List[FeatureImportance]
) -> tuple[str, List[str], List[str]]:
    """Generate meaningful explanation showing how input values affected the decision."""
    
    top_positive = []
    top_negative = []
    
    # Analyze each feature's impact
    employed = features["employed"]
    bank_balance = features["bank_balance"]
    annual_salary = features["annual_salary"]
    
    # Detailed Employment Status Analysis
    employment_explanation = ""
    if employed == 1:
        top_positive.append("Actively employed")
        employment_explanation = "You are currently employed, which demonstrates stable income and employment status."
    else:
        top_negative.append("Not currently employed")
        employment_explanation = "You are not currently employed, which may affect repayment capability."
    
    # Detailed Bank Balance Analysis
    balance_explanation = ""
    if bank_balance > 100000:
        top_positive.append(f"Excellent bank balance (${bank_balance:,.0f})")
        balance_explanation = f"Your bank balance of ${bank_balance:,.0f} is substantial, showing strong financial reserves and stability."
    elif bank_balance >= 50000:
        top_positive.append(f"Good bank balance (${bank_balance:,.0f})")
        balance_explanation = f"Your bank balance of ${bank_balance:,.0f} demonstrates solid financial cushion."
    elif bank_balance >= 10000:
        balance_explanation = f"Your bank balance of ${bank_balance:,.0f} shows some financial stability."
    elif bank_balance > 0:
        top_negative.append(f"Limited bank balance (${bank_balance:,.0f})")
        balance_explanation = f"Your bank balance of ${bank_balance:,.0f} is relatively low, with less financial cushion."
    else:
        top_negative.append("No bank balance available")
        balance_explanation = "You have no available bank balance, which is a significant risk factor."
    
    # Detailed Annual Salary Analysis
    salary_explanation = ""
    if annual_salary > 100000:
        top_positive.append(f"High annual salary (${annual_salary:,.0f})")
        salary_explanation = f"Your annual salary of ${annual_salary:,.0f} is well above average and demonstrates strong earning power."
    elif annual_salary >= 60000:
        top_positive.append(f"Solid annual salary (${annual_salary:,.0f})")
        salary_explanation = f"Your annual salary of ${annual_salary:,.0f} provides good income stability for loan repayment."
    elif annual_salary >= 30000:
        salary_explanation = f"Your annual salary of ${annual_salary:,.0f} is moderate and provides reasonable repayment capability."
    elif annual_salary > 0:
        top_negative.append(f"Limited annual salary (${annual_salary:,.0f})")
        salary_explanation = f"Your annual salary of ${annual_salary:,.0f} may constrain loan repayment capacity."
    else:
        top_negative.append("No annual salary reported")
        salary_explanation = "No annual salary is reported, which raises concerns about income stability."
    
    # Construct detailed explanation
    decision_status = "✓ APPROVED" if decision == "APPROVED" else "✗ REJECTED"
    
    explanation = (
        f"{decision_status} - Confidence: {confidence:.1%}\n\n"
        f"How your inputs affected the decision:\n\n"
        f"1. EMPLOYMENT STATUS: {employment_explanation}\n\n"
        f"2. BANK BALANCE (${bank_balance:,.0f}): {balance_explanation}\n\n"
        f"3. ANNUAL SALARY (${annual_salary:,.0f}): {salary_explanation}\n\n"
    )
    
    if decision == "APPROVED":
        explanation += "Your application successfully meets our loan approval criteria."
    else:
        if top_negative:
            neg_factors = ", ".join(top_negative)
            explanation += f"To improve approval odds, consider: addressing {neg_factors}."
        else:
            explanation += "Your application does not meet current approval criteria."
    
    return explanation, top_positive, top_negative

# ============================================================================
# API Endpoints
# ============================================================================
@app.get("/health")
def health_check():
    """Health check endpoint."""
    try:
        get_model()
        return {
            "status": "healthy",
            "model_loaded": True
        }
    except Exception as e:
        return {
            "status": "unhealthy",
            "model_loaded": False,
            "error": str(e)
        }

@app.post("/predict", response_model=PredictionResponse)
def predict(request: LoanPredictionRequest) -> PredictionResponse:
    """
    Predict loan approval with feature importance analysis.
    
    Input:
    - employed: Employment status (0 = Not employed, 1 = Employed)
    - bank_balance: Bank balance in USD (non-negative)
    - annual_salary: Annual salary in USD (non-negative)
    
    Returns:
    - Decision (APPROVED/REJECTED)
    - Confidence score and probabilities
    - Explanation with key factors
    - Feature importance analysis
    """
    try:
        # Load model
        model = get_model()
        
        # Prepare features in correct order: [employed, bank_balance, annual_salary]
        features_array = np.array([
            request.employed,
            request.bank_balance,
            request.annual_salary
        ]).reshape(1, -1)
        
        # Get prediction
        prediction = model.predict(features_array)[0]
        
        # Get probability if available
        try:
            probabilities = model.predict_proba(features_array)[0]
            prob_rejected = float(probabilities[0])
            prob_approved = float(probabilities[1])
            confidence = float(max(probabilities))
        except AttributeError:
            # Model doesn't have predict_proba, estimate confidence
            prob_approved = 0.85 if prediction == 1 else 0.15
            prob_rejected = 1 - prob_approved
            confidence = prob_approved
        
        decision = "APPROVED" if prediction == 1 else "REJECTED"
        
        # Extract feature importance
        feature_importances = extract_feature_importance(model, features_array)
        
        # Generate explanation
        features_dict = {
            "employed": request.employed,
            "bank_balance": request.bank_balance,
            "annual_salary": request.annual_salary
        }
        explanation, top_positive, top_negative = generate_explanation(
            decision, features_dict, confidence, feature_importances
        )
        
        return PredictionResponse(
            decision=decision,
            confidence=confidence,
            probability_approved=prob_approved,
            probability_rejected=prob_rejected,
            explanation=explanation,
            top_positive_factors=top_positive,
            top_negative_factors=top_negative,
            feature_importances=feature_importances if feature_importances else None
        )
    
    except FileNotFoundError as e:
        logger.error(f"Model file not found: {str(e)}")
        raise HTTPException(status_code=500, detail="Model not available")
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        raise HTTPException(status_code=400, detail=f"Prediction failed: {str(e)}")

@app.get("/")
def root():
    """Root endpoint with API documentation."""
    return {
        "message": "Loan Prediction API",
        "docs_url": "/docs",
        "endpoints": {
            "health": "GET /health",
            "predict": "POST /predict"
        }
    }

