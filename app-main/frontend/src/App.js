import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/theme-provider";

// Import all page components
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Directory from "./pages/Directory";
import Events from "./pages/Events";
import Mentorship from "./pages/Mentorship";
import Careers from "./pages/Careers";
import Analytics from "./pages/Analytics";
import Donations from "./pages/Donations";
import Search from "./pages/Search";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import StudentDashboard from "./pages/StudentDashboard";
import AlumniDashboard from "./pages/AlumniDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="alumni-ui-theme">
      <div className="App min-h-screen bg-background">
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/directory" element={<Directory />} />
                <Route path="/events" element={<Events />} />
                <Route path="/mentorship" element={<Mentorship />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/donations" element={<Donations />} />
                <Route path="/search" element={<Search />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/student-dashboard" element={<StudentDashboard />} />
                <Route path="/alumni-dashboard" element={<AlumniDashboard />} />
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}

export default App;