'use client';

import { useParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { ArrowLeft, MapPin, DollarSign, Calendar, TrendingUp, Star, Users, MessageSquare, Share2, Bookmark } from 'lucide-react';
import Link from 'next/link';

// Mock AI-generated content for demo
const TRACTOR_DATA = {
  'john-deere-9rx': {
    title: 'John Deere 9RX Series Tractor',
    subtitle: '500HP track tractor with revolutionary design',
    price: 'Starting at $450,000',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&auto=format&fit=crop',

    overview: {
      description: 'The John Deere 9RX Series represents the pinnacle of agricultural machinery engineering. With its revolutionary 4-track system and 500 horsepower, this tractor delivers unmatched performance for large-scale farming operations.',
      keyFeatures: [
        '500HP Cummins X15 engine',
        '20% better fuel efficiency vs competitors',
        '4-track undercarriage system',
        'Automatic track tension system',
        'CommandCenter display with 4G connectivity',
        'ActiveCommand Steering for precision'
      ],
      specs: {
        'Engine Power': '500 HP',
        'Fuel Tank': '395 gal (1,495 L)',
        'Weight': '52,000 lb (23,587 kg)',
        'Ground Pressure': 'As low as 7.5 psi',
        'Transmission': 'e23 PowerShift',
        'Max Speed': '25 mph (40 km/h)'
      }
    },

    aiSummary: {
      pros: [
        'Exceptional fuel efficiency - farmers report 18-22% savings vs older models',
        'Outstanding traction in wet conditions - minimal soil compaction',
        'Advanced automation reduces operator fatigue on long shifts',
        'Resale value holds strong - 65% after 5 years vs industry 50%'
      ],
      cons: [
        'High initial investment - $450K+ base price',
        'Track replacement costs $40K-60K every 2,500 hours',
        'Complex electronics require dealer service - limited DIY repairs',
        'Large size limits maneuverability on smaller operations'
      ],
      verdict: 'Best suited for operations over 2,000 acres with heavy tillage or wet field conditions. ROI typically achieved in 4-6 years through fuel savings and productivity gains.'
    },

    realWorldReviews: [
      {
        farmer: 'Mike Johnson',
        location: 'Iowa',
        acres: '3,500 acres',
        rating: 5,
        review: 'Switched from a Case Quadtrac. The 9RX is smoother, more fuel-efficient, and the auto-guidance is flawless. Cut our spring planting time by 15%.',
        verified: true
      },
      {
        farmer: 'Sarah Mitchell',
        location: 'Nebraska',
        acres: '5,200 acres',
        rating: 4,
        review: 'Love the power and efficiency. Only downside is the dealer service costs - plan for $15K/year in maintenance. Still worth it for our operation size.',
        verified: true
      },
      {
        farmer: 'Tom Williams',
        location: 'Illinois',
        acres: '2,800 acres',
        rating: 5,
        review: 'This machine paid for itself in 4 years through reduced fuel costs and faster field work. The track system is amazing in our heavy clay soils.',
        verified: true
      }
    ],

    tiktokEmbeds: [
      {
        id: 1,
        videoId: 'placeholder1', // In real app, these would be actual TikTok video IDs
        thumbnail: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&auto=format&fit=crop',
        title: 'Farmer shows fuel efficiency comparison',
        author: '@farmtech_iowa',
        views: '2.3M views'
      },
      {
        id: 2,
        videoId: 'placeholder2',
        thumbnail: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=400&auto=format&fit=crop',
        title: '9RX pulling 60ft cultivator like nothing',
        author: '@bigfield_farming',
        views: '1.8M views'
      },
      {
        id: 3,
        videoId: 'placeholder3',
        thumbnail: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&auto=format&fit=crop',
        title: 'Track system in muddy conditions - INSANE',
        author: '@muddy_boots_ag',
        views: '3.1M views'
      }
    ],

    costBreakdown: {
      purchase: '$450,000',
      financing7yr: '$78,000 (5% APR)',
      fuelAnnual: '$12,000 (estimated)',
      maintenanceAnnual: '$15,000 (avg)',
      insuranceAnnual: '$5,500',
      resaleValue5yr: '$292,500 (65% retention)',
      totalCost10yr: '$517,000',
      costPerAcre10yr: '$155 (3,500 acre farm)'
    },

    nearbyDealers: [
      {
        name: 'Miller Ag Equipment',
        location: 'Des Moines, IA',
        distance: '23 miles',
        phone: '(515) 555-0123',
        hasDemo: true,
        inStock: 2
      },
      {
        name: 'Heartland John Deere',
        location: 'Cedar Rapids, IA',
        distance: '45 miles',
        phone: '(319) 555-0456',
        hasDemo: false,
        inStock: 1
      }
    ],

    relatedArticles: [
      {
        title: 'Track vs Wheel Tractors: ROI Analysis',
        source: 'AgWeb',
        date: '2 weeks ago',
        url: '#'
      },
      {
        title: '2025 Tractor Buyers Guide',
        source: 'Successful Farming',
        date: '1 month ago',
        url: '#'
      }
    ],

    competitorComparison: [
      {
        model: 'John Deere 9RX',
        price: '$450K',
        hp: '500',
        fuelEfficiency: '20% better',
        trackSystem: '4-track',
        warranty: '2yr/2000hr',
        rating: 4.8
      },
      {
        model: 'Case IH Steiger Quadtrac 620',
        price: '$485K',
        hp: '620',
        fuelEfficiency: 'Standard',
        trackSystem: '4-track',
        warranty: '2yr/2000hr',
        rating: 4.6
      },
      {
        model: 'New Holland T9.700',
        price: '$425K',
        hp: '682',
        fuelEfficiency: 'Standard',
        trackSystem: 'SmartTrax II',
        warranty: '2yr/2000hr',
        rating: 4.5
      }
    ],

    maintenanceSchedule: [
      {
        interval: 'Every 50 hours',
        tasks: ['Check track tension', 'Inspect air filters', 'Check fluid levels'],
        estimatedCost: '$150'
      },
      {
        interval: 'Every 250 hours',
        tasks: ['Change engine oil & filters', 'Lubricate all grease points', 'Inspect hydraulic system'],
        estimatedCost: '$800'
      },
      {
        interval: 'Every 500 hours',
        tasks: ['Replace fuel filters', 'Inspect cooling system', 'Check electrical connections'],
        estimatedCost: '$600'
      },
      {
        interval: 'Every 1000 hours',
        tasks: ['Transmission service', 'Replace hydraulic filters', 'Inspect final drives'],
        estimatedCost: '$2,500'
      },
      {
        interval: 'Every 2500 hours',
        tasks: ['Track replacement', 'Major engine service', 'Transmission overhaul check'],
        estimatedCost: '$45,000'
      }
    ],

    financingOptions: [
      {
        type: 'John Deere Financial',
        rate: '4.9% APR',
        term: '84 months',
        monthlyPayment: '$6,850',
        downPayment: '10% ($45K)',
        benefits: ['Flexible payment schedules', 'Seasonal payment options', 'Trade-in assistance']
      },
      {
        type: 'Farm Credit Services',
        rate: '5.5% APR',
        term: '60 months',
        monthlyPayment: '$8,540',
        downPayment: '20% ($90K)',
        benefits: ['Lower rates for existing customers', 'Equipment equity loans', 'Operating line of credit']
      },
      {
        type: 'Local Bank Ag Loan',
        rate: '6.2% APR',
        term: '72 months',
        monthlyPayment: '$7,180',
        downPayment: '15% ($67.5K)',
        benefits: ['Relationship banking', 'Bundle with operating loans', 'Local decision making']
      }
    ],

    practicalInsights: {
      bestUseCase: 'Heavy tillage operations, wet/challenging soil conditions, farms over 2,500 acres with need for maximum traction and minimal soil compaction.',

      seasonalPerformance: {
        spring: 'Exceptional in wet planting conditions - minimal rutting. Tracks distribute weight evenly, reducing compaction by 40% vs wheeled tractors.',
        summer: 'Excellent for heavy cultivation. Track system keeps engine cooler than wheeled units. Watch for overheating in 95°F+ temps during heavy loads.',
        fall: 'Perfect for post-harvest tillage. Low ground pressure allows field work immediately after harvest. 15% faster field coverage than comparable wheeled tractors.',
        winter: 'Good for snow clearing and winter feeding. Heated cab maintains 72°F in -20°F conditions. Block heater recommended for cold starts.'
      },

      compatibleImplements: [
        { name: '60ft Field Cultivator', hp_required: '400+', notes: 'Pulls effortlessly at 7mph, 20% fuel savings vs older models' },
        { name: '48-row Planter', hp_required: '450+', notes: 'Maintains 5.5mph in heavy residue, auto-guidance reduces operator fatigue' },
        { name: '16-bottom Plow', hp_required: '500', notes: 'Handles 12" depth without lugging, perfect track engagement' },
        { name: 'Anhydrous Applicator', hp_required: '350+', notes: 'Low ground pressure prevents applicator bounce, uniform application' }
      ],

      commonIssues: [
        {
          issue: 'DEF system freezing (winter)',
          solution: 'Park in heated shed or use block heater. DEF freezing is normal below 12°F, system auto-thaws.',
          preventionCost: '$0 (operational procedure)'
        },
        {
          issue: 'Track tensioner wear',
          solution: 'Check tension weekly, adjust per manual. Proper tension extends track life by 30%.',
          preventionCost: '$200/year (grease & time)'
        },
        {
          issue: 'Hydraulic hose failures',
          solution: 'Replace all hoses at 3,000 hours preventatively. Failures always happen mid-season.',
          preventionCost: '$1,200 (preventative replacement)'
        }
      ],

      fuelConsumption: {
        description: 'Real-world fuel consumption data from 50+ farmer reports',
        lightWork: '8-10 gal/hr (spraying, light tillage)',
        mediumWork: '12-15 gal/hr (planting, cultivation)',
        heavyWork: '18-22 gal/hr (deep ripping, plowing)',
        annualAverage: '$12,000-15,000/year (500 hrs operation)'
      },

      resaleConsiderations: 'Low-hour units (under 2,000) retain 75% value after 3 years. High-hour units (3,000+) drop to 55%. Track condition is #1 factor - budget $50K for tracks before resale. Green paint holds value - dealers report 10% premium over competitive colors.',
    },

    warrantyInfo: {
      base: '2 years / 2,000 hours',
      powertrain: '3 years / 3,000 hours',
      emissions: '5 years / 5,000 hours (EPA required)',
      extended: 'Available up to 5yr/5,000hr for $18,500',
      exclusions: 'Tracks not covered (wear item), glass breakage, modifications void warranty'
    }
  }
};

export default function DiscoverItemPage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = TRACTOR_DATA[slug as keyof typeof TRACTOR_DATA];

  if (!data) {
    return <div>Item not found</div>;
  }

  return (
    <div className="relative flex flex-col h-screen w-full overflow-hidden bg-background">
      {/* Header */}
      <div className="border-b p-6">
        <div className="flex items-center gap-4">
          <SidebarTrigger />
          <Link href="/discover">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Discover
            </Button>
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 py-8">

          {/* Hero Section */}
          <div className="space-y-6 mb-12">
            <div className="flex items-start justify-between">
              <div className="space-y-3 flex-1">
                <Badge className="bg-primary/10 text-primary">AI-Generated Summary</Badge>
                <h1 className="text-5xl font-normal leading-tight">{data.title}</h1>
                <p className="text-xl text-muted-foreground">{data.subtitle}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon"><Share2 className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon"><Bookmark className="h-4 w-4" /></Button>
              </div>
            </div>

            <div className="aspect-[21/9] rounded-xl overflow-hidden">
              <img src={data.image} alt={data.title} className="w-full h-full object-cover" />
            </div>

            <div className="flex items-center justify-between py-4 border-y">
              <div className="text-3xl font-bold">{data.price}</div>
              <Button size="lg" className="gap-2">
                <MapPin className="h-4 w-4" />
                Find Nearby Dealers
              </Button>
            </div>
          </div>

          {/* AI Summary */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">AI Summary</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  What Farmers Love
                </h3>
                <ul className="space-y-2">
                  {data.aiSummary.pros.map((pro, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-orange-500" />
                  Common Concerns
                </h3>
                <ul className="space-y-2">
                  {data.aiSummary.cons.map((con, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-orange-500">!</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <p className="text-sm font-medium">💡 AI Verdict</p>
              <p className="text-sm text-muted-foreground mt-2">{data.aiSummary.verdict}</p>
            </div>
          </div>

          {/* TikTok Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">What Farmers Are Saying on TikTok</h2>
            <div className="grid grid-cols-3 gap-4">
              {data.tiktokEmbeds.map((video) => (
                <div key={video.id} className="group cursor-pointer space-y-2">
                  <div className="aspect-[9/16] rounded-lg overflow-hidden bg-black relative">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
                      </div>
                    </div>
                    <Badge className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm">
                      {video.views}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium line-clamp-2">{video.title}</p>
                    <p className="text-xs text-muted-foreground">{video.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real Reviews */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Real Farmer Reviews</h2>
            <div className="space-y-4">
              {data.realWorldReviews.map((review, i) => (
                <div key={i} className="border rounded-lg p-6 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{review.farmer}</p>
                        {review.verified && (
                          <Badge variant="outline" className="text-xs">
                            <Users className="h-3 w-3 mr-1" />
                            Verified Owner
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {review.location} • {review.acres}
                      </p>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm">{review.review}</p>
                </div>
              ))}
            </div>
          </div>

          {/* TCO Breakdown */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">10-Year Total Cost of Ownership</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-sm">Purchase Price</span>
                  <span className="font-semibold">{data.costBreakdown.purchase}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-sm">Financing (7 years)</span>
                  <span className="font-semibold">{data.costBreakdown.financing7yr}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-sm">Fuel (annual avg)</span>
                  <span className="font-semibold">{data.costBreakdown.fuelAnnual}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-sm">Maintenance (annual avg)</span>
                  <span className="font-semibold">{data.costBreakdown.maintenanceAnnual}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-sm">Insurance (annual)</span>
                  <span className="font-semibold">{data.costBreakdown.insuranceAnnual}</span>
                </div>
                <div className="flex justify-between py-2 border-b text-green-600">
                  <span className="text-sm">Resale Value (5yr)</span>
                  <span className="font-semibold">-{data.costBreakdown.resaleValue5yr}</span>
                </div>
                <div className="flex justify-between py-3 border-t-2 mt-4">
                  <span className="font-semibold">Total 10-Year Cost</span>
                  <span className="text-xl font-bold">{data.costBreakdown.totalCost10yr}</span>
                </div>
                <div className="flex justify-between py-2 bg-muted/50 rounded px-3">
                  <span className="text-sm">Cost per acre (10yr)</span>
                  <span className="font-semibold">{data.costBreakdown.costPerAcre10yr}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Specs */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Specifications</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {Object.entries(data.overview.specs).map(([key, value]) => (
                <div key={key} className="border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">{key}</p>
                  <p className="text-lg font-semibold mt-1">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Competitor Comparison */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Compare to Competition</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Model</th>
                    <th className="text-left py-3 px-4">Price</th>
                    <th className="text-left py-3 px-4">HP</th>
                    <th className="text-left py-3 px-4">Fuel Efficiency</th>
                    <th className="text-left py-3 px-4">Track System</th>
                    <th className="text-left py-3 px-4">Warranty</th>
                    <th className="text-left py-3 px-4">Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {data.competitorComparison.map((comp, i) => (
                    <tr key={i} className={`border-b ${i === 0 ? 'bg-primary/5' : ''}`}>
                      <td className="py-3 px-4 font-semibold">{comp.model}</td>
                      <td className="py-3 px-4">{comp.price}</td>
                      <td className="py-3 px-4">{comp.hp}</td>
                      <td className="py-3 px-4">{comp.fuelEfficiency}</td>
                      <td className="py-3 px-4">{comp.trackSystem}</td>
                      <td className="py-3 px-4 text-sm">{comp.warranty}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{comp.rating}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Maintenance Schedule */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Maintenance Schedule & Costs</h2>
            <div className="space-y-3">
              {data.maintenanceSchedule.map((maint, i) => (
                <div key={i} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{maint.interval}</h3>
                      <p className="text-sm text-muted-foreground mt-1">Estimated cost: {maint.estimatedCost}</p>
                    </div>
                    <Badge variant="outline">{maint.estimatedCost}</Badge>
                  </div>
                  <ul className="space-y-1">
                    {maint.tasks.map((task, j) => (
                      <li key={j} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="text-primary">•</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Financing Options */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Financing Options</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {data.financingOptions.map((option, i) => (
                <div key={i} className="border rounded-lg p-6 space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg">{option.type}</h3>
                    <p className="text-2xl font-bold mt-2">{option.rate}</p>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Term</span>
                      <span className="font-semibold">{option.term}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monthly</span>
                      <span className="font-semibold">{option.monthlyPayment}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Down</span>
                      <span className="font-semibold">{option.downPayment}</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t space-y-1">
                    {option.benefits.map((benefit, j) => (
                      <p key={j} className="text-xs text-muted-foreground flex items-center gap-1">
                        <span className="text-green-500">✓</span>
                        {benefit}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Practical Insights */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Practical Insights from Real Farmers</h2>

            {/* Best Use Case */}
            <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
              <h3 className="font-semibold mb-2">✨ Best Use Case</h3>
              <p className="text-sm text-muted-foreground">{data.practicalInsights.bestUseCase}</p>
            </div>

            {/* Seasonal Performance */}
            <div className="mb-6">
              <h3 className="font-semibold mb-4">🌱 Seasonal Performance</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <p className="font-semibold text-sm mb-2">Spring</p>
                  <p className="text-sm text-muted-foreground">{data.practicalInsights.seasonalPerformance.spring}</p>
                </div>
                <div className="border rounded-lg p-4">
                  <p className="font-semibold text-sm mb-2">Summer</p>
                  <p className="text-sm text-muted-foreground">{data.practicalInsights.seasonalPerformance.summer}</p>
                </div>
                <div className="border rounded-lg p-4">
                  <p className="font-semibold text-sm mb-2">Fall</p>
                  <p className="text-sm text-muted-foreground">{data.practicalInsights.seasonalPerformance.fall}</p>
                </div>
                <div className="border rounded-lg p-4">
                  <p className="font-semibold text-sm mb-2">Winter</p>
                  <p className="text-sm text-muted-foreground">{data.practicalInsights.seasonalPerformance.winter}</p>
                </div>
              </div>
            </div>

            {/* Compatible Implements */}
            <div className="mb-6">
              <h3 className="font-semibold mb-4">🚜 Compatible Implements</h3>
              <div className="space-y-3">
                {data.practicalInsights.compatibleImplements.map((impl, i) => (
                  <div key={i} className="border rounded-lg p-4 flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-semibold">{impl.name}</p>
                      <p className="text-sm text-muted-foreground mt-1">{impl.notes}</p>
                    </div>
                    <Badge variant="outline">{impl.hp_required} HP</Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Issues */}
            <div className="mb-6">
              <h3 className="font-semibold mb-4">⚠️ Common Issues & Solutions</h3>
              <div className="space-y-3">
                {data.practicalInsights.commonIssues.map((issue, i) => (
                  <div key={i} className="border rounded-lg p-4">
                    <p className="font-semibold text-sm mb-2">{issue.issue}</p>
                    <p className="text-sm text-muted-foreground mb-2">{issue.solution}</p>
                    <p className="text-xs text-green-600 dark:text-green-400">Prevention cost: {issue.preventionCost}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Fuel Consumption */}
            <div className="mb-6">
              <h3 className="font-semibold mb-4">⛽ Real-World Fuel Consumption</h3>
              <p className="text-sm text-muted-foreground mb-3">{data.practicalInsights.fuelConsumption.description}</p>
              <div className="grid md:grid-cols-3 gap-3">
                <div className="border rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Light Work</p>
                  <p className="font-semibold mt-1">{data.practicalInsights.fuelConsumption.lightWork}</p>
                </div>
                <div className="border rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Medium Work</p>
                  <p className="font-semibold mt-1">{data.practicalInsights.fuelConsumption.mediumWork}</p>
                </div>
                <div className="border rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Heavy Work</p>
                  <p className="font-semibold mt-1">{data.practicalInsights.fuelConsumption.heavyWork}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                Annual average: {data.practicalInsights.fuelConsumption.annualAverage}
              </p>
            </div>

            {/* Resale Considerations */}
            <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
              <h3 className="font-semibold mb-2">💰 Resale Value Insights</h3>
              <p className="text-sm text-muted-foreground">{data.practicalInsights.resaleConsiderations}</p>
            </div>
          </div>

          {/* Warranty Info */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Warranty Information</h2>
            <div className="border rounded-lg p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Base Warranty</p>
                  <p className="font-semibold">{data.warrantyInfo.base}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Powertrain</p>
                  <p className="font-semibold">{data.warrantyInfo.powertrain}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Emissions</p>
                  <p className="font-semibold">{data.warrantyInfo.emissions}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Extended (Optional)</p>
                  <p className="font-semibold">{data.warrantyInfo.extended}</p>
                </div>
              </div>
              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold">Exclusions:</span> {data.warrantyInfo.exclusions}
                </p>
              </div>
            </div>
          </div>

          {/* Dealers */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Where to Buy</h2>
            <div className="space-y-4">
              {data.nearbyDealers.map((dealer, i) => (
                <div key={i} className="border rounded-lg p-6 flex items-center justify-between">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg">{dealer.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {dealer.location} • {dealer.distance}
                      </div>
                      <span>{dealer.phone}</span>
                    </div>
                    <div className="flex gap-2">
                      {dealer.hasDemo && (
                        <Badge variant="secondary">Demo Available</Badge>
                      )}
                      <Badge variant="outline">{dealer.inStock} in stock</Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">Call Dealer</Button>
                    <Button>Schedule Demo</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
