import { WifiOff, Smartphone, Users, Globe, BookCheck, Gamepad2 } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: WifiOff,
      title: "Offline Mode",
      description: "Full functionality without internet connection",
      gradient: "from-primary to-primary-hover",
    },
    {
      icon: Smartphone,
      title: "Low-End Device Support",
      description: "Runs smoothly on basic smartphones and tablets",
      gradient: "from-secondary to-secondary-hover",
    },
    {
      icon: Users,
      title: "Teacher Dashboard",
      description: "Monitor and guide student progress easily",
      gradient: "from-accent to-accent-hover",
    },
    {
      icon: Globe,
      title: "Local Language Content",
      description: "Lessons in Hindi, Punjabi, and English",
      gradient: "from-success to-primary",
    },
    {
      icon: BookCheck,
      title: "Interactive Quizzes",
      description: "Engaging assessments with instant feedback",
      gradient: "from-warning to-accent",
    },
    {
      icon: Gamepad2,
      title: "Gamified Learning",
      description: "Fun, game-based lessons to boost engagement",
      gradient: "from-secondary to-success",
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Platform <span className="bg-gradient-primary bg-clip-text text-transparent">Features</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Designed specifically for the unique needs of rural education
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-base hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="text-white" size={28} />
              </div>
              <h3 className="text-lg font-heading font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground font-body">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;