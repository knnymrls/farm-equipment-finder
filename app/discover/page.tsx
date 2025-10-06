'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Calendar, MapPin, ExternalLink, Sparkles, TrendingUp, DollarSign, Award, Users, Clock } from 'lucide-react';
import { useFarmProfile } from '@/contexts/FarmProfileContext';
import Link from 'next/link';

// Mock data for demo - in production this would come from an API
const DISCOVER_ITEMS = [
  {
    id: 1,
    type: 'product',
    title: 'John Deere 9RX Series Tractor',
    description: '500HP track tractor with 20% better fuel efficiency. Revolutionary design for large-scale operations.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format&fit=crop',
    category: 'New Equipment',
    tags: ['Tractors', 'High-Power', 'Fuel Efficient'],
    price: 'Starting at $450K',
    date: '2 days ago',
  },
  {
    id: 2,
    type: 'event',
    title: 'Miller Ag Demo Day',
    description: 'Test drive the latest John Deere equipment. Food, prizes, and exclusive discounts for attendees.',
    location: 'Des Moines, IA',
    date: 'March 15, 2025',
    time: '9:00 AM - 4:00 PM',
    dealer: 'Miller Ag Equipment',
    attendees: '150+ registered',
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    type: 'news',
    title: 'No-Till Farming Revolution',
    description: '40% of Midwest farms adopt no-till methods. Average fuel savings of $18K/year reported.',
    category: 'Industry Trends',
    tags: ['Sustainability', 'Cost Savings'],
    date: '1 week ago',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    type: 'product',
    title: 'Case IH Precision Planting 20|20',
    description: 'Real-time monitoring with auto-adjust row spacing and yield prediction. Retrofit compatible.',
    image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=800&auto=format&fit=crop',
    category: 'Precision Ag',
    tags: ['Technology', 'Planting'],
    price: '$35K',
    date: '3 days ago',
  },
  {
    id: 5,
    type: 'event',
    title: 'Precision Ag Technology Showcase',
    description: 'Learn about GPS guidance, variable rate tech, and drone mapping. Expert speakers and hands-on demos.',
    location: 'Cedar Rapids, IA',
    date: 'March 22, 2025',
    time: '8:00 AM - 5:00 PM',
    dealer: 'Iowa Precision Ag',
    attendees: '200+ registered',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&auto=format&fit=crop',
  },
  {
    id: 6,
    type: 'deal',
    title: 'Equipment Financing @ 4.5% APR',
    description: 'Limited time offer on all new equipment purchases. Save thousands in interest over the loan term.',
    category: 'Financing',
    tags: ['Finance', 'Limited Time'],
    date: 'This week',
    image: 'https://images.unsplash.com/photo-1554224311-beee0c59a403?w=800&auto=format&fit=crop',
  },
  {
    id: 7,
    type: 'product',
    title: 'Trimble Autopilot System',
    description: 'Sub-inch accuracy GPS guidance. Compatible with most tractors and combines. Reduces overlap by 95%.',
    image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=800&auto=format&fit=crop',
    category: 'Precision Ag',
    tags: ['GPS', 'Technology'],
    price: '$8,500',
    date: '5 days ago',
  },
  {
    id: 8,
    type: 'news',
    title: 'Used Equipment Market Softening',
    description: 'Trade-in values down 8% - great time to upgrade. Dealers offering competitive pricing.',
    category: 'Market Update',
    tags: ['Used Equipment', 'Market Trends'],
    date: '4 days ago',
    image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=800&auto=format&fit=crop',
  },
  {
    id: 9,
    type: 'event',
    title: 'Spring Planting Prep Workshop',
    description: 'Maintenance tips, seed selection guidance, and equipment optimization strategies from experts.',
    location: 'Ames, IA',
    date: 'March 8, 2025',
    time: '1:00 PM - 6:00 PM',
    dealer: 'Farm Bureau Center',
    attendees: '75+ registered',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=800&auto=format&fit=crop',
  },
  {
    id: 10,
    type: 'product',
    title: 'New Holland T9 Series',
    description: 'Ultimate power and performance. SmartTrax system for superior traction in all conditions.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format&fit=crop',
    category: 'New Equipment',
    tags: ['Tractors', 'High-Power'],
    price: 'Contact Dealer',
    date: '1 week ago',
  },
  {
    id: 11,
    type: 'product',
    title: 'DJI Agras T40 Agriculture Drone',
    description: 'Advanced spraying drone with 40kg payload. Covers 15 acres per hour with precision.',
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&auto=format&fit=crop',
    category: 'Technology',
    tags: ['Drones', 'Precision Ag'],
    price: '$18,500',
    date: '1 day ago',
  },
  {
    id: 12,
    type: 'event',
    title: 'Midwest Farm Progress Show',
    description: 'The largest outdoor farm show. 600+ exhibitors, live field demonstrations, and networking.',
    location: 'Decatur, IL',
    date: 'August 27-29, 2025',
    time: '8:00 AM - 5:00 PM',
    dealer: 'Farm Progress',
    attendees: '500+ registered',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&auto=format&fit=crop',
  },
  {
    id: 13,
    type: 'news',
    title: 'AI-Powered Harvest Prediction',
    description: 'New satellite tech predicts yield within 5% accuracy. Available for corn, soy, and wheat.',
    category: 'Technology',
    tags: ['AI', 'Analytics'],
    date: '3 days ago',
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&auto=format&fit=crop',
  },
  {
    id: 14,
    type: 'product',
    title: 'Claas Lexion 8900 Combine',
    description: 'World\'s largest combine. 790HP, 18,000 bushel/hour capacity. Built for mega farms.',
    image: 'https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a?w=800&auto=format&fit=crop',
    category: 'New Equipment',
    tags: ['Combines', 'High-Power'],
    price: '$750,000',
    date: '4 days ago',
  },
  {
    id: 15,
    type: 'deal',
    title: 'Trade-In Bonus Event',
    description: 'Extra $15K trade-in value on select models. Plus 0% financing for 48 months.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&auto=format&fit=crop',
    category: 'Financing',
    tags: ['Trade-In', 'Limited Time'],
    date: '2 days ago',
  },
  {
    id: 16,
    type: 'product',
    title: 'Climate FieldView Pro',
    description: 'Digital farming platform. Real-time field monitoring, variable rate prescriptions, and analytics.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&auto=format&fit=crop',
    category: 'Software',
    tags: ['Analytics', 'Precision Ag'],
    price: '$2,500/year',
    date: '6 days ago',
  },
  {
    id: 17,
    type: 'event',
    title: 'Soil Health Workshop',
    description: 'Learn regenerative agriculture practices. Cover crops, soil testing, and carbon credits.',
    location: 'Sioux Falls, SD',
    date: 'April 10, 2025',
    time: '9:00 AM - 3:00 PM',
    dealer: 'Soil Health Institute',
    attendees: '100+ registered',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&auto=format&fit=crop',
  },
  {
    id: 18,
    type: 'news',
    title: 'Electric Tractors Gain Traction',
    description: 'Major brands announce electric models. 40% lower operating costs, zero emissions.',
    category: 'Industry Trends',
    tags: ['Electric', 'Sustainability'],
    date: '1 week ago',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format&fit=crop',
  },
  {
    id: 19,
    type: 'product',
    title: 'Kinze 4900 Planter',
    description: '16-row planter with SmartRate technology. Individual row control and seed monitoring.',
    image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=800&auto=format&fit=crop',
    category: 'New Equipment',
    tags: ['Planters', 'Technology'],
    price: '$125,000',
    date: '5 days ago',
  },
  {
    id: 20,
    type: 'event',
    title: 'Grain Marketing Summit',
    description: 'Expert market analysis and trading strategies. Network with grain buyers and analysts.',
    location: 'Kansas City, MO',
    date: 'May 5, 2025',
    time: '8:00 AM - 6:00 PM',
    dealer: 'Ag Market Network',
    attendees: '250+ registered',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&auto=format&fit=crop',
  },
];

export default function DiscoverPage() {
  const { profile } = useFarmProfile();

  return (
    <div className="relative flex flex-col h-screen w-full overflow-hidden bg-background">
      {/* Header */}
      <div className="border-b p-6">
        <div className="flex items-center gap-4 mb-4">
          <SidebarTrigger />
          <div className="flex-1">
            <h1 className="text-2xl font-semibold tracking-tight">Discover</h1>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-3 overflow-x-auto pb-1">
          <Button variant="ghost" size="sm" className="rounded-full bg-primary/10 text-primary hover:bg-primary/20">
            For You
          </Button>
          <Button variant="ghost" size="sm" className="rounded-full">
            New Equipment
          </Button>
          <Button variant="ghost" size="sm" className="rounded-full">
            Events
          </Button>
          <Button variant="ghost" size="sm" className="rounded-full">
            Industry News
          </Button>
          <Button variant="ghost" size="sm" className="rounded-full">
            Deals & Offers
          </Button>
        </div>
      </div>

      {/* News Feed Layout */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="space-y-6">
            {/* Featured Story - Large */}
            <Link href="/discover/john-deere-9rx">
              <article className="group cursor-pointer">
                <div className="flex gap-6 items-start">
                  <div className="flex-1 space-y-3">
                    <h2 className="text-4xl font-normal leading-tight group-hover:underline decoration-1 underline-offset-2">
                      John Deere 9RX Series Tractor
                    </h2>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>Published 2 days ago</span>
                  </div>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    500HP track tractor with 20% better fuel efficiency. Revolutionary design for large-scale operations.
                  </p>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="rounded-full">New Equipment</Badge>
                    <span className="text-sm font-medium">Starting at $450K</span>
                  </div>
                </div>
                <div className="w-96 h-60 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format&fit=crop"
                    alt="John Deere Tractor"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </article>
            </Link>

            {/* Three Column Grid */}
            <div className="grid grid-cols-3 gap-5 pt-6 border-t">
              <article className="group cursor-pointer space-y-3">
                <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                  <img
                    src="https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&auto=format&fit=crop"
                    alt="Demo Day"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-normal leading-snug group-hover:underline decoration-1 underline-offset-2">
                    Miller Ag Demo Day
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    Test drive the latest John Deere equipment. Food, prizes, and exclusive discounts for attendees.
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>Des Moines, IA</span>
                  </div>
                </div>
              </article>

              <article className="group cursor-pointer space-y-3">
                <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                  <img
                    src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&auto=format&fit=crop"
                    alt="No-Till Farming"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-normal leading-snug group-hover:underline decoration-1 underline-offset-2">
                    No-Till Farming Revolution
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    40% of Midwest farms adopt no-till methods. Average fuel savings of $18K/year reported.
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>1 week ago</span>
                  </div>
                </div>
              </article>

              <article className="group cursor-pointer space-y-3">
                <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                  <img
                    src="https://images.unsplash.com/photo-1589923188900-85dae523342b?w=800&auto=format&fit=crop"
                    alt="Precision Planting"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-normal leading-snug group-hover:underline decoration-1 underline-offset-2">
                    Case IH Precision Planting 20|20
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    Real-time monitoring with auto-adjust row spacing and yield prediction. Retrofit compatible.
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <DollarSign className="h-3 w-3" />
                    <span>$35K</span>
                  </div>
                </div>
              </article>
            </div>

            {/* Two Column Section */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t">
              <article className="group cursor-pointer">
                <div className="flex gap-4 items-start">
                  <div className="flex-1 space-y-2">
                    <h3 className="text-2xl font-normal leading-tight group-hover:underline decoration-1 underline-offset-2">
                      {DISCOVER_ITEMS[4].title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>Published {DISCOVER_ITEMS[4].date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {DISCOVER_ITEMS[4].description}
                    </p>
                  </div>
                  <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={DISCOVER_ITEMS[4].image}
                      alt={DISCOVER_ITEMS[4].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </article>

              <article className="group cursor-pointer">
                <div className="flex gap-4 items-start">
                  <div className="flex-1 space-y-2">
                    <h3 className="text-2xl font-normal leading-tight group-hover:underline decoration-1 underline-offset-2">
                      {DISCOVER_ITEMS[5].title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>Published {DISCOVER_ITEMS[5].date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {DISCOVER_ITEMS[5].description}
                    </p>
                  </div>
                  <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={DISCOVER_ITEMS[5].image}
                      alt={DISCOVER_ITEMS[5].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </article>
            </div>

            {/* Full Width Story */}
            <article className="group cursor-pointer border-t pt-6">
              <div className="space-y-4">
                <div className="aspect-[21/9] rounded-lg overflow-hidden">
                  <img
                    src={DISCOVER_ITEMS[6].image}
                    alt={DISCOVER_ITEMS[6].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl font-normal leading-tight group-hover:underline decoration-1 underline-offset-2">
                    {DISCOVER_ITEMS[6].title}
                  </h3>
                  <p className="text-base text-muted-foreground">
                    {DISCOVER_ITEMS[6].description}
                  </p>
                  <div className="flex items-center gap-3">
                    {DISCOVER_ITEMS[6].tags?.map((tag, i) => (
                      <Badge key={i} variant="outline" className="text-xs rounded-full">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* Standard List Items */}
            {DISCOVER_ITEMS.slice(7, 12).map((item, idx) => (
              <article key={item.id} className="group cursor-pointer border-t pt-6">
                <div className="flex gap-6 items-start">
                  <div className="w-48 h-32 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="text-xl font-normal leading-tight group-hover:underline decoration-1 underline-offset-2">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>Published {item.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-2">
                      {item.tags?.map((tag, i) => (
                        <Badge key={i} variant="outline" className="text-xs rounded-full">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* Grid Section - Remaining Items */}
            <div className="border-t pt-8 mt-2">
              <h2 className="text-2xl font-semibold mb-6">More From The Industry</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {DISCOVER_ITEMS.slice(12).map((item) => (
                  <article key={item.id} className="group cursor-pointer space-y-3">
                    {/* Image */}
                    <div className="relative overflow-hidden rounded-lg aspect-[4/3]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Type Badge */}
                      {item.type === 'product' && (
                        <Badge className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm">
                          <Sparkles className="h-3 w-3 mr-1" />
                          New
                        </Badge>
                      )}
                      {item.type === 'event' && (
                        <Badge className="absolute top-3 right-3 bg-blue-500/90 backdrop-blur-sm">
                          <Calendar className="h-3 w-3 mr-1" />
                          Event
                        </Badge>
                      )}
                      {item.type === 'deal' && (
                        <Badge className="absolute top-3 right-3 bg-orange-500/90 backdrop-blur-sm">
                          <DollarSign className="h-3 w-3 mr-1" />
                          Deal
                        </Badge>
                      )}
                      {item.type === 'news' && (
                        <Badge className="absolute top-3 right-3 bg-emerald-500/90 backdrop-blur-sm">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          News
                        </Badge>
                      )}
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="font-semibold text-base leading-snug group-hover:underline decoration-1 underline-offset-2">
                        {item.title}
                      </h3>

                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.description}
                      </p>

                      {/* Metadata Row */}
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        {item.type === 'event' && (
                          <div className="flex items-center gap-1.5">
                            <MapPin className="h-3 w-3" />
                            <span>{item.location}</span>
                          </div>
                        )}
                        {item.type === 'product' && item.price && (
                          <span className="font-semibold text-sm">{item.price}</span>
                        )}
                        {item.type === 'news' && (
                          <span>{item.date}</span>
                        )}
                        {item.type === 'deal' && (
                          <span className="font-semibold">{item.date}</span>
                        )}
                      </div>

                      {/* Tags */}
                      {item.tags && item.tags.length > 0 && (
                        <div className="flex gap-1.5 flex-wrap">
                          {item.tags.slice(0, 2).map((tag, i) => (
                            <Badge key={i} variant="outline" className="text-xs rounded-full">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
