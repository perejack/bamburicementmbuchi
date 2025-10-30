import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useEffect } from "react";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Item unavailable</h1>
          <Button onClick={() => navigate("/")}>Back to Homepage</Button>
        </div>
      </div>
    );
  }

  const whatsappNumber = "+254101658787";
  const priceText = product.price > 0 ? `(KSh ${product.price.toLocaleString()})` : "";
  const message = `Hi there! I'd like to purchase ${product.name} ${priceText}`;
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;

  return (
    <>
      <Header />
      <WhatsAppButton />
      
      <main className="min-h-screen pt-24 pb-16">
        <div className="container mx-auto px-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="mb-8 group"
            >
              <ArrowLeft className="mr-2 transition-transform duration-300 group-hover:-translate-x-1" />
              Return to Catalog
            </Button>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Product Image */}
            <div className="animate-fade-up">
              <div className="relative rounded-2xl overflow-hidden bg-muted shadow-large">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="animate-fade-up lg:animate-slide-in">
              <div className="inline-block bg-secondary/10 text-secondary px-4 py-2 rounded-full font-semibold mb-4">
                Elite Standard
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-2 mb-6">
                {product.price > 0 ? (
                  <>
                    <span className="text-5xl font-bold text-primary">
                      KSh {product.price.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground">each</span>
                  </>
                ) : (
                  <span className="text-4xl font-bold text-primary">
                    Contact for Pricing
                  </span>
                )}
              </div>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                {product.fullDescription}
              </p>

              {/* Features */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">Main Attributes</h2>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li 
                      key={index} 
                      className="flex items-start gap-3 text-foreground animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="bg-secondary/10 p-1 rounded-full mt-0.5">
                        <Check className="w-5 h-5 text-secondary" />
                      </div>
                      <span className="text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button 
                    size="lg"
                    className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white text-lg py-6 shadow-glow group"
                  >
                    Purchase on WhatsApp
                    <svg className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </Button>
                </a>

                <a href={`tel:${whatsappNumber}`}>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg py-6 group"
                  >
                    <Phone className="mr-2 transition-transform duration-300 group-hover:rotate-12" />
                    Phone to Purchase
                  </Button>
                </a>
              </div>

              {/* Contact Info */}
              <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground">
                  Require support? Reach us at{" "}
                  <a href={`tel:${whatsappNumber}`} className="text-primary font-semibold hover:underline">
                    {whatsappNumber}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Related Products Section */}
          <div className="mt-24">
            <h2 className="text-3xl font-bold text-foreground mb-8">Additional Items</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products
                .filter((p) => p.id !== product.id)
                .map((relatedProduct, index) => (
                  <div
                    key={relatedProduct.id}
                    onClick={() => navigate(`/product/${relatedProduct.id}`)}
                    className="group cursor-pointer bg-card border border-border rounded-xl overflow-hidden hover:shadow-large transition-all duration-500 hover:-translate-y-2 animate-fade-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative h-48 bg-muted overflow-hidden">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-secondary font-bold text-xl mt-2">
                        {relatedProduct.price > 0 ? `KSh ${relatedProduct.price.toLocaleString()}` : "Contact for Pricing"}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ProductDetails;
