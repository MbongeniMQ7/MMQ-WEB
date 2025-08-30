import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Office Location',
      details: ['123 Tech Street', 'Innovation District', 'San Francisco, CA 94105'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
      color: 'from-green-500 to-blue-600'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['hello@mmqtech.com', 'careers@mmqtech.com'],
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat - Sun: 10:00 AM - 4:00 PM'],
      color: 'from-orange-500 to-red-600'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // This would normally connect to your backend
    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to transform your ideas into reality? Let's discuss your project 
            and see how we can help you achieve your goals.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Let's Start a Conversation</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We're here to help you succeed. Whether you need a custom web application, 
                mobile app, or want to learn Python programming, our team is ready to assist you.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <Card 
                  key={index} 
                  className="hover-lift border-primary/20 fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${info.color} rounded-lg mb-4`}>
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold mb-2">{info.title}</h4>
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Map Placeholder */}
            <Card className="overflow-hidden border-primary/20">
              <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
                  <p className="text-muted-foreground">Interactive Map</p>
                  <p className="text-sm text-muted-foreground">Visit us at our San Francisco office</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="card-glow border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl">Send us a Message</CardTitle>
              <p className="text-muted-foreground">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactName">Name *</Label>
                    <Input id="contactName" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Email *</Label>
                    <Input id="contactEmail" type="email" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactSubject">Subject</Label>
                  <Input id="contactSubject" placeholder="What's this about?" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactMessage">Message *</Label>
                  <Textarea 
                    id="contactMessage" 
                    rows={5} 
                    placeholder="Tell us about your project or question..."
                    required
                  />
                </div>

                <Button type="submit" className="tech-button w-full text-lg py-3 group">
                  <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <Card className="inline-block p-8 card-glow border-primary/20">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="text-muted-foreground mb-6">
                Let's schedule a free consultation to discuss your project requirements and how we can help you succeed.
              </p>
              <Button className="tech-button text-lg px-8 py-3">
                Schedule Free Consultation
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;