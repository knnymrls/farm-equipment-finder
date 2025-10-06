'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProductCard } from '@/components/ProductCard';
import { TCOCard } from '@/components/TCOCard';
import { SuggestionChips } from '@/components/SuggestionChips';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Send, Sparkles } from 'lucide-react';
import { useFarmProfile } from '@/contexts/FarmProfileContext';
import ReactMarkdown from 'react-markdown';

interface Product {
  product_name: string;
  brand: string;
  price: string;
  year: string;
  condition: string;
  hours: string;
  description: string;
  dealer_name: string;
  dealer_phone: string;
  dealer_email: string;
  dealer_location: string;
}

interface TCOData {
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

interface Message {
  role: 'user' | 'assistant';
  content: string;
  products?: Product[];
  tcoData?: TCOData;
  suggestions?: string[];
}

export default function Home() {
  const { profileId, profile, isLoading: profileLoading } = useFarmProfile();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load profile and set welcome message
  useEffect(() => {
    if (profileLoading) return;

    // Check if returning from onboarding
    const urlParams = new URLSearchParams(window.location.search);
    const isWelcome = urlParams.get('welcome') === 'true';

    if (isWelcome && profileId) {
      const farmSuggestions = profile ? [
        `What equipment would benefit my ${profile.acreage}-acre ${profile.primaryCrops.join('/')} operation?`,
        `Calculate TCO for a new tractor with my budget`,
        `Should I upgrade my current equipment or keep maintaining it?`
      ] : [
        'Show me equipment for my farm',
        'Calculate total cost of ownership',
        'Compare new vs used options'
      ];

      setMessages([
        {
          role: 'assistant',
          content: `Welcome! Your farm profile is all set up. I'm **FarmAssist AI**, your personalized farm advisor.\n\nI can help you with:\n• Equipment recommendations for your operation\n• Total cost of ownership calculations\n• Maintenance planning and cost optimization\n• Industry insights relevant to your farm\n\nWhat would you like to explore first?`,
          suggestions: farmSuggestions
        }
      ]);
      // Clean URL
      window.history.replaceState({}, '', '/');
    } else if (profileId) {
      const returnSuggestions = profile ? [
        `Find equipment for ${profile.primaryCrops.join('/')} farming`,
        `What's the ROI on upgrading my tractor?`,
        `Show me maintenance cost breakdowns`
      ] : [
        'Show me equipment options',
        'Calculate equipment costs',
        'Help me compare models'
      ];

      setMessages([
        {
          role: 'assistant',
          content: "Welcome back! How can I help you today?",
          suggestions: returnSuggestions
        }
      ]);
    } else {
      // No profile - show onboarding prompt
      window.location.href = '/onboarding';
    }
  }, [profileId, profileLoading]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Add empty assistant message for streaming
    const assistantMessageIndex = messages.length + 1;
    setMessages(prev => [...prev, {
      role: 'assistant',
      content: ''
    }]);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      // Include farm profile in header if available (base64 encoded to handle special characters)
      if (profile) {
        headers['x-farm-profile'] = btoa(encodeURIComponent(JSON.stringify(profile)));
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          messages: [...messages, userMessage],
          profileId: profileId
        }),
      });

      if (!response.body) throw new Error('No response body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));

              if (data.done) {
                // Final message with structured data
                setMessages(prev => {
                  const newMessages = [...prev];
                  newMessages[assistantMessageIndex] = {
                    role: 'assistant',
                    content: data.message,
                    products: data.products || undefined,
                    tcoData: data.tcoData || undefined,
                    suggestions: data.suggestions || undefined
                  };
                  return newMessages;
                });
              } else if (data.content) {
                // Stream content chunk
                accumulatedContent += data.content;
                setMessages(prev => {
                  const newMessages = [...prev];
                  newMessages[assistantMessageIndex] = {
                    role: 'assistant',
                    content: accumulatedContent
                  };
                  return newMessages;
                });
              }
            } catch (e) {
              console.error('Failed to parse SSE data:', e);
            }
          }
        }
      }
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[assistantMessageIndex] = {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.'
        };
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex flex-col h-screen w-full overflow-hidden">
      {/* Header with Sidebar Trigger */}
      <div className="border-b p-4 flex items-center gap-3">
        <SidebarTrigger />
        <div className="flex-1">
          <h1 className="text-lg font-semibold">Ask AI</h1>
          {profile && (
            <p className="text-xs text-muted-foreground">
              Context: {profile.farmName} • {profile.acreage} acres • {profile.primaryCrops.join(', ')}
            </p>
          )}
        </div>
      </div>

      {/* Messages - Scrollable area */}
      <div className="flex-1 overflow-y-auto p-8 pb-32">
        <div className="space-y-8 max-w-3xl mx-auto">
          {messages.map((message, index) => (
            <div key={index} className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {message.role === 'user' ? 'You' : 'AI Assistant'}
                </p>
                <div className="prose prose-sm dark:prose-invert max-w-none text-sm leading-relaxed">
                  <ReactMarkdown
                    components={{
                      p: ({node, ...props}) => <p className="mb-3" {...props} />,
                      ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-3 space-y-1" {...props} />,
                      ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-3 space-y-1" {...props} />,
                      strong: ({node, ...props}) => <strong className="font-semibold text-foreground" {...props} />,
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>
              </div>

              {/* TCO Card */}
              {message.tcoData && (
                <TCOCard data={message.tcoData} />
              )}

              {/* Product Cards */}
              {message.products && message.products.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {message.products.map((product, pIndex) => (
                    <ProductCard key={pIndex} product={product} />
                  ))}
                </div>
              )}

              {/* Suggestions */}
              {message.suggestions && message.suggestions.length > 0 && (
                <SuggestionChips
                  suggestions={message.suggestions}
                  onSelect={(suggestion) => setInput(suggestion)}
                />
              )}
            </div>
          ))}
          {isLoading && (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">AI Assistant</p>
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input - Absolutely positioned at bottom */}
      <div className="absolute bottom-0 left-0 right-0 border-t bg-background/95 backdrop-blur-sm p-6">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="flex space-x-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe what you're looking for..."
              disabled={isLoading}
              className="flex-1 h-11"
            />
            <Button type="submit" disabled={isLoading || !input.trim()} size="icon" className="h-11 w-11">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
