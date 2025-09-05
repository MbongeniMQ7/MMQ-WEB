import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Phone, Mail, Clock, Send, Users, Briefcase, Upload, Calendar, FileText } from 'lucide-react';
import { useState } from 'react';
import { submitContactForm, uploadCV, type ContactSubmission } from '@/lib/supabase';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Office Location',
      details: ['308 Fern Avenue ', 'Randburg', 'South Africa'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+27 (76) 369-4578', '+27 (65) 011-4895'],
      color: 'from-green-500 to-blue-600'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@mmqtechinvest.co.za', 'careers@mmqtechinvest.co.za'],
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat - Sun: 10:00 AM - 4:00 PM'],
      color: 'from-orange-500 to-red-600'
    }
  ];

  const [inquiryType, setInquiryType] = useState<string>('');
  const [uploadedCV, setUploadedCV] = useState<File | null>(null);
  const [showAppointmentForm, setShowAppointmentForm] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    phone: '',
    appointmentDate: '',
    appointmentTime: '',
    appointmentType: '',
    appointmentNotes: ''
  });

  const getMessagePlaceholder = () => {
    switch (inquiryType) {
      case 'acquire-service':
        return 'Tell us about your project requirements, timeline, budget, and any specific features you need...';
      case 'join-team':
        return 'Tell us about your experience, skills, position of interest, and why you want to join MMQ TECH...';
      default:
        return 'Tell us about your project, requirements, or any questions you have...';
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setUploadedCV(file);
    } else {
      alert('Please upload a PDF file only.');
    }
  };

  const handleScheduleAppointment = () => {
    setShowAppointmentForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate required fields
      if (!formData.fullName || !formData.email || !formData.message || !inquiryType) {
        alert('Please fill in all required fields.');
        setIsSubmitting(false);
        return;
      }

      // Validate CV upload for team applications
      if (inquiryType === 'join-team' && !uploadedCV) {
        alert('Please upload your CV for team applications.');
        setIsSubmitting(false);
        return;
      }

      // Prepare submission data
      const submissionData: ContactSubmission = {
        full_name: formData.fullName,
        email: formData.email,
        inquiry_type: inquiryType as 'acquire-service' | 'join-team',
        subject: formData.subject,
        message: formData.message,
        phone: formData.phone || undefined,
        appointment_date: formData.appointmentDate || undefined,
        appointment_time: formData.appointmentTime || undefined,
        appointment_type: formData.appointmentType as 'video' | 'phone' | 'in-person' || undefined,
        appointment_notes: formData.appointmentNotes || undefined
      };

      // Submit to database
      const result = await submitContactForm(submissionData);
      
      if (result && result[0]) {
        const submissionId = result[0].id;

        // Upload CV if provided
        if (uploadedCV && submissionId) {
          try {
            const uploadResult = await uploadCV(uploadedCV, submissionId);
            // Update submission with CV details
            submissionData.cv_file_name = uploadResult.fileName;
            submissionData.cv_file_url = uploadResult.publicUrl;
          } catch (uploadError) {
            console.error('CV upload failed:', uploadError);
            // Continue with submission even if CV upload fails
          }
        }

        // Success message
        alert(`Thank you, ${formData.fullName}! Your ${inquiryType === 'join-team' ? 'application' : 'inquiry'} has been submitted successfully. We'll get back to you within 24 hours.`);
        
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          subject: '',
          message: '',
          phone: '',
          appointmentDate: '',
          appointmentTime: '',
          appointmentType: '',
          appointmentNotes: ''
        });
        setInquiryType('');
        setUploadedCV(null);
        setShowAppointmentForm(false);

      } else {
        throw new Error('No data returned from submission');
      }

    } catch (error) {
      console.error('Submission error:', error);
      alert('Sorry, there was an error submitting your form. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Enhanced Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full" />
            <span className="text-primary font-semibold tracking-wider uppercase text-sm">Contact Us</span>
            <div className="h-1 w-16 bg-gradient-to-r from-accent to-primary rounded-full" />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Ready to transform your ideas into reality? Let's discuss your project 
            and see how we can help you achieve your goals.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Enhanced Contact Information */}
          <div className="space-y-10">
            <div className="text-center lg:text-left">
              <h3 className="text-3xl md:text-4xl font-bold mb-6 gradient-text">Let's Start a Conversation</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We're here to help you succeed. Whether you need a custom web application, 
                mobile app, or want to learn Python programming, our team is ready to assist you.
              </p>
            </div>

            {/* Enhanced Contact Info Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="group">
                  <Card 
                    className="h-full border-2 border-border/30 hover:border-primary/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:scale-105 relative overflow-hidden"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {/* Card Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <CardContent className="p-6 relative z-10">
                      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${info.color} rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <info.icon className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
                        {info.title}
                      </h4>
                      <div className="space-y-2">
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-base text-muted-foreground leading-relaxed">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>

            {/* Enhanced Map Section */}
            <Card className="overflow-hidden border-2 border-border/30 hover:border-primary/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-xl group">
              <div className="relative">
                {/* Actual Google Maps Embed */}
                <div className="h-72 relative overflow-hidden rounded-t-xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3583.3267896494746!2d27.9870896!3d-26.1000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e956f4c7a2b8b25%3A0x4f3b9c8d2a1e5f67!2s308%20Fern%20Ave%2C%20Randburg%2C%202194%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1693948800000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                    title="MMQ Tech Office Location"
                  />
                  
                  {/* Map Overlay for Better Integration */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                  
                  {/* Interactive Map Badge */}
                  <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg border border-border/30">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span className="text-sm font-semibold text-foreground">Live Location</span>
                    </div>
                  </div>
                </div>
                
                {/* Map Info Footer */}
                <div className="p-6 bg-card/80 backdrop-blur-sm border-t border-border/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-primary" />
                        Visit Our Office
                      </h4>
                      <p className="text-base text-muted-foreground mb-1">308 Fern Avenue</p>
                      <p className="text-base text-muted-foreground">Randburg, South Africa</p>
                    </div>
                    <div className="text-right">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="border-primary/50 hover:border-primary hover:bg-primary/10 text-primary"
                        onClick={() => window.open('https://goo.gl/maps/YOUR_GOOGLE_MAPS_LINK', '_blank')}
                      >
                        Get Directions
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Enhanced Contact Form */}
          <div className="relative">
            {/* Form Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-xl opacity-50" />
            
            <Card className="relative border-primary/20 backdrop-blur-sm bg-card/50 shadow-2xl overflow-hidden">
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 p-[1px] rounded-3xl">
                <div className="h-full w-full bg-card rounded-3xl" />
              </div>
              
              <div className="relative p-8 md:p-10">
                <CardHeader className="p-0 mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Send className="w-8 h-8 text-primary" />
                    <CardTitle className="text-3xl md:text-4xl font-bold">Send us a Message</CardTitle>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </CardHeader>
                
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Name and Email Row */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3 group">
                      <Label 
                        htmlFor="contactName" 
                        className="text-base font-semibold text-foreground group-focus-within:text-primary transition-colors"
                      >
                        Full Name *
                      </Label>
                      <div className="relative">
                        <Input 
                          id="contactName" 
                          required 
                          value={formData.fullName}
                          onChange={(e) => handleInputChange('fullName', e.target.value)}
                          className="h-14 text-lg border-2 border-border/50 focus:border-primary rounded-xl bg-background/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/60"
                          placeholder="Enter your full name"
                        />
                      </div>
                    </div>
                    <div className="space-y-3 group">
                      <Label 
                        htmlFor="contactEmail" 
                        className="text-base font-semibold text-foreground group-focus-within:text-primary transition-colors"
                      >
                        Email Address *
                      </Label>
                      <div className="relative">
                        <Input 
                          id="contactEmail" 
                          type="email" 
                          required 
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="h-14 text-lg border-2 border-border/50 focus:border-primary rounded-xl bg-background/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/60"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Inquiry Type Dropdown */}
                  <div className="space-y-3 group">
                    <Label 
                      htmlFor="inquiryType" 
                      className="text-base font-semibold text-foreground group-focus-within:text-primary transition-colors"
                    >
                      Inquiry Type *
                    </Label>
                    <div className="relative">
                      <Select value={inquiryType} onValueChange={setInquiryType} required>
                        <SelectTrigger className="h-14 text-lg border-2 border-border/50 focus:border-primary rounded-xl bg-background/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/60">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                              {inquiryType === 'acquire-service' && <Briefcase className="w-5 h-5 text-primary" />}
                              {inquiryType === 'join-team' && <Users className="w-5 h-5 text-accent" />}
                            </div>
                            <SelectValue placeholder="What can we help you with?" />
                          </div>
                        </SelectTrigger>
                        <SelectContent className="bg-card/95 backdrop-blur-md border border-border/50 rounded-xl shadow-xl">
                          <SelectItem value="acquire-service" className="text-lg py-4 px-6 hover:bg-primary/10 rounded-lg cursor-pointer transition-colors">
                            <div className="flex items-center gap-3">
                              <Briefcase className="w-5 h-5 text-primary" />
                              <span>Acquire a Service</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="join-team" className="text-lg py-4 px-6 hover:bg-primary/10 rounded-lg cursor-pointer transition-colors">
                            <div className="flex items-center gap-3">
                              <Users className="w-5 h-5 text-accent" />
                              <span>Join Our Team</span>
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div className="space-y-3 group">
                    <Label 
                      htmlFor="contactSubject" 
                      className="text-base font-semibold text-foreground group-focus-within:text-primary transition-colors"
                    >
                      Subject
                    </Label>
                    <div className="relative">
                      <Input 
                        id="contactSubject" 
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        className="h-14 text-lg border-2 border-border/50 focus:border-primary rounded-xl bg-background/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/60"
                        placeholder="What's this about?"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-3 group">
                    <Label 
                      htmlFor="contactMessage" 
                      className="text-base font-semibold text-foreground group-focus-within:text-primary transition-colors"
                    >
                      Message *
                    </Label>
                    <div className="relative">
                      <Textarea 
                        id="contactMessage" 
                        rows={6} 
                        required
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        className="text-lg border-2 border-border/50 focus:border-primary rounded-xl bg-background/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/60 resize-none"
                        placeholder={getMessagePlaceholder()}
                      />
                    </div>
                  </div>

                  {/* CV Upload Section - Only show for Join Team */}
                  {inquiryType === 'join-team' && (
                    <div className="space-y-3 group">
                      <Label 
                        htmlFor="cvUpload" 
                        className="text-base font-semibold text-foreground group-focus-within:text-primary transition-colors"
                      >
                        Upload Your CV *
                      </Label>
                      <div className="relative">
                        <div className="border-2 border-dashed border-border/50 hover:border-primary/60 rounded-xl p-6 bg-background/30 backdrop-blur-sm transition-all duration-300 group-hover:bg-background/50">
                          <input
                            type="file"
                            id="cvUpload"
                            accept=".pdf"
                            onChange={handleFileUpload}
                            className="hidden"
                            required={inquiryType === 'join-team'}
                          />
                          <label
                            htmlFor="cvUpload"
                            className="flex flex-col items-center justify-center cursor-pointer group"
                          >
                            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                              <Upload className="w-8 h-8 text-white" />
                            </div>
                            <p className="text-lg font-semibold text-foreground mb-2">
                              {uploadedCV ? uploadedCV.name : 'Click to upload your CV'}
                            </p>
                            <p className="text-sm text-muted-foreground text-center">
                              PDF files only, max 10MB
                            </p>
                            {uploadedCV && (
                              <div className="mt-3 flex items-center gap-2 text-green-600">
                                <FileText className="w-5 h-5" />
                                <span className="text-sm font-medium">CV uploaded successfully!</span>
                              </div>
                            )}
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Appointment Scheduling Section */}
                  {showAppointmentForm && (
                    <div className="space-y-6 p-6 border-2 border-primary/20 rounded-xl bg-card/30 backdrop-blur-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <Calendar className="w-6 h-6 text-primary" />
                        <h4 className="text-xl font-bold text-foreground">Schedule Appointment Details</h4>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label htmlFor="appointmentDate" className="text-base font-semibold">
                            Preferred Date *
                          </Label>
                          <Input
                            id="appointmentDate"
                            type="date"
                            required
                            value={formData.appointmentDate}
                            onChange={(e) => handleInputChange('appointmentDate', e.target.value)}
                            className="h-12 text-lg border-2 border-border/50 focus:border-primary rounded-xl bg-background/50"
                            min={new Date().toISOString().split('T')[0]}
                          />
                        </div>
                        
                        <div className="space-y-3">
                          <Label htmlFor="appointmentTime" className="text-base font-semibold">
                            Preferred Time *
                          </Label>
                          <Select 
                            required 
                            value={formData.appointmentTime}
                            onValueChange={(value) => handleInputChange('appointmentTime', value)}
                          >
                            <SelectTrigger className="h-12 text-lg border-2 border-border/50 focus:border-primary rounded-xl bg-background/50">
                              <SelectValue placeholder="Select time slot" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="09:00">09:00 AM</SelectItem>
                              <SelectItem value="10:00">10:00 AM</SelectItem>
                              <SelectItem value="11:00">11:00 AM</SelectItem>
                              <SelectItem value="14:00">02:00 PM</SelectItem>
                              <SelectItem value="15:00">03:00 PM</SelectItem>
                              <SelectItem value="16:00">04:00 PM</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label htmlFor="appointmentPhone" className="text-base font-semibold">
                            Phone Number *
                          </Label>
                          <Input
                            id="appointmentPhone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="h-12 text-lg border-2 border-border/50 focus:border-primary rounded-xl bg-background/50"
                            placeholder="+27 (76) 369-4578"
                          />
                        </div>
                        
                        <div className="space-y-3">
                          <Label htmlFor="appointmentType" className="text-base font-semibold">
                            Meeting Type *
                          </Label>
                          <Select 
                            required 
                            value={formData.appointmentType}
                            onValueChange={(value) => handleInputChange('appointmentType', value)}
                          >
                            <SelectTrigger className="h-12 text-lg border-2 border-border/50 focus:border-primary rounded-xl bg-background/50">
                              <SelectValue placeholder="Select meeting type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="video">Video Call</SelectItem>
                              <SelectItem value="phone">Phone Call</SelectItem>
                              <SelectItem value="in-person">In-Person Meeting</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Label htmlFor="appointmentNotes" className="text-base font-semibold">
                          Additional Notes
                        </Label>
                        <Textarea
                          id="appointmentNotes"
                          rows={3}
                          value={formData.appointmentNotes}
                          onChange={(e) => handleInputChange('appointmentNotes', e.target.value)}
                          className="text-lg border-2 border-border/50 focus:border-primary rounded-xl bg-background/50 resize-none"
                          placeholder="Any specific topics you'd like to discuss or special requirements..."
                        />
                      </div>
                    </div>
                  )}

                  {/* Enhanced Submit Button */}
                  <div className="pt-4 space-y-4">
                    {/* Regular Submit Button */}
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full h-16 text-xl font-semibold bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      <Send className={`w-6 h-6 mr-3 group-hover:translate-x-1 transition-transform duration-300 ${isSubmitting ? 'animate-pulse' : ''}`} />
                      {isSubmitting 
                        ? 'Submitting...' 
                        : inquiryType === 'join-team' 
                          ? 'Submit Application' 
                          : 'Send Message'
                      }
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </Button>

                    {/* Schedule Appointment Button - Only for Service Inquiries */}
                    {inquiryType === 'acquire-service' && !showAppointmentForm && (
                      <div className="text-center">
                        <p className="text-muted-foreground mb-3">Or</p>
                        <Button 
                          type="button"
                          onClick={handleScheduleAppointment}
                          variant="outline"
                          className="w-full h-14 text-lg font-semibold border-2 border-primary/50 hover:border-primary bg-background/50 hover:bg-primary/10 text-primary rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 group backdrop-blur-sm"
                        >
                          <Calendar className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                          Schedule Free Consultation
                        </Button>
                      </div>
                    )}
                  </div>
                </form>
              </div>
            </Card>
          </div>
        </div>

        {/* Enhanced CTA Section */}
        <div className="text-center mt-20">
          <div className="relative inline-block">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 rounded-3xl blur-2xl opacity-60" />
            
            <Card className="relative border-2 border-primary/30 bg-card/80 backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-500 group overflow-hidden">
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative p-10 md:p-12 max-w-3xl">
                <div className="flex items-center justify-center mb-6">
                  <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mr-4" />
                  <Clock className="w-8 h-8 text-primary" />
                  <div className="h-1 w-20 bg-gradient-to-r from-accent to-primary rounded-full ml-4" />
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold mb-6 gradient-text">Ready to Get Started?</h3>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Let's schedule a free consultation to discuss your project requirements and how we can help you succeed.
                </p>
                <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground text-lg px-10 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group/btn">
                  <Clock className="w-5 h-5 mr-2 group-hover/btn:rotate-12 transition-transform duration-300" />
                  Schedule Free Consultation
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;