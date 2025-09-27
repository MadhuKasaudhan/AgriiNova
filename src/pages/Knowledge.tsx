import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, BookOpen, Video, FileText, Clock, User, Eye } from 'lucide-react';

const Knowledge = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const articles = [
    {
      id: 1,
      title: 'Sustainable Irrigation Techniques for Small Farms',
      author: 'Dr. Priya Sharma',
      category: 'Water Management',
      readTime: '8 min read',
      views: '2.3k',
      image: '/placeholder.svg',
      excerpt: 'Learn efficient water conservation methods that can reduce irrigation costs by up to 40% while maintaining crop yield.',
      date: '2 days ago',
      type: 'article'
    },
    {
      id: 2,
      title: 'Organic Pest Control Methods',
      author: 'Farmer Collective',
      category: 'Pest Management',
      readTime: '12 min read',
      views: '1.8k',
      image: '/placeholder.svg',
      excerpt: 'Natural and chemical-free approaches to protect your crops from common pests without harming the environment.',
      date: '1 week ago',
      type: 'article'
    },
    {
      id: 3,
      title: 'Crop Rotation for Maximum Yield',
      author: 'Agricultural Institute',
      category: 'Crop Planning',
      readTime: '15 min read',
      views: '3.1k',
      image: '/placeholder.svg',
      excerpt: 'Understanding how proper crop rotation can improve soil health and increase productivity year over year.',
      date: '3 days ago',
      type: 'article'
    }
  ];

  const videos = [
    {
      id: 1,
      title: 'Modern Drip Irrigation Setup',
      author: 'TechFarm Channel',
      category: 'Technology',
      duration: '12:45',
      views: '45k',
      thumbnail: '/placeholder.svg',
      description: 'Step-by-step guide to installing and maintaining a drip irrigation system for vegetable farming.',
      date: '1 week ago',
      type: 'video'
    },
    {
      id: 2,
      title: 'Soil Testing and Analysis',
      author: 'Smart Farming',
      category: 'Soil Health',
      duration: '8:30',
      views: '23k',
      thumbnail: '/placeholder.svg',
      description: 'Learn how to test your soil pH, nutrients, and composition for optimal crop selection.',
      date: '4 days ago',
      type: 'video'
    },
    {
      id: 3,
      title: 'Greenhouse Farming Basics',
      author: 'AgriTech Pro',
      category: 'Protected Cultivation',
      duration: '18:20',
      views: '67k',
      thumbnail: '/placeholder.svg',
      description: 'Complete guide to setting up and managing a greenhouse for year-round vegetable production.',
      date: '2 weeks ago',
      type: 'video'
    }
  ];

  const guides = [
    {
      id: 1,
      title: 'Seasonal Crop Calendar Guide',
      category: 'Planning',
      pages: '24 pages',
      downloads: '5.2k',
      image: '/placeholder.svg',
      description: 'Comprehensive guide on when to plant different crops based on regional climate patterns.',
      type: 'guide'
    },
    {
      id: 2,
      title: 'Organic Fertilizer Preparation',
      category: 'Soil Management',
      pages: '16 pages',
      downloads: '3.8k',
      image: '/placeholder.svg',
      description: 'DIY methods to create nutrient-rich organic fertilizers using farm waste and kitchen scraps.',
      type: 'guide'
    },
    {
      id: 3,
      title: 'Post-Harvest Storage Techniques',
      category: 'Storage',
      pages: '20 pages',
      downloads: '4.1k',
      image: '/placeholder.svg',
      description: 'Methods to extend shelf life and maintain quality of harvested produce.',
      type: 'guide'
    }
  ];

  const categories = ['All', 'Water Management', 'Pest Management', 'Crop Planning', 'Technology', 'Soil Health'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filterContent = (content: any[]) => {
    return content.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="pt-16">
        {/* Header */}
        <section className="bg-gradient-hero text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Knowledge Hub
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Learn modern farming techniques, sustainable practices, and expert insights
            </p>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="py-8 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search articles, videos, or guides..."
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

        {/* Content Tabs */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Tabs defaultValue="articles" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="articles" className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Articles
                </TabsTrigger>
                <TabsTrigger value="videos" className="flex items-center gap-2">
                  <Video className="h-4 w-4" />
                  Videos
                </TabsTrigger>
                <TabsTrigger value="guides" className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Guides
                </TabsTrigger>
              </TabsList>

              <TabsContent value="articles">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filterContent(articles).map((article) => (
                    <Card key={article.id} className="group hover:shadow-card transition-smooth border-border/50 bg-gradient-card">
                      <div className="relative overflow-hidden rounded-t-lg">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                        />
                        <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                          {article.category}
                        </Badge>
                      </div>
                      
                      <CardHeader>
                        <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {article.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {article.readTime}
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent>
                        <p className="text-muted-foreground mb-4 line-clamp-3">{article.excerpt}</p>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Eye className="h-4 w-4" />
                            {article.views} views
                          </div>
                          <Button variant="hero" size="sm">
                            Read More
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="videos">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filterContent(videos).map((video) => (
                    <Card key={video.id} className="group hover:shadow-card transition-smooth border-border/50 bg-gradient-card">
                      <div className="relative overflow-hidden rounded-t-lg">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                        />
                        <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                          {video.category}
                        </Badge>
                        <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded">
                          {video.duration}
                        </div>
                      </div>
                      
                      <CardHeader>
                        <CardTitle className="text-lg line-clamp-2">{video.title}</CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {video.author}
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent>
                        <p className="text-muted-foreground mb-4 line-clamp-3">{video.description}</p>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Eye className="h-4 w-4" />
                            {video.views} views
                          </div>
                          <Button variant="hero" size="sm">
                            Watch Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="guides">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filterContent(guides).map((guide) => (
                    <Card key={guide.id} className="group hover:shadow-card transition-smooth border-border/50 bg-gradient-card">
                      <div className="relative overflow-hidden rounded-t-lg">
                        <img
                          src={guide.image}
                          alt={guide.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                        />
                        <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                          {guide.category}
                        </Badge>
                      </div>
                      
                      <CardHeader>
                        <CardTitle className="text-lg line-clamp-2">{guide.title}</CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{guide.pages}</span>
                          <span>•</span>
                          <span>{guide.downloads} downloads</span>
                        </div>
                      </CardHeader>
                      
                      <CardContent>
                        <p className="text-muted-foreground mb-4 line-clamp-3">{guide.description}</p>
                        
                        <Button variant="hero" size="sm" className="w-full">
                          Download PDF
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Knowledge;