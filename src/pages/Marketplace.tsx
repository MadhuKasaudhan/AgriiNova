import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Star, Phone, Mail } from 'lucide-react';

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const products = [
    {
      id: 1,
      name: 'Organic Tomatoes',
      farmer: 'Rajesh Kumar',
      location: 'Punjab, India',
      price: '₹45/kg',
      rating: 4.8,
      quantity: '500 kg',
      image: '/placeholder.svg',
      description: 'Fresh organic tomatoes grown without pesticides',
      category: 'Vegetables',
      harvestDate: '2 days ago'
    },
    {
      id: 2,
      name: 'Basmati Rice',
      farmer: 'Sunita Devi',
      location: 'Haryana, India',
      price: '₹80/kg',
      rating: 4.9,
      quantity: '2000 kg',
      image: '/placeholder.svg',
      description: 'Premium quality basmati rice with authentic aroma',
      category: 'Grains',
      harvestDate: '1 week ago'
    },
    {
      id: 3,
      name: 'Fresh Wheat',
      farmer: 'Amit Singh',
      location: 'Uttar Pradesh, India',
      price: '₹25/kg',
      rating: 4.7,
      quantity: '5000 kg',
      image: '/placeholder.svg',
      description: 'High-quality wheat grains perfect for flour making',
      category: 'Grains',
      harvestDate: '3 days ago'
    },
    {
      id: 4,
      name: 'Organic Onions',
      farmer: 'Lakshmi Patel',
      location: 'Gujarat, India',
      price: '₹30/kg',
      rating: 4.6,
      quantity: '1000 kg',
      image: '/placeholder.svg',
      description: 'Fresh red onions grown using organic methods',
      category: 'Vegetables',
      harvestDate: '5 days ago'
    },
    {
      id: 5,
      name: 'Sweet Mangoes',
      farmer: 'Krishna Rao',
      location: 'Andhra Pradesh, India',
      price: '₹120/kg',
      rating: 5.0,
      quantity: '300 kg',
      image: '/placeholder.svg',
      description: 'Delicious Alphonso mangoes, naturally ripened',
      category: 'Fruits',
      harvestDate: '1 day ago'
    },
    {
      id: 6,
      name: 'Green Chilies',
      farmer: 'Meera Shah',
      location: 'Karnataka, India',
      price: '₹60/kg',
      rating: 4.8,
      quantity: '200 kg',
      image: '/placeholder.svg',
      description: 'Fresh green chilies with perfect spice level',
      category: 'Vegetables',
      harvestDate: '2 days ago'
    }
  ];

  const categories = ['All', 'Vegetables', 'Fruits', 'Grains', 'Pulses'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.farmer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="pt-16">
        {/* Header */}
        <section className="bg-gradient-hero text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Farm-to-Market Marketplace
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Connect directly with farmers and get fresh produce at fair prices
            </p>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="py-8 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search for products or farmers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="group hover:shadow-card transition-smooth border-border/50 bg-gradient-card">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                    />
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                      {product.category}
                    </Badge>
                    <Badge className="absolute top-3 right-3 bg-success text-success-foreground">
                      {product.harvestDate}
                    </Badge>
                  </div>
                  
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">{product.name}</CardTitle>
                        <CardDescription className="text-primary font-semibold text-lg">
                          {product.price}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-warning text-warning" />
                        <span className="text-sm font-medium">{product.rating}</span>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{product.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{product.location}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Farmer: <strong>{product.farmer}</strong></span>
                        <span>Available: <strong>{product.quantity}</strong></span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="hero" size="sm" className="flex-1">
                        <Phone className="h-4 w-4 mr-1" />
                        Contact
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Mail className="h-4 w-4 mr-1" />
                        Message
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No products found matching your search criteria.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Marketplace;