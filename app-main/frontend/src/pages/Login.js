import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Eye, EyeOff, Mail, Lock, Github, Chrome } from "lucide-react";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }
    
    setIsLoading(true);
    setError("");

    try {
      const response = await axios.post("/api/auth/login", {
        email: formData.email,
        password: formData.password
      });

      // Store token and user data
      localStorage.setItem("token", response.data.access_token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // Redirect based on role
      if (response.data.user.role === "student") {
        navigate("/student-dashboard");
      } else if (response.data.user.role === "alumni") {
        navigate("/alumni-dashboard");
      } else if (response.data.user.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="hidden lg:block space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-12 w-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                AL
              </div>
              <span className="font-bold text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AlumniLink
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Welcome Back to Your Alumni Community
            </h1>
            <p className="text-lg text-muted-foreground">
              Connect with thousands of alumni, discover opportunities, and build meaningful relationships that last a lifetime.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-blue-600">12,547</div>
                <div className="text-sm text-muted-foreground">Alumni Members</div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-green-600">287</div>
                <div className="text-sm text-muted-foreground">Job Opportunities</div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-purple-600">45</div>
                <div className="text-sm text-muted-foreground">Active Events</div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-orange-600">156</div>
                <div className="text-sm text-muted-foreground">Mentors Available</div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-medium text-foreground">What our alumni say:</p>
              <blockquote className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
                <p className="text-sm italic text-muted-foreground mb-2">
                  "AlumniLink helped me find my dream job and connect with amazing mentors. The community is truly supportive!"
                </p>
                <cite className="text-sm font-medium">- Sarah Chen, Class of 2018</cite>
              </blockquote>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full max-w-md mx-auto">
          <Card className="shadow-2xl">
            <CardHeader className="space-y-4 text-center">
              <div className="lg:hidden flex items-center justify-center space-x-3">
                <div className="h-8 w-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                  AL
                </div>
                <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AlumniLink
                </span>
              </div>
              <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
              <p className="text-muted-foreground">
                Welcome back! Please sign in to your account.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                  <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john.doe@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 text-sm">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      className="rounded border-gray-300"
                    />
                    <span>Remember me</span>
                  </label>
                  <Link to="/forgot-password" className="text-sm text-blue-600 hover:text-blue-700">
                    Forgot password?
                  </Link>
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? "Signing In..." : "Sign In"}
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="w-full">
                  <Chrome className="h-4 w-4 mr-2" />
                  Google
                </Button>
                <Button variant="outline" className="w-full">
                  <Github className="h-4 w-4 mr-2" />
                  GitHub
                </Button>
              </div>

              <div className="text-center space-y-4">
                <p className="text-sm text-muted-foreground">
                  Don't have an account?{" "}
                  <Link to="/signup" className="text-blue-600 hover:text-blue-700 font-medium">
                    Create Account
                  </Link>
                </p>
                
                <div className="pt-4 border-t">
                  <p className="text-xs text-muted-foreground mb-2">Demo Accounts:</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="outline" className="text-xs cursor-pointer hover:bg-accent" 
                          onClick={() => setFormData({email: "admin@alumnilink.com", password: "admin123", rememberMe: false})}>
                      Admin Demo
                    </Badge>
                    <Badge variant="outline" className="text-xs cursor-pointer hover:bg-accent"
                          onClick={() => setFormData({email: "alumni@example.com", password: "password123", rememberMe: false})}>
                      Alumni Demo
                    </Badge>
                    <Badge variant="outline" className="text-xs cursor-pointer hover:bg-accent"
                          onClick={() => setFormData({email: "student@example.com", password: "password123", rememberMe: false})}>
                      Student Demo
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 AlumniLink. All rights reserved.</p>
            <div className="flex justify-center space-x-4 mt-2">
              <Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link>
              <span>•</span>
              <Link to="/terms" className="hover:text-foreground">Terms of Service</Link>
              <span>•</span>
              <Link to="/support" className="hover:text-foreground">Support</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;