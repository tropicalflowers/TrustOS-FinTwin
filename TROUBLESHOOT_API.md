# Troubleshooting: API Error 500

## The Problem

You're getting: `API error 500: {"error":"Predict proxy request failed"}`

This means the Next.js API route is failing to reach the FastAPI backend or there's an issue in the request/response handling.

## Most Likely Cause: Backend Not Running ⚠️

The FastAPI backend on `http://localhost:8000` is probably **not running**.

### ✅ Quick Fix (2 minutes)

**Step 1: Open a NEW terminal/PowerShell window**

**Step 2: Navigate to the ml-api folder**

```bash
cd ml-api
```

**Step 3: Start the FastAPI backend**

```bash
uvicorn main.py:app --reload --port 8000
```

You should see output like:

```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
```

**Step 4: Keep this terminal OPEN while testing**

**Step 5: Go back to your browser and try the AI Decision Panel again**

---

## How to Verify Backend is Running

### Method 1: Check in Browser

Open this URL in your browser:

```
http://localhost:8000/health
```

You should see JSON response:

```json
{
  "status": "healthy",
  "model_loaded": true,
  "scaler_loaded": true,
  "prediction_ready": true
}
```

### Method 2: Check Terminal Output

Run this command in PowerShell:

```powershell
Invoke-WebRequest -Uri "http://localhost:8000/health"
```

Should return status 200 with JSON.

---

## Advanced Troubleshooting

### Issue: Port 8000 already in use

```bash
# Find what's using port 8000
netstat -ano | findstr :8000

# Kill the process (replace PID)
taskkill /PID <PID> /F

# Then start uvicorn again
uvicorn main.py:app --reload --port 8000
```

### Issue: Model files not found

```bash
# Check if model files exist
dir ml-api/*.pkl

# If missing, run notebook again:
# Open ml-api/Default_Prediction_Corrected.ipynb
# Run the last cell (marked "QUICK SETUP")
```

### Issue: ModuleNotFoundError

```bash
# Reinstall dependencies
pip install -r requirements.txt

# Then try starting backend again
```

### Issue: Still Getting 500 Error

**Check the Next.js Terminal** for API route logs:

1. Look for "📥 Received request:" messages
2. Look for "❌ Predict proxy error:" messages
3. The logs will show the exact error

Also check the **Browser Console** (F12 → Console tab):

- Look for red error messages
- Copy the full error text
- Share it for debugging

---

## Verify Full Setup

Once backend is running, test each component:

### 1. Backend Health ✅

```
curl http://localhost:8000/health
```

### 2. Frontend Running ✅

```
npm run dev
# Should show: ▲ Next.js 16.0.10 - Local: http://localhost:3000
```

### 3. Test Prediction via cURL ✅

```powershell
$body = @{
    month_duration = 12
    credit_amount = 5000
    payment_to_income_ratio = 0.25
    age = 35
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:8000/predict" `
    -Method POST `
    -Headers @{"Content-Type"="application/json"} `
    -Body $body
```

### 4. Test Frontend API Endpoint ✅

```powershell
$body = @{
    employed = 1
    bank_balance = 15000
    annual_salary = 75000
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/predict" `
    -Method POST `
    -Headers @{"Content-Type"="application/json"} `
    -Body $body
```

---

## Expected Terminal Output

### Backend Terminal (uvicorn)

```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
📥 Received request: {'month_duration': 12, ...}
📊 Mapped to backend schema: {...}
🌐 Calling backend API: http://localhost:8000/predict
📬 Backend response status: 200
✅ Backend response parsed: {'decision': 'approve', ...}
```

### Frontend Terminal (npm run dev)

```
> next dev
  ▲ Next.js 16.0.10
  - Local: http://localhost:3000
  - Environments: .env.local

 ✔ Ready in 2.3s
... [API logs when you click "Analyze Application"] ...
```

---

## Still Not Working?

1. **Close everything** - All terminals, browser windows
2. **Start fresh:**
   - Terminal 1: `cd ml-api && uvicorn main.py:app --reload --port 8000`
   - Terminal 2: `npm run dev`
   - Browser: Open `http://localhost:3000`
3. **Wait 5 seconds** for both to fully start
4. **Try the AI Decision Panel again**

If still failing, share:

- ✓ Backend terminal output
- ✓ Frontend terminal output
- ✓ Browser console errors (F12 → Console)
- ✓ Browser Network tab response (F12 → Network → click /api/predict → Response tab)

---

**Status**: API route improved with better error logging ✅

- Routes now fail gracefully with helpful messages
- All errors logged to terminal and browser console
- Clear instructions for backend startup provided
