const BACKEND_API_URL = process.env.BACKEND_API_URL || "http://localhost:8000"
const PREDICT_ENDPOINT = `${BACKEND_API_URL.replace(/\/+$/, "")}/predict`
const API_TIMEOUT = 30000 // 30 seconds

// Map frontend inputs to backend schema
function mapToBackendSchema(frontendInput: Record<string, unknown>) {
  const bankBalance = typeof frontendInput.bank_balance === 'number' ? frontendInput.bank_balance : 0
  const annualSalary = typeof frontendInput.annual_salary === 'number' ? frontendInput.annual_salary : 50000

  return {
    month_duration: 12, // Default loan duration in months
    credit_amount: bankBalance || 5000, // Use bank balance as proxy for credit amount
    payment_to_income_ratio: annualSalary > 0 ? bankBalance / (annualSalary / 12) : 0.25, // Monthly ratio
    age: 35, // Default age if not provided
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    
    console.log("📥 Received request:", body)
    
    // Map frontend schema to backend schema
    const backendPayload = mapToBackendSchema(body)
    console.log("📊 Mapped to backend schema:", backendPayload)
    
    // Create timeout promise
    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error('Request timed out')), API_TIMEOUT)
    })
    
    console.log(`🌐 Calling backend API: ${PREDICT_ENDPOINT}`)
    
    let response: Response
    try {
      response = await Promise.race([
        fetch(PREDICT_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(backendPayload),
        }),
        timeoutPromise
      ])
      console.log(`📬 Backend response status: ${response.status}`)
    } catch (fetchError) {
      const errorMsg = fetchError instanceof Error ? fetchError.message : String(fetchError)
      console.error(`❌ Fetch error: ${errorMsg}`)
      
      if (errorMsg.includes("timed out")) {
        return new Response(
          JSON.stringify({ 
            error: "Request timed out after 30 seconds. Make sure FastAPI backend is running on port 8000.",
            endpoint: PREDICT_ENDPOINT,
            details: "Run: cd ml-api && uvicorn main_fixed:app --reload --port 8000"
          }),
          {
            status: 503,
            headers: { "Content-Type": "application/json" },
          }
        )
      }
      
      return new Response(
        JSON.stringify({ 
          error: "Failed to connect to backend API",
          endpoint: PREDICT_ENDPOINT,
          details: errorMsg
        }),
        {
          status: 503,
          headers: { "Content-Type": "application/json" },
        }
      )
    }

    const payload = await response.text()
    console.log(`📦 Backend response body: ${payload.substring(0, 200)}`)
    
    let data: unknown

    try {
      data = JSON.parse(payload)
      console.log("✅ Backend response parsed:", data)
    } catch (parseError) {
      console.error("⚠️ Failed to parse response:", payload)
      data = { error: `Invalid JSON from backend: ${payload.substring(0, 100)}` }
    }

    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: {
        "Content-Type": "application/json",
      },
    })
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error)
    console.error("❌ Predict route error:", errorMsg, error)
    return new Response(
      JSON.stringify({ 
        error: "Predict proxy request failed",
        details: errorMsg,
        hint: "Check browser console logs above for more details"
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
  }
}
