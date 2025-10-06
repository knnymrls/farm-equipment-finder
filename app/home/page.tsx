'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sparkles, TrendingUp, Clock, DollarSign } from 'lucide-react';
import Link from 'next/link';

const quickSearches = [
  "Tractors under 100 hours",
  "John Deere combines",
  "Used planters 2020 or newer",
  "Hay balers in good condition",
];

const recentSearches = [
  { query: "Used tractors", count: 45, trend: "up" },
  { query: "John Deere equipment", count: 38, trend: "up" },
  { query: "Combines under 500 hours", count: 22, trend: "down" },
  { query: "Planting equipment", count: 19, trend: "up" },
];

const priceRanges = [
  { label: "Under $25k", count: 156 },
  { label: "$25k - $50k", count: 243 },
  { label: "$50k - $100k", count: 187 },
  { label: "$100k+", count: 94 },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleQuickSearch = (query: string) => {
    window.location.href = `/?q=${encodeURIComponent(query)}`;
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      window.location.href = `/?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <div className="relative flex flex-col h-screen w-full overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-8 py-12">
          {/* Search Section */}
          <div className="mb-12">
            <h1 className="text-3xl font-bold mb-2">Find Farm Equipment</h1>
            <p className="text-muted-foreground mb-6">
              Search our inventory or ask our AI assistant for recommendations
            </p>

            <div className="flex gap-3">
              <Input
                placeholder="e.g., 'Used John Deere tractor under 200 hours'"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="flex-1"
              />
              <Button onClick={handleSearch}>Search</Button>
              <Button asChild variant="outline">
                <Link href="/">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Ask AI
                </Link>
              </Button>
            </div>
          </div>

          {/* Quick Searches */}
          <div className="mb-12">
            <h2 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">
              Quick Searches
            </h2>
            <div className="flex flex-wrap gap-2">
              {quickSearches.map((search, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="cursor-pointer hover:bg-secondary/80"
                  onClick={() => handleQuickSearch(search)}
                >
                  {search}
                </Badge>
              ))}
            </div>
          </div>

          {/* Popular Searches */}
          <div className="mb-12">
            <h2 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wide flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Trending Searches
            </h2>
            <div className="space-y-3">
              {recentSearches.map((search, index) => (
                <Card
                  key={index}
                  className="cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => handleQuickSearch(search.query)}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{search.query}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{search.count} items</Badge>
                      <TrendingUp
                        className={`h-4 w-4 ${
                          search.trend === 'up' ? 'text-green-500' : 'text-red-500'
                        }`}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Price Ranges */}
          <div>
            <h2 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wide flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Browse by Price
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {priceRanges.map((range, index) => (
                <Card
                  key={index}
                  className="cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => handleQuickSearch(`Equipment ${range.label}`)}
                >
                  <CardContent className="p-4">
                    <div className="font-semibold mb-1">{range.label}</div>
                    <div className="text-sm text-muted-foreground">
                      {range.count} listings
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
