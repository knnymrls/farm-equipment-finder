# FarmAssist AI - Demo Guide

## 🎯 What We Built

A complete **AI-powered farm advisor platform** that solves real problems for farmers making equipment purchasing decisions.

---

## ✅ Complete Feature List

### 1. **Global Farm Profile System**
- ✅ React Context API for global state management
- ✅ Persistent storage in localStorage
- ✅ Accessible from any component using `useFarmProfile()` hook
- ✅ 4-step onboarding wizard
- ✅ Welcome screen explaining value proposition
- ✅ My Farm page - view complete farm profile
- ✅ Profile editing capability
- ✅ Farm context visible in AI chat header

### 2. **Context-Aware AI Chat**
- ✅ Personalized responses based on farm profile
- ✅ Proactive suggestions (not just reactive Q&A)
- ✅ Built-in TCO calculator with industry formulas
- ✅ Equipment recommendations matched to farm
- ✅ Semantic search across dealer inventories
- ✅ ROI and payback period calculations

### 3. **Discover Feed**
- ✅ Beautiful Pinterest-style masonry grid layout
- ✅ New equipment launches with pricing & specs
- ✅ Dealer demo days & events (location, time, registration)
- ✅ Industry news & market trends
- ✅ Special deals & financing offers
- ✅ Category filters and smooth animations

### 4. **Professional UI/UX**
- ✅ Clean, modern design with ShadCN components
- ✅ Sidebar navigation
- ✅ Mobile-responsive
- ✅ Smooth user flows

---

## 🚀 How to Demo

### Starting the App:
```bash
npm run dev
# Opens at http://localhost:3003
```

### Demo Flow:

#### **1. First-Time User Experience**
1. Open http://localhost:3003
2. Redirects to onboarding
3. Shows welcome screen with value proposition
4. Click "Get Started"
5. Fill out 4-step farm profile:
   - **Step 1**: Farm basics (name, location, acreage, crops)
   - **Step 2**: Current equipment (tractors, combines, etc.)
   - **Step 3**: Challenges & goals (pain points, planned purchases)
   - **Step 4**: Preferences (budget, brands, service radius)
6. Click "Complete Setup"
7. Redirects to AI chat with personalized welcome

#### **2. AI Advisor Demo**
Try these prompts to showcase features:

**Equipment Recommendation:**
```
"I'm looking for a new combine for my 2000-acre corn operation. What should I consider?"
```
→ AI will provide TCO analysis, ROI calculations, equipment suggestions

**Proactive Advice:**
```
"What equipment upgrades would benefit my farm the most?"
```
→ AI suggests based on farm size, crops, and challenges

**Cost Analysis:**
```
"Compare the total cost of ownership for a John Deere 8R vs Case IH Magnum"
```
→ AI shows detailed TCO breakdown with financing, fuel, maintenance

#### **3. My Farm Page Demo**
1. Click "My Farm" in sidebar
2. Shows complete farm profile at a glance:
   - Farm details (name, location, acreage)
   - Operation info (crops, equipment)
   - Challenges and goals
   - Financial context
3. Click "Edit Profile" to modify
4. Note: Farm context is automatically used in AI chat (visible in header)

#### **4. Discover Feed Demo** (Pinterest-Style)
1. Click "Discover" in sidebar
2. Beautiful masonry grid layout (like Pinterest)
3. Mix of content types:
   - 🚜 **New Equipment** launches with pricing
   - 🎪 **Dealer Demo Days** & events (location, time, register button)
   - 🌱 **Industry News** & trends
   - 💰 **Special Deals** & financing offers
4. Filter by category tabs (All, Equipment, Events, News, Deals)
5. Hover effects and clickable cards
6. Each card shows relevant info (price, location, date, tags)

---

## 🎤 Talking Points for Judges

### **Problem Statement:**
"Farmers spend $100K-500K on equipment but struggle to evaluate true costs. Demos are expensive and logistically complex. There's no transparency on dealer service quality."

### **Our Solution:**
"FarmAssist AI is a personalized farm advisor that provides:
- Total Cost of Ownership analysis (not just purchase price)
- ROI calculations tailored to YOUR specific farm
- Industry insights and peer comparisons
- Proactive suggestions for cost savings and upgrades"

### **Key Differentiators:**
1. **Not just a chatbot** - It's context-aware, knows your farm details
2. **Proactive, not reactive** - Suggests things you should consider
3. **Built-in calculations** - TCO, ROI, financing scenarios
4. **Practical & scalable** - Works with existing dealer CSVs

### **Technical Highlights:**
- React Context for global farm profile state
- OpenAI embeddings for semantic equipment search
- Industry-standard TCO calculation formulas
- LocalStorage persistence with easy DB migration path
- Clean architecture ready for production

---

## 💡 Using the Global Farm Profile

### In Any Component:
```typescript
import { useFarmProfile } from '@/contexts/FarmProfileContext';

function MyComponent() {
  const { profile, profileId, setProfile, clearProfile } = useFarmProfile();

  // Access farm data
  console.log(profile?.farmName); // "Johnson Farms"
  console.log(profile?.acreage); // 2000
  console.log(profile?.primaryCrops); // ["Corn", "Soybeans"]

  // Update profile
  const updateFarm = () => {
    setProfile({ ...profile, acreage: 2500 });
  };

  return <div>Farm: {profile?.farmName}</div>;
}
```

### Profile Structure:
```typescript
{
  id: string;
  farmName: string;
  location: { city: string; state: string; zip?: string };
  acreage: number;
  primaryCrops: string[];
  operationType: 'crop' | 'livestock' | 'mixed' | 'specialty';
  currentEquipment: {
    tractors?: string[];
    combines?: string[];
    planters?: string[];
    other?: string[];
  };
  painPoints: string[];
  plannedPurchases: string[];
  farmGoals?: string;
  purchaseBudget?: string;
  preferredBrands?: string[];
}
```

---

## 🏆 Why This Wins

### ✅ Solves Real PRD Pain Points:
- Equipment evaluation without logistics burden ✓
- Helps producers make large financial decisions ✓
- Dealer differentiation on service, not price ✓

### ✅ AI-Native Approach:
- Personalized context (not generic ChatGPT) ✓
- Proactive suggestions ✓
- Built-in calculations ✓

### ✅ Production-Ready:
- Clean architecture ✓
- Global state management ✓
- Professional UI/UX ✓
- Scalable data model ✓

---

## 📊 Sample Demo Data

### Example Farm Profile:
- **Farm Name**: Johnson Family Farms
- **Location**: Des Moines, Iowa
- **Acreage**: 2000
- **Crops**: Corn, Soybeans
- **Current Equipment**: John Deere 8R 370, Case IH combine
- **Challenges**: High fuel costs, Equipment downtime
- **Budget**: $250k-500k

### Example AI Responses:
The AI will automatically calculate TCO like:
```
John Deere 8R 370 - 10 Year TCO:
• Purchase: $350,000
• Financing (5%, 7yr): $78,000
• Fuel (avg): $120,000
• Maintenance: $65,000
• Resale value: -$140,000
= Total: $473,000 ($47,300/year)

ROI: 4.2 years (based on fuel savings + efficiency gains)
```

---

## 🚢 Deployment Ready

**Current State:** Fully functional local demo
**Next Steps for Production:**
1. Replace localStorage with Supabase/PostgreSQL
2. Add user authentication
3. Real dealer inventory sync
4. Deploy to Vercel

---

**Built with ❤️ for the INEDA JumpStart Challenge**
