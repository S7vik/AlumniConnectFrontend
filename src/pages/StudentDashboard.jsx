import React, { useState } from 'react';
import { Users, Calendar, DollarSign, Search, BookOpen, Star, MessageSquare, TrendingUp, Bell, Settings, LogOut, Plus, Filter, Heart, Briefcase, MapPin, Clock } from 'lucide-react';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showNotifications, setShowNotifications] = useState(false);

  const mentorSuggestions = [
    {
      id: 1,
      name: "Dr. Priya Sharma",
      role: "Senior Data Scientist @ Google",
      batch: "CSE 2018",
      skills: ["Machine Learning", "Python", "TensorFlow"],
      experience: "6+ years",
      rating: 4.9,
      sessions: 150,
      image: "PS"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      role: "Product Manager @ Microsoft",
      batch: "CSE 2016",
      skills: ["Product Strategy", "Analytics", "Leadership"],
      experience: "8+ years",
      rating: 4.8,
      sessions: 200,
      image: "RK"
    },
    {
      id: 3,
      name: "Anita Patel",
      role: "Startup Founder",
      batch: "ECE 2019",
      skills: ["Entrepreneurship", "Business Development"],
      experience: "5+ years",
      rating: 4.9,
      sessions: 80,
      image: "AP"
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "Tech Talk: AI in Healthcare",
      date: "2025-09-25",
      time: "6:00 PM",
      location: "Virtual",
      attendees: 150,
      type: "Webinar"
    },
    {
      id: 2,
      title: "Annual Alumni Meet 2025",
      date: "2025-10-15",
      time: "10:00 AM",
      location: "College Auditorium",
      attendees: 500,
      type: "Reunion"
    },
    {
      id: 3,
      title: "Startup Pitch Competition",
      date: "2025-11-02",
      time: "2:00 PM",
      location: "Innovation Hub",
      attendees: 75,
      type: "Competition"
    }
  ];

  const fundraisingIdeas = [
    {
      id: 1,
      title: "EcoTrack - Carbon Footprint App",
      description: "Mobile app to track and reduce personal carbon footprint with gamification",
      team: ["You", "Sarah Chen", "Mike Johnson"],
      goal: 500000,
      raised: 125000,
      contributors: 15,
      category: "Environment"
    },
    {
      id: 2,
      title: "StudyBuddy - AI Tutor Platform",
      description: "AI-powered personalized tutoring platform for college students",
      team: ["You", "Alex Kumar"],
      goal: 750000,
      raised: 0,
      contributors: 0,
      category: "Education"
    }
  ];

  const connections = [
    { name: "Sarah Chen", role: "Final Year CSE", mutual: 12 },
    { name: "Alex Kumar", role: "Third Year ECE", mutual: 8 },
    { name: "Priya Verma", role: "Alumni - Software Engineer", mutual: 15 }
  ];

  const notifications = [
    { id: 1, type: "mentor", message: "Dr. Priya Sharma accepted your mentorship request", time: "2 hours ago" },
    { id: 2, type: "event", message: "New event: Tech Talk on AI in Healthcare", time: "5 hours ago" },
    { id: 3, type: "funding", message: "Your EcoTrack project received ₹25,000 funding", time: "1 day ago" }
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
                JS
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
                  JS
                </div>
                <h3 className="font-semibold text-gray-100">John Smith</h3>
                <p className="text-sm text-gray-400">Final Year CSE</p>
                <p className="text-sm text-emerald-400">Batch 2025</p>
              </div>
            </div>

            <nav className="space-y-2">
              <TabButton id="overview" label="Overview" icon={<TrendingUp className="w-5 h-5" />} />
              <TabButton id="mentors" label="Find Mentors" icon={<Users className="w-5 h-5" />} />
              <TabButton id="events" label="Events" icon={<Calendar className="w-5 h-5" />} />
              <TabButton id="fundraising" label="Fundraising" icon={<DollarSign className="w-5 h-5" />} />
              <TabButton id="network" label="My Network" icon={<Heart className="w-5 h-5" />} />
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 rounded-xl p-6 border border-emerald-400/20">
                  <h1 className="text-2xl font-bold text-gray-100 mb-2">Welcome back, John! 👋</h1>
                  <p className="text-gray-300">Here's what's happening in your network today</p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Mentors Connected</p>
                        <p className="text-2xl font-bold text-emerald-400">3</p>
                      </div>
                      <Users className="w-8 h-8 text-emerald-400" />
                    </div>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Events Attended</p>
                        <p className="text-2xl font-bold text-violet-400">12</p>
                      </div>
                      <Calendar className="w-8 h-8 text-violet-400" />
                    </div>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Funds Raised</p>
                        <p className="text-2xl font-bold text-rose-400">₹1.25L</p>
                      </div>
                      <DollarSign className="w-8 h-8 text-rose-400" />
                    </div>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Network Size</p>
                        <p className="text-2xl font-bold text-amber-400">45</p>
                      </div>
                      <Heart className="w-8 h-8 text-amber-400" />
                    </div>
                  </div>
                </div>

                {/* Recent Activity & Upcoming Events */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-lg font-semibold text-gray-100 mb-4">Upcoming Events</h3>
                    <div className="space-y-4">
                      {upcomingEvents.slice(0, 3).map(event => (
                        <div key={event.id} className="flex items-center space-x-4 p-3 bg-gray-700/30 rounded-lg">
                          <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-black" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-100 text-sm">{event.title}</h4>
                            <p className="text-xs text-gray-400">{event.date} • {event.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-lg font-semibold text-gray-100 mb-4">Recent Connections</h3>
                    <div className="space-y-4">
                      {connections.map((connection, index) => (
                        <div key={index} className="flex items-center space-x-4 p-3 bg-gray-700/30 rounded-lg">
                          <div className="w-10 h-10 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full flex items-center justify-center text-black font-semibold text-sm">
                            {connection.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-100 text-sm">{connection.name}</h4>
                            <p className="text-xs text-gray-400">{connection.role} • {connection.mutual} mutual</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'mentors' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-100">Find Mentors</h1>
                  <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <Filter className="w-4 h-4" />
                      <span>Filter</span>
                    </button>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <Search className="w-4 h-4" />
                      <span>Search</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {mentorSuggestions.map(mentor => (
                    <div key={mentor.id} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 hover:border-emerald-400/30 transition-all duration-300">
                      <div className="flex items-start space-x-4 mb-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center text-black font-bold text-xl">
                          {mentor.image}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-100">{mentor.name}</h3>
                          <p className="text-sm text-gray-400">{mentor.role}</p>
                          <p className="text-sm text-emerald-400">{mentor.batch}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Star className="w-4 h-4 text-amber-400 fill-current" />
                            <span className="text-sm text-gray-300">{mentor.rating}</span>
                            <span className="text-sm text-gray-500">({mentor.sessions} sessions)</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <p className="text-sm text-gray-400 mb-2">Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {mentor.skills.map((skill, index) => (
                            <span key={index} className="px-2 py-1 bg-emerald-400/20 text-emerald-400 rounded-full text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <button className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-400 to-teal-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                          Request Mentorship
                        </button>
                        <button className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-emerald-400 transition-colors">
                          <MessageSquare className="w-4 h-4" />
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
                  <h1 className="text-2xl font-bold text-gray-100">Events</h1>
                  <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <Filter className="w-4 h-4" />
                      <span>Filter</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {upcomingEvents.map(event => (
                    <div key={event.id} className="bg-gray-800/50 rounded-xl overflow-hidden border border-gray-700/50 hover:border-emerald-400/30 transition-all duration-300">
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="px-2 py-1 bg-emerald-400/20 text-emerald-400 rounded-full text-xs font-semibold">
                            {event.type}
                          </span>
                          <span className="text-xs text-gray-500">{event.attendees} attending</span>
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
                        </div>

                        <button className="w-full px-4 py-2 bg-gradient-to-r from-emerald-400 to-teal-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                          Register
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'fundraising' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-100">Fundraising</h1>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-400 to-teal-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                    <Plus className="w-4 h-4" />
                    <span>New Idea</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {fundraisingIdeas.map(idea => (
                    <div key={idea.id} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 hover:border-emerald-400/30 transition-all duration-300">
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2 py-1 bg-violet-400/20 text-violet-400 rounded-full text-xs font-semibold">
                          {idea.category}
                        </span>
                        <span className="text-xs text-gray-500">{idea.contributors} contributors</span>
                      </div>
                      
                      <h3 className="font-semibold text-gray-100 mb-2">{idea.title}</h3>
                      <p className="text-sm text-gray-400 mb-4">{idea.description}</p>
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Progress</span>
                          <span className="text-emerald-400">₹{(idea.raised / 1000).toFixed(0)}K / ₹{(idea.goal / 1000).toFixed(0)}K</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-emerald-400 to-teal-400 h-2 rounded-full"
                            style={{ width: `${(idea.raised / idea.goal) * 100}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm text-gray-400 mb-2">Team:</p>
                        <div className="flex items-center space-x-2">
                          {idea.team.map((member, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-700 text-gray-300 rounded-full text-xs">
                              {member}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button className="w-full px-4 py-2 bg-gradient-to-r from-violet-400 to-purple-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                        View Details
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'network' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-100">My Network</h1>
                  <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <Search className="w-4 h-4" />
                      <span>Find People</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {connections.concat([
                    { name: "Mike Johnson", role: "Alumni - Product Manager", mutual: 20 },
                    { name: "Lisa Wang", role: "Second Year CSE", mutual: 6 },
                    { name: "David Brown", role: "Alumni - Startup Founder", mutual: 18 }
                  ]).map((connection, index) => (
                    <div key={index} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 hover:border-emerald-400/30 transition-all duration-300 text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full flex items-center justify-center text-black font-bold text-xl mx-auto mb-4">
                        {connection.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <h3 className="font-semibold text-gray-100 mb-1">{connection.name}</h3>
                      <p className="text-sm text-gray-400 mb-2">{connection.role}</p>
                      <p className="text-xs text-emerald-400 mb-4">{connection.mutual} mutual connections</p>
                      <button className="w-full px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-emerald-400 hover:text-emerald-400 transition-colors">
                        Message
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

export default StudentDashboard;