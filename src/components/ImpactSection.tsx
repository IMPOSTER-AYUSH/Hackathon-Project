import { GraduationCap, Users2, Heart } from "lucide-react";

const ImpactSection = () => {
  const impacts = [
    {
      icon: GraduationCap,
      title: "For Students",
      benefits: [
        "Access to quality education anytime",
        "Learning at their own pace",
        "Content in their native language",
        "Interactive and engaging lessons",
      ],
      color: "primary",
    },
    {
      icon: Users2,
      title: "For Teachers",
      benefits: [
        "Easy-to-use teaching tools",
        "Track student progress effectively",
        "Access to structured curriculum",
        "Professional development resources",
      ],
      color: "secondary",
    },
    {
      icon: Heart,
      title: "For Parents",
      benefits: [
        "Support their child's education",
        "Monitor learning progress",
        "No expensive internet required",
        "Peace of mind about education quality",
      ],
      color: "accent",
    },
  ];

  return (
    <section id="impact" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Creating Lasting <span className="bg-gradient-primary bg-clip-text text-transparent">Impact</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our platform transforms education for entire communities, creating opportunities for a brighter future.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {impacts.map((impact, index) => (
            <div
              key={index}
              className="bg-gradient-card rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-base animate-fade-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className={`w-16 h-16 rounded-full bg-${impact.color} text-${impact.color}-foreground flex items-center justify-center mx-auto mb-6`}>
                <impact.icon size={32} />
              </div>
              <h3 className="text-xl font-heading font-bold text-center mb-6">{impact.title}</h3>
              <ul className="space-y-3">
                {impact.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className={`text-${impact.color} mr-2 mt-1`}>✓</span>
                    <span className="text-sm font-body text-foreground/80">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Inspiring Message */}
        <div className="mt-16 text-center bg-gradient-primary rounded-xl p-12 text-primary-foreground">
          <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
            Together, We Can Bridge the Digital Divide
          </h3>
          <p className="text-lg opacity-90 max-w-3xl mx-auto font-body">
            Every child deserves access to quality education. With your support, we can reach more 
            rural schools and transform the lives of thousands of students across Punjab.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;