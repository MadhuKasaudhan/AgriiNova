import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Brain, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  Droplets, 
  Coins, 
  Clock,
  Lightbulb,
  Loader2
} from 'lucide-react';

const CropPlanner = () => {
  const [location, setLocation] = useState('');
  const [soilType, setSoilType] = useState('');
  const [season, setSeason] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const generateRecommendations = async () => {
    if (!location || !soilType || !season) return;
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockRecommendations = [
        {
          id: 1,
          crop: 'Rice',
          confidence: 95,
          expectedYield: '4-5 tons/hectare',
          growthPeriod: '120-150 days',
          waterRequirement: 'High',
          profitability: 'High',
          tips: [
            'Plant during monsoon season for better water availability',
            'Use organic fertilizers for better soil health',
            'Monitor for pest diseases regularly'
          ]
        },
        {
          id: 2,
          crop: 'Wheat',
          confidence: 88,
          expectedYield: '3-4 tons/hectare',
          growthPeriod: '100-130 days',
          waterRequirement: 'Medium',
          profitability: 'Medium',
          tips: [
            'Ensure proper soil drainage',
            'Apply nitrogen fertilizer in split doses',
            'Harvest when moisture content is 12-14%'
          ]
        },
        {
          id: 3,
          crop: 'Sugarcane',
          confidence: 78,
          expectedYield: '60-80 tons/hectare',
          growthPeriod: '10-18 months',
          waterRequirement: 'Very High',
          profitability: 'Very High',
          tips: [
            'Requires consistent water supply throughout growth',
            'Plant healthy seed canes for better germination',
            'Regular weeding is essential in initial growth phase'
          ]
        }
      ];
      
      setRecommendations(mockRecommendations);
      setLoading(false);
    }, 2000);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'bg-success text-success-foreground';
    if (confidence >= 80) return 'bg-warning text-warning-foreground';
    return 'bg-muted text-muted-foreground';
  };

  const getProfitabilityIcon = (profitability: string) => {
    const icons = {
      'Very High': <Coins className="h-4 w-4 text-success" />,
      'High': <TrendingUp className="h-4 w-4 text-success" />,
      'Medium': <TrendingUp className="h-4 w-4 text-warning" />,
      'Low': <TrendingUp className="h-4 w-4 text-muted-foreground" />
    };
    return icons[profitability as keyof typeof icons] || <TrendingUp className="h-4 w-4" />;
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="pt-16">
        {/* Header */}
        <section className="bg-gradient-hero text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <Brain className="h-12 w-12 mr-4" />
              <h1 className="text-4xl sm:text-5xl font-bold">
                Smart Crop Planner
              </h1>
            </div>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Get AI-powered crop recommendations tailored to your soil, location, and planting season
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Input Form */}
              <div>
                <Card className="border-border/50 bg-gradient-card">
                  <CardHeader>
                    <CardTitle className="text-2xl">Farm Details</CardTitle>
                    <CardDescription>
                      Provide your farm information to get personalized crop recommendations
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="location" className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Location
                      </Label>
                      <Input
                        id="location"
                        placeholder="Enter your district or region"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="soil-type">Soil Type</Label>
                      <Select value={soilType} onValueChange={setSoilType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your soil type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="clay">Clay Soil</SelectItem>
                          <SelectItem value="sandy">Sandy Soil</SelectItem>
                          <SelectItem value="loamy">Loamy Soil</SelectItem>
                          <SelectItem value="silt">Silt Soil</SelectItem>
                          <SelectItem value="peat">Peat Soil</SelectItem>
                          <SelectItem value="chalk">Chalk Soil</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="season" className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Planting Season
                      </Label>
                      <Select value={season} onValueChange={setSeason}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select planting season" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kharif">Kharif (Monsoon)</SelectItem>
                          <SelectItem value="rabi">Rabi (Winter)</SelectItem>
                          <SelectItem value="zaid">Zaid (Summer)</SelectItem>
                          <SelectItem value="perennial">Perennial</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button 
                      onClick={generateRecommendations}
                      disabled={!location || !soilType || !season || loading}
                      className="w-full"
                      variant="hero"
                      size="lg"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Generating Recommendations...
                        </>
                      ) : (
                        <>
                          <Brain className="h-4 w-4 mr-2" />
                          Get Crop Recommendations
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Recommendations */}
              <div>
                {recommendations.length > 0 ? (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">
                      Recommended Crops for Your Farm
                    </h2>
                    
                    {recommendations.map((rec) => (
                      <Card key={rec.id} className="border-border/50 bg-gradient-card">
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-xl">{rec.crop}</CardTitle>
                            <Badge className={getConfidenceColor(rec.confidence)}>
                              {rec.confidence}% Match
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <p className="text-sm text-muted-foreground">Expected Yield</p>
                                <p className="font-medium">{rec.expectedYield}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <p className="text-sm text-muted-foreground">Growth Period</p>
                                <p className="font-medium">{rec.growthPeriod}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <Droplets className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <p className="text-sm text-muted-foreground">Water Needs</p>
                                <p className="font-medium">{rec.waterRequirement}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              {getProfitabilityIcon(rec.profitability)}
                              <div>
                                <p className="text-sm text-muted-foreground">Profitability</p>
                                <p className="font-medium">{rec.profitability}</p>
                              </div>
                            </div>
                          </div>
                          
                          <Separator />
                          
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Lightbulb className="h-4 w-4 text-warning" />
                              <p className="font-medium">Farming Tips</p>
                            </div>
                            <ul className="space-y-1 text-sm text-muted-foreground">
                              {rec.tips.map((tip: string, index: number) => (
                                <li key={index} className="flex items-start gap-2">
                                  <span className="text-primary mt-1">•</span>
                                  {tip}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card className="border-border/50 bg-gradient-card">
                    <CardContent className="py-12 text-center">
                      <Brain className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        Ready to Plan Your Crops?
                      </h3>
                      <p className="text-muted-foreground">
                        Fill in your farm details to get personalized crop recommendations 
                        powered by AI and agricultural expertise.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CropPlanner;