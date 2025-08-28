import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Link } from "wouter";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    description: string;
    icon: string;
    features: string[];
    gradient: string;
    buttonColor: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="hover-lift h-full">
      <CardContent className="p-8 h-full flex flex-col">
        <div className={`w-16 h-16 ${product.gradient} rounded-xl flex items-center justify-center mb-6`}>
          <i className={`${product.icon} text-2xl text-white`}></i>
        </div>
        <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
        <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
          {product.description}
        </p>
        <ul className="space-y-2 mb-8">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm">
              <Check className="text-accent mr-3 h-4 w-4" />
              {feature}
            </li>
          ))}
        </ul>
        <Link href={`/products/${product.id}`}>
          <Button 
            className={`w-full ${product.buttonColor}`}
            data-testid={`button-learn-more-${product.id}`}
          >
            Learn More
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
