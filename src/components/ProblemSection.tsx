import { Wifi, BookOpen, Globe, Laptop } from "lucide-react";

const ProblemSection = () => {
  const problems = [
    {
      icon: Wifi,
      title: "Poor Internet Connectivity",
      description: "Most rural areas have limited or no internet access, making online learning impossible.",
      color: "text-destructive",
    },
    {
      icon: Laptop,
      title: "Lack of Infrastructure",
      description: "Schools lack computers, tablets, and basic digital infrastructure for modern education.",
      color: "text-warning",
    },
    {
      icon: Globe,
      title: "Language Barriers",
      description: "Educational content is primarily in English, creating barriers for local language speakers.",
      color: "text-primary",
    },
    {
      icon: BookOpen,
      title: "Low Digital Literacy",
      description: "Teachers and students need training to effectively use digital learning tools.",
      color: "text-secondary",
    },
  ];

  return (
    <section id="problem" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            The <span className="text-destructive">Challenge</span> We Face
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Rural students in Nabha face multiple barriers to quality education that we're working to overcome.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-base hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-flex p-3 rounded-lg bg-muted mb-4 ${problem.color}`}>
                <problem.icon size={24} />
              </div>
              <h3 className="text-lg font-heading font-semibold mb-2">{problem.title}</h3>
              <p className="text-sm text-muted-foreground font-body">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;