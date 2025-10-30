import { ArrowRight, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="group relative">
      {/* Blue Border Effect */}
      <div className="absolute -inset-0.5 bg-primary rounded-2xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-500"></div>
      
      <Card className="relative overflow-hidden border-2 border-border hover:border-transparent transition-all duration-500 bg-card rounded-2xl">
        {/* Image Section */}
        <div className="relative overflow-hidden h-72">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          
          {/* Price Badge */}
          <div className="absolute bottom-4 left-4 bg-primary text-white px-5 py-2.5 rounded-xl font-bold text-xl shadow-lg backdrop-blur-sm">
            {product.price > 0 ? `KSh ${product.price.toLocaleString()}` : "Contact Us"}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6">
          <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-all duration-300">
            {product.name}
          </h3>
          
          <p className="text-muted-foreground mb-5 line-clamp-2 text-base">
            {product.description}
          </p>

          {/* Features List */}
          <ul className="space-y-2.5 mb-6">
            {product.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm text-foreground">
                <div className="mt-0.5 flex-shrink-0">
                  <Check className="w-5 h-5 text-primary" strokeWidth={3} />
                </div>
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <Link to={`/product/${product.id}`}>
            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-white group/btn shadow-lg hover:shadow-xl transition-all duration-300"
              size="lg"
            >
              <span className="font-semibold">View Details</span>
              <ArrowRight className="ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" strokeWidth={2.5} />
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default ProductCard;
