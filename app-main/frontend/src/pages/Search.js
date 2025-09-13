import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Search as SearchIcon,
  Users,
  Calendar,
  Briefcase,
  FileText,
  MapPin,
  Clock,
  Building,
  Filter,
  X,
} from "lucide-react";

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [activeTab, setActiveTab] = useState("all");

  // Mock search results
  const searchResults = {
    alumni: [
      {
        id: 1,
        type: "alumni",
        name: "Sarah Chen",
        title: "Senior Software Engineer at Google",
        location: "San Francisco, CA",
        graduationYear: "2018",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        relevance: "Software Engineer, React, Machine Learning"
      },
      {
        id: 2,
        type: "alumni",
        name: "Michael Rodriguez",
        title: "Product Manager at Microsoft",
        location: "Seattle, WA",
        graduationYear: "2016",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        relevance: "Product Management, Technology, Leadership"
      }
    ],
    events: [
      {
        id: 1,
        type: "event",
        title: "Tech Industry Networking Mixer",
        date: "2024-09-20",
        location: "Innovation Hub, Silicon Valley",
        attendees: 85,
        category: "Networking",
        relevance: "Technology, Networking, Career Development"
      },
      {
        id: 2,
        type: "event",
        title: "Annual Alumni Gala 2024",
        date: "2024-09-15",
        location: "Grand Ballroom, Downtown Hotel",
        attendees: 250,
        category: "Gala",
        relevance: "Alumni, Networking, Awards"
      }
    ],
    jobs: [
      {
        id: 1,
        type: "job",
        title: "Senior Software Engineer",
        company: "TechCorp Inc.",
        location: "San Francisco, CA",
        salary: "$150K - $200K",
        type: "Full-time",
        postedBy: "Sarah Chen",
        relevance: "React, Node.js, Senior Level"
      },
      {
        id: 2,
        type: "job",
        title: "Product Manager",
        company: "InnovateLabs",
        location: "New York, NY",
        salary: "$120K - $160K",
        type: "Full-time",
        postedBy: "Michael Rodriguez",
        relevance: "Product Strategy, Leadership"
      }
    ],
    content: [
      {
        id: 1,
        type: "content",
        title: "Career Development Workshop Series",
        description: "Learn from industry experts about career advancement strategies.",
        category: "Workshop",
        author: "Career Services",
        date: "2024-08-15",
        relevance: "Career, Professional Development"
      }
    ]
  };

  const filteredResults = (type) => {
    if (!query) return [];
    
    if (type === "all") {
      return [
        ...searchResults.alumni,
        ...searchResults.events,
        ...searchResults.jobs,
        ...searchResults.content
      ].filter(item => 
        item.name?.toLowerCase().includes(query.toLowerCase()) ||
        item.title?.toLowerCase().includes(query.toLowerCase()) ||
        item.relevance?.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    return searchResults[type]?.filter(item => 
      item.name?.toLowerCase().includes(query.toLowerCase()) ||
      item.title?.toLowerCase().includes(query.toLowerCase()) ||
      item.relevance?.toLowerCase().includes(query.toLowerCase())
    ) || [];
  };

  const handleSearch = (newQuery) => {
    setQuery(newQuery);
    if (newQuery) {
      setSearchParams({ q: newQuery });
    } else {
      setSearchParams({});
    }
  };

  useEffect(() => {
    const queryParam = searchParams.get("q");
    if (queryParam) {
      setQuery(queryParam);
    }
  }, [searchParams]);

  const allResults = filteredResults("all");
  const alumniResults = filteredResults("alumni");
  const eventResults = filteredResults("events");
  const jobResults = filteredResults("jobs");
  const contentResults = filteredResults("content");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-800 dark:to-slate-900 border-b">
        <div className="container mx-auto max-w-7xl px-4 py-8">
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold">Search Results</h1>
            
            {/* Search Bar */}
            <div className="max-w-2xl">
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search alumni, events, jobs, and more..."
                  value={query}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10 pr-10 h-12"
                />
                {query && (
                  <button
                    onClick={() => handleSearch("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {query && (
              <p className="text-muted-foreground">
                Showing results for "{query}" • {allResults.length} results found
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-8">
        {query ? (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All ({allResults.length})</TabsTrigger>
              <TabsTrigger value="alumni">Alumni ({alumniResults.length})</TabsTrigger>
              <TabsTrigger value="events">Events ({eventResults.length})</TabsTrigger>
              <TabsTrigger value="jobs">Jobs ({jobResults.length})</TabsTrigger>
              <TabsTrigger value="content">Content ({contentResults.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {allResults.length > 0 ? (
                <div className="space-y-4">
                  {allResults.map((result) => (
                    <SearchResultCard key={`${result.type}-${result.id}`} result={result} />
                  ))}
                </div>
              ) : (
                <NoResults query={query} />
              )}
            </TabsContent>

            <TabsContent value="alumni" className="space-y-4">
              {alumniResults.length > 0 ? (
                <div className="space-y-4">
                  {alumniResults.map((result) => (
                    <SearchResultCard key={result.id} result={result} />
                  ))}
                </div>
              ) : (
                <NoResults query={query} type="alumni" />
              )}
            </TabsContent>

            <TabsContent value="events" className="space-y-4">
              {eventResults.length > 0 ? (
                <div className="space-y-4">
                  {eventResults.map((result) => (
                    <SearchResultCard key={result.id} result={result} />
                  ))}
                </div>
              ) : (
                <NoResults query={query} type="events" />
              )}
            </TabsContent>

            <TabsContent value="jobs" className="space-y-4">
              {jobResults.length > 0 ? (
                <div className="space-y-4">
                  {jobResults.map((result) => (
                    <SearchResultCard key={result.id} result={result} />
                  ))}
                </div>
              ) : (
                <NoResults query={query} type="jobs" />
              )}
            </TabsContent>

            <TabsContent value="content" className="space-y-4">
              {contentResults.length > 0 ? (
                <div className="space-y-4">
                  {contentResults.map((result) => (
                    <SearchResultCard key={result.id} result={result} />
                  ))}
                </div>
              ) : (
                <NoResults query={query} type="content" />
              )}
            </TabsContent>
          </Tabs>
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
};

const SearchResultCard = ({ result }) => {
  const getIcon = (type) => {
    switch (type) {
      case "alumni":
        return Users;
      case "event":
        return Calendar;
      case "job":
        return Briefcase;
      case "content":
        return FileText;
      default:
        return FileText;
    }
  };

  const Icon = getIcon(result.type);

  return (
    <Card className="hover:shadow-md transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            {result.type === "alumni" ? (
              <Avatar className="h-12 w-12">
                <AvatarImage src={result.image} alt={result.name} />
                <AvatarFallback>{result.name?.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
            ) : (
              <div className="h-12 w-12 bg-secondary rounded-lg flex items-center justify-center">
                <Icon className="h-6 w-6 text-muted-foreground" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant="outline" className="text-xs">
                {result.type}
              </Badge>
            </div>

            <h3 className="font-semibold text-lg mb-2">
              {result.name || result.title}
            </h3>

            {result.type === "alumni" && (
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>{result.title}</p>
                <div className="flex items-center">
                  <MapPin className="h-3 w-3 mr-1" />
                  {result.location} • Class of {result.graduationYear}
                </div>
              </div>
            )}

            {result.type === "event" && (
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {new Date(result.date).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <MapPin className="h-3 w-3 mr-1" />
                  {result.location}
                </div>
                <div className="flex items-center">
                  <Users className="h-3 w-3 mr-1" />
                  {result.attendees} attending
                </div>
              </div>
            )}

            {result.type === "job" && (
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Building className="h-3 w-3 mr-1" />
                  {result.company}
                </div>
                <div className="flex items-center">
                  <MapPin className="h-3 w-3 mr-1" />
                  {result.location} • {result.type}
                </div>
                <p className="font-medium text-foreground">{result.salary}</p>
              </div>
            )}

            {result.type === "content" && (
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>{result.description}</p>
                <div className="flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {new Date(result.date).toLocaleDateString()} • {result.author}
                </div>
              </div>
            )}

            <div className="mt-3">
              <p className="text-xs text-muted-foreground">
                Relevant: {result.relevance}
              </p>
            </div>
          </div>

          <div className="flex-shrink-0">
            <Button variant="outline" size="sm">
              View Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const NoResults = ({ query, type }) => {
  return (
    <div className="text-center py-12">
      <SearchIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
      <h3 className="text-lg font-semibold mb-2">
        No {type || "results"} found for "{query}"
      </h3>
      <p className="text-muted-foreground mb-4">
        Try adjusting your search terms or browse our categories.
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        <Badge variant="outline" className="cursor-pointer hover:bg-accent">
          Popular searches
        </Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-accent">
          Software Engineer
        </Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-accent">
          Networking Events
        </Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-accent">
          Career Development
        </Badge>
      </div>
    </div>
  );
};

const EmptyState = () => {
  const popularSearches = [
    "Software Engineer", "Product Manager", "Data Scientist", "Marketing",
    "Networking Events", "Career Development", "Class of 2020", "Tech Jobs"
  ];

  return (
    <div className="text-center py-12">
      <SearchIcon className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
      <h2 className="text-2xl font-bold mb-4">Search Our Alumni Network</h2>
      <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
        Discover alumni, events, career opportunities, and more. 
        Start typing in the search box above to find what you're looking for.
      </p>
      
      <div className="space-y-4">
        <h3 className="font-semibold">Popular Searches</h3>
        <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
          {popularSearches.map((term) => (
            <Badge 
              key={term} 
              variant="outline" 
              className="cursor-pointer hover:bg-accent"
              onClick={() => window.location.href = `/search?q=${encodeURIComponent(term)}`}
            >
              {term}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Search;