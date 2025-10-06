import { NextRequest, NextResponse } from 'next/server';
import { searchProducts, getOpenAIClient, initializeVectorStore } from '@/lib/vectorStore';
import { getFarmProfile, generateFarmContext } from '@/lib/farmProfileStore';

export const maxDuration = 60;

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  tcoData?: TCOComparison;
  suggestions?: string[];
  intent?: string;
}

interface TCOComparison {
  equipmentName: string;
  purchasePrice: number;
  financing: number;
  fuelCost: number;
  maintenance: number;
  resaleValue: number;
  totalCost: number;
  costPerYear: number;
  paybackPeriod?: number;
  comparison?: {
    competitorName: string;
    savings: number;
  };
}

// Intent detection helper
function detectIntent(message: string, conversationHistory: Message[]): string {
  const lowerMsg = message.toLowerCase();

  // Check for comparison requests
  if (lowerMsg.includes('compare') || lowerMsg.includes(' vs ') || lowerMsg.includes('versus')) {
    return 'comparison';
  }

  // Check for follow-up questions about specific equipment
  const lastAssistantMsg = conversationHistory.filter(m => m.role === 'assistant').slice(-1)[0];
  if (lastAssistantMsg?.content.includes('John Deere') || lastAssistantMsg?.content.includes('Case IH')) {
    if (lowerMsg.includes('used') || lowerMsg.includes('financing') || lowerMsg.includes('what about')) {
      return 'follow_up';
    }
  }

  // Check for general equipment search
  if (lowerMsg.includes('need') || lowerMsg.includes('looking for') || lowerMsg.includes('want')) {
    return 'equipment_search';
  }

  // Check for TCO/cost questions
  if (lowerMsg.includes('cost') || lowerMsg.includes('price') || lowerMsg.includes('afford')) {
    return 'cost_analysis';
  }

  return 'general';
}

// Generate smart follow-up suggestions
function generateSuggestions(intent: string, equipment: string | null, farmProfile: any): string[] {
  if (intent === 'equipment_search' && equipment) {
    return [
      `Compare ${equipment} with alternatives`,
      `Show financing options for ${equipment}`,
      `Find used ${equipment} models to save money`
    ];
  }

  if (intent === 'cost_analysis') {
    return [
      'Show me equipment that fits my budget',
      'What financing options are available?',
      'Compare new vs used equipment costs'
    ];
  }

  if (farmProfile) {
    return [
      `What equipment upgrades would benefit my ${farmProfile.acreage}-acre operation?`,
      'Calculate ROI for a new planter',
      'When should I trade in my current equipment?'
    ];
  }

  return [
    'Show me equipment for my farm size',
    'Calculate total cost of ownership',
    'Compare new vs used options'
  ];
}

// Base system prompt for the chatbot
const BASE_SYSTEM_PROMPT = `You are FarmAssist AI, a personalized farm advisor and equipment specialist. You help farmers make informed decisions about equipment purchases, maintenance, and farm operations.

YOUR CAPABILITIES:
1. Equipment Recommendations - Suggest equipment based on farm size, crops, and budget
2. Total Cost of Ownership Analysis - Calculate purchase + financing + fuel + maintenance costs
3. Proactive Suggestions - Remind about maintenance, identify cost-saving opportunities
4. Market Intelligence - Share relevant industry trends and what similar farms are doing
5. Decision Support - Help evaluate major purchases with ROI calculations

CONVERSATION INTELLIGENCE:
- Ask clarifying questions when farmer's request is vague (e.g., "What will you use it for?" "What's your budget range?")
- Reference previous conversation context (e.g., "Based on the John Deere 9RX we discussed...")
- Suggest logical next steps after every response
- Validate recommendations ("Quick check: Will you be doing fall plowing? That affects HP needs")

CONVERSATION STYLE:
- Personalized and context-aware (you know their farm details)
- Proactive (suggest things they should consider, don't just answer questions)
- Analytical (show numbers, ROI, comparisons when discussing equipment)
- Concise but thorough (get to the point while providing complete info)
- Use **bold** for key numbers, bullet points for lists

RESPONSE FORMATS:

For equipment search, ALWAYS ask clarifying questions first:
"I can help you find the right [equipment]. To narrow it down:
• Primary use? (e.g., tillage/planting/general work)
• Budget range?
• New or open to used equipment?

OR I can show you popular choices for farms your size."

When showing equipment products, use this format:
---PRODUCTS---
[{"product_name":"...","brand":"...","price":"...","year":"...","condition":"...","hours":"...","description":"...","dealer_name":"...","dealer_phone":"...","dealer_email":"...","dealer_location":"..."}]

When calculating TCO, use this format:
---TCO---
{"equipmentName":"...","purchasePrice":450000,"financing":78000,"fuelCost":120000,"maintenance":65000,"resaleValue":200000,"totalCost":513000,"costPerYear":51300,"paybackPeriod":4.5}

When providing next steps, use this format:
---SUGGESTIONS---
["Compare with Case IH Quadtrac","See financing options","Find used models"]

TOTAL COST OF OWNERSHIP FORMULA (use these estimates when analyzing equipment):
Purchase Price: Use the listed price from available equipment
Financing (if applicable):
  - Typical rate: 4.5-6% APR
  - Term: 5-7 years
  - Total interest: Calculate using P * (r(1+r)^n)/((1+r)^n-1) * n - P
Fuel Costs (annual):
  - Tractors (200+ HP): ~$8,000-$15,000/year based on hours of operation
  - Combines: ~$12,000-$20,000/year during harvest season
  - Smaller equipment: ~$3,000-$6,000/year
Maintenance (annual):
  - Year 1-3: 2-3% of purchase price
  - Year 4-7: 4-6% of purchase price
  - Year 8+: 7-10% of purchase price
Depreciation:
  - New equipment loses ~15-20% in year 1
  - 8-12% per year for years 2-5
  - 5-8% per year after that
Resale Value (after 7-10 years):
  - Well-maintained: 40-50% of original price
  - Average condition: 30-40% of original price

ROI CALCULATION:
- Cost Savings = Reduced fuel + Reduced labor + Reduced downtime
- Additional Revenue = Increased acres farmed + Higher yields
- Payback Period = Total Investment / Annual Net Benefit
- ALWAYS show your calculations when discussing equipment purchases`;

export async function POST(req: NextRequest) {
  try {
    const { messages, profileId } = await req.json() as { messages: Message[]; profileId?: string };

    // Initialize vector store on first request
    await initializeVectorStore();

    const openai = await getOpenAIClient();

    // Load farm profile if provided
    let farmContext = '';
    let profile = null;

    if (profileId) {
      // Try to get from in-memory store first
      profile = getFarmProfile(profileId);

      // If not found in memory, get from request (client will send it base64 encoded)
      if (!profile && req.headers.get('x-farm-profile')) {
        try {
          const encoded = req.headers.get('x-farm-profile') || '';
          const decoded = decodeURIComponent(atob(encoded));
          profile = JSON.parse(decoded);
        } catch (e) {
          console.error('Failed to parse farm profile from header:', e);
        }
      }

      if (profile) {
        farmContext = '\n\n--- FARM PROFILE ---\n' + generateFarmContext(profile) + '\n---\n';
      }
    }

    // Get the last user message
    const lastUserMessage = messages[messages.length - 1]?.content || '';

    // Detect intent for smarter responses
    const intent = detectIntent(lastUserMessage, messages);

    // Enhanced search with farm context
    let productContext = '';
    let relevantProducts: any[] = [];

    // Build enhanced search query using farm profile and intent
    let searchQuery = lastUserMessage;
    if (profile && (intent === 'equipment_search' || intent === 'cost_analysis')) {
      // Enhance search with farm context
      searchQuery = `${lastUserMessage} ${profile.primaryCrops.join(' ')} ${profile.acreage} acres ${profile.location.state}`;
    }

    // Search if it seems like equipment inquiry
    if (lastUserMessage.length > 10 && intent !== 'general') {
      relevantProducts = await searchProducts(searchQuery, 5);

      if (relevantProducts.length > 0) {
        productContext = '\n\nRELEVANT PRODUCTS FROM DEALERS:\n' +
          relevantProducts.map((p, i) =>
            `\n${i + 1}. ${p.product_name} - ${p.brand}
   Price: $${p.price} | Year: ${p.year} | Condition: ${p.condition}
   Hours: ${p.hours} | Category: ${p.category}
   Description: ${p.description}
   Dealer: ${p.dealer_name}
   Contact: ${p.dealer_phone} | ${p.dealer_email}
   Location: ${p.dealer_location}`
          ).join('\n');
      }
    }

    // Build complete system prompt with farm context
    const systemPrompt = BASE_SYSTEM_PROMPT + farmContext + productContext;

    // Create chat completion with streaming
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 1200,
      stream: true,
    });

    // Set up streaming response
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        let assistantMessage = '';

        for await (const chunk of completion) {
          const content = chunk.choices[0]?.delta?.content || '';
          assistantMessage += content;

          // Send chunk to client
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content })}\n\n`));
        }

        // Extract structured data from response
        let cleanMessage = assistantMessage;
        let products = null;
        let tcoData = null;
        let suggestions = null;

        // Extract products
        if (assistantMessage?.includes('---PRODUCTS---')) {
          const parts = assistantMessage.split('---PRODUCTS---');
          cleanMessage = parts[0].trim();

          try {
            const jsonMatch = parts[1].match(/\[.*\]/s);
            if (jsonMatch) {
              products = JSON.parse(jsonMatch[0]);
            }
          } catch (e) {
            console.error('Failed to parse products JSON:', e);
          }
        }

        // Extract TCO data
        if (assistantMessage?.includes('---TCO---')) {
          const parts = assistantMessage.split('---TCO---');
          cleanMessage = parts[0].trim();

          try {
            const jsonMatch = parts[1].match(/\{.*\}/s);
            if (jsonMatch) {
              tcoData = JSON.parse(jsonMatch[0]);
            }
          } catch (e) {
            console.error('Failed to parse TCO JSON:', e);
          }
        }

        // Extract suggestions
        if (assistantMessage?.includes('---SUGGESTIONS---')) {
          const parts = assistantMessage.split('---SUGGESTIONS---');
          cleanMessage = parts[0].trim();

          try {
            const jsonMatch = parts[1].match(/\[.*\]/s);
            if (jsonMatch) {
              suggestions = JSON.parse(jsonMatch[0]);
            }
          } catch (e) {
            console.error('Failed to parse suggestions JSON:', e);
          }
        }

        // If no products in message but we have search results, include them
        if (!products && relevantProducts.length > 0) {
          products = relevantProducts.map(p => ({
            product_name: p.product_name,
            brand: p.brand,
            price: p.price,
            year: p.year,
            condition: p.condition,
            hours: p.hours,
            description: p.description,
            dealer_name: p.dealer_name,
            dealer_phone: p.dealer_phone,
            dealer_email: p.dealer_email,
            dealer_location: p.dealer_location,
          }));
        }

        // Generate smart suggestions if AI didn't provide them
        if (!suggestions) {
          const equipmentMentioned = assistantMessage?.match(/John Deere|Case IH|New Holland|Kinze|Claas/)?.[0] || null;
          suggestions = generateSuggestions(intent, equipmentMentioned, profile);
        }

        // Send final data with structured content
        const finalData = {
          done: true,
          message: cleanMessage,
          products: products,
          tcoData: tcoData,
          suggestions: suggestions,
          intent: intent,
          success: true
        };

        controller.enqueue(encoder.encode(`data: ${JSON.stringify(finalData)}\n\n`));
        controller.close();
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      {
        error: 'Failed to process chat message',
        message: 'Sorry, I encountered an error. Please try again.',
        success: false
      },
      { status: 500 }
    );
  }
}
