import { Download, Languages, BarChart3, Smartphone } from "lucide-react";
import solutionMockup from "@/assets/solution-mockup.jpg";

const SolutionSection = () => {
  return (
    <section id="solution" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Our{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Solution
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 font-body">
              We've developed an innovative offline-first platform that brings
              quality education to rural students, regardless of internet
              connectivity or device limitations.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center">
                    <Download className="text-primary" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-1">
                    Offline-First Design
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Download lessons once and access them anytime, anywhere
                    without internet.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-secondary-light flex items-center justify-center">
                    <Languages className="text-secondary" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-1">
                    Local Language Support
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Content available in Hindi, Punjabi, and English for better
                    understanding.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                    <Smartphone className="text-accent" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-1">
                    Works on Any Device
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Optimized for low-end smartphones, tablets, and basic
                    computers.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-success/20 flex items-center justify-center">
                    <BarChart3 className="text-success" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-1">
                    Progress Tracking
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Teachers can monitor student progress even without internet
                    connectivity.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="bg-gradient-card rounded-xl p-4 shadow-xl">
                <img
                  src={solutionMockup}
                  alt="Digital Learning Platform Interface showing offline mode, local language support, and interactive lessons"
                  className="w-full h-auto rounded-lg object-cover"
                />
              </div>
              {/* 🌟 Updated Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-primary text-primary-foreground rounded-full px-4 py-2 shadow-lg animate-float">
                <span className="text-sm font-semibold">
                  Empowering Rural Education
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
