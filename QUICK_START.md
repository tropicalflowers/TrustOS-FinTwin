# Quick Start: Test the Fixed AI Decision Panel

## Setup (5 minutes)

### Terminal 1: Start FastAPI Backend

```bash
cd ml-api
uvicorn main.py:app --reload --port 8000
```

Expected output:

```
INFO:     Uvicorn running on http://127.0.0.1:8000
✅ Model loaded successfully
✅ Scaler loaded successfully
```

### Terminal 2: Start Next.js Frontend

```bash
npm run dev
```

Expected output:

```
> next dev
  ▲ Next.js 16.0.10
  - Local:        http://localhost:3000
```

## Test the Decision Panel

1. Open http://localhost:3000 in browser
2. Navigate to Dashboard (click dashboard link or go to /dashboard)
3. Find "AI Decision Panel" card
4. Adjust the sliders:
   - Employment Status (toggle on/off)
   - Bank Balance ($0 - $50,000)
   - Annual Salary ($0 - $200,000)
5. Click "Analyze Application"

## Expected Behavior

✅ **Decision appears in < 2 seconds**

- Shows: APPROVED or REJECTED
- Shows: Confidence % (0-100%)
- Shows: Key factors with weights

✅ **Explanation appears in < 500ms**

- Natural language summary
- Explains why decision was made
- Suggests next steps

## Troubleshooting

### ❌ "API request timed out after 30s"

**Solution**: Start FastAPI backend

```bash
cd ml-api
uvicorn main.py:app --reload --port 8000
```

### ❌ "CORS error" or "Failed to fetch"

**Solution**: Check ports

- FastAPI should be on: http://localhost:8000
- Next.js should be on: http://localhost:3000
- If different, update `BACKEND_API_URL` in `.env.local`

### ❌ Shows error in console

**Solution**: Open DevTools (F12) and check:

1. Network tab - look for 500 errors on `/api/predict`
2. Console tab - red error messages with details
3. Check `curl http://localhost:8000/health` returns 200

### ❌ "Model not found" error

**Solution**: Verify files exist

```bash
ls ml-api/model.pkl ml-api/scaler.pkl
```

If missing, run the notebook again:

1. Open `ml-api/Default_Prediction_Corrected.ipynb`
2. Run the last cell (QUICK SETUP)
3. Check files are created

## Performance Benchmarks

Use DevTools Network tab to measure:

| Request      | Expected Time | ✅ Good | ⚠️ Slow |
| ------------ | ------------- | ------- | ------- |
| /api/predict | <2s           | <2s     | >5s     |
| /api/explain | <500ms        | <500ms  | >2s     |
| Page Load    | <3s           | <3s     | >5s     |

## Success Indicators ✅

- [ ] Decision appears quickly (< 2 seconds)
- [ ] Explanation appears almost instantly (< 500ms)
- [ ] No console errors
- [ ] Can test multiple predictions
- [ ] Backend logs show activity (`Sending prediction request...`)

---

**You're all set!** The AI decision panel should now be fast and responsive. 🚀
