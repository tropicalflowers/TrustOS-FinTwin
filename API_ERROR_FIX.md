# API Error 500 - Fixed & Enhanced Troubleshooting

## What Was Fixed ✅

### 1. **Better Error Logging in API Route** ([app/api/predict/route.ts](app/api/predict/route.ts))

- ✅ Added detailed console logging at each step
- ✅ Separate error handling for fetch failures vs other errors
- ✅ Returns 503 (unavailable) instead of 500 for backend connection issues
- ✅ Includes helpful hints in error responses

### 2. **Improved Frontend Error Messages** ([components/dashboard/ai-decision-panel.tsx](components/dashboard/ai-decision-panel.tsx))

- ✅ Parses error responses to detect root causes
- ✅ Shows specific error messages based on status codes:
  - **503** → Backend not running
  - **Timeout** → Backend not responding
  - **500** → Model files missing or backend crashed
  - **Connection Error** → Backend URL unreachable
- ✅ All errors show helpful startup instructions

### 3. **Comprehensive Troubleshooting Guide** ([TROUBLESHOOT_API.md](TROUBLESHOOT_API.md))

- ✅ Step-by-step diagnosis instructions
- ✅ PowerShell commands for Windows
- ✅ How to verify each component is running

---

## Root Cause Analysis 🔍

The 500 error you're seeing is most likely because:

| Error                   | Cause                                  | How to Fix                                                     |
| ----------------------- | -------------------------------------- | -------------------------------------------------------------- |
| 503 Service Unavailable | Backend not running                    | Start: `cd ml-api && uvicorn main.py:app --reload --port 8000` |
| Timeout after 30s       | Backend running but not responding     | Check backend terminal for errors; restart it                  |
| 500 Server Error        | Backend crashed or model files missing | Check model.pkl and scaler.pkl exist in ml-api/                |
| Connection refused      | FastAPI not listening on port 8000     | Port might be in use; kill process or use different port       |

---

## Immediate Action Steps ⚡

### Step 1: Start FastAPI Backend

Open a NEW PowerShell/Terminal window:

```bash
cd "c:\Users\aasth\OneDrive\Desktop\Projects\TrustOS-FinTwin\ml-api"
uvicorn main.py:app --reload --port 8000
```

**Expected output:**

```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
✅ Model loaded successfully
✅ Scaler loaded successfully
```

**Keep this window OPEN** - it's processing your requests!

### Step 2: Check Backend is Ready

In another PowerShell window, test:

```powershell
Invoke-WebRequest -Uri "http://localhost:8000/health" | Select-Object -ExpandProperty Content
```

Should show:

```json
{
  "status": "healthy",
  "model_loaded": true,
  "scaler_loaded": true,
  "prediction_ready": true
}
```

### Step 3: Start Next.js Frontend (if not running)

```bash
npm run dev
```

### Step 4: Test AI Decision Panel

1. Open http://localhost:3000
2. Navigate to Dashboard
3. Adjust sliders or use defaults
4. Click "Analyze Application"
5. Watch the errors in browser DevTools (F12 → Console)

---

## Debugging Output Locations 📍

### 1. **Backend Terminal** (uvicorn window)

Shows ML model processing:

```
📥 Received request: {'month_duration': 12, 'credit_amount': 15000, ...}
📊 Mapped to backend schema: {...}
🌐 Calling backend API: http://localhost:8000/predict
📬 Backend response status: 200
✅ Backend response parsed: {'decision': 'approve', 'confidence': 0.95, ...}
```

### 2. **Browser Console** (F12 → Console tab)

Shows API route processing:

```
🚀 Sending prediction request with: {employed: 1, bankBalance: 15000, annualSalary: 75000}
📥 Received request: {employed: 1, bank_balance: 15000, annual_salary: 75000}
📊 Mapped to backend schema: {month_duration: 12, credit_amount: 15000, ...}
✅ Prediction response received: {decision: 'approve', confidence: 0.95, ...}
```

### 3. **Next.js Terminal** (npm run dev window)

Shows route execution:

```
GET /api/predict 200 in 1234ms
POST /api/explain 200 in 456ms
```

---

## Full System Checklist ✓

Run through this to verify everything:

### 1. Files Exist

```powershell
ls "ml-api\model.pkl"      # Should show ~10.6 MB
ls "ml-api\scaler.pkl"     # Should show ~3.1 KB
```

### 2. Backend Running

```powershell
curl http://localhost:8000/health
# OR
Invoke-WebRequest http://localhost:8000/health
```

### 3. Frontend Running

```powershell
curl http://localhost:3000
# Should return HTML page (2-3KB)
```

### 4. Test API Prediction (Backend)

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

### 5. Test Frontend API (End-to-End)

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

## Port Already in Use? 🔌

If you get "Address already in use":

```powershell
# Find process using port 8000
Get-NetTCPConnection -LocalPort 8000 | Select-Object -Property State,OwningProcess

# Kill the process (replace PID)
Stop-Process -Id <PID> -Force

# Try starting again
uvicorn main.py:app --reload --port 8000
```

Or use a different port:

```bash
uvicorn main.py:app --reload --port 8001
```

Then update the frontend env variable:

```bash
# Create/update .env.local
echo BACKEND_API_URL=http://localhost:8001 > .env.local
```

---

## Model/Scaler Missing? 🔴

If backend says "Model not found":

1. **Check files exist:**

   ```powershell
   ls ml-api/*.pkl
   ```

2. **If missing, regenerate models:**
   - Open `ml-api/Default_Prediction_Corrected.ipynb` in VS Code
   - Scroll to the cell marked "QUICK SETUP: Full pipeline + save with cloudpickle"
   - Run that cell (Shift+Enter)
   - Wait for "SUCCESS!" message
   - Check that model.pkl and scaler.pkl were created

3. **Verify notebook output:**
   - Look for:
     ```
     ✅ Saved model to model.pkl using cloudpickle
     ✅ Saved scaler to scaler.pkl using cloudpickle
     ✅ SUCCESS!
     ```

---

## Still Getting Errors? 📝

Collect this info and I can help debug:

1. **Screenshot of error message** (desktop or mobile)
2. **Backend terminal output** (lines with ERROR or ❌)
3. **Browser console errors** (F12 → Console → red errors)
4. **Network response** (F12 → Network → click /api/predict → Response tab)
5. **Output of:**
   ```powershell
   Invoke-WebRequest http://localhost:8000/health | ConvertFrom-Json
   ```

---

## Performance Tips ⚡

| Action                                   | Result                               |
| ---------------------------------------- | ------------------------------------ |
| Restart backend between many tests       | Clears memory, ensures fresh state   |
| Use http:// not https://                 | CORS issues with HTTPS               |
| Check backend terminal while testing     | Instant feedback on what's happening |
| Keep browser DevTools open               | See both frontend and backend logs   |
| Don't close terminal windows during test | Backend needs to stay running        |

---

## Success Criteria ✅

When everything is working:

1. ✅ Error message disappears in 1-2 seconds
2. ✅ Decision shows: "APPROVED" or "REJECTED" with %
3. ✅ Explanation text appears below decision
4. ✅ No red errors in browser console (F12)
5. ✅ Backend terminal shows "status: 200"
6. ✅ Can submit multiple predictions without restarting

---

**Version**: API Error Troubleshooting v2  
**Status**: Enhanced error handling deployed ✅  
**Next Step**: Start backend and test the Decision Panel
