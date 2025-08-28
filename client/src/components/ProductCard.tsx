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
    <div className="floating-card h-full p-8 flex flex-col group">
      <div className={`w-20 h-20 ${product.gradient} rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
        <i className={`${product.icon} text-3xl text-white drop-shadow-lg`}></i>
      </div>
      <h3 className="text-3xl font-bold mb-6">{product.name}</h3>
      <p className="text-muted-foreground mb-8 leading-relaxed flex-grow text-lg">
        {product.description}
      </p>
      <ul className="space-y-3 mb-10">
        {product.features.map((feature, index) => (
          <li key={index} className="flex items-start text-sm">
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5">
              <Check className="text-green-600 h-3 w-3" />
            </div>
            <span className="text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>
      <Link href={`/products/${product.id}`}>
        <Button 
          className="w-full premium-button py-4 text-base font-semibold"
          data-testid={`button-learn-more-${product.id}`}
        >
          Learn More
        </Button>
      </Link>
    </div>
  );
}
