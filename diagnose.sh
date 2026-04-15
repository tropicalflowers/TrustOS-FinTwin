#!/bin/bash
# Diagnostic script for TrustOS-FinTwin API issues

echo "🔍 TrustOS-FinTwin Diagnostic Check"
echo "=================================="
echo ""

# Check 1: Is FastAPI backend running?
echo "1️⃣  Checking FastAPI backend..."
if curl -s http://localhost:8000/health > /dev/null 2>&1; then
    echo "✅ FastAPI backend is running on http://localhost:8000"
    curl -s http://localhost:8000/health | python -m json.tool 2>/dev/null || echo "   (Could not parse health response)"
else
    echo "❌ FastAPI backend is NOT running on http://localhost:8000"
    echo "   FIX: Start the backend with:"
    echo "   cd ml-api && uvicorn main.py:app --reload --port 8000"
fi
echo ""

# Check 2: Model files exist?
echo "2️⃣  Checking ML model files..."
if [ -f "ml-api/model.pkl" ]; then
    SIZE=$(du -h ml-api/model.pkl | cut -f1)
    echo "✅ model.pkl exists ($SIZE)"
else
    echo "❌ model.pkl NOT found"
fi

if [ -f "ml-api/scaler.pkl" ]; then
    SIZE=$(du -h ml-api/scaler.pkl | cut -f1)
    echo "✅ scaler.pkl exists ($SIZE)"
else
    echo "❌ scaler.pkl NOT found"
fi
echo ""

# Check 3: Is Next.js frontend running?
echo "3️⃣  Checking Next.js frontend..."
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ Next.js frontend is running on http://localhost:3000"
else
    echo "❌ Next.js frontend is NOT running on http://localhost:3000"
    echo "   FIX: Start the frontend with: npm run dev"
fi
echo ""

# Check 4: Test API call
echo "4️⃣  Testing API call..."
echo "   Making test request to /api/predict..."
RESPONSE=$(curl -s -X POST http://localhost:3000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"employed":1,"bank_balance":15000,"annual_salary":75000}' 2>&1)

if echo "$RESPONSE" | grep -q "error"; then
    echo "⚠️  Error in response:"
    echo "$RESPONSE" | python -m json.tool 2>/dev/null || echo "$RESPONSE"
else
    echo "✅ API response received:"
    echo "$RESPONSE" | python -m json.tool 2>/dev/null || echo "$RESPONSE"
fi
