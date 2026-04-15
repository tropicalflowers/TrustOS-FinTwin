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

// Generate explanation locally without external API calls
function generateLocalExplanation(
  decision: string,
  confidence: number,
  employed: boolean,
  bankBalance: number,
  annualSalary: number,
  factors: DecisionFactor[]
): string {
  const decisionWord = decision === 'approve' ? 'approved' : 'rejected'
  const confidenceLevel = confidence >= 85 ? 'very confident' : confidence >= 70 ? 'confident' : 'moderately'

  const positiveFactors = factors
    .filter((f) => f.impact === 'positive')
    .map((f) => f.name.toLowerCase())
    .join(', ')

  const negativeFactors = factors
    .filter((f) => f.impact === 'negative')
    .map((f) => f.name.toLowerCase())
    .join(', ')

  let explanation = ''

  if (decision === 'approve') {
    if (positiveFactors) {
      explanation = `Your application has been ${decisionWord} with ${confidenceLevel} confidence (${confidence.toFixed(0)}%). We're pleased with your ${positiveFactors}. You meet our lending criteria and can expect to hear about next steps within 2-3 business days.`
    } else {
      explanation = `Your application has been ${decisionWord} (${confidence.toFixed(0)}% confidence). Based on our assessment, you qualify for the requested loan. Please check your email for the next steps in the application process.`
    }
  } else {
    if (negativeFactors) {
      explanation = `Your application was ${decisionWord} at this time due to concerns about ${negativeFactors}. To reapply successfully, consider improving these areas and then reach out. We're here to help if you'd like to discuss options.`
    } else if (positiveFactors) {
      explanation = `Your application was ${decisionWord} due to other risk factors in our evaluation (${confidence.toFixed(0)}% confidence). We encourage you to reapply in the future, particularly if your ${positiveFactors} improve further.`
    } else {
      explanation = `Your application was ${decisionWord} (${confidence.toFixed(0)}% confidence). Please review the decision factors above and feel free to reapply after addressing the noted concerns.`
    }
  }

  return explanation
}

export async function POST(req: Request) {
  try {
    const body: ExplainRequest = await req.json()
    const { decision, confidence, employed, bankBalance, annualSalary, factors } = body

    // Generate explanation locally (instant, no external APIs)
    const explanation = generateLocalExplanation(decision, confidence, employed, bankBalance, annualSalary, factors)

    return Response.json({ explanation })
  } catch (error) {
    console.error('Explanation generation error:', error)
    return Response.json(
      { error: 'Failed to generate explanation', explanation: 'Application analysis complete. Details available above.' },
      { status: 200 } // Return 200 even on partial failure so UI doesn't show error
    )
  }
}
