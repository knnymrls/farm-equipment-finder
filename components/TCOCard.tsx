import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, TrendingDown, TrendingUp } from 'lucide-react';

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

interface TCOCardProps {
  data: TCOData;
}

function formatCurrency(amount: number): string {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(1)}M`;
  } else if (amount >= 1000) {
    return `$${(amount / 1000).toFixed(0)}K`;
  }
  return `$${amount.toLocaleString()}`;
}

export function TCOCard({ data }: TCOCardProps) {
  return (
    <Card className="overflow-hidden border">
      {/* Header */}
      <div className="bg-muted/30 border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg">{data.equipmentName}</h3>
            <p className="text-sm text-muted-foreground">10-Year Total Cost of Ownership</p>
          </div>
          {data.comparison && (
            <Badge className="bg-green-500">
              <TrendingDown className="h-3 w-3 mr-1" />
              Save {formatCurrency(data.comparison.savings)}
            </Badge>
          )}
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="p-6 space-y-3">
        <div className="flex items-center justify-between py-2 border-b">
          <span className="text-sm text-muted-foreground">Purchase Price</span>
          <span className="font-semibold">{formatCurrency(data.purchasePrice)}</span>
        </div>

        <div className="flex items-center justify-between py-2 border-b">
          <span className="text-sm text-muted-foreground">Financing (7 years)</span>
          <span className="font-semibold">+{formatCurrency(data.financing)}</span>
        </div>

        <div className="flex items-center justify-between py-2 border-b">
          <span className="text-sm text-muted-foreground">Fuel (10 years)</span>
          <span className="font-semibold">+{formatCurrency(data.fuelCost)}</span>
        </div>

        <div className="flex items-center justify-between py-2 border-b">
          <span className="text-sm text-muted-foreground">Maintenance (10 years)</span>
          <span className="font-semibold">+{formatCurrency(data.maintenance)}</span>
        </div>

        <div className="flex items-center justify-between py-2 border-b text-green-600 dark:text-green-400">
          <span className="text-sm">Resale Value (est.)</span>
          <span className="font-semibold">-{formatCurrency(data.resaleValue)}</span>
        </div>

        {/* Total */}
        <div className="flex items-center justify-between pt-4 mt-2 border-t-2">
          <span className="font-semibold">Total Cost</span>
          <span className="text-2xl font-bold">{formatCurrency(data.totalCost)}</span>
        </div>

        <div className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-3">
          <span className="text-sm text-muted-foreground">Cost per year</span>
          <span className="font-semibold">{formatCurrency(data.costPerYear)}</span>
        </div>

        {data.paybackPeriod && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span>Payback period: <strong>{data.paybackPeriod} years</strong></span>
          </div>
        )}

        {data.comparison && (
          <div className="pt-4 mt-4 border-t">
            <p className="text-sm text-muted-foreground">
              vs {data.comparison.competitorName}: <strong className="text-green-600">Save {formatCurrency(data.comparison.savings)}</strong> over 10 years
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
