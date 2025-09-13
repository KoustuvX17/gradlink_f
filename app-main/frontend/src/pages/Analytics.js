import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Users,
  TrendingUp,
  Calendar,
  Briefcase,
  Heart,
  Award,
  BarChart3,
  PieChart,
  Activity,
  Download,
} from "lucide-react";

const Analytics = () => {
  const stats = {
    totalUsers: 12547,
    activeUsers: 8432,
    newUsers: 342,
    events: 45,
    jobPostings: 287,
    donations: 156000,
    mentorshipPairs: 234,
    engagement: 78.5
  };

  const monthlyData = [
    { month: "Jan", users: 1200, events: 12, jobs: 45 },
    { month: "Feb", users: 1350, events: 15, jobs: 52 },
    { month: "Mar", users: 1180, events: 8, jobs: 38 },
    { month: "Apr", users: 1420, events: 18, jobs: 61 },
    { month: "May", users: 1680, events: 22, jobs: 74 },
    { month: "Jun", users: 1540, events: 19, jobs: 68 },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 border-b">
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Analytics Dashboard</h1>
              <p className="text-lg text-muted-foreground">
                Comprehensive insights into alumni engagement and platform performance.
              </p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button>
                <BarChart3 className="h-4 w-4 mr-2" />
                Custom Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Alumni"
            value={stats.totalUsers.toLocaleString()}
            change="+8.2%"
            trend="up"
            icon={Users}
            color="blue"
          />
          <MetricCard
            title="Active Users"
            value={stats.activeUsers.toLocaleString()}
            change="+12.5%"
            trend="up"
            icon={Activity}
            color="green"
          />
          <MetricCard
            title="Job Postings"
            value={stats.jobPostings.toLocaleString()}
            change="+5.8%"
            trend="up"
            icon={Briefcase}
            color="purple"
          />
          <MetricCard
            title="Total Donations"
            value={`$${(stats.donations / 1000).toFixed(0)}K`}
            change="+15.2%"
            trend="up"
            icon={Heart}
            color="red"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                User Growth
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-end justify-between space-x-2">
                {monthlyData.map((data, index) => (
                  <div key={data.month} className="flex flex-col items-center flex-1">
                    <div
                      className="w-full bg-blue-500 rounded-t-md"
                      style={{
                        height: `${(data.users / Math.max(...monthlyData.map(d => d.users))) * 200}px`
                      }}
                    ></div>
                    <span className="text-xs mt-2 text-muted-foreground">{data.month}</span>
                    <span className="text-xs font-medium">{data.users}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Engagement Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span className="text-sm">Directory Views</span>
                  </div>
                  <span className="text-sm font-medium">35%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm">Event Participation</span>
                  </div>
                  <span className="text-sm font-medium">28%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                    <span className="text-sm">Job Applications</span>
                  </div>
                  <span className="text-sm font-medium">22%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                    <span className="text-sm">Mentorship</span>
                  </div>
                  <span className="text-sm font-medium">15%</span>
                </div>
                
                <div className="pt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 via-green-500 via-purple-500 to-orange-500 h-2 rounded-full" style={{width: '78.5%'}}></div>
                  </div>
                  <p className="text-center text-sm text-muted-foreground mt-2">
                    Overall Engagement: 78.5%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <ActivityItem
                  icon={Users}
                  title="New Alumni Registration"
                  description="Sarah Johnson joined from Class of 2020"
                  time="2 hours ago"
                  color="blue"
                />
                <ActivityItem
                  icon={Calendar}
                  title="Event Created"
                  description="Tech Networking Mixer scheduled for Sept 25"
                  time="4 hours ago"
                  color="green"
                />
                <ActivityItem
                  icon={Briefcase}
                  title="Job Posted"
                  description="Senior Developer position at TechCorp"
                  time="6 hours ago"
                  color="purple"
                />
                <ActivityItem
                  icon={Heart}
                  title="Donation Received"
                  description="$500 donation from Class of 2015"
                  time="1 day ago"
                  color="red"
                />
                <ActivityItem
                  icon={Award}
                  title="Mentorship Match"
                  description="Mike connected with new mentee"
                  time="2 days ago"
                  color="yellow"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Performers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Most Active Alumni</p>
                    <p className="text-sm text-muted-foreground">Sarah Chen</p>
                  </div>
                  <Badge variant="secondary">47 interactions</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Top Event Organizer</p>
                    <p className="text-sm text-muted-foreground">Michael Rodriguez</p>
                  </div>
                  <Badge variant="secondary">8 events</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Leading Mentor</p>
                    <p className="text-sm text-muted-foreground">Emily Johnson</p>
                  </div>
                  <Badge variant="secondary">12 mentees</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Top Donor</p>
                    <p className="text-sm text-muted-foreground">Anonymous</p>
                  </div>
                  <Badge variant="secondary">$5,000</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, change, trend, icon: Icon, color }) => {
  const colorMap = {
    blue: "text-blue-500",
    green: "text-green-500",
    purple: "text-purple-500",
    red: "text-red-500",
    yellow: "text-yellow-500",
  };

  const bgColorMap = {
    blue: "bg-blue-50 dark:bg-blue-900/20",
    green: "bg-green-50 dark:bg-green-900/20",
    purple: "bg-purple-50 dark:bg-purple-900/20",
    red: "bg-red-50 dark:bg-red-900/20",
    yellow: "bg-yellow-50 dark:bg-yellow-900/20",
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
            <p className={`text-sm ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {change} from last month
            </p>
          </div>
          <div className={`p-3 rounded-full ${bgColorMap[color]}`}>
            <Icon className={`h-6 w-6 ${colorMap[color]}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const ActivityItem = ({ icon: Icon, title, description, time, color }) => {
  const colorMap = {
    blue: "text-blue-500 bg-blue-50 dark:bg-blue-900/20",
    green: "text-green-500 bg-green-50 dark:bg-green-900/20",
    purple: "text-purple-500 bg-purple-50 dark:bg-purple-900/20",
    red: "text-red-500 bg-red-50 dark:bg-red-900/20",
    yellow: "text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20",
  };

  return (
    <div className="flex items-start space-x-3">
      <div className={`p-2 rounded-full ${colorMap[color]}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
        <p className="text-xs text-muted-foreground mt-1">{time}</p>
      </div>
    </div>
  );
};

export default Analytics;