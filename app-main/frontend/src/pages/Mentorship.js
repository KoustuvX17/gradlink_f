import React, { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Search,
  Heart,
  Star,
  MessageCircle,
  Calendar,
  Award,
  Users,
  BookOpen,
  Target,
  TrendingUp,
} from "lucide-react";
import ProtectedRoute from "../components/ProtectedRoute";

const Mentorship = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExpertise, setSelectedExpertise] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const availableMentors = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      title: "Senior Software Engineer",
      company: "Google",
      graduationYear: "2015",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      expertise: ["Software Development", "Machine Learning", "Leadership", "Career Transition"],
      industry: "Technology",
      menteeCount: 12,
      rating: 4.9,
      reviewCount: 45,
      bio: "Passionate about helping new grads break into tech. 8+ years at Google, leading AI initiatives.",
      responseTime: "Usually responds within 24 hours",
      languages: ["English", "Mandarin"],
      sessionPrice: "Free",
      availability: "Available",
      achievements: ["Tech Lead at Google", "AI Conference Speaker", "Published Research Papers"],
      mentoringStyle: "Hands-on guidance with practical projects and real-world advice."
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      title: "VP of Product",
      company: "Microsoft",
      graduationYear: "2012",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      expertise: ["Product Management", "Strategy", "Team Leadership", "Startup Advice"],
      industry: "Technology",
      menteeCount: 18,
      rating: 4.8,
      reviewCount: 67,
      bio: "Helping product managers and entrepreneurs build successful products and teams.",
      responseTime: "Usually responds within 12 hours",
      languages: ["English", "Spanish"],
      sessionPrice: "$50/hour",
      availability: "Limited Slots",
      achievements: ["VP at Microsoft", "Founded 2 Startups", "Product Management Speaker"],
      mentoringStyle: "Strategic thinking combined with tactical execution advice."
    },
    {
      id: 3,
      name: "Emily Johnson",
      title: "Investment Director",
      company: "Goldman Sachs",
      graduationYear: "2013",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      expertise: ["Investment Banking", "Finance", "Networking", "MBA Prep"],
      industry: "Finance",
      menteeCount: 8,
      rating: 5.0,
      reviewCount: 32,
      bio: "Helping finance professionals advance their careers and navigate complex deals.",
      responseTime: "Usually responds within 48 hours",
      languages: ["English", "French"],
      sessionPrice: "$75/hour",
      availability: "Waitlist",
      achievements: ["Top Performer at Goldman", "MBA from Wharton", "CFA Charterholder"],
      mentoringStyle: "Structured approach focusing on technical skills and industry networking."
    },
    {
      id: 4,
      name: "David Park",
      title: "Marketing Director",
      company: "Apple",
      graduationYear: "2014",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      expertise: ["Digital Marketing", "Brand Strategy", "Creative Direction", "Analytics"],
      industry: "Technology",
      menteeCount: 15,
      rating: 4.7,
      reviewCount: 28,
      bio: "Creative marketing professional with experience in brand building and digital campaigns.",
      responseTime: "Usually responds within 6 hours",
      languages: ["English", "Korean"],
      sessionPrice: "Free",
      availability: "Available",
      achievements: ["Led Major Product Launches", "Award-Winning Campaigns", "Marketing Innovation"],
      mentoringStyle: "Creative problem-solving with data-driven decision making."
    }
  ];

  const mentorshipRequests = [
    {
      id: 1,
      mentorName: "Dr. Sarah Chen",
      status: "Accepted",
      requestDate: "2024-08-15",
      nextSession: "2024-09-18",
      topic: "Career transition to ML engineering",
      progress: 75
    },
    {
      id: 2,
      mentorName: "Michael Rodriguez",
      status: "Pending",
      requestDate: "2024-08-20",
      topic: "Product management interview prep",
      progress: 0
    }
  ];

  const expertiseAreas = [
    "Software Development", "Product Management", "Data Science", "Marketing", 
    "Finance", "Leadership", "Entrepreneurship", "Career Transition"
  ];

  const industries = ["Technology", "Finance", "Healthcare", "Consulting", "Marketing"];

  const filteredMentors = availableMentors.filter(mentor => {
    const matchesSearch = !searchQuery || 
      mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.expertise.some(exp => exp.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesExpertise = !selectedExpertise || mentor.expertise.includes(selectedExpertise);
    const matchesIndustry = !selectedIndustry || mentor.industry === selectedIndustry;
    
    return matchesSearch && matchesExpertise && matchesIndustry;
  });

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-slate-800 dark:to-slate-900 border-b">
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Mentorship Program</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect with experienced alumni who can guide your career journey. 
              Whether you're looking for industry insights, career advice, or skill development, 
              find the perfect mentor to help you succeed.
            </p>
            <div className="flex items-center justify-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{availableMentors.length}</div>
                <div className="text-sm text-muted-foreground">Available Mentors</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {availableMentors.reduce((total, mentor) => total + mentor.menteeCount, 0)}
                </div>
                <div className="text-sm text-muted-foreground">Active Mentees</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">4.8</div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-8">
        <Tabs defaultValue="find-mentor" className="space-y-6">
          <TabsList className={`grid w-full ${user?.role === 'student' ? 'grid-cols-2' : user?.role === 'alumni' ? 'grid-cols-3' : 'grid-cols-2'}`}>
            <TabsTrigger value="find-mentor">Find a Mentor</TabsTrigger>
            <TabsTrigger value="my-mentorship">My Mentorship</TabsTrigger>
            {user?.role === 'alumni' && (
              <TabsTrigger value="become-mentor">Become a Mentor</TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="find-mentor" className="space-y-6">
            {/* Search and Filters */}
            <div className="space-y-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name, company, or expertise..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Select value={selectedExpertise} onValueChange={setSelectedExpertise}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue placeholder="Expertise Area" />
                    </SelectTrigger>
                    <SelectContent>
                      {expertiseAreas.map(area => (
                        <SelectItem key={area} value={area}>{area}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map(industry => (
                        <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Button variant="outline" onClick={() => {
                    setSearchQuery("");
                    setSelectedExpertise("");
                    setSelectedIndustry("");
                  }}>
                    Clear
                  </Button>
                </div>
              </div>
            </div>

            {/* Mentors Grid */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Available Mentors</h2>
                <p className="text-muted-foreground">
                  {filteredMentors.length} mentors found
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredMentors.map((mentor) => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
              </div>

              {filteredMentors.length === 0 && (
                <div className="text-center py-12">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No mentors found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search criteria or filters
                  </p>
                  <Button onClick={() => {
                    setSearchQuery("");
                    setSelectedExpertise("");
                    setSelectedIndustry("");
                  }}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="my-mentorship" className="space-y-6">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">My Mentorship Journey</h2>
              
              {/* Active Mentorships */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Active Mentorships</h3>
                <div className="space-y-4">
                  {mentorshipRequests.map((request) => (
                    <MentorshipRequestCard key={request.id} request={request} />
                  ))}
                </div>
              </div>

              {/* Progress Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Your Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">2</div>
                      <div className="text-sm text-muted-foreground">Active Mentors</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">8</div>
                      <div className="text-sm text-muted-foreground">Sessions Completed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">75%</div>
                      <div className="text-sm text-muted-foreground">Goal Progress</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {user?.role === 'alumni' && (
            <TabsContent value="become-mentor" className="space-y-6">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Become a Mentor</h2>
                <p className="text-lg text-muted-foreground">
                  Share your expertise and help fellow alumni grow in their careers. 
                  Join our community of mentors making a difference.
                </p>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="text-center">
                  <CardContent className="p-6">
                    <Heart className="h-8 w-8 text-red-500 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Give Back</h3>
                    <p className="text-sm text-muted-foreground">
                      Help shape the next generation of professionals in your field
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="text-center">
                  <CardContent className="p-6">
                    <Users className="h-8 w-8 text-blue-500 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Build Network</h3>
                    <p className="text-sm text-muted-foreground">
                      Expand your professional network and meet talented individuals
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="text-center">
                  <CardContent className="p-6">
                    <Award className="h-8 w-8 text-yellow-500 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Develop Skills</h3>
                    <p className="text-sm text-muted-foreground">
                      Enhance your leadership and communication abilities
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Application Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Mentor Application</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Current Role</label>
                      <Input placeholder="e.g., Senior Software Engineer" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Years of Experience</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select experience" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3-5">3-5 years</SelectItem>
                          <SelectItem value="5-10">5-10 years</SelectItem>
                          <SelectItem value="10+">10+ years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Expertise Areas (Select all that apply)</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {expertiseAreas.map(area => (
                        <label key={area} className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded border-gray-300" />
                          <span className="text-sm">{area}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Why do you want to be a mentor?</label>
                    <textarea 
                      className="w-full p-3 border rounded-md h-24 resize-none"
                      placeholder="Share your motivation for mentoring..."
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Preferred Mentoring Style</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your style" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="structured">Structured Sessions</SelectItem>
                        <SelectItem value="flexible">Flexible Approach</SelectItem>
                        <SelectItem value="project">Project-Based</SelectItem>
                        <SelectItem value="casual">Casual Conversations</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button className="w-full" size="lg">
                    Submit Application
                  </Button>
                </CardContent>
              </Card>
            </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
      </div>
    </ProtectedRoute>
  );
};

const MentorCard = ({ mentor }) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4 mb-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={mentor.image} alt={mentor.name} />
            <AvatarFallback>{mentor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg">{mentor.name}</h3>
            <p className="text-muted-foreground text-sm">{mentor.title}</p>
            <p className="font-medium text-sm">{mentor.company}</p>
            <div className="flex items-center mt-1">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${
                      i < Math.floor(mentor.rating) 
                        ? "text-yellow-400 fill-current" 
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground ml-2">
                {mentor.rating} ({mentor.reviewCount} reviews)
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="font-semibold text-lg">{mentor.sessionPrice}</div>
            <Badge 
              variant={mentor.availability === "Available" ? "default" : "secondary"}
              className="text-xs"
            >
              {mentor.availability}
            </Badge>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {mentor.bio}
        </p>

        <div className="space-y-3 mb-4">
          <div>
            <span className="text-sm font-medium">Expertise:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {mentor.expertise.slice(0, 3).map((exp) => (
                <Badge key={exp} variant="outline" className="text-xs">
                  {exp}
                </Badge>
              ))}
              {mentor.expertise.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{mentor.expertise.length - 3} more
                </Badge>
              )}
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground">
            <div>• {mentor.menteeCount} active mentees</div>
            <div>• {mentor.responseTime}</div>
            <div>• Languages: {mentor.languages.join(", ")}</div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button className="flex-1">
            <MessageCircle className="h-4 w-4 mr-2" />
            Request Mentorship
          </Button>
          <Button variant="outline" size="icon">
            <BookOpen className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const MentorshipRequestCard = ({ request }) => {
  const statusColors = {
    Accepted: "bg-green-100 text-green-800",
    Pending: "bg-yellow-100 text-yellow-800",
    Declined: "bg-red-100 text-red-800"
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold">{request.mentorName}</h3>
            <p className="text-sm text-muted-foreground">{request.topic}</p>
          </div>
          <Badge className={statusColors[request.status]}>
            {request.status}
          </Badge>
        </div>
        
        <div className="space-y-2 text-sm text-muted-foreground mb-4">
          <div>Request sent: {new Date(request.requestDate).toLocaleDateString()}</div>
          {request.nextSession && (
            <div>Next session: {new Date(request.nextSession).toLocaleDateString()}</div>
          )}
        </div>
        
        {request.status === "Accepted" && (
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{request.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full" 
                style={{ width: `${request.progress}%` }}
              ></div>
            </div>
          </div>
        )}
        
        <div className="flex gap-2">
          {request.status === "Accepted" ? (
            <>
              <Button size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Session
              </Button>
              <Button size="sm" variant="outline">
                <MessageCircle className="h-4 w-4 mr-2" />
                Message
              </Button>
            </>
          ) : (
            <Button size="sm" variant="outline" disabled>
              Waiting for Response
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default Mentorship;