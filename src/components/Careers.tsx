import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, MapPin, Clock, DollarSign, Users } from 'lucide-react';

const Careers = () => {
  const openPositions = [
    {
      title: 'Senior React Developer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      salary: '$80,000 - $120,000',
      description: 'We are looking for an experienced React developer to join our frontend team and build amazing user experiences.',
      requirements: ['5+ years React experience', 'TypeScript proficiency', 'Modern CSS frameworks', 'Team collaboration']
    },
    {
      title: 'Python Instructor',
      department: 'Education',
      location: 'Hybrid',
      type: 'Part-time',
      salary: '$40,000 - $60,000',
      description: 'Join our education team to teach Python programming to students and professionals looking to advance their careers.',
      requirements: ['Expert Python skills', 'Teaching experience', 'Curriculum development', 'Patience and empathy']
    },
    {
      title: 'Mobile App Developer',
      department: 'Engineering',
      location: 'On-site',
      type: 'Full-time',
      salary: '$70,000 - $100,000',
      description: 'Build cutting-edge mobile applications using React Native and Flutter for our diverse client portfolio.',
      requirements: ['React Native/Flutter', 'Mobile UI/UX understanding', 'API integration', 'App store deployment']
    }
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // This would normally connect to your backend/database
    alert('Thank you for your application! We\'ll review it and get back to you soon.');
  };

  return (
    <section id="careers" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Join Our <span className="gradient-text">Team</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Be part of a dynamic team that's shaping the future of technology. 
            We offer competitive benefits, growth opportunities, and a collaborative work environment.
          </p>
        </div>

        {/* Open Positions */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-8">Open Positions</h3>
          <div className="grid gap-6">
            {openPositions.map((position, index) => (
              <Card key={index} className="hover-lift border-primary/20 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl mb-2">{position.title}</CardTitle>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {position.department}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {position.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {position.type}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {position.salary}
                        </div>
                      </div>
                    </div>
                    <Button className="tech-button shrink-0">
                      Apply Now
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{position.description}</p>
                  <div>
                    <h4 className="font-semibold mb-2">Requirements:</h4>
                    <div className="flex flex-wrap gap-2">
                      {position.requirements.map((req, reqIndex) => (
                        <span key={reqIndex} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <Card className="max-w-2xl mx-auto card-glow border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Apply to Join MMQ TECH</CardTitle>
            <p className="text-center text-muted-foreground">
              Don't see a position that fits? Submit a general application and we'll keep you in mind for future opportunities.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" type="email" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input id="phone" type="tel" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="position">Position of Interest</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a position" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="react-developer">Senior React Developer</SelectItem>
                    <SelectItem value="python-instructor">Python Instructor</SelectItem>
                    <SelectItem value="mobile-developer">Mobile App Developer</SelectItem>
                    <SelectItem value="other">Other/General Application</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="resume">Upload CV/Resume *</Label>
                <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                  <Upload className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Drag and drop your resume here, or <span className="text-primary cursor-pointer">browse files</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">PDF, DOC, or DOCX (max 5MB)</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Cover Letter / Message</Label>
                <Textarea 
                  id="message" 
                  rows={4} 
                  placeholder="Tell us why you'd be a great fit for MMQ TECH..."
                />
              </div>

              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Note:</strong> For forms requiring database storage and email notifications, 
                  you'll need to connect this project to Supabase using the integration button.
                </p>
                <Button type="submit" className="tech-button text-lg px-8 py-3">
                  Submit Application
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Careers;