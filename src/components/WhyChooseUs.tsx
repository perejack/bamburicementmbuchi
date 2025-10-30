import { Award, Package, Headphones, Star, Zap, CheckCircle } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Award,
      title: "International Quality Assurance",
      description: "Our products meet rigorous global testing protocols and carry multiple industry certifications"
    },
    {
      icon: Package,
      title: "Nationwide Free Shipping",
      description: "We cover all transportation costs to any location within Kenya - no hidden fees"
    },
    {
      icon: Headphones,
      title: "Expert Technical Support",
      description: "Access our team of construction specialists for project guidance and material recommendations"
    },
    {
      icon: Star,
      title: "Industry Leadership Since 2008",
      description: "Over 15 years of innovation and excellence in manufacturing premium construction materials"
    },
    {
      icon: Zap,
      title: "Reliable Fast Delivery",
      description: "Efficient logistics network ensures your materials arrive on schedule, every time"
    },
    {
      icon: CheckCircle,
      title: "Contractor's First Choice",
      description: "Thousands of builders and engineers trust us for their most critical projects"
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-gradient-to-br from-primary/5 via-background to-secondary/5 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-fade-up">
          <div className="inline-block mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text text-sm font-bold uppercase tracking-wider">
              Our Commitment
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Why Builders Choose Simba Cement
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience unmatched quality, service, and reliability that sets the standard in Kenya's construction industry
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Number Badge */}
              <div className="mb-6">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary text-white font-bold text-xl group-hover:scale-110 transition-transform duration-300">
                  {index + 1}
                </span>
              </div>
              
              {/* Content */}
              <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {reason.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed text-lg">
                {reason.description}
              </p>
              
              {/* Decorative Line */}
              <div className="mt-4 h-1 w-16 bg-gradient-to-r from-primary to-secondary rounded-full group-hover:w-24 transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
