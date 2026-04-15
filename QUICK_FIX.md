# 🚀 Quick Checklist: Fix API Error 500 in 2 Minutes

## ⚡ The Problem

You see: `API error 500: {"error":"Predict proxy request failed"}`

## ✅ The Solution

### Step 1: Open Terminal #1

```bash
cd ml-api
uvicorn main.py:app --reload --port 8000
```

**Wait for:** `Uvicorn running on http://127.0.0.1:8000` ✓

### Step 2: Open Terminal #2 (keep #1 open!)

```bash
npm run dev
```

**Wait for:** `Ready in X.Xs` ✓

### Step 3: Test in Browser

- Open http://localhost:3000
- Go to Dashboard
- Click "Analyze Application"
- **Should work now!** 🎉

---

## 🔍 If Still Failing

### Check Backend Health

```powershell
Invoke-WebRequest http://localhost:8000/health
```

Should return `status: healthy`

### Check Port Already in Use

```powershell
Get-NetTCPConnection -LocalPort 8000
```

If yes: Kill the process or use port 8001

### Check Model Files

```powershell
ls ml-api/*.pkl
```

Should show both `model.pkl` and `scaler.pkl`

### Check Browser Console

F12 → Console tab → Look for red errors
Copy the error message

---

## 🆘 Common Errors & Fixes

| Error                  | Fix                                                  |
| ---------------------- | ---------------------------------------------------- |
| `Connection refused`   | Backend not running - see Step 1 above               |
| `EADDRINUSE port 8000` | Kill process: `Stop-Process -Name "uvicorn" -Force`  |
| `Model not found`      | Regenerate: Open notebook, run QUICK SETUP cell      |
| `Timeout after 30s`    | Backend crashed - check terminal for errors, restart |
| Still showing 500      | Check DevTools → Network → /api/predict response     |

---

## 📋 Expected Terminal Output

```
✅ Backend:
   Uvicorn running on http://127.0.0.1:8000
   INFO:     Application startup complete

✅ Frontend:
   ▲ Next.js 16.0.10
   - Local: http://localhost:3000

✅ Browser Console (after clicking "Analyze"):
   🚀 Sending prediction request...
   ✅ Prediction response received
```

---

## 🎯 What Should Happen

1. Click "Analyze Application"
2. Wait 1-2 seconds
3. See "APPROVED" or "REJECTED" with % confidence
4. See explanation text below
5. No red errors in console

---

If still stuck, check: **[API_ERROR_FIX.md](API_ERROR_FIX.md)** for detailed troubleshooting
