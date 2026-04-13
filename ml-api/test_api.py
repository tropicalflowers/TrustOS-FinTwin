"""
Test script for the Loan Prediction API

Usage:
    1. Start the API: uvicorn main:app --reload
    2. Run this script: python test_api.py
"""

import requests
import json

BASE_URL = "http://localhost:8000"

def test_health():
    """Test the health check endpoint."""
    print("=" * 60)
    print("Testing Health Check")
    print("=" * 60)
    response = requests.get(f"{BASE_URL}/health")
    print(json.dumps(response.json(), indent=2))
    print()

def test_prediction_approved():
    """Test prediction with data that should be APPROVED."""
    print("=" * 60)
    print("Testing Prediction (Expected: APPROVED)")
    print("=" * 60)
    
    data = {
        "employed": 1,
        "bank_balance": 75000,
        "annual_salary": 90000
    }
    
    print(f"Input: {json.dumps(data, indent=2)}")
    response = requests.post(f"{BASE_URL}/predict", json=data)
    print("\nResponse:")
    print(json.dumps(response.json(), indent=2))
    print()

def test_prediction_rejected():
    """Test prediction with data that should be REJECTED."""
    print("=" * 60)
    print("Testing Prediction (Expected: REJECTED)")
    print("=" * 60)
    
    data = {
        "employed": 0,
        "bank_balance": 5000,
        "annual_salary": 20000
    }
    
    print(f"Input: {json.dumps(data, indent=2)}")
    response = requests.post(f"{BASE_URL}/predict", json=data)
    print("\nResponse:")
    print(json.dumps(response.json(), indent=2))
    print()

def test_invalid_input():
    """Test with invalid input (should fail validation)."""
    print("=" * 60)
    print("Testing Invalid Input (Validation Error)")
    print("=" * 60)
    
    data = {
        "employed": 2,  # Invalid: must be 0 or 1
        "bank_balance": -5000,  # Invalid: negative balance
        "annual_salary": 50000
    }
    
    print(f"Input: {json.dumps(data, indent=2)}")
    response = requests.post(f"{BASE_URL}/predict", json=data)
    print("\nResponse Status:", response.status_code)
    print(json.dumps(response.json(), indent=2))
    print()

if __name__ == "__main__":
    try:
        print("\n")
        print("╔" + "=" * 58 + "╗")
        print("║" + " LOAN PREDICTION API - TEST SUITE ".center(58) + "║")
        print("╚" + "=" * 58 + "╝")
        print()
        
        test_health()
        test_prediction_approved()
        test_prediction_rejected()
        test_invalid_input()
        
        print("=" * 60)
        print("All tests completed!")
        print("=" * 60)
    except requests.exceptions.ConnectionError:
        print("ERROR: Could not connect to API at", BASE_URL)
        print("Make sure the API is running: uvicorn main:app --reload")
