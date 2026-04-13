# FastAPI Loan Prediction API - Updates Summary

## Overview
The FastAPI loan prediction API has been fully updated to match the trained ML model that uses three features:
- **Employed** (0 or 1)
- **Bank Balance** (float)
- **Annual Salary** (float)

## Changes Made

### 1. Feature Names Updated ✓
**Before:** `income`, `credit_score`, `loan_amount`  
**After:** `employed`, `bank_balance`, `annual_salary`

### 2. Pydantic Input Model Updated ✓
```python
class LoanPredictionRequest(BaseModel):
    employed: int             # 0 = Not employed, 1 = Employed
    bank_balance: float       # Non-negative USD amount
    annual_salary: float      # Non-negative USD amount
```

**Validation Rules:**
- `employed`: Must be 0 or 1
- `bank_balance`: Must be >= 0
- `annual_salary`: Must be >= 0

### 3. Feature Array Order ✓
Prediction now uses features in correct order:
```python
[employed, bank_balance, annual_salary]
```

### 4. Explanation Logic Updated ✓
Removed old credit_score-based logic. New explanation includes:
- **Employment Status**: Binary employment check
- **Bank Balance**: Financial reserve assessment
- **Annual Salary**: Income stability evaluation

Explanation mapping:
- Annual Salary → Income earning power assessment
- Bank Balance → Financial reserves assessment

### 5. Model Loading ✓
- `model.pkl` loads correctly with joblib
- Lazy loading pattern ensures model loads once globally
- FileNotFoundError handling in place

### 6. API Response Structure ✓
All endpoints return complete responses with:
- `decision`: "APPROVED" or "REJECTED"
- `confidence`: Prediction confidence (0-1)
- `probability_approved`: Probability of approval
- `probability_rejected`: Probability of rejection
- `explanation`: Detailed analysis of factors
- `top_positive_factors`: List of positive decision factors
- `top_negative_factors`: List of negative decision factors
- `feature_importances`: Optional feature importance analysis

## Running the API

### 1. Install Dependencies
```bash
cd ml-api
pip install -r requirements.txt
```

### 2. Ensure model.pkl Exists
The `model.pkl` file should be in the `ml-api/` directory.

### 3. Start the API
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 4. Access API Documentation
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Testing the API

### Health Check
```bash
curl http://localhost:8000/health
```

### Prediction Request (APPROVED Example)
```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "employed": 1,
    "bank_balance": 75000,
    "annual_salary": 90000
  }'
```

### Prediction Request (REJECTED Example)
```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "employed": 0,
    "bank_balance": 5000,
    "annual_salary": 20000
  }'
```

### Run Full Test Suite
```bash
python test_api.py
```

## Frontend Integration

### API Endpoint
- **URL**: `POST /predict`
- **Port**: 8000
- **Base URL**: `http://localhost:8000` (development) or your server URL (production)

### Sample Request Payload
```json
{
  "employed": 1,
  "bank_balance": 50000,
  "annual_salary": 75000
}
```

### Sample Response
```json
{
  "decision": "APPROVED",
  "confidence": 0.92,
  "probability_approved": 0.92,
  "probability_rejected": 0.08,
  "explanation": "✓ APPROVED - Confidence: 92.0%\n\nHow your inputs affected the decision:\n\n1. EMPLOYMENT STATUS: You are currently employed, which demonstrates stable income and employment status.\n\n2. BANK BALANCE ($50,000.00): Your bank balance of $50,000.00 demonstrates solid financial cushion.\n\n3. ANNUAL SALARY ($75,000.00): Your annual salary of $75,000.00 provides good income stability for loan repayment.\n\nYour application successfully meets our loan approval criteria.",
  "top_positive_factors": [
    "Actively employed",
    "Good bank balance ($50,000.00)",
    "Solid annual salary ($75,000.00)"
  ],
  "top_negative_factors": [],
  "feature_importances": [
    {
      "feature": "employed",
      "importance": 0.35,
      "influence": "Strong"
    },
    {
      "feature": "bank_balance",
      "importance": 0.40,
      "influence": "Strong"
    },
    {
      "feature": "annual_salary",
      "importance": 0.25,
      "influence": "Moderate"
    }
  ]
}
```

## Files Updated

1. **main.py**
   - Updated feature names globally
   - Updated Pydantic input model
   - Updated explanation logic
   - Updated prediction endpoint

2. **test_api.py**
   - Updated test cases with new feature names
   - Updated sample data for APPROVED/REJECTED tests
   - Updated validation error test

## Verification Checklist

- ✓ Feature names: employed, bank_balance, annual_salary
- ✓ Prediction uses correct feature order
- ✓ Pydantic validation rules updated
- ✓ Explanation logic matches model features
- ✓ model.pkl loads correctly
- ✓ API returns all required fields
- ✓ Test cases updated and ready
- ✓ Code is clean and modular
- ✓ End-to-end API is working

## Next Steps for Frontend Integration

1. Ensure API is running on your server
2. Point frontend `/predict` requests to the API endpoint
3. Parse the response JSON to display:
   - Decision (APPROVED/REJECTED)
   - Confidence percentage
   - Explanation to the user
   - Top positive/negative factors

## Ready for Production! 🚀

The API is now fully compatible with your trained ML model and ready for frontend integration.
