import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { 
  Brain,
  Cloud, 
  ShoppingCart, 
  BookOpen, 
  MessageCircle, 
  BarChart3,
  ArrowRight,
  Zap,
  Shield,
  Globe
} from 'lucide-react';

const Features = () => {
  const mainFeatures = [
    {
      icon: Brain,
      title: 'Smart Crop Planning',
      description: 'Get intelligent crop recommendations based on soil type, location, and season for maximum yield.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      link: '/crop-planner'
    },
    {
      icon: Cloud,
      title: 'Weather Alerts',
      description: 'Real-time weather forecasts and alerts to protect your crops from extreme conditions.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      link: '/knowledge'
    },
    {
      icon: ShoppingCart,
      title: 'Farmer Marketplace',
      description: 'Connect directly with buyers, list your crops, and get fair market prices.',
      color: 'text-success',
      bgColor: 'bg-success/10',
      link: '/marketplace'
    },
    {
      icon: BookOpen,
      title: 'Modern Techniques',
      description: 'Access articles, videos, and resources on sustainable farming and modern techniques.',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      link: '/knowledge'
    },
    {
      icon: MessageCircle,
      title: 'AI Assistant',
      description: 'Get instant answers to farming questions in your local language through our chatbot.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      link: '/knowledge'
    },
    {
      icon: BarChart3,
      title: 'Farmer Dashboard',
      description: 'Track your crops, monitor marketplace listings, and manage all your farming data.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      link: '/auth'
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Increased Efficiency',
      description: 'Streamline your farming operations with smart technology and data-driven insights.'
    },
    {
      icon: Shield,
      title: 'Risk Mitigation',
      description: 'Reduce crop losses with accurate weather predictions and early warning systems.'
    },
    {
      icon: Globe,
      title: 'Enhanced Productivity',
      description: 'Maximize your farm output with optimized resource management and planning tools.'
    }
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Complete Agricultural Technology Suite
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to modernize your farming operations, from AI-powered planning 
            to direct market access.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {mainFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link key={index} to={feature.link}>
                <Card className="group hover:shadow-card transition-smooth border-border/50 bg-gradient-card cursor-pointer">
                  <CardHeader>
                    <div className={`${feature.bgColor} p-3 rounded-lg w-fit mb-4`}>
                      <Icon className={`h-6 w-6 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-muted-foreground mb-4">
                      {feature.description}
                    </CardDescription>
                    <Button variant="ghost" size="sm" className="group-hover:text-primary p-0">
                      Learn More 
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-card rounded-2xl p-8 lg:p-12 border border-border/50">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Why Choose AgriTech?
            </h3>
            <p className="text-lg text-muted-foreground">
              Join thousands of farmers who have transformed their agricultural practices
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-primary/10 p-4 rounded-full w-fit mx-auto mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h4>
                  <p className="text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link to="/get-started">
              <Button variant="hero" size="lg">
                Start Your Free Trial
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;