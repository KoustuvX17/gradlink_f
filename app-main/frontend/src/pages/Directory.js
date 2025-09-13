import React, { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Search,
  Filter,
  MapPin,
  Briefcase,
  GraduationCap,
  Mail,
  Linkedin,
  Globe,
  Calendar,
  Users,
} from "lucide-react";

const Directory = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [filteredAlumni, setFilteredAlumni] = useState([]);

  // Listen for header search events
  useEffect(() => {
    const handleHeaderSearch = (event) => {
      setSearchQuery(event.detail.query);
    };

    window.addEventListener('headerSearch', handleHeaderSearch);
    return () => window.removeEventListener('headerSearch', handleHeaderSearch);
  }, []);

  const mockAlumni = [
    {
      id: 1,
      name: "Sarah Chen",
      title: "Senior Software Engineer",
      company: "Google",
      location: "San Francisco, CA",
      graduationYear: "2018",
      major: "Computer Science",
      industry: "Technology",
      bio: "Passionate about AI/ML and building scalable systems. Love mentoring new grads.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      skills: ["React", "Python", "Machine Learning", "AWS"],
      availableForMentorship: true,
      connections: 342,
      email: "sarah.chen@email.com",
      linkedin: "linkedin.com/in/sarahchen",
      website: "sarahchen.dev"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      title: "Product Manager",
      company: "Microsoft",
      location: "Seattle, WA",
      graduationYear: "2016",
      major: "Business Administration",
      industry: "Technology",
      bio: "Building products that millions of users love. Always excited to help fellow alumni.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      skills: ["Product Strategy", "Data Analysis", "Leadership", "Agile"],
      availableForMentorship: true,
      connections: 567,
      email: "michael.r@email.com",
      linkedin: "linkedin.com/in/michaelrodriguez"
    },
    {
      id: 3,
      name: "Emily Johnson",
      title: "Data Scientist",
      company: "Netflix",
      location: "Los Angeles, CA",
      graduationYear: "2017",
      major: "Statistics",
      industry: "Entertainment",
      bio: "Using data to tell compelling stories and drive business decisions.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      skills: ["Python", "R", "SQL", "Tableau", "Machine Learning"],
      availableForMentorship: false,
      connections: 298,
      email: "emily.j@email.com",
      linkedin: "linkedin.com/in/emilyjohnson"
    },
    {
      id: 4,
      name: "David Park",
      title: "Investment Banker",
      company: "Goldman Sachs",
      location: "New York, NY",
      graduationYear: "2015",
      major: "Finance",
      industry: "Finance",
      bio: "Helping companies grow through strategic financial solutions.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      skills: ["Financial Analysis", "Valuation", "M&A", "Excel"],
      availableForMentorship: true,
      connections: 789,
      email: "david.park@email.com",
      linkedin: "linkedin.com/in/davidpark"
    },
    {
      id: 5,
      name: "Jennifer Smith",
      title: "Marketing Director",
      company: "Apple",
      location: "Cupertino, CA",
      graduationYear: "2014",
      major: "Marketing",
      industry: "Technology",
      bio: "Creating memorable brand experiences and driving customer engagement.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      skills: ["Brand Strategy", "Digital Marketing", "Analytics", "Creative"],
      availableForMentorship: true,
      connections: 456,
      email: "jennifer.s@email.com",
      linkedin: "linkedin.com/in/jennifersmith",
      website: "jensmith.com"
    },
    {
      id: 6,
      name: "Robert Williams",
      title: "Healthcare Consultant",
      company: "McKinsey & Company",
      location: "Boston, MA",
      graduationYear: "2019",
      major: "Public Health",
      industry: "Healthcare",
      bio: "Improving healthcare delivery through strategic consulting and innovation.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face",
      skills: ["Strategy", "Healthcare", "Analytics", "Project Management"],
      availableForMentorship: false,
      connections: 234,
      email: "robert.w@email.com",
      linkedin: "linkedin.com/in/robertwilliams"
    }
  ];

  const industries = ["Technology", "Finance", "Healthcare", "Entertainment", "Consulting"];
  const graduationYears = ["2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021"];
  const locations = ["San Francisco, CA", "Seattle, WA", "Los Angeles, CA", "New York, NY", "Boston, MA"];

  useEffect(() => {
    let filtered = mockAlumni;

    if (searchQuery) {
      filtered = filtered.filter(alumni =>
        alumni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alumni.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alumni.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alumni.major.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedYear) {
      filtered = filtered.filter(alumni => alumni.graduationYear === selectedYear);
    }

    if (selectedIndustry) {
      filtered = filtered.filter(alumni => alumni.industry === selectedIndustry);
    }

    if (selectedLocation) {
      filtered = filtered.filter(alumni => alumni.location === selectedLocation);
    }

    setFilteredAlumni(filtered);
  }, [searchQuery, selectedYear, selectedIndustry, selectedLocation]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedYear("");
    setSelectedIndustry("");
    setSelectedLocation("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 border-b">
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Alumni Directory</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect with thousands of alumni across industries, locations, and graduation years. 
              Build meaningful relationships that last a lifetime.
            </p>
            <div className="flex items-center justify-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{mockAlumni.length}+</div>
                <div className="text-sm text-muted-foreground">Alumni</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{industries.length}+</div>
                <div className="text-sm text-muted-foreground">Industries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{locations.length}+</div>
                <div className="text-sm text-muted-foreground">Cities</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Search and Filters */}
        <div className="space-y-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, company, title, or major..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
            </div>
            <Button className="lg:w-auto">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger>
                <SelectValue placeholder="Graduation Year" />
              </SelectTrigger>
              <SelectContent>
                {graduationYears.map(year => (
                  <SelectItem key={year} value={year}>Class of {year}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
              <SelectTrigger>
                <SelectValue placeholder="Industry" />
              </SelectTrigger>
              <SelectContent>
                {industries.map(industry => (
                  <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map(location => (
                  <SelectItem key={location} value={location}>{location}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              variant="outline" 
              onClick={clearFilters}
              className="flex items-center justify-center"
            >
              <Filter className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          </div>

          {/* Active Filters */}
          {(selectedYear || selectedIndustry || selectedLocation || searchQuery) && (
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {searchQuery && (
                <Badge variant="secondary">
                  Search: "{searchQuery}"
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="ml-1 hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {selectedYear && (
                <Badge variant="secondary">
                  Class of {selectedYear}
                  <button 
                    onClick={() => setSelectedYear("")}
                    className="ml-1 hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {selectedIndustry && (
                <Badge variant="secondary">
                  {selectedIndustry}
                  <button 
                    onClick={() => setSelectedIndustry("")}
                    className="ml-1 hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {selectedLocation && (
                <Badge variant="secondary">
                  {selectedLocation}
                  <button 
                    onClick={() => setSelectedLocation("")}
                    className="ml-1 hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* Results Summary */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-muted-foreground">
            Showing {filteredAlumni.length} of {mockAlumni.length} alumni
          </p>
          <Select defaultValue="name">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name (A-Z)</SelectItem>
              <SelectItem value="year">Graduation Year</SelectItem>
              <SelectItem value="company">Company</SelectItem>
              <SelectItem value="location">Location</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Alumni Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAlumni.map((alumni) => (
            <AlumniCard key={alumni.id} alumni={alumni} />
          ))}
        </div>

        {filteredAlumni.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No alumni found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or filters
            </p>
            <Button onClick={clearFilters}>Clear All Filters</Button>
          </div>
        )}
      </div>
    </div>
  );
};

const AlumniCard = ({ alumni }) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4 mb-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={alumni.image} alt={alumni.name} />
            <AvatarFallback>{alumni.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg truncate">{alumni.name}</h3>
            <p className="text-muted-foreground text-sm truncate">{alumni.title}</p>
            <p className="font-medium text-sm">{alumni.company}</p>
            {alumni.availableForMentorship && (
              <Badge variant="secondary" className="mt-1 bg-green-100 text-green-800">
                Available for Mentorship
              </Badge>
            )}
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <GraduationCap className="h-4 w-4 mr-2" />
            Class of {alumni.graduationYear} • {alumni.major}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-2" />
            {alumni.location}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Briefcase className="h-4 w-4 mr-2" />
            {alumni.industry}
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {alumni.bio}
        </p>

        <div className="flex flex-wrap gap-1 mb-4">
          {alumni.skills.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {alumni.skills.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{alumni.skills.length - 3} more
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="h-4 w-4 mr-1" />
            {alumni.connections} connections
          </div>
          <div className="flex space-x-2">
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
              <Mail className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
              <Linkedin className="h-4 w-4" />
            </Button>
            {alumni.website && (
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                <Globe className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t">
          <Button className="w-full" size="sm">
            View Profile
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default Directory;