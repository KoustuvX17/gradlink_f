import React, { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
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
  MapPin,
  Briefcase,
  DollarSign,
  Clock,
  Building,
  Users,
  BookOpen,
  Heart,
  ExternalLink,
  Filter,
  Plus,
  Bookmark,
} from "lucide-react";
import ProtectedRoute from "../components/ProtectedRoute";
import JobPostingForm from "../components/JobPostingForm";
import axios from "axios";

const Careers = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJobType, setSelectedJobType] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");
  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  // Listen for header search events
  useEffect(() => {
    const handleHeaderSearch = (event) => {
      setSearchQuery(event.detail.query);
    };

    window.addEventListener('headerSearch', handleHeaderSearch);
    return () => window.removeEventListener('headerSearch', handleHeaderSearch);
  }, []);

  // Fetch jobs from backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get("/api/jobs");
        setJobs(response.data);
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
        setError("Failed to load jobs. Please try again.");
        // Fallback to mock data if backend is not available
        setJobs(mockJobListings);
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleJobPosted = (newJob) => {
    setJobs(prevJobs => [newJob, ...prevJobs]);
  };

  const jobListings = [
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      type: "Full-time",
      remote: true,
      salary: "$150K - $200K",
      postedBy: "Sarah Chen",
      postedDate: "2024-08-25",
      applicants: 45,
      description: "Join our engineering team to build scalable web applications using React, Node.js, and AWS.",
      requirements: ["5+ years experience", "React/Node.js", "AWS", "Computer Science degree"],
      benefits: ["Health Insurance", "401k", "Remote Work", "Stock Options"],
      tags: ["React", "Node.js", "AWS", "Senior Level"],
      urgency: "high",
      companyLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "Product Manager",
      company: "InnovateLabs",
      location: "New York, NY",
      type: "Full-time",
      remote: false,
      salary: "$120K - $160K",
      postedBy: "Michael Rodriguez",
      postedDate: "2024-08-20",
      applicants: 32,
      description: "Lead product strategy and work cross-functionally to deliver innovative solutions.",
      requirements: ["3+ years PM experience", "MBA preferred", "Agile methodology", "Data analysis"],
      benefits: ["Health Insurance", "Flexible PTO", "Learning Budget", "Gym Membership"],
      tags: ["Product", "Strategy", "Leadership", "Mid Level"],
      urgency: "medium",
      companyLogo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=80&h=80&fit=crop",
      featured: false
    },
    {
      id: 3,
      title: "Data Scientist",
      company: "DataDriven Co.",
      location: "Seattle, WA",
      type: "Full-time",
      remote: true,
      salary: "$130K - $170K",
      postedBy: "Emily Johnson",
      postedDate: "2024-08-18",
      applicants: 28,
      description: "Analyze complex datasets to drive business insights and build predictive models.",
      requirements: ["PhD/MS in related field", "Python/R", "Machine Learning", "SQL"],
      benefits: ["Health Insurance", "Stock Options", "Remote Work", "Conference Budget"],
      tags: ["Python", "ML", "Analytics", "PhD Preferred"],
      urgency: "low",
      companyLogo: "https://images.unsplash.com/photo-1551651008-15c2-3b86c98f?w=80&h=80&fit=crop",
      featured: true
    },
    {
      id: 4,
      title: "UX Designer",
      company: "DesignStudio",
      location: "Austin, TX",
      type: "Contract",
      remote: true,
      salary: "$80K - $110K",
      postedBy: "Jennifer Smith",
      postedDate: "2024-08-15",
      applicants: 67,
      description: "Create user-centered designs for web and mobile applications.",
      requirements: ["3+ years UX design", "Figma/Sketch", "User research", "Portfolio required"],
      benefits: ["Flexible Schedule", "Creative Freedom", "Remote Work"],
      tags: ["UX", "Design", "Figma", "Portfolio"],
      urgency: "medium",
      companyLogo: "https://images.unsplash.com/photo-1572177812156-58036aae439c?w=80&h=80&fit=crop",
      featured: false
    },
    {
      id: 5,
      title: "Marketing Director",
      company: "GrowthCorp",
      location: "Chicago, IL",
      type: "Full-time",
      remote: false,
      salary: "$110K - $140K",
      postedBy: "David Park",
      postedDate: "2024-08-12",
      applicants: 21,
      description: "Lead our marketing team and develop strategies to drive customer acquisition.",
      requirements: ["5+ years marketing", "Digital marketing", "Team leadership", "Analytics"],
      benefits: ["Health Insurance", "Performance Bonus", "Professional Development"],
      tags: ["Marketing", "Leadership", "Digital", "Strategy"],
      urgency: "high",
      companyLogo: "https://images.unsplash.com/photo-1560472355-536de3962603?w=80&h=80&fit=crop",
      featured: false
    },
    {
      id: 6,
      title: "DevOps Engineer",
      company: "CloudTech Solutions",
      location: "Denver, CO",
      type: "Full-time",
      remote: true,
      salary: "$125K - $155K",
      postedBy: "Robert Williams",
      postedDate: "2024-08-10",
      applicants: 19,
      description: "Build and maintain scalable infrastructure using modern DevOps practices.",
      requirements: ["Docker/Kubernetes", "AWS/GCP", "CI/CD", "Linux/Unix"],
      benefits: ["Health Insurance", "Remote Work", "Tech Stipend", "Learning Budget"],
      tags: ["DevOps", "Kubernetes", "AWS", "Infrastructure"],
      urgency: "medium",
      companyLogo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=80&h=80&fit=crop",
      featured: false
    }
  ];

  const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];
  const locations = ["San Francisco, CA", "New York, NY", "Seattle, WA", "Austin, TX", "Chicago, IL", "Remote"];
  const experienceLevels = ["Entry Level", "Mid Level", "Senior Level", "Executive"];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = !searchQuery || 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = !selectedJobType || job.type === selectedJobType;
    const matchesLocation = !selectedLocation || 
      job.location.includes(selectedLocation) || 
      (selectedLocation === "Remote" && job.remote);
    const matchesExperience = !selectedExperience || 
      job.tags.some(tag => tag.includes(selectedExperience.replace(" ", " ")));
    
    return matchesSearch && matchesType && matchesLocation && matchesExperience;
  });

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 border-b">
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Career Opportunities</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover exciting job opportunities posted by fellow alumni and top companies. 
              Your next career move is just a click away.
            </p>
            <div className="flex items-center justify-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{jobs.length}</div>
                <div className="text-sm text-muted-foreground">Open Positions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {jobs.filter(job => job.remote).length}
                </div>
                <div className="text-sm text-muted-foreground">Remote Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {new Set(jobs.map(job => job.company)).size}
                </div>
                <div className="text-sm text-muted-foreground">Companies</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        {/* Search and Filters */}
        <div className="space-y-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search jobs, companies, or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="lg:min-w-[120px]">
                <Search className="h-4 w-4 mr-2" />
                Search Jobs
              </Button>
              {user?.role === 'alumni' && (
                <JobPostingForm onJobPosted={handleJobPosted}>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Post Job
                  </Button>
                </JobPostingForm>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select value={selectedJobType} onValueChange={setSelectedJobType}>
              <SelectTrigger>
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                {jobTypes.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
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

            <Select value={selectedExperience} onValueChange={setSelectedExperience}>
              <SelectTrigger>
                <SelectValue placeholder="Experience Level" />
              </SelectTrigger>
              <SelectContent>
                {experienceLevels.map(level => (
                  <SelectItem key={level} value={level}>{level}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              variant="outline" 
              onClick={() => {
                setSearchQuery("");
                setSelectedJobType("");
                setSelectedLocation("");
                setSelectedExperience("");
              }}
            >
              <Filter className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Featured Jobs */}
        <div className="space-y-6 mb-8">
          <h2 className="text-2xl font-bold">Featured Opportunities</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredJobs.filter(job => job.featured).map((job) => (
              <FeaturedJobCard key={job.id} job={job} />
            ))}
          </div>
        </div>

        {/* All Jobs */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">All Job Listings</h2>
            <div className="flex items-center gap-4">
              <p className="text-muted-foreground">
                {filteredJobs.length} jobs found
              </p>
              <Select defaultValue="recent">
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="salary">Highest Salary</SelectItem>
                  <SelectItem value="company">Company A-Z</SelectItem>
                  <SelectItem value="location">Location</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 dark:bg-gray-700 h-32 rounded-lg"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}

          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or filters
              </p>
              <Button onClick={() => {
                setSearchQuery("");
                setSelectedJobType("");
                setSelectedLocation("");
                setSelectedExperience("");
              }}>
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </div>
      </div>
    </ProtectedRoute>
  );
};

const FeaturedJobCard = ({ job }) => {
  const urgencyColors = {
    high: "bg-red-100 text-red-800",
    medium: "bg-yellow-100 text-yellow-800",
    low: "bg-green-100 text-green-800"
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-2 border-blue-200">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img
              src={job.companyLogo}
              alt={job.company}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div>
              <h3 className="font-bold text-xl">{job.title}</h3>
              <p className="text-muted-foreground">{job.company}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className="bg-blue-100 text-blue-800">Featured</Badge>
            <Badge className={urgencyColors[job.urgency]}>
              {job.urgency === "high" ? "Urgent" : job.urgency === "medium" ? "Priority" : "Standard"}
            </Badge>
          </div>
        </div>

        <p className="text-muted-foreground mb-4 line-clamp-2">{job.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div className="flex items-center text-muted-foreground">
            <MapPin className="h-4 w-4 mr-2" />
            {job.location} {job.remote && "• Remote"}
          </div>
          <div className="flex items-center text-muted-foreground">
            <DollarSign className="h-4 w-4 mr-2" />
            {job.salary}
          </div>
          <div className="flex items-center text-muted-foreground">
            <Briefcase className="h-4 w-4 mr-2" />
            {job.type}
          </div>
          <div className="flex items-center text-muted-foreground">
            <Users className="h-4 w-4 mr-2" />
            {job.applicants} applicants
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {job.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Posted by {job.posted_by_name || job.postedBy} • {new Date(job.posted_date || job.postedDate).toLocaleDateString()}
          </div>
          <div className="flex gap-2">
            <Button size="sm">Apply Now</Button>
            <Button size="sm" variant="outline">
              <Bookmark className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const JobCard = ({ job }) => {
  const urgencyColors = {
    high: "bg-red-100 text-red-800",
    medium: "bg-yellow-100 text-yellow-800",
    low: "bg-green-100 text-green-800"
  };

  return (
    <Card className="hover:shadow-md transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4 flex-1">
            <img
              src={job.company_logo || job.companyLogo || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop"}
              alt={job.company}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold text-lg truncate">{job.title}</h3>
                {job.featured && (
                  <Badge className="bg-blue-100 text-blue-800 text-xs">Featured</Badge>
                )}
                <Badge className={`${urgencyColors[job.urgency]} text-xs`}>
                  {job.urgency === "high" ? "Urgent" : job.urgency === "medium" ? "Priority" : "Standard"}
                </Badge>
              </div>
              <p className="text-muted-foreground mb-2">{job.company}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {job.location} {job.remote && "• Remote"}
                </div>
                <div className="flex items-center">
                  <DollarSign className="h-4 w-4 mr-1" />
                  {job.salary}
                </div>
                <div className="flex items-center">
                  <Briefcase className="h-4 w-4 mr-1" />
                  {job.type}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {new Date(job.postedDate).toLocaleDateString()}
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {job.description}
              </p>

              <div className="flex flex-wrap gap-1 mb-3">
                {job.tags.slice(0, 5).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {job.tags.length > 5 && (
                  <Badge variant="outline" className="text-xs">
                    +{job.tags.length - 5} more
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Posted by {job.posted_by_name || job.postedBy} • {job.applicants} applicants
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Bookmark className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                  <Button size="sm">Apply</Button>
                  <Button size="sm" variant="outline">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Careers;