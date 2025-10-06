import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Phone, Mail, MapPin, DollarSign, Calendar, Gauge } from 'lucide-react';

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

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">{product.product_name}</CardTitle>
        <CardDescription>{product.brand}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Product Details with Icons */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="flex items-center gap-1">
            <DollarSign className="h-3 w-3" />
            ${product.price}
          </Badge>
          <Badge variant="outline" className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {product.year}
          </Badge>
          <Badge variant="outline" className="flex items-center gap-1">
            <Gauge className="h-3 w-3" />
            {product.hours} hrs
          </Badge>
          <Badge variant="outline">{product.condition}</Badge>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="flex-col items-start gap-2 border-t pt-4">
        <p className="font-medium text-sm">{product.dealer_name}</p>
        <div className="space-y-1.5 w-full">
          <a
            href={`tel:${product.dealer_phone}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{product.dealer_phone}</span>
          </a>
          <a
            href={`mailto:${product.dealer_email}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            <span className="truncate">{product.dealer_email}</span>
          </a>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            <span>{product.dealer_location}</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
