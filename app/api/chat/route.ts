import { NextRequest, NextResponse } from 'next/server'

interface ChatMessage {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
}

interface ChatRequest {
  message: string
  context?: ChatMessage[]
}

export async function POST(request: NextRequest) {
  try {
    const { message, context }: ChatRequest = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Simple AI responses based on keywords
    const lowerMessage = message.toLowerCase()

    let response = ""

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hlo')) {
      response = "Hello! I'm your AI banking assistant. I can help you with account information, transactions, loan applications, expense tracking, and financial advice. What would you like to know?"
    } else if (lowerMessage.includes('balance') || lowerMessage.includes('account balance')) {
      response = "To check your account balance, you can:\n• View it in your dashboard\n• Use our mobile app\n• Call customer service at 1-800-BANK-HELP\n\nYour current balance is updated in real-time. Would you like me to help you navigate to your account details?"
    } else if (lowerMessage.includes('expense') || lowerMessage.includes('track') || lowerMessage.includes('spending')) {
      response = "I can help you track your expenses! Our platform provides:\n• Real-time expense categorization\n• Monthly spending summaries\n• Budget alerts and recommendations\n• Detailed transaction history\n\nWould you like me to show you your recent expenses or help you set up a budget?"
    } else if (lowerMessage.includes('transfer') || lowerMessage.includes('send money')) {
      response = "To transfer money:\n1. Go to the 'Transfer' section in your dashboard\n2. Select the recipient account\n3. Enter the amount and confirm\n\nWe support instant transfers between your accounts and external transfers (2-3 business days). Is there a specific transfer you'd like to make?"
    } else if (lowerMessage.includes('loan') && (lowerMessage.includes('not approved') || lowerMessage.includes('denied') || lowerMessage.includes('rejected') || lowerMessage.includes('why'))) {
      response = "I'm sorry to hear your loan application wasn't approved. Here are the most common reasons:\n\n• Credit score below threshold (typically need 620+)\n• Debt-to-income ratio too high (>43%)\n• Insufficient income stability\n• Recent derogatory marks on credit report\n• Incomplete application information\n\nWould you like me to:\n• Help you check your credit score?\n• Guide you through improving your application?\n• Connect you with a loan specialist?\n• Show you alternative financing options?"
    } else if (lowerMessage.includes('loan') || lowerMessage.includes('credit') || lowerMessage.includes('apply')) {
      response = "For loan applications, our AI system can help you:\n• Pre-qualify instantly\n• Get personalized rates\n• Complete applications online\n• Track approval status\n\nWhat type of loan are you interested in? Personal, mortgage, or business loan?"
    } else if (lowerMessage.includes('transaction') || lowerMessage.includes('history')) {
      response = "You can view your transaction history in the 'Transactions' tab. It shows:\n• Date and time of each transaction\n• Merchant details\n• Amount and category\n• Available filters and search\n\nNeed help finding a specific transaction?"
    } else if (lowerMessage.includes('card') || lowerMessage.includes('debit') || lowerMessage.includes('credit card')) {
      response = "For card services:\n• View card details and limits\n• Report lost/stolen cards\n• Request new cards\n• Manage PIN and security settings\n\nWhat card-related help do you need?"
    } else if (lowerMessage.includes('help') || lowerMessage.includes('what can you do') || lowerMessage.includes('assist')) {
      response = "I can help you with:\n💰 Account balances and statements\n📊 Expense tracking and budgeting\n💸 Money transfers and payments\n🏠 Loan applications and status\n📱 Card management\n📈 Investment advice\n🛡️ Security and fraud protection\n📞 Contacting customer service\n\nWhat would you like assistance with?"
    } else if (lowerMessage.includes('security') || lowerMessage.includes('fraud') || lowerMessage.includes('safe')) {
      response = "Your security is our top priority! We use:\n• 256-bit SSL encryption\n• Multi-factor authentication\n• Real-time fraud monitoring\n• Instant transaction alerts\n\nIf you suspect any suspicious activity, please contact us immediately at 1-800-BANK-HELP or use the 'Report Fraud' button in your dashboard."
    } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye') || lowerMessage.includes('thank')) {
      response = "You're welcome! Feel free to chat with me anytime you need banking assistance. Have a great day! 👋"
    } else if (lowerMessage.includes('credit score') || lowerMessage.includes('score')) {
      response = "Your credit score is calculated using the VantageScore 3.0 model and includes:\n• Payment history (35%)\n• Amounts owed (30%)\n• Length of credit history (15%)\n• New credit (10%)\n• Credit mix (10%)\n\nTo improve your score:\n• Pay bills on time\n• Reduce credit utilization below 30%\n• Keep old accounts open\n• Avoid new credit applications\n\nWould you like to see your current score?"
    } else if (lowerMessage.includes('open account') || lowerMessage.includes('new account')) {
      response = "Opening a new account is easy! You can:\n\n1. **Online Application**: Complete in 5-10 minutes\n2. **Required Documents**: \n   • Valid ID (driver's license/passport)\n   • Social Security Number\n   • Proof of address\n3. **Funding Options**: Direct deposit, transfer, or check deposit\n\nWe offer:\n• Free checking accounts\n• High-yield savings (4.2% APY)\n• CDs with competitive rates\n\nWould you like me to start the application process for you?"
    } else if (lowerMessage.includes('fee') || lowerMessage.includes('charge')) {
      response = "Most of our accounts have no monthly fees:\n\n• Free checking with direct deposit\n• No ATM fees at 50,000+ locations\n• No foreign transaction fees\n• Free online bill pay\n• Free mobile deposits\n\nPremium accounts may have fees but offer higher interest rates and additional benefits. Would you like details on our account options?"
    } else if (lowerMessage.includes('interest') || lowerMessage.includes('rate') || lowerMessage.includes('saving')) {
      response = "Current interest rates:\n• Savings Accounts: 2.5% APY\n• High-Yield Savings: 4.2% APY\n• CDs: 3.8% - 5.1% APY (depending on term)\n• Personal Loans: Starting at 6.99% APR\n\nRates are subject to change. Would you like me to help you open a savings account?"
    } else {
      // More specific default responses for banking context
      const bankingResponses = [
        "I'd be happy to help with that banking question. Could you be more specific about what you need?",
        "I'm here to assist with all your banking needs. Could you tell me more about what you're looking for?",
        "Let me help you with that. What specific banking service or information do you need assistance with?",
        "I can help with accounts, loans, transfers, and more. What would you like to know about our banking services?"
      ]
      response = bankingResponses[Math.floor(Math.random() * bankingResponses.length)]
    }

    return NextResponse.json({
      response,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}