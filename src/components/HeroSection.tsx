import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroIllustration from "@/assets/hero-illustration.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero"></div>
      <div className="container mx-auto px-4 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center md:text-left animate-fade-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
              Bridging the{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Digital Education Gap
              </span>{" "}
              in Rural Schools
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 font-body">
              Empowering rural students in Nabha with offline-first education technology, 
              interactive lessons in local languages, and tools designed for low-connectivity areas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button variant="hero" size="lg" className="group">
                Start Learning Today
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="group">
                <Play className="mr-2" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div>
                <p className="text-3xl font-bold text-primary">5000+</p>
                <p className="text-sm text-muted-foreground">Students Reached</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-secondary">50+</p>
                <p className="text-sm text-muted-foreground">Schools Connected</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">100%</p>
                <p className="text-sm text-muted-foreground">Offline Access</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-xl overflow-hidden shadow-xl">
              <img
                src={heroIllustration}
                alt="Rural students learning with digital devices"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-secondary text-secondary-foreground rounded-lg px-4 py-2 shadow-lg animate-float">
              <span className="text-sm font-semibold">Hindi • Punjabi • English</span>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground rounded-lg px-4 py-2 shadow-lg animate-float" style={{ animationDelay: "1s" }}>
              <span className="text-sm font-semibold">Works Offline!</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;