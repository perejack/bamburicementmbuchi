import { Award, Users, Target, Zap } from "lucide-react";
import aboutImage from "@/assets/about-quality.jpg";

const AboutUs = () => {
  const values = [
    {
      icon: Award,
      title: "Superior Craftsmanship",
      description: "Globally validated offerings that surpass rigorous benchmarks"
    },
    {
      icon: Users,
      title: "Client-Centric Approach",
      description: "Committed assistance and care for each undertaking"
    },
    {
      icon: Target,
      title: "Forward-Thinking",
      description: "Advanced methodologies in binding material fabrication"
    },
    {
      icon: Zap,
      title: "Dependability",
      description: "Unwavering excellence you can count on"
    }
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Discover Simba Cement
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              An offering from National Cement Company, Simba Cement takes pride in its 
              local heritage and strives to deliver exceptional binding materials throughout 
              the region.
            </p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Through implementation of state-of-the-art innovations, we maintain our 
              competitive edge and establish elevated global benchmarks 
              in our offerings for generations ahead.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-up lg:animate-slide-in">
            <div className="relative rounded-2xl overflow-hidden shadow-large">
              <img
                src={aboutImage}
                alt="Simba Cement Quality Control"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 gradient-overlay opacity-20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
