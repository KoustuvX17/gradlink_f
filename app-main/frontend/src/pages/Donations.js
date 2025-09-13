import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Heart,
  DollarSign,
  Users,
  Trophy,
  Star,
  CreditCard,
  Shield,
  CheckCircle,
  Target,
  Award,
  TrendingUp,
  Gift,
} from "lucide-react";

const Donations = () => {
  const [donationAmount, setDonationAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);

  const donationStats = {
    totalRaised: 156000,
    totalDonors: 342,
    averageDonation: 456,
    goalProgress: 78
  };

  const campaigns = [
    {
      id: 1,
      title: "Student Scholarship Fund",
      description: "Supporting academically excellent students who need financial assistance.",
      goal: 50000,
      raised: 42500,
      donors: 125,
      daysLeft: 45,
      category: "Education",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=400&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Alumni Emergency Relief Fund",
      description: "Providing support to alumni facing unexpected financial hardships.",
      goal: 25000,
      raised: 18750,
      donors: 89,
      daysLeft: 30,
      category: "Relief",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Campus Infrastructure Improvement",
      description: "Upgrading facilities and technology for current and future students.",
      goal: 100000,
      raised: 65000,
      donors: 156,
      daysLeft: 60,
      category: "Infrastructure",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=200&fit=crop"
    }
  ];

  const topDonors = [
    { name: "Anonymous", amount: 5000, year: "1995" },
    { name: "John Smith", amount: 3500, year: "2001" },
    { name: "Sarah Johnson", amount: 2800, year: "2008" },
    { name: "Michael Chen", amount: 2500, year: "2012" },
    { name: "Emily Davis", amount: 2000, year: "2005" }
  ];

  const impactStories = [
    {
      title: "Maria's Success Story",
      description: "With scholarship support, Maria graduated summa cum laude and now works at Google.",
      impact: "Full 4-year scholarship recipient",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      title: "New Computer Lab",
      description: "Alumni donations funded a state-of-the-art computer lab serving 500+ students.",
      impact: "20 new workstations installed",
      image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=100&h=100&fit=crop"
    }
  ];

  const quickAmounts = [25, 50, 100, 250, 500, 1000];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-50 to-rose-50 dark:from-slate-800 dark:to-slate-900 border-b">
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Give Back to Your Community</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your support helps create opportunities for current students and strengthens our alumni network. 
              Every contribution makes a difference.
            </p>
            <div className="flex items-center justify-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">
                  ${(donationStats.totalRaised / 1000).toFixed(0)}K
                </div>
                <div className="text-sm text-muted-foreground">Total Raised</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-rose-600">{donationStats.totalDonors}</div>
                <div className="text-sm text-muted-foreground">Donors</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  ${donationStats.averageDonation}
                </div>
                <div className="text-sm text-muted-foreground">Avg Donation</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-8">
        <Tabs defaultValue="donate" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="donate">Make Donation</TabsTrigger>
            <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
            <TabsTrigger value="impact">Impact Stories</TabsTrigger>
            <TabsTrigger value="recognition">Recognition</TabsTrigger>
          </TabsList>

          <TabsContent value="donate" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Donation Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Heart className="h-5 w-5 mr-2 text-red-500" />
                      Make a Donation
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-medium mb-4">Choose Amount</h3>
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        {quickAmounts.map(amount => (
                          <Button
                            key={amount}
                            variant={donationAmount === amount ? "default" : "outline"}
                            onClick={() => {
                              setDonationAmount(amount);
                              setCustomAmount("");
                            }}
                          >
                            ${amount}
                          </Button>
                        ))}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Input
                          type="number"
                          placeholder="Custom amount"
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setDonationAmount(parseInt(e.target.value) || 0);
                          }}
                          className="flex-1"
                        />
                        <span className="text-muted-foreground">USD</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-4">Select Fund</h3>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="fund" defaultChecked />
                          <span>General Alumni Fund</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="fund" />
                          <span>Student Scholarships</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="fund" />
                          <span>Campus Infrastructure</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="fund" />
                          <span>Emergency Relief Fund</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-4">Donation Frequency</h3>
                      <div className="flex space-x-4">
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="frequency" defaultChecked />
                          <span>One-time</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="frequency" />
                          <span>Monthly</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="frequency" />
                          <span>Annually</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-medium">Donor Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input placeholder="First Name" />
                        <Input placeholder="Last Name" />
                        <Input type="email" placeholder="Email Address" className="md:col-span-2" />
                      </div>
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={isAnonymous}
                          onChange={(e) => setIsAnonymous(e.target.checked)}
                        />
                        <span>Make this donation anonymous</span>
                      </label>
                    </div>

                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-medium">Total Donation:</span>
                        <span className="text-2xl font-bold">${donationAmount}</span>
                      </div>
                      <Button className="w-full" size="lg">
                        <CreditCard className="h-4 w-4 mr-2" />
                        Donate Now
                      </Button>
                      <p className="text-xs text-muted-foreground text-center mt-2 flex items-center justify-center">
                        <Shield className="h-3 w-3 mr-1" />
                        Secure payment processing
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Donation Impact */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Target className="h-5 w-5 mr-2 text-blue-500" />
                      Your Impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600">${donationAmount}</div>
                        <p className="text-sm text-muted-foreground">Your donation</p>
                      </div>
                      
                      <div className="space-y-3">
                        {donationAmount >= 25 && (
                          <div className="flex items-center text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            Provides textbooks for 1 student
                          </div>
                        )}
                        {donationAmount >= 100 && (
                          <div className="flex items-center text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            Funds a career counseling session
                          </div>
                        )}
                        {donationAmount >= 250 && (
                          <div className="flex items-center text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            Supports a scholarship application
                          </div>
                        )}
                        {donationAmount >= 500 && (
                          <div className="flex items-center text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            Enables equipment upgrades
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Tax Information</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    <p>Your donation is tax-deductible. You will receive a receipt via email for your records.</p>
                    <p className="mt-2">Tax ID: 12-3456789</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="campaigns" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaigns.map(campaign => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="impact" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">Success Stories</h2>
                <div className="space-y-6">
                  {impactStories.map((story, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <img
                            src={story.image}
                            alt={story.title}
                            className="w-16 h-16 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold mb-2">{story.title}</h3>
                            <p className="text-muted-foreground text-sm mb-2">{story.description}</p>
                            <Badge variant="outline">{story.impact}</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-6">Impact Metrics</h2>
                <div className="space-y-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Students Supported</p>
                          <p className="text-2xl font-bold">156</p>
                        </div>
                        <Users className="h-8 w-8 text-blue-500" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Scholarships Awarded</p>
                          <p className="text-2xl font-bold">42</p>
                        </div>
                        <Award className="h-8 w-8 text-yellow-500" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Infrastructure Projects</p>
                          <p className="text-2xl font-bold">8</p>
                        </div>
                        <TrendingUp className="h-8 w-8 text-green-500" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="recognition" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
                    Top Donors This Year
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topDonors.map((donor, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold text-sm">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium">{donor.name}</p>
                            <p className="text-sm text-muted-foreground">Class of {donor.year}</p>
                          </div>
                        </div>
                        <Badge variant="secondary">${donor.amount.toLocaleString()}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Gift className="h-5 w-5 mr-2 text-purple-500" />
                    Recognition Levels
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Bronze Circle</p>
                        <p className="text-sm text-muted-foreground">$25 - $99</p>
                      </div>
                      <Badge variant="outline">Certificate</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Silver Circle</p>
                        <p className="text-sm text-muted-foreground">$100 - $499</p>
                      </div>
                      <Badge variant="outline">Plaque</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Gold Circle</p>
                        <p className="text-sm text-muted-foreground">$500 - $999</p>
                      </div>
                      <Badge variant="outline">Annual Report</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Platinum Circle</p>
                        <p className="text-sm text-muted-foreground">$1,000+</p>
                      </div>
                      <Badge>Named Recognition</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

const CampaignCard = ({ campaign }) => {
  const progress = (campaign.raised / campaign.goal) * 100;

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="aspect-video relative">
        <img
          src={campaign.image}
          alt={campaign.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <Badge>{campaign.category}</Badge>
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="font-semibold text-lg mb-2">{campaign.title}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {campaign.description}
        </p>
        
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{progress.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="font-medium">${campaign.raised.toLocaleString()}</span>
            <span className="text-muted-foreground">of ${campaign.goal.toLocaleString()}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{campaign.donors} donors</span>
            <span>{campaign.daysLeft} days left</span>
          </div>
        </div>
        
        <Button className="w-full mt-4">
          <Heart className="h-4 w-4 mr-2" />
          Donate Now
        </Button>
      </CardContent>
    </Card>
  );
};

export default Donations;