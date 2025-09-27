import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Leaf, TrendingUp, Users } from 'lucide-react';
import heroImage from '@/assets/hero-farmer-tech.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-background to-muted overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Modern farmer using technology in the field"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
              <Leaf className="h-4 w-4 mr-2" />
              Revolutionizing Agriculture
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Empowering Farmers with
                <span className="bg-gradient-hero bg-clip-text text-transparent block">
                  Smart Technology
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl">
                Increase your crop yields, optimize farming decisions, and connect directly with buyers 
                through our comprehensive agricultural technology platform.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/get-started">
                <Button variant="hero" size="xl" className="group">
                  Start Your Journey
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="xl" className="group">
                  <Play className="h-5 w-5 mr-2" />
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-primary">10k+</div>
                <div className="text-sm text-muted-foreground">Active Farmers</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-primary">25%</div>
                <div className="text-sm text-muted-foreground">Yield Increase</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Crop Varieties</div>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid gap-6">
            <div className="bg-gradient-card p-6 rounded-xl shadow-card hover:shadow-glow transition-smooth border border-border/50">
              <div className="flex items-center space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Smart Crop Planning</h3>
                  <p className="text-sm text-muted-foreground">Plan your crops with AI-powered recommendations and yield predictions.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-card p-6 rounded-xl shadow-card hover:shadow-glow transition-smooth border border-border/50">
              <div className="flex items-center space-x-4">
                <div className="bg-success/10 p-3 rounded-lg">
                  <Users className="h-6 w-6 text-success" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Farmer Marketplace</h3>
                  <p className="text-sm text-muted-foreground">Sell your produce directly to buyers at fair market prices.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-card p-6 rounded-xl shadow-card hover:shadow-glow transition-smooth border border-border/50">
              <div className="flex items-center space-x-4">
                <div className="bg-warning/10 p-3 rounded-lg">
                  <Leaf className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Modern Techniques</h3>
                  <p className="text-sm text-muted-foreground">Access knowledge hub with latest farming innovations and methods.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-24 h-24 bg-success/10 rounded-full blur-2xl animate-pulse delay-1000" />
    </section>
  );
};

export default Hero;