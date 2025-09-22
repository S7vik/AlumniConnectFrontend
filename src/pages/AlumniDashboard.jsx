import React, { useState } from 'react';
import { Users, Calendar, DollarSign, Search, BookOpen, Star, MessageSquare, TrendingUp, Bell, Settings, LogOut, Plus, Filter, Heart, Briefcase, MapPin, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';

const AlumniDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showNotifications, setShowNotifications] = useState(false);

  const mentorshipRequests = [
    {
      id: 1,
      student: "Rahul Sharma",
      batch: "Final Year CSE",
      skills: ["React", "Node.js", "Machine Learning"],
      goals: "Looking to transition into full-stack development",
      message: "Hi, I'm interested in learning about your journey from college to tech lead at Google...",
      date: "2 days ago",
      status: "pending"
    },
    {
      id: 2,
      student: "Priya Patel",
      batch: "Third Year ECE",
      skills: ["Python", "Data Analysis", "Statistics"],
      goals: "Interested in data science career path",
      message: "Would love to learn about breaking into data science industry...",
      date: "1 week ago",
      status: "pending"
    },
    {
      id: 3,
      student: "Arjun Kumar",
      batch: "Second Year IT",
      skills: ["Java", "Spring Boot", "AWS"],
      goals: "Backend development and cloud technologies",
      message: "Seeking guidance on cloud architecture and backend best practices...",
      date: "3 days ago",
      status: "accepted"
    }
  ];

  const currentMentees = [
    {
      id: 1,
      name: "Sarah Chen",
      batch: "Final Year CSE",
      progress: 75,
      nextSession: "Tomorrow 6:00 PM",
      goals: "Product Management",
      sessionsCompleted: 8
    },
    {
      id: 2,
      name: "Mike Johnson",
      batch: "Third Year ECE", 
      progress: 60,
      nextSession: "Friday 4:00 PM",
      goals: "Software Engineering",
      sessionsCompleted: 5
    },
    {
      id: 3,
      name: "Lisa Wang",
      batch: "Final Year IT",
      progress: 90,
      nextSession: "Next week",
      goals: "Startup Founding",
      sessionsCompleted: 12
    }
  ];

  const fundingOpportunities = [
    {
      id: 1,
      title: "HealthTech Analytics Platform",
      team: ["Ravi Kumar", "Sneha Patel", "Arjun Mehta"],
      batch: "Final Year CSE",
      description: "AI-powered healthcare data analytics platform for hospitals",
      fundingGoal: 1000000,
      currentFunding: 350000,
      investors: 8,
      category: "HealthTech",
      stage: "Prototype"
    },
    {
      id: 2,
      title: "Smart Campus IoT System",
      team: ["Anita Verma", "Karan Singh"],
      batch: "Third Year ECE",
      description: "IoT-based smart campus management system for energy optimization",
      fundingGoal: 750000,
      currentFunding: 120000,
      investors: 3,
      category: "IoT",
      stage: "MVP"
    },
    {
      id: 3,
      title: "EduGame Learning Platform",
      team: ["Pooja Sharma", "Rohit Agarwal", "Neha Gupta"],
      batch: "Final Year IT",
      description: "Gamified learning platform for K-12 education with AR/VR integration",
      fundingGoal: 500000,
      currentFunding: 80000,
      investors: 5,
      category: "EdTech",
      stage: "Concept"
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "Annual Tech Alumni Meetup",
      date: "2025-10-15",
      time: "6:00 PM",
      location: "Bangalore Convention Center",
      attendees: 250,
      type: "Networking",
      role: "Organizer"
    },
    {
      id: 2,
      title: "Startup Pitch Day",
      date: "2025-11-02",
      time: "10:00 AM", 
      location: "Innovation Hub",
      attendees: 100,
      type: "Competition",
      role: "Judge"
    },
    {
      id: 3,
      title: "AI/ML Workshop",
      date: "2025-09-28",
      time: "2:00 PM",
      location: "Virtual",
      attendees: 180,
      type: "Workshop",
      role: "Speaker"
    }
  ];

  const contributionStats = [
    { label: "Total Mentees", value: "15", growth: "+3 this month" },
    { label: "Funds Contributed", value: "₹12.5L", growth: "+₹2L this quarter" },
    { label: "Events Organized", value: "8", growth: "+2 this year" },
    { label: "Network Impact", value: "450+", growth: "Students helped" }
  ];

  const notifications = [
    { id: 1, type: "mentorship", message: "New mentorship request from Rahul Sharma", time: "2 hours ago" },
    { id: 2, type: "funding", message: "HealthTech Analytics Platform updated their pitch", time: "4 hours ago" },
    { id: 3, type: "event", message: "Reminder: AI/ML Workshop tomorrow", time: "1 day ago" },
    { id: 4, type: "network", message: "Sarah Chen completed her mentorship program", time: "2 days ago" }
  ];

  const TabButton = ({ id, label, icon }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all duration-300 ${
        activeTab === id
          ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold'
          : 'text-gray-300 hover:text-emerald-400 hover:bg-gray-800/50'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-xl border-b border-gray-800/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                AlumniConnect
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-gray-300 hover:text-emerald-400 transition-colors"
                >
                  <Bell className="w-6 h-6" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-gray-800 rounded-lg shadow-xl border border-gray-700 z-50">
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-100 mb-3">Notifications</h3>
                      <div className="space-y-3">
                        {notifications.map(notification => (
                          <div key={notification.id} className="p-3 bg-gray-700/50 rounded-lg">
                            <p className="text-sm text-gray-300">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <button className="p-2 text-gray-300 hover:text-emerald-400 transition-colors">
                <Settings className="w-6 h-6" />
              </button>
              <div className="w-8 h-8 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full flex items-center justify-center text-black font-semibold">
                PS
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 space-y-2">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 mb-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full flex items-center justify-center text-black font-bold text-2xl mx-auto mb-4">
                  PS
                </div>
                <h3 className="font-semibold text-gray-100">Dr. Priya Sharma</h3>
                <p className="text-sm text-gray-400">Tech Lead @ Google</p>
                <p className="text-sm text-emerald-400">CSE 2018</p>
                <div className="mt-3 flex items-center justify-center space-x-2">
                  <Star className="w-4 h-4 text-amber-400 fill-current" />
                  <span className="text-sm text-gray-300">4.9 (150 reviews)</span>
                </div>
              </div>
            </div>

            <nav className="space-y-2">
              <TabButton id="overview" label="Overview" icon={<TrendingUp className="w-5 h-5" />} />
              <TabButton id="mentorship" label="Mentorship" icon={<Users className="w-5 h-5" />} />
              <TabButton id="funding" label="Funding Hub" icon={<DollarSign className="w-5 h-5" />} />
              <TabButton id="events" label="Events" icon={<Calendar className="w-5 h-5" />} />
              <TabButton id="network" label="Alumni Network" icon={<Heart className="w-5 h-5" />} />
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 rounded-xl p-6 border border-emerald-400/20">
                  <h1 className="text-2xl font-bold text-gray-100 mb-2">Welcome back, Dr. Sharma! 👋</h1>
                  <p className="text-gray-300">Your contributions are making a difference in students' lives</p>
                </div>

                {/* Impact Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {contributionStats.map((stat, index) => (
                    <div key={index} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                      <div>
                        <p className="text-gray-400 text-sm">{stat.label}</p>
                        <p className="text-2xl font-bold text-emerald-400 mb-1">{stat.value}</p>
                        <p className="text-xs text-gray-500">{stat.growth}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Actions & Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-lg font-semibold text-gray-100 mb-4">Pending Actions</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-amber-400/10 border border-amber-400/20 rounded-lg">
                        <div>
                          <p className="font-semibold text-gray-100 text-sm">Mentorship Requests</p>
                          <p className="text-xs text-gray-400">2 new requests pending review</p>
                        </div>
                        <button className="px-3 py-1 bg-amber-400/20 text-amber-400 rounded-lg text-xs font-semibold hover:bg-amber-400/30 transition-colors">
                          Review
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-violet-400/10 border border-violet-400/20 rounded-lg">
                        <div>
                          <p className="font-semibold text-gray-100 text-sm">Event Organization</p>
                          <p className="text-xs text-gray-400">Tech Meetup needs final approval</p>
                        </div>
                        <button className="px-3 py-1 bg-violet-400/20 text-violet-400 rounded-lg text-xs font-semibold hover:bg-violet-400/30 transition-colors">
                          Approve
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-emerald-400/10 border border-emerald-400/20 rounded-lg">
                        <div>
                          <p className="font-semibold text-gray-100 text-sm">Funding Opportunities</p>
                          <p className="text-xs text-gray-400">3 new startups seeking investment</p>
                        </div>
                        <button className="px-3 py-1 bg-emerald-400/20 text-emerald-400 rounded-lg text-xs font-semibold hover:bg-emerald-400/30 transition-colors">
                          Review
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-lg font-semibold text-gray-100 mb-4">Recent Mentee Progress</h3>
                    <div className="space-y-4">
                      {currentMentees.slice(0, 3).map(mentee => (
                        <div key={mentee.id} className="flex items-center space-x-4 p-3 bg-gray-700/30 rounded-lg">
                          <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center text-black font-semibold text-sm">
                            {mentee.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-100 text-sm">{mentee.name}</h4>
                            <p className="text-xs text-gray-400">{mentee.batch}</p>
                            <div className="w-full bg-gray-600 rounded-full h-1 mt-1">
                              <div 
                                className="bg-gradient-to-r from-emerald-400 to-teal-400 h-1 rounded-full"
                                style={{ width: `${mentee.progress}%` }}
                              ></div>
                            </div>
                          </div>
                          <span className="text-xs text-emerald-400 font-semibold">{mentee.progress}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'mentorship' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-100">Mentorship Management</h1>
                </div>

                {/* Mentorship Requests */}
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                  <h3 className="text-lg font-semibold text-gray-100 mb-4">Pending Requests</h3>
                  <div className="space-y-4">
                    {mentorshipRequests.filter(req => req.status === 'pending').map(request => (
                      <div key={request.id} className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-semibold text-gray-100">{request.student}</h4>
                            <p className="text-sm text-gray-400">{request.batch}</p>
                          </div>
                          <span className="text-xs text-gray-500">{request.date}</span>
                        </div>
                        
                        <p className="text-sm text-gray-300 mb-3">{request.message}</p>
                        
                        <div className="mb-3">
                          <p className="text-xs text-gray-400 mb-1">Skills:</p>
                          <div className="flex flex-wrap gap-1">
                            {request.skills.map((skill, index) => (
                              <span key={index} className="px-2 py-1 bg-emerald-400/20 text-emerald-400 rounded-full text-xs">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <p className="text-xs text-gray-400 mb-1">Career Goals:</p>
                          <p className="text-sm text-gray-300">{request.goals}</p>
                        </div>
                        
                        <div className="flex space-x-3">
                          <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-400 to-teal-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                            <CheckCircle className="w-4 h-4" />
                            <span>Accept</span>
                          </button>
                          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-red-400 hover:text-red-400 transition-colors">
                            <XCircle className="w-4 h-4" />
                            <span>Decline</span>
                          </button>
                          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-emerald-400 hover:text-emerald-400 transition-colors">
                            <MessageSquare className="w-4 h-4" />
                            <span>Message</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Current Mentees */}
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                  <h3 className="text-lg font-semibold text-gray-100 mb-4">Current Mentees</h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {currentMentees.map(mentee => (
                      <div key={mentee.id} className="p-4 bg-gray-700/30 rounded-lg">
                        <div className="flex items-center space-x-4 mb-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full flex items-center justify-center text-black font-semibold">
                            {mentee.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-100">{mentee.name}</h4>
                            <p className="text-sm text-gray-400">{mentee.batch}</p>
                            <p className="text-sm text-emerald-400">{mentee.goals}</p>
                          </div>
                        </div>
                        
                        <div className="mb-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-400">Progress</span>
                            <span className="text-emerald-400">{mentee.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-600 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-emerald-400 to-teal-400 h-2 rounded-full"
                              style={{ width: `${mentee.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center text-sm text-gray-400 mb-3">
                          <span>Sessions: {mentee.sessionsCompleted}</span>
                          <span>Next: {mentee.nextSession}</span>
                        </div>
                        
                        <button className="w-full px-4 py-2 bg-gradient-to-r from-violet-400 to-purple-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                          Schedule Session
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'funding' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-100">Funding Opportunities</h1>
                  <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <Filter className="w-4 h-4" />
                      <span>Filter</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {fundingOpportunities.map(opportunity => (
                    <div key={opportunity.id} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 hover:border-emerald-400/30 transition-all duration-300">
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2 py-1 bg-violet-400/20 text-violet-400 rounded-full text-xs font-semibold">
                          {opportunity.category}
                        </span>
                        <span className="px-2 py-1 bg-emerald-400/20 text-emerald-400 rounded-full text-xs">
                          {opportunity.stage}
                        </span>
                      </div>
                      
                      <h3 className="font-semibold text-gray-100 mb-2">{opportunity.title}</h3>
                      <p className="text-sm text-gray-400 mb-3">{opportunity.description}</p>
                      
                      <div className="mb-3">
                        <p className="text-xs text-gray-400 mb-1">Team ({opportunity.batch}):</p>
                        <div className="flex flex-wrap gap-1">
                          {opportunity.team.map((member, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-700 text-gray-300 rounded-full text-xs">
                              {member}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Funding Progress</span>
                          <span className="text-emerald-400">₹{(opportunity.currentFunding / 1000).toFixed(0)}K / ₹{(opportunity.fundingGoal / 1000).toFixed(0)}K</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-emerald-400 to-teal-400 h-2 rounded-full"
                            style={{ width: `${(opportunity.currentFunding / opportunity.fundingGoal) * 100}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{opportunity.investors} investors</p>
                      </div>

                      <div className="flex space-x-3">
                        <button className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-400 to-teal-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                          Invest
                        </button>
                        <button className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-emerald-400 hover:text-emerald-400 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'events' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-100">Events & Activities</h1>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-400 to-teal-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                    <Plus className="w-4 h-4" />
                    <span>Create Event</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {upcomingEvents.map(event => (
                    <div key={event.id} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 hover:border-emerald-400/30 transition-all duration-300">
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2 py-1 bg-emerald-400/20 text-emerald-400 rounded-full text-xs font-semibold">
                          {event.type}
                        </span>
                        <span className="px-2 py-1 bg-violet-400/20 text-violet-400 rounded-full text-xs">
                          {event.role}
                        </span>
                      </div>
                      
                      <h3 className="font-semibold text-gray-100 mb-2">{event.title}</h3>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <Clock className="w-4 h-4" />
                          <span>{event.date} • {event.time}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <Users className="w-4 h-4" />
                          <span>{event.attendees} attendees</span>
                        </div>
                      </div>

                      <button className="w-full px-4 py-2 bg-gradient-to-r from-violet-400 to-purple-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                        Manage Event
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'network' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-100">Alumni Network</h1>
                  <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <Search className="w-4 h-4" />
                      <span>Find Alumni</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: "Rajesh Kumar", role: "Product Manager @ Microsoft", batch: "CSE 2016", company: "Microsoft" },
                    { name: "Anita Patel", role: "Startup Founder", batch: "ECE 2019", company: "TechCorp" },
                    { name: "Vikram Singh", role: "Data Scientist @ Amazon", batch: "CSE 2017", company: "Amazon" },
                    { name: "Neha Gupta", role: "VP Engineering @ Flipkart", batch: "IT 2015", company: "Flipkart" },
                    { name: "Arjun Mehta", role: "Investment Banker", batch: "ECE 2018", company: "Goldman Sachs" },
                    { name: "Pooja Sharma", role: "UX Director @ Adobe", batch: "CSE 2019", company: "Adobe" }
                  ].map((alumni, index) => (
                    <div key={index} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 hover:border-emerald-400/30 transition-all duration-300 text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center text-black font-bold text-xl mx-auto mb-4">
                        {alumni.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <h3 className="font-semibold text-gray-100 mb-1">{alumni.name}</h3>
                      <p className="text-sm text-gray-400 mb-1">{alumni.role}</p>
                      <p className="text-sm text-emerald-400 mb-3">{alumni.batch}</p>
                      <button className="w-full px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-emerald-400 hover:text-emerald-400 transition-colors">
                        Connect
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumniDashboard;