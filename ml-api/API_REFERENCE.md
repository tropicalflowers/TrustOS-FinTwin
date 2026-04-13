# FastAPI Loan Prediction - Quick Reference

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

### 2. Predict Loan Approval
```
POST /predict
Content-Type: application/json
```

**Request Body:**
```json
{
  "employed": 1,
  "bank_balance": 50000.0,
  "annual_salary": 75000.0
}
```

**Response:**
```json
{
  "decision": "APPROVED",
  "confidence": 0.92,
  "probability_approved": 0.92,
  "probability_rejected": 0.08,
  "explanation": "✓ APPROVED - Confidence: 92.0%\n\n...",
  "top_positive_factors": ["Factor 1", "Factor 2"],
  "top_negative_factors": [],
  "feature_importances": [
    {
      "feature": "employed",
      "importance": 0.35,
      "influence": "Strong"
    }
  ]
}
```

## Input Validation

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `employed` | int | 0 or 1 | Employment status: 0=Not employed, 1=Employed |
| `bank_balance` | float | >= 0 | Bank balance in USD |
| `annual_salary` | float | >= 0 | Annual salary in USD |

## Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `decision` | string | "APPROVED" or "REJECTED" |
| `confidence` | float | Confidence score 0.0-1.0 |
| `probability_approved` | float | Probability of approval 0.0-1.0 |
| `probability_rejected` | float | Probability of rejection 0.0-1.0 |
| `explanation` | string | Detailed explanation of decision |
| `top_positive_factors` | array | List of factors supporting approval |
| `top_negative_factors` | array | List of factors against approval |
| `feature_importances` | array | Feature importance scores |

## Example Usage in Frontend

### JavaScript/TypeScript
```javascript
const loanData = {
  employed: 1,
  bank_balance: 50000,
  annual_salary: 75000
};

const response = await fetch('http://localhost:8000/predict', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(loanData)
});

const result = await response.json();
console.log(result.decision);        // "APPROVED"
console.log(result.confidence);      // 0.92
console.log(result.explanation);     // Detailed explanation
```

### Python Requests
```python
import requests

data = {
    "employed": 1,
    "bank_balance": 50000,
    "annual_salary": 75000
}

response = requests.post('http://localhost:8000/predict', json=data)
result = response.json()

print(result['decision'])
print(result['confidence'])
```

## Deployment Configuration

### Development
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Production (with Gunicorn + Uvicorn)
```bash
gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app --bind 0.0.0.0:8000
```

### Docker
Create `Dockerfile`:
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Error Handling

### Invalid Input (400 Bad Request)
```json
{
  "detail": "Input validation failed"
}
```

### Model Not Found (500 Internal Server Error)
```json
{
  "detail": "Model not available"
}
```

### Prediction Error (400 Bad Request)
```json
{
  "detail": "Prediction failed: [error message]"
}
```

## Feature Score Guidelines

### Employment Status (employed)
- `1` = Good signal for approval
- `0` = Negative signal for approval

### Bank Balance
- `> $100,000` = Excellent (Strong positive)
- `$50,000 - $100,000` = Good (Moderate positive)
- `$10,000 - $50,000` = Fair (Neutral)
- `< $10,000` = Poor (Negative)

### Annual Salary
- `> $100,000` = Excellent (Strong positive)
- `$60,000 - $100,000` = Good (Moderate positive)
- `$30,000 - $60,000` = Fair (Neutral)
- `< $30,000` = Poor (Negative)

## CORS Configuration (Optional)

Add to `main.py` if frontend is on different domain:
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change to specific domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

**API is ready for frontend integration!**
