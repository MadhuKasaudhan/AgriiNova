import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  MapPin, 
  Sprout, 
  Users, 
  BarChart3, 
  CheckCircle, 
  ArrowRight,
  Smartphone,
  Globe,
  Shield
} from 'lucide-react';
import { toast } from 'sonner';

const GetStarted = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    farmLocation: '',
    farmSize: '',
    cropTypes: '',
    experience: '',
    goals: '',
    newsletter: false,
    terms: false
  });

  const steps = [
    {
      icon: Users,
      title: 'Create Your Profile',
      description: 'Tell us about yourself and your farming background'
    },
    {
      icon: MapPin,
      title: 'Farm Details',
      description: 'Share information about your farm location and size'
    },
    {
      icon: Sprout,
      title: 'Crop Preferences',
      description: 'Let us know what crops you grow or want to grow'
    },
    {
      icon: BarChart3,
      title: 'Start Farming Smart',
      description: 'Access personalized recommendations and tools'
    }
  ];

  const benefits = [
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      description: 'Access all features on any device, optimized for smartphones'
    },
    {
      icon: Globe,
      title: 'Local Language Support',
      description: 'Interface and content available in multiple Indian languages'
    },
    {
      icon: Shield,
      title: 'Data Security',
      description: 'Your farm data is secure and private, never shared without consent'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.terms) {
      toast.error('Please accept the terms and conditions');
      return;
    }

    // Here you would typically send the data to your backend
    toast.success('Welcome to AgriTech! Your account setup is complete.');
    
    // Reset form
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      farmLocation: '',
      farmSize: '',
      cropTypes: '',
      experience: '',
      goals: '',
      newsletter: false,
      terms: false
    });
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="pt-16">
        {/* Header */}
        <section className="bg-gradient-hero text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Get Started with AgriTech
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Join thousands of farmers who are already transforming their agricultural practices
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="py-16 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                How It Works
              </h2>
              <p className="text-xl text-muted-foreground">
                Simple steps to start your smart farming journey
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="text-center relative">
                    <div className="bg-primary/10 p-4 rounded-full w-fit mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                    {index < steps.length - 1 && (
                      <ArrowRight className="hidden md:block absolute top-6 -right-12 h-6 w-6 text-muted-foreground" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Registration Form */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Create Your Account
              </h2>
              <p className="text-xl text-muted-foreground">
                Tell us about yourself and your farming needs
              </p>
            </div>

            <Card className="border-border/50 bg-gradient-card">
              <CardHeader>
                <CardTitle>Farmer Registration</CardTitle>
                <CardDescription>
                  Fill in your details to get personalized farming recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="farmLocation">Farm Location *</Label>
                      <Input
                        id="farmLocation"
                        value={formData.farmLocation}
                        onChange={(e) => handleInputChange('farmLocation', e.target.value)}
                        placeholder="City, State"
                        required
                      />
                    </div>
                  </div>

                  {/* Farm Information */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="farmSize">Farm Size</Label>
                      <Select onValueChange={(value) => handleInputChange('farmSize', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select farm size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="small">Small (&lt; 2 acres)</SelectItem>
                          <SelectItem value="medium">Medium (2-10 acres)</SelectItem>
                          <SelectItem value="large">Large (10-50 acres)</SelectItem>
                          <SelectItem value="enterprise">Enterprise (&gt; 50 acres)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="experience">Farming Experience</Label>
                      <Select onValueChange={(value) => handleInputChange('experience', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select experience level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner (&lt; 2 years)</SelectItem>
                          <SelectItem value="intermediate">Intermediate (2-10 years)</SelectItem>
                          <SelectItem value="experienced">Experienced (10+ years)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cropTypes">Crop Types</Label>
                    <Input
                      id="cropTypes"
                      value={formData.cropTypes}
                      onChange={(e) => handleInputChange('cropTypes', e.target.value)}
                      placeholder="e.g., Rice, Wheat, Tomatoes, Cotton"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="goals">Farming Goals</Label>
                    <Textarea
                      id="goals"
                      value={formData.goals}
                      onChange={(e) => handleInputChange('goals', e.target.value)}
                      placeholder="What do you hope to achieve with smart farming? (e.g., increase yield, reduce costs, sustainable practices)"
                      rows={3}
                    />
                  </div>

                  {/* Checkboxes */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="newsletter"
                        checked={formData.newsletter}
                        onCheckedChange={(checked) => handleInputChange('newsletter', checked as boolean)}
                      />
                      <Label htmlFor="newsletter" className="text-sm">
                        Subscribe to our newsletter for farming tips and updates
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="terms"
                        checked={formData.terms}
                        onCheckedChange={(checked) => handleInputChange('terms', checked as boolean)}
                      />
                      <Label htmlFor="terms" className="text-sm">
                        I agree to the Terms of Service and Privacy Policy *
                      </Label>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Create Account & Get Started
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Why Farmers Choose AgriTech
              </h2>
              <p className="text-xl text-muted-foreground">
                Built specifically for Indian farmers with local needs in mind
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Card key={index} className="text-center border-border/50 bg-gradient-card">
                    <CardHeader>
                      <div className="bg-primary/10 p-4 rounded-full w-fit mx-auto mb-4">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{benefit.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {benefit.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-16 bg-gradient-hero text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-8">
              <CheckCircle className="h-16 w-16 mx-auto mb-4 opacity-80" />
              <blockquote className="text-2xl font-medium mb-4">
                "AgriTech helped me increase my tomato yield by 45% while reducing water usage. 
                The weather alerts saved my crops during the unexpected rains last season."
              </blockquote>
              <cite className="text-lg opacity-90">
                - Ramesh Patel, Farmer from Gujarat (3 years with AgriTech)
              </cite>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default GetStarted;