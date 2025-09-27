import React from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Target, 
  Eye, 
  Users, 
  Globe, 
  Leaf, 
  TrendingUp, 
  Award,
  Heart,
  ArrowRight
} from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, value: '50,000+', label: 'Farmers Connected' },
    { icon: Globe, value: '25+', label: 'States Covered' },
    { icon: TrendingUp, value: '40%', label: 'Yield Increase' },
    { icon: Leaf, value: '30%', label: 'Water Saved' }
  ];

  const features = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower farmers with cutting-edge technology and data-driven insights, enabling sustainable agriculture that feeds the world while protecting our planet.'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'A future where every farmer has access to smart agricultural tools, ensuring food security, environmental sustainability, and prosperous rural communities.'
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Sustainability, Innovation, Accessibility, and Community - these core values drive everything we do to support farmers and agricultural growth.'
    }
  ];

  const team = [
    {
      name: 'Dr. Amit Sharma',
      role: 'Founder & CEO',
      education: 'PhD Agricultural Engineering, IIT Delhi',
      experience: '15+ years in AgriTech',
      image: '/placeholder.svg'
    },
    {
      name: 'Priya Patel',
      role: 'CTO',
      education: 'MS Computer Science, IISc Bangalore',
      experience: '12+ years in AI/ML',
      image: '/placeholder.svg'
    },
    {
      name: 'Rajesh Kumar',
      role: 'Head of Partnerships',
      education: 'MBA Rural Management',
      experience: 'Former Farmer, 20+ years',
      image: '/placeholder.svg'
    }
  ];

  const timeline = [
    { year: '2020', event: 'Company founded with a vision to revolutionize farming' },
    { year: '2021', event: 'Launched AI-powered crop recommendation system' },
    { year: '2022', event: 'Expanded to 10 states, onboarded 10,000 farmers' },
    { year: '2023', event: 'Introduced marketplace and weather prediction features' },
    { year: '2024', event: 'Reached 50,000+ farmers, AI assistant launched' }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="pt-16">
        {/* Header */}
        <section className="bg-gradient-hero text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              About AgriTech
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Empowering farmers with technology to create a sustainable future for agriculture
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="bg-primary/10 p-4 rounded-full w-fit mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                What Drives Us
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our commitment to transforming agriculture through innovation and sustainability
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="text-center border-border/50 bg-gradient-card">
                    <CardHeader>
                      <div className="bg-primary/10 p-4 rounded-full w-fit mx-auto mb-4">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Our Journey
              </h2>
              <p className="text-xl text-muted-foreground">
                Milestones in our mission to revolutionize agriculture
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary/20"></div>
              
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center mb-8 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="border-border/50 bg-gradient-card">
                      <CardContent className="p-6">
                        <div className="text-primary font-bold text-lg mb-2">{item.year}</div>
                        <p className="text-foreground">{item.event}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 bg-primary rounded-full w-4 h-4 border-4 border-background"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Meet Our Team
              </h2>
              <p className="text-xl text-muted-foreground">
                Experienced professionals passionate about agricultural innovation
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="text-center border-border/50 bg-gradient-card">
                  <CardContent className="p-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                    <p className="text-primary font-semibold mb-2">{member.role}</p>
                    <p className="text-sm text-muted-foreground mb-1">{member.education}</p>
                    <p className="text-sm text-muted-foreground">{member.experience}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-hero text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Join the Agricultural Revolution
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Be part of a community that's transforming farming with technology and sustainable practices
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Contact Us
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                Learn More
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;