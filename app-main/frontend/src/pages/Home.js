import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  Users,
  Calendar,
  Briefcase,
  Heart,
  Award,
  TrendingUp,
  MapPin,
  Star,
  ArrowRight,
  Play,
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [stats, setStats] = useState({
    totalAlumni: 12547,
    activeEvents: 15,
    jobPostings: 287,
    mentorshipPairs: 145,
  });

  const [recentEvents, setRecentEvents] = useState([
    {
      id: 1,
      title: "Annual Alumni Gala 2024",
      date: "2024-09-15",
      location: "Grand Ballroom",
      attendees: 250,
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Tech Industry Networking",
      date: "2024-09-20",
      location: "Innovation Hub",
      attendees: 85,
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Career Development Workshop",
      date: "2024-09-25",
      location: "Conference Center",
      attendees: 120,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop"
    }
  ]);

  const [featuredAlumni, setFeaturedAlumni] = useState([
    {
      id: 1,
      name: "Sarah Chen",
      title: "Senior Software Engineer",
      company: "Google",
      graduationYear: "2018",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      achievements: ["Tech Innovation Award", "Published Author"]
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      title: "Product Manager",
      company: "Microsoft",
      graduationYear: "2016",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      achievements: ["Product Excellence Award", "Team Leader"]
    },
    {
      id: 3,
      name: "Emily Johnson",
      title: "Data Scientist",
      company: "Netflix",
      graduationYear: "2017",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      achievements: ["AI Research Pioneer", "Conference Speaker"]
    }
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(`${API}/status`);
        console.log("Connected to backend:", response.data);
      } catch (error) {
        console.error("Backend connection error:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="container mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="w-fit">
                  Welcome to AlumniLink
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                  Connecting{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Alumni
                  </span>{" "}
                  Worldwide
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
                  Join thousands of alumni building meaningful connections, 
                  advancing careers, and giving back to the community.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link to="/directory" className="flex items-center">
                    Explore Directory
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="flex items-center">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Demo
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-blue-600">
                    {stats.totalAlumni.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">Alumni</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-green-600">
                    {stats.activeEvents}
                  </div>
                  <div className="text-sm text-muted-foreground">Events</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-purple-600">
                    {stats.jobPostings}
                  </div>
                  <div className="text-sm text-muted-foreground">Jobs</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-orange-600">
                    {stats.mentorshipPairs}
                  </div>
                  <div className="text-sm text-muted-foreground">Mentors</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 p-8 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-4 w-full h-full">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-white dark:bg-slate-800 rounded-lg shadow-lg flex items-center justify-center"
                      style={{
                        animation: `float ${3 + (i % 3)}s ease-in-out infinite`,
                        animationDelay: `${i * 0.2}s`
                      }}
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Everything You Need to Stay Connected
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover opportunities, build relationships, and make an impact through our comprehensive platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Users}
              title="Alumni Directory"
              description="Connect with thousands of alumni across industries and graduation years."
              link="/directory"
              color="blue"
            />
            <FeatureCard
              icon={Calendar}
              title="Events & Networking"
              description="Join exclusive events, reunions, and professional networking opportunities."
              link="/events"
              color="green"
            />
            <FeatureCard
              icon={Briefcase}
              title="Career Opportunities"
              description="Discover job openings and career advancement opportunities from fellow alumni."
              link="/careers"
              color="purple"
            />
            <FeatureCard
              icon={Award}
              title="Mentorship Program"
              description="Find mentors or become one to guide the next generation of professionals."
              link="/mentorship"
              color="orange"
            />
            <FeatureCard
              icon={Heart}
              title="Give Back"
              description="Support your alma mater and fellow alumni through donations and volunteering."
              link="/donations"
              color="red"
            />
            <FeatureCard
              icon={TrendingUp}
              title="Analytics & Insights"
              description="Track engagement, growth, and impact within the alumni community."
              link="/analytics"
              color="indigo"
            />
          </div>
        </div>
      </section>

      {/* Featured Alumni Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Alumni</h2>
            <p className="text-lg text-muted-foreground">
              Celebrating the achievements of our outstanding graduates
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredAlumni.map((alumni) => (
              <Card key={alumni.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="relative mb-4">
                    <img
                      src={alumni.image}
                      alt={alumni.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover"
                    />
                    <div className="absolute -top-2 -right-2 bg-yellow-400 rounded-full p-1">
                      <Star className="h-4 w-4 text-yellow-800" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{alumni.name}</h3>
                  <p className="text-muted-foreground text-sm mb-1">{alumni.title}</p>
                  <p className="font-medium text-sm mb-2">{alumni.company}</p>
                  <Badge variant="outline" className="mb-4">
                    Class of {alumni.graduationYear}
                  </Badge>
                  <div className="space-y-1">
                    {alumni.achievements.map((achievement, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {achievement}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Events Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Upcoming Events</h2>
              <p className="text-lg text-muted-foreground">
                Don't miss out on these exciting opportunities to connect
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/events">View All Events</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentEvents.map((event) => (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-black">
                      {new Date(event.date).toLocaleDateString()}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{event.title}</h3>
                  <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {event.location}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="h-4 w-4 mr-1" />
                    {event.attendees} attending
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <div className="space-y-6 text-white">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Connect with Your Alumni Network?
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Join thousands of alumni who are already building meaningful connections, 
              advancing their careers, and making a positive impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/directory">Browse Alumni</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Create Profile
              </Button>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description, link, color }) => {
  const colorMap = {
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600", 
    purple: "from-purple-500 to-purple-600",
    orange: "from-orange-500 to-orange-600",
    red: "from-red-500 to-red-600",
    indigo: "from-indigo-500 to-indigo-600",
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-6">
        <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${colorMap[color]} mb-4`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-muted-foreground mb-4">{description}</p>
        <Button variant="ghost" size="sm" asChild className="p-0 h-auto font-medium text-blue-600 hover:text-blue-700">
          <Link to={link} className="flex items-center">
            Learn More
            <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default Home;