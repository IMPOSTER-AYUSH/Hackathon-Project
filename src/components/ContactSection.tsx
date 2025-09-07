import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Thank you for reaching out!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Join Our <span className="bg-gradient-primary bg-clip-text text-transparent">Mission</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Partner with us to bring digital education to every rural student in Punjab
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="bg-card rounded-xl p-8 shadow-card">
            <h3 className="text-xl font-heading font-semibold mb-6">Get in Touch</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="mt-1 min-h-[120px]"
                  placeholder="How would you like to help or collaborate?"
                />
              </div>
              <Button type="submit" variant="hero" className="w-full">
                <Send className="mr-2" size={18} />
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-card rounded-xl p-8 shadow-card">
              <h3 className="text-xl font-heading font-semibold mb-6">Ways to Support</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-body">Donate Resources</span>
                  <Button variant="outline" size="sm">Learn More</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body">Volunteer as Teacher</span>
                  <Button variant="outline" size="sm">Sign Up</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body">Partner School</span>
                  <Button variant="outline" size="sm">Register</Button>
                </div>
              </div>
            </div>

            <div className="bg-gradient-card rounded-xl p-8 shadow-card">
              <h3 className="text-xl font-heading font-semibold mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Mail className="text-primary mr-3" size={20} />
                  <span className="text-sm font-body">info@digitalshiksha.org</span>
                </div>
                <div className="flex items-center">
                  <Phone className="text-primary mr-3" size={20} />
                  <span className="text-sm font-body">+91 98765 43210</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="text-primary mr-3" size={20} />
                  <span className="text-sm font-body">Nabha, Punjab, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;