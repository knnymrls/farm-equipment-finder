# FarmAssist AI

**Your Personalized Farm Advisor** - An AI-powered platform that helps farmers make smarter decisions about equipment purchases, operations, and farm management.

## 🌟 Core Features

### 1. **Personalized Farm Profiles**
- Comprehensive onboarding captures farm details (acreage, crops, equipment, goals)
- AI remembers your context across all conversations
- Tailored recommendations based on YOUR specific operation

### 2. **Intelligent AI Advisor**
- Context-aware conversations that understand your farm
- Proactive suggestions for maintenance, upgrades, and cost savings
- Equipment recommendations matched to your farm size and budget
- Real-time Total Cost of Ownership (TCO) calculations

### 3. **Total Cost of Ownership Analysis**
- Complete financial picture: purchase + financing + fuel + maintenance + depreciation
- ROI calculations and payback period estimates
- Financing scenario comparisons
- Resale value projections

### 4. **Discover Feed**
- Industry trends relevant to your farm type
- Peer insights: "What farms like yours are doing"
- Market intelligence (equipment prices, crop prices, labor costs)
- New equipment launches and technology updates

### 5. **Equipment Marketplace**
- Semantic search across dealer inventories
- Side-by-side equipment comparisons
- Dealer service ratings and contact info
- Direct connection to verified dealers

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **UI Components**: ShadCN UI
- **AI**: OpenAI GPT-4 & Embeddings API
- **Vector Search**: Local in-memory vector store with cosine similarity
- **Data**: CSV-based dealer inventories

## Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

3. Add your OpenAI API key to `.env.local`:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 🚀 How It Works

### First-Time User Journey:

1. **Welcome Screen** → Beautiful intro explaining FarmAssist AI's value proposition
2. **Farm Profile Onboarding** → 4-step questionnaire captures farm details
3. **AI Advisor Chat** → Context-aware AI that knows your farm and provides personalized advice
4. **Discover Feed** → Explore industry insights, trends, and peer actions
5. **Ongoing Assistance** → Return anytime for equipment advice, TCO analysis, or market intel

### AI Intelligence:

1. **Profile Context**: AI loads your farm profile (acreage, crops, equipment, goals)
2. **Semantic Search**: User queries are embedded and matched against equipment database
3. **TCO Calculations**: AI computes full ownership costs using industry formulas
4. **Proactive Advice**: Suggests maintenance, cost savings, and upgrade opportunities
5. **Personalized Results**: Every recommendation tailored to YOUR specific operation

### Demo Features:

- **Sample Farm Profile**: Pre-populated data for quick testing
- **Mock Industry Insights**: Curated trends and peer actions
- **TCO Calculator**: Built into AI conversations
- **Equipment Search**: Semantic search across dealer inventories

## Adding Dealer Data

To add a new dealer:

1. Create a CSV file in `data/dealers/` with the following columns:
   - product_name
   - category
   - brand
   - price
   - hours
   - year
   - condition
   - description
   - dealer_name
   - dealer_phone
   - dealer_email
   - dealer_location

2. The system will automatically load and index the new dealer's inventory on next run

## 📁 Project Structure

```
farm-equipment-finder/
├── app/
│   ├── api/
│   │   ├── chat/              # AI chat API with farm context
│   │   └── farm-profile/      # Farm profile CRUD API
│   ├── onboarding/            # Farm profile setup wizard
│   ├── discover/              # Industry insights feed
│   ├── page.tsx               # Main AI chat interface
│   └── layout.tsx             # Root layout with sidebar
├── lib/
│   ├── vectorStore.ts         # Semantic equipment search
│   ├── farmProfile.ts         # Farm profile types
│   └── farmProfileStore.ts    # Profile storage & context generation
├── components/
│   ├── ui/                    # ShadCN UI components
│   ├── ProductCard.tsx        # Equipment display card
│   └── app-sidebar.tsx        # App navigation
└── data/dealers/              # Dealer equipment CSV files
```

## 🎯 What Makes This Special?

### For the INEDA Challenge:

✅ **Solves Real Pain Points**:
- Farmers struggle to evaluate $100K+ equipment purchases
- Demos are expensive and logistically complex
- No transparency on dealer service quality
- Total cost of ownership is hard to calculate

✅ **AI-Native Approach**:
- Not just a chatbot wrapper - personalized farm advisor
- Proactive suggestions, not reactive Q&A
- Built-in TCO calculations and ROI analysis
- Context remembers across sessions

✅ **Practical & Scalable**:
- Works with existing dealer inventories (CSV)
- No complex integrations required for MVP
- Mobile-friendly interface
- Achievable demo in hackathon timeframe

✅ **Network Effects**:
- More farmers = better peer insights
- More dealers = more choice for farmers
- Data improves recommendations over time

## 🔮 Future Enhancements

### Phase 2 (Post-Competition):
- **Dealer Competition Platform**: Farmers post needs, dealers submit competitive bids
- **Real Equipment Demos**: 360° videos, VR simulations
- **Financing Integration**: Pre-qualification and instant approval
- **Service Transparency**: Verified dealer ratings, response times, parts availability
- **Maintenance Tracker**: Proactive reminders based on equipment hours

### Production Features:
- User authentication & persistent profiles
- Database (Supabase) for scalable storage
- Real-time dealer inventory sync
- Advanced filtering and comparison tools
- Mobile app (React Native)
- Dealer dashboard for lead management

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
