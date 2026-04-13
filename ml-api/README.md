# Loan Prediction API

Modern FastAPI application for loan approval prediction with feature importance analysis and comprehensive input validation.

## Features

✅ **Global Model Loading** - Model loads once at startup using lazy loading pattern
✅ **Input Validation** - Pydantic models ensure all inputs are valid
✅ **Structured Responses** - JSON responses with decision, confidence, and explanations
✅ **Feature Importance** - Supports tree-based and linear models
✅ **Meaningful Explanations** - Detailed factors influencing the decision
✅ **Error Handling** - Comprehensive error handling and logging
✅ **API Documentation** - Auto-generated Swagger UI documentation

## Project Structure

```
ml-api/
├── main.py              # FastAPI application
├── model.pkl            # Trained ML model
├── requirements.txt     # Python dependencies
├── test_api.py         # Test script with examples
└── README.md           # This file
```

## Installation

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Verify Model File

Ensure `model.pkl` exists in the `ml-api` directory. The model should be a scikit-learn compatible classifier with:
- Binary classification (0 = REJECTED, 1 = APPROVED)
- Ideally with `predict_proba()` method for confidence scores
- Optional: `feature_importances_` (tree models) or `coef_` (linear models)

## Running the API

### Start the Server

```bash
cd ml-api
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at: `http://localhost:8000`

### Access Documentation

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## API Endpoints

### 1. Health Check
```
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "model_loaded": true
}
```

### 2. Root Information
```
GET /
```

**Response:**
```json
{
  "message": "Loan Prediction API",
  "docs_url": "/docs",
  "endpoints": {
    "health": "GET /health",
    "predict": "POST /predict"
  }
}
```

### 3. Make Prediction
```
POST /predict
```

**Request Body:**
```json
{
  "income": 75000,
  "credit_score": 750,
  "loan_amount": 250000
}
```

**Response Example:**
```json
{
  "decision": "APPROVED",
  "confidence": 0.92,
  "probability_approved": 0.92,
  "probability_rejected": 0.08,
  "explanation": "Loan prediction: APPROVED (confidence: 92.0%). Your application meets approval criteria.",
  "top_positive_factors": [
    "High annual income",
    "Excellent credit score (750+)",
    "Favorable loan-to-income ratio"
  ],
  "top_negative_factors": [],
  "feature_importances": [
    {
      "feature": "credit_score",
      "importance": 0.45,
      "influence": "Strong"
    },
    {
      "feature": "income",
      "importance": 0.35,
      "influence": "Strong"
    },
    {
      "feature": "loan_amount",
      "importance": 0.20,
      "influence": "Moderate"
    }
  ]
}
```

## Input Validation

The API performs strict validation on all inputs:

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `income` | float | > 0 | Annual income in USD |
| `credit_score` | int | 300-850 | Credit score range |
| `loan_amount` | float | > 0 | Requested loan amount in USD |

**Example Error Response (Invalid Input):**
```json
{
  "detail": [
    {
      "type": "greater_than",
      "loc": ["body", "credit_score"],
      "msg": "Input should be greater than 300",
      "input": 250
    }
  ]
}
```

## Testing

### Quick Test Script

Run the included test script to verify the API:

```bash
# In one terminal, start the API:
uvicorn main:app --reload

# In another terminal, run tests:
python test_api.py
```

### Manual Testing with cURL

```bash
# Test health
curl http://localhost:8000/health

# Test prediction
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "income": 75000,
    "credit_score": 750,
    "loan_amount": 250000
  }'
```

### Manual Testing with Python

```python
import requests

response = requests.post(
    "http://localhost:8000/predict",
    json={
        "income": 75000,
        "credit_score": 750,
        "loan_amount": 250000
    }
)

print(response.json())
```

## Model Requirements

The API expects a scikit-learn compatible model saved with joblib:

```python
import joblib
from sklearn.ensemble import RandomForestClassifier

# Train your model
model = RandomForestClassifier(n_estimators=100)
model.fit(X_train, y_train)

# Save it
joblib.dump(model, "model.pkl")
```

## Supported Model Types

### Tree-Based Models (Best)
- RandomForestClassifier
- GradientBoostingClassifier
- XGBClassifier
- LGBMClassifier

**Why**: These models provide `feature_importances_` for feature importance analysis

### Linear Models
- LogisticRegression
- LinearSVC (with probability calibration)

**Why**: These models provide `coef_` for coefficient-based importance

### Other Models
- Any scikit-learn compatible classifier with `predict()` method
- Models with `predict_proba()` get better confidence scores

## Response Structure

### PredictionResponse

```python
{
  "decision": str,                    # "APPROVED" or "REJECTED"
  "confidence": float,                # 0.0 to 1.0
  "probability_approved": float,      # Probability of approval
  "probability_rejected": float,      # Probability of rejection
  "explanation": str,                 # Meaningful explanation
  "top_positive_factors": list[str],  # Factors supporting approval
  "top_negative_factors": list[str],  # Factors against approval
  "feature_importances": list[dict]   # Feature importance breakdown
}
```

## Key Improvements Over Baseline

| Aspect | Before | After |
|--------|--------|-------|
| Model Loading | Global, fails at startup | Lazy loaded, error handling |
| Input Validation | None | Pydantic with detailed constraints |
| Confidence | Hardcoded 0.87 | Calculated from `predict_proba()` |
| Response | Minimal | Structured with explanations |
| Feature Importance | None | Extracted from model with influence level |
| Explanations | Generic | Personalized based on inputs |
| Error Handling | None | Comprehensive with logging |
| Documentation | None | API docs + this README |

## Environment Setup

### Using Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate on Windows
venv\Scripts\activate

# Activate on macOS/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run API
uvicorn main:app --reload
```

### Using Conda

```bash
conda create -n loan-api python=3.10
conda activate loan-api
pip install -r requirements.txt
uvicorn main:app --reload
```

## Troubleshooting

### Model File Not Found
```
Error: Model file not found: model.pkl
```
**Solution**: Ensure `model.pkl` exists in the `ml-api` directory

### Port Already in Use
```
Error: Address already in use ('0.0.0.0', 8000)
```
**Solution**: Use a different port:
```bash
uvicorn main:app --reload --port 8001
```

### Import Errors
```
ModuleNotFoundError: No module named 'fastapi'
```
**Solution**: Install dependencies:
```bash
pip install -r requirements.txt
```

## Performance Notes

- Model is loaded once globally using lazy loading pattern
- Subsequent predictions are very fast (single forward pass)
- Feature importance calculation has minimal overhead
- JSON response is fully validated before returning

## License

[Your License Here]

## Support

For issues or questions, please refer to the FastAPI documentation:
- https://fastapi.tiangolo.com/
- https://pydantic-ai.jina.ai/
