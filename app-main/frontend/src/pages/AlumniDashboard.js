import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { 
  Users, 
  Calendar, 
  Briefcase, 
  MessageCircle, 
  TrendingUp,
  Plus,
  Clock,
  CheckCircle,
  UserPlus,
  FileText
} from "lucide-react";

const AlumniDashboard = () => {
  const [user, setUser] = useState(null);
  const [mentorshipRequests, setMentorshipRequests] = useState([]);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handlePostJob = () => {
    // This would open a job posting form
    console.log("Post job clicked");
  };

  const handleAcceptMentorship = (requestId) => {
    // This would accept a mentorship request
    console.log("Accept mentorship:", requestId);
  };

  const mockMentorshipRequests = [
    {
      id: 1,
      studentName: "Alex Johnson",
      year: "2024",
      major: "Computer Science",
      message: "Looking for guidance on career paths in software engineering",
      requestedDate: "2024-01-15"
    },
    {
      id: 2,
      studentName: "Maria Garcia",
      year: "2025",
      major: "Business Administration",
      message: "Interested in learning about product management",
      requestedDate: "2024-01-12"
    }
  ];

  const mockEvents = [
    {
      id: 1,
      title: "Alumni Networking Mixer",
      date: "2024-02-15",
      location: "Downtown Conference Center",
      attendees: 45,
      type: "Networking"
    },
    {
      id: 2,
      title: "Career Panel Discussion",
      date: "2024-02-20",
      location: "Virtual",
      attendees: 120,
      type: "Career"
    }
  ];

  const mockJobPostings = [
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "Tech Innovations Inc.",
      location: "San Francisco, CA",
      postedDate: "2024-01-20",
      applications: 15
    },
    {
      id: 2,
      title: "Product Manager",
      company: "StartupXYZ",
      location: "Remote",
      postedDate: "2024-01-18",
      applications: 8
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.first_name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Alumni Dashboard - Mentor students and share opportunities
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <MessageCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Mentorship Requests</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">2</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                  <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Mentees</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">3</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <Briefcase className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Job Postings</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">2</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                  <Calendar className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Events Attending</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">2</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mentorship Requests */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center">
                <MessageCircle className="h-5 w-5 mr-2" />
                Mentorship Requests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockMentorshipRequests.map((request) => (
                  <div key={request.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {request.studentName}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {request.major} • Class of {request.year}
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                          "{request.message}"
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                          Requested: {request.requestedDate}
                        </p>
                      </div>
                      <div className="ml-4 flex flex-col space-y-2">
                        <Button size="sm" onClick={() => handleAcceptMentorship(request.id)}>
                          Accept
                        </Button>
                        <Button size="sm" variant="outline">
                          Decline
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Job Postings */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center">
                <Briefcase className="h-5 w-5 mr-2" />
                My Job Postings
              </CardTitle>
              <Button onClick={handlePostJob} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Post Job
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockJobPostings.map((job) => (
                  <div key={job.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {job.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {job.company} • {job.location}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          Posted: {job.postedDate} • {job.applications} applications
                        </p>
                      </div>
                      <Badge variant="outline">
                        Active
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockEvents.map((event) => (
                  <div key={event.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {event.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {event.date} • {event.location}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          {event.attendees} attendees
                        </p>
                        <Badge variant="outline" className="mt-2">
                          {event.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Post a Job Opportunity
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Become a Mentor
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Create an Event
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Share Success Story
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AlumniDashboard;
