import { generateText } from 'ai'

interface DecisionFactor {
  name: string
  impact: 'positive' | 'negative' | 'neutral'
  weight: number
  description: string
}

interface ExplainRequest {
  decision: 'approve' | 'reject'
  confidence: number
  employed: boolean
  bankBalance: number
  annualSalary: number
  factors: DecisionFactor[]
}

export async function POST(req: Request) {
  try {
    const body: ExplainRequest = await req.json()
    const { decision, confidence, employed, bankBalance, annualSalary, factors } = body

    const factorsSummary = factors
      .map((f) => `- ${f.name}: ${f.description} (${f.impact} impact, ${f.weight}% weight)`)
      .join('\n')

    const prompt = `You are a financial advisor AI assistant. Provide a clear, professional explanation for a loan decision.

Decision: ${decision.toUpperCase()}
Confidence: ${confidence.toFixed(1)}%

Applicant Profile:
- Employment Status: ${employed ? 'Employed' : 'Not Employed'}
- Bank Balance: $${bankBalance.toLocaleString()}
- Annual Salary: $${annualSalary.toLocaleString()}

Decision Factors:
${factorsSummary}

Please provide a 2-3 sentence explanation in plain language that:
1. Summarizes why this decision was made
2. Highlights the most important factors
3. If rejected, briefly suggests what could improve future applications

Be professional but friendly. Do not use bullet points or lists in your response.`

    const { text } = await generateText({
      model: 'openai/gpt-5-mini',
      prompt,
      maxOutputTokens: 300,
      temperature: 0.7,
    })

    return Response.json({ explanation: text })
  } catch (error) {
    console.error('OpenAI explanation error:', error)
    return Response.json(
      { error: 'Failed to generate explanation' },
      { status: 500 }
    )
  }
}
