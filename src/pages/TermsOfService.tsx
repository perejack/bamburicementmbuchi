import Header from "@/components/Header";
import Footer from "@/components/Footer";

const TermsOfService = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Terms of Service</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-6">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Agreement to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing and using Simba Cement's website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this site.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Products and Services</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Simba Cement provides high-quality cement and construction materials. We strive to ensure:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Accurate product descriptions and specifications</li>
                <li>Competitive pricing and transparent billing</li>
                <li>Timely delivery within agreed schedules</li>
                <li>Quality assurance on all products</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Orders and Payment</h2>
              <p className="text-muted-foreground leading-relaxed">
                All orders are subject to acceptance and availability. Prices are quoted in Kenyan Shillings (KSh) and are subject to change without notice. Payment terms will be communicated at the time of order confirmation.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Delivery</h2>
              <p className="text-muted-foreground leading-relaxed">
                We offer free delivery across Kenya. Delivery times may vary based on location and product availability. We will make reasonable efforts to deliver within the estimated timeframe.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Product Quality</h2>
              <p className="text-muted-foreground leading-relaxed">
                All Simba Cement products meet international quality standards and certifications. If you receive a defective product, please contact us immediately for resolution.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                Simba Cement shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our products or services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about these Terms of Service, please contact us:
              </p>
              <div className="mt-4 text-muted-foreground">
                <p>Phone: +254101658787</p>
                <p>Email: info@simbacement.co.ke</p>
                <p>Location: Nairobi, Kenya</p>
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TermsOfService;
