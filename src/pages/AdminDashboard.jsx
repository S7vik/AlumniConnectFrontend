import React, { useState } from 'react';
import { Users, Calendar, DollarSign, Search, BookOpen, Star, MessageSquare, TrendingUp, Bell, Settings, LogOut, Plus, Filter, Heart, Briefcase, MapPin, Clock, CheckCircle, XCircle, Eye, BarChart3, Shield, AlertTriangle, Activity } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showNotifications, setShowNotifications] = useState(false);

  const pendingApprovals = [
    {
      id: 1,
      type: "user",
      name: "Rohit Sharma",
      email: "rohit.sharma@example.com",
      role: "Alumni",
      batch: "CSE 2020",
      company: "Google",
      status: "pending",
      submittedDate: "2025-09-18",
      resumeUrl: "/resume1.pdf"
    },
    {
      id: 2,
      type: "event",
      title: "AI Workshop 2025",
      organizer: "Dr. Priya Sharma",
      date: "2025-10-15",
      location: "Main Auditorium",
      expectedAttendees: 200,
      status: "pending",
      submittedDate: "2025-09-17"
    },
    {
      id: 3,
      type: "funding",
      title: "EcoTech Solutions",
      team: ["Arjun Patel", "Sneha Kumar"],
      fundingGoal: 750000,
      category: "Sustainability",
      status: "pending",
      submittedDate: "2025-09-16"
    }
  ];

  const systemStats = [
    { label: "Total Users", value: "7,523", change: "+245 this month", trend: "up" },
    { label: "Active Alumni", value: "3,142", change: "+89 this month", trend: "up" },
    { label: "Current Students", value: "4,381", change: "+156 this month", trend: "up" },
    { label: "Total Events", value: "127", change: "+12 this quarter", trend: "up" }
  ];

  const engagementStats = [
    { label: "Mentorship Connections", value: "892", change: "+67 this month" },
    { label: "Events This Month", value: "24", change: "+8 vs last month" },
    { label: "Funds Raised", value: "₹2.4Cr", change: "+₹45L this quarter" },
    { label: "Success Rate", value: "94%", change: "+2% improvement" }
  ];

  const recentActivity = [
    { type: "user_joined", user: "Anita Verma", action: "joined as Alumni", time: "2 hours ago" },
    { type: "event_created", user: "Rajesh Kumar", action: "created Tech Talk event", time: "4 hours ago" },
    { type: "mentorship", user: "Sarah Chen", action: "started mentorship with Dr. Priya", time: "6 hours ago" },
    { type: "funding", user: "EcoTrack Team", action: "received ₹50K funding", time: "1 day ago" },
    { type: "event_completed", user: "System", action: "Annual Meetup completed (300 attendees)", time: "2 days ago" }
  ];

  const reportedIssues = [
    {
      id: 1,
      type: "technical",
      title: "Login Issues with Google SSO",
      reporter: "Multiple Users",
      severity: "high",
      status: "investigating",
      date: "2025-09-19"
    },
    {
      id: 2,
      type: "content",
      title: "Inappropriate Content in Forum",
      reporter: "Sarah Chen",
      severity: "medium",
      status: "resolved",
      date: "2025-09-18"
    },
    {
      id: 3,
      type: "user",
      title: "Spam Profile Reports",
      reporter: "Auto-Detection",
      severity: "low",
      status: "pending",
      date: "2025-09-17"
    }
  ];

  const notifications = [
    { id: 1, type: "approval", message: "3 new user registrations awaiting approval", time: "1 hour ago" },
    { id: 2, type: "system", message: "Server maintenance scheduled for tonight", time: "3 hours ago" },
    { id: 3, type: "alert", message: "High traffic detected - scaling servers", time: "5 hours ago" },
    { id: 4, type: "report", message: "Weekly engagement report is ready", time: "1 day ago" }
  ];

  const userManagement = [
    {
      id: 1,
      name: "Dr. Priya Sharma",
      email: "priya.sharma@example.com",
      role: "Alumni",
      batch: "CSE 2018",
      joinDate: "2025-01-15",
      status: "active",
      mentees: 15,
      events: 8
    },
    {
      id: 2,
      name: "Rahul Kumar",
      email: "rahul.kumar@example.com", 
      role: "Student",
      batch: "Final Year CSE",
      joinDate: "2025-08-10",
      status: "active",
      mentors: 2,
      events: 12
    },
    {
      id: 3,
      name: "Anita Patel",
      email: "anita.patel@example.com",
      role: "Alumni", 
      batch: "ECE 2019",
      joinDate: "2025-02-20",
      status: "inactive",
      mentees: 8,
      events: 3
    }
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
                AlumniConnect Admin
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
                      <h3 className="font-semibold text-gray-100 mb-3">Admin Notifications</h3>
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
              <div className="w-8 h-8 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full flex items-center justify-center text-black font-semibold">
                AS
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
                <div className="w-20 h-20 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full flex items-center justify-center text-black font-bold text-2xl mx-auto mb-4">
                  AS
                </div>
                <h3 className="font-semibold text-gray-100">Admin System</h3>
                <p className="text-sm text-gray-400">Platform Administrator</p>
                <div className="mt-3 flex items-center justify-center">
                  <span className="px-2 py-1 bg-rose-400/20 text-rose-400 rounded-full text-xs font-semibold">
                    Super Admin
                  </span>
                </div>
              </div>
            </div>

            <nav className="space-y-2">
              <TabButton id="overview" label="Overview" icon={<BarChart3 className="w-5 h-5" />} />
              <TabButton id="users" label="User Management" icon={<Users className="w-5 h-5" />} />
              <TabButton id="approvals" label="Approvals" icon={<CheckCircle className="w-5 h-5" />} />
              <TabButton id="events" label="Events" icon={<Calendar className="w-5 h-5" />} />
              <TabButton id="analytics" label="Analytics" icon={<TrendingUp className="w-5 h-5" />} />
              <TabButton id="reports" label="Reports & Issues" icon={<AlertTriangle className="w-5 h-5" />} />
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-rose-500/20 via-pink-500/20 to-orange-500/20 rounded-xl p-6 border border-rose-400/20">
                  <h1 className="text-2xl font-bold text-gray-100 mb-2">Admin Dashboard Overview 📊</h1>
                  <p className="text-gray-300">Monitor and manage the AlumniConnect platform</p>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {systemStats.map((stat, index) => (
                    <div key={index} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                      <div>
                        <p className="text-gray-400 text-sm">{stat.label}</p>
                        <p className="text-2xl font-bold text-emerald-400 mb-1">{stat.value}</p>
                        <p className="text-xs text-emerald-300">{stat.change}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Engagement Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {engagementStats.map((stat, index) => (
                    <div key={index} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                      <div>
                        <p className="text-gray-400 text-sm">{stat.label}</p>
                        <p className="text-2xl font-bold text-violet-400 mb-1">{stat.value}</p>
                        <p className="text-xs text-gray-500">{stat.change}</p>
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
                          <p className="font-semibold text-gray-100 text-sm">User Approvals</p>
                          <p className="text-xs text-gray-400">{pendingApprovals.filter(p => p.type === 'user').length} pending registrations</p>
                        </div>
                        <button className="px-3 py-1 bg-amber-400/20 text-amber-400 rounded-lg text-xs font-semibold hover:bg-amber-400/30 transition-colors">
                          Review
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-violet-400/10 border border-violet-400/20 rounded-lg">
                        <div>
                          <p className="font-semibold text-gray-100 text-sm">Event Approvals</p>
                          <p className="text-xs text-gray-400">{pendingApprovals.filter(p => p.type === 'event').length} events need approval</p>
                        </div>
                        <button className="px-3 py-1 bg-violet-400/20 text-violet-400 rounded-lg text-xs font-semibold hover:bg-violet-400/30 transition-colors">
                          Review
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-rose-400/10 border border-rose-400/20 rounded-lg">
                        <div>
                          <p className="font-semibold text-gray-100 text-sm">System Issues</p>
                          <p className="text-xs text-gray-400">{reportedIssues.filter(i => i.status === 'pending').length} issues need attention</p>
                        </div>
                        <button className="px-3 py-1 bg-rose-400/20 text-rose-400 rounded-lg text-xs font-semibold hover:bg-rose-400/30 transition-colors">
                          Review
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-lg font-semibold text-gray-100 mb-4">Recent Platform Activity</h3>
                    <div className="space-y-4">
                      {recentActivity.slice(0, 5).map((activity, index) => (
                        <div key={index} className="flex items-center space-x-4 p-3 bg-gray-700/30 rounded-lg">
                          <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center">
                            <Activity className="w-5 h-5 text-black" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-100"><span className="font-semibold">{activity.user}</span> {activity.action}</p>
                            <p className="text-xs text-gray-500">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-100">User Management</h1>
                  <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <Search className="w-4 h-4" />
                      <span>Search Users</span>
                    </button>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <Filter className="w-4 h-4" />
                      <span>Filter</span>
                    </button>
                  </div>
                </div>

                <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden">
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-100 mb-4">All Users</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-700/50">
                            <th className="text-left py-3 px-4 text-gray-400 text-sm font-semibold">User</th>
                            <th className="text-left py-3 px-4 text-gray-400 text-sm font-semibold">Role</th>
                            <th className="text-left py-3 px-4 text-gray-400 text-sm font-semibold">Join Date</th>
                            <th className="text-left py-3 px-4 text-gray-400 text-sm font-semibold">Status</th>
                            <th className="text-left py-3 px-4 text-gray-400 text-sm font-semibold">Activity</th>
                            <th className="text-left py-3 px-4 text-gray-400 text-sm font-semibold">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {userManagement.map(user => (
                            <tr key={user.id} className="border-b border-gray-700/30 hover:bg-gray-700/20">
                              <td className="py-4 px-4">
                                <div className="flex items-center space-x-3">
                                  <div className="w-10 h-10 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full flex items-center justify-center text-black font-semibold text-sm">
                                    {user.name.split(' ').map(n => n[0]).join('')}
                                  </div>
                                  <div>
                                    <p className="font-semibold text-gray-100 text-sm">{user.name}</p>
                                    <p className="text-xs text-gray-400">{user.email}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                  user.role === 'Alumni' ? 'bg-emerald-400/20 text-emerald-400' : 'bg-violet-400/20 text-violet-400'
                                }`}>
                                  {user.role}
                                </span>
                                <p className="text-xs text-gray-500 mt-1">{user.batch}</p>
                              </td>
                              <td className="py-4 px-4">
                                <p className="text-sm text-gray-300">{user.joinDate}</p>
                              </td>
                              <td className="py-4 px-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                  user.status === 'active' ? 'bg-green-400/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                                }`}>
                                  {user.status}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                <div className="text-xs text-gray-400">
                                  {user.role === 'Alumni' ? (
                                    <>
                                      <p>{user.mentees} mentees</p>
                                      <p>{user.events} events</p>
                                    </>
                                  ) : (
                                    <>
                                      <p>{user.mentors} mentors</p>
                                      <p>{user.events} events</p>
                                    </>
                                  )}
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex space-x-2">
                                  <button className="p-1 text-gray-400 hover:text-emerald-400 transition-colors">
                                    <Eye className="w-4 h-4" />
                                  </button>
                                  <button className="p-1 text-gray-400 hover:text-amber-400 transition-colors">
                                    <Settings className="w-4 h-4" />
                                  </button>
                                  <button className="p-1 text-gray-400 hover:text-red-400 transition-colors">
                                    <Shield className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'approvals' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-100">Pending Approvals</h1>
                  <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <Filter className="w-4 h-4" />
                      <span>Filter</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  {pendingApprovals.map(approval => (
                    <div key={approval.id} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            approval.type === 'user' ? 'bg-violet-400/20 text-violet-400' :
                            approval.type === 'event' ? 'bg-emerald-400/20 text-emerald-400' :
                            'bg-amber-400/20 text-amber-400'
                          }`}>
                            {approval.type.toUpperCase()}
                          </span>
                          <span className="text-xs text-gray-500">{approval.submittedDate}</span>
                        </div>
                        <span className="px-2 py-1 bg-amber-400/20 text-amber-400 rounded-full text-xs font-semibold">
                          PENDING
                        </span>
                      </div>

                      {approval.type === 'user' && (
                        <>
                          <h3 className="font-semibold text-gray-100 mb-2">{approval.name}</h3>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                              <p className="text-xs text-gray-400">Email</p>
                              <p className="text-sm text-gray-300">{approval.email}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400">Role & Batch</p>
                              <p className="text-sm text-gray-300">{approval.role} - {approval.batch}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400">Company</p>
                              <p className="text-sm text-gray-300">{approval.company}</p>
                            </div>
                          </div>
                        </>
                      )}

                      {approval.type === 'event' && (
                        <>
                          <h3 className="font-semibold text-gray-100 mb-2">{approval.title}</h3>
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                            <div>
                              <p className="text-xs text-gray-400">Organizer</p>
                              <p className="text-sm text-gray-300">{approval.organizer}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400">Date</p>
                              <p className="text-sm text-gray-300">{approval.date}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400">Location</p>
                              <p className="text-sm text-gray-300">{approval.location}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400">Expected Attendees</p>
                              <p className="text-sm text-gray-300">{approval.expectedAttendees}</p>
                            </div>
                          </div>
                        </>
                      )}

                      {approval.type === 'funding' && (
                        <>
                          <h3 className="font-semibold text-gray-100 mb-2">{approval.title}</h3>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                              <p className="text-xs text-gray-400">Team</p>
                              <p className="text-sm text-gray-300">{approval.team.join(', ')}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400">Funding Goal</p>
                              <p className="text-sm text-gray-300">₹{(approval.fundingGoal / 1000).toFixed(0)}K</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400">Category</p>
                              <p className="text-sm text-gray-300">{approval.category}</p>
                            </div>
                          </div>
                        </>
                      )}

                      <div className="flex space-x-3">
                        <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-400 to-teal-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                          <CheckCircle className="w-4 h-4" />
                          <span>Approve</span>
                        </button>
                        <button className="flex items-center space-x-2 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-red-400 hover:text-red-400 transition-colors">
                          <XCircle className="w-4 h-4" />
                          <span>Reject</span>
                        </button>
                        <button className="flex items-center space-x-2 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-emerald-400 hover:text-emerald-400 transition-colors">
                          <Eye className="w-4 h-4" />
                          <span>View Details</span>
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
                  <h1 className="text-2xl font-bold text-gray-100">Event Management</h1>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-400 to-teal-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                    <Plus className="w-4 h-4" />
                    <span>Create Event</span>
                  </button>
                </div>

                {/* Event Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-sm text-gray-400 mb-2">This Month</h3>
                    <p className="text-2xl font-bold text-emerald-400">24</p>
                    <p className="text-xs text-emerald-300">+8 vs last month</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-sm text-gray-400 mb-2">Total Attendees</h3>
                    <p className="text-2xl font-bold text-violet-400">3,247</p>
                    <p className="text-xs text-violet-300">+456 this month</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-sm text-gray-400 mb-2">Success Rate</h3>
                    <p className="text-2xl font-bold text-rose-400">96%</p>
                    <p className="text-xs text-rose-300">+2% improvement</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-sm text-gray-400 mb-2">Upcoming</h3>
                    <p className="text-2xl font-bold text-amber-400">12</p>
                    <p className="text-xs text-amber-300">Next 30 days</p>
                  </div>
                </div>

                {/* Events List */}
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                  <h3 className="text-lg font-semibold text-gray-100 mb-4">All Events</h3>
                  <div className="space-y-4">
                    {[
                      {
                        id: 1,
                        title: "Annual Tech Alumni Meetup",
                        organizer: "Dr. Priya Sharma",
                        date: "2025-10-15",
                        attendees: 250,
                        status: "upcoming",
                        type: "Networking"
                      },
                      {
                        id: 2,
                        title: "AI/ML Workshop Series",
                        organizer: "Rajesh Kumar",
                        date: "2025-09-28",
                        attendees: 180,
                        status: "ongoing",
                        type: "Workshop"
                      },
                      {
                        id: 3,
                        title: "Startup Pitch Competition",
                        organizer: "Admin Team",
                        date: "2025-11-02",
                        attendees: 100,
                        status: "upcoming",
                        type: "Competition"
                      },
                      {
                        id: 4,
                        title: "Career Guidance Session",
                        organizer: "Anita Patel",
                        date: "2025-09-15",
                        attendees: 300,
                        status: "completed",
                        type: "Session"
                      }
                    ].map(event => (
                      <div key={event.id} className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-black" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-100">{event.title}</h4>
                            <p className="text-sm text-gray-400">by {event.organizer} • {event.date}</p>
                            <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                              <span>{event.attendees} attendees</span>
                              <span className="px-2 py-1 bg-violet-400/20 text-violet-400 rounded-full">
                                {event.type}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            event.status === 'completed' ? 'bg-green-400/20 text-green-400' :
                            event.status === 'ongoing' ? 'bg-amber-400/20 text-amber-400' :
                            'bg-violet-400/20 text-violet-400'
                          }`}>
                            {event.status.toUpperCase()}
                          </span>
                          <button className="p-2 text-gray-400 hover:text-emerald-400 transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-amber-400 transition-colors">
                            <Settings className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-100">Analytics & Insights</h1>
                  <div className="flex space-x-3">
                    <select className="px-4 py-2 bg-gray-800/50 text-gray-300 rounded-lg border border-gray-600 focus:border-emerald-400 focus:outline-none">
                      <option>Last 30 days</option>
                      <option>Last 3 months</option>
                      <option>Last year</option>
                    </select>
                  </div>
                </div>

                {/* Analytics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm text-gray-400">User Growth</h3>
                      <TrendingUp className="w-5 h-5 text-emerald-400" />
                    </div>
                    <p className="text-2xl font-bold text-gray-100 mb-2">+18.5%</p>
                    <p className="text-xs text-emerald-400">245 new users this month</p>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm text-gray-400">Engagement Rate</h3>
                      <Activity className="w-5 h-5 text-violet-400" />
                    </div>
                    <p className="text-2xl font-bold text-gray-100 mb-2">87.3%</p>
                    <p className="text-xs text-violet-400">+5.2% from last month</p>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm text-gray-400">Event Attendance</h3>
                      <Users className="w-5 h-5 text-rose-400" />
                    </div>
                    <p className="text-2xl font-bold text-gray-100 mb-2">92.1%</p>
                    <p className="text-xs text-rose-400">Above target by 12%</p>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm text-gray-400">Revenue Impact</h3>
                      <DollarSign className="w-5 h-5 text-amber-400" />
                    </div>
                    <p className="text-2xl font-bold text-gray-100 mb-2">₹45L</p>
                    <p className="text-xs text-amber-400">+₹12L this quarter</p>
                  </div>
                </div>

                {/* Detailed Analytics */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-lg font-semibold text-gray-100 mb-4">Top Performing Features</h3>
                    <div className="space-y-4">
                      {[
                        { feature: "Mentorship Matching", usage: 89, change: "+12%" },
                        { feature: "Event Registration", usage: 76, change: "+8%" },
                        { feature: "Alumni Discovery", usage: 68, change: "+15%" },
                        { feature: "Fundraising Hub", usage: 45, change: "+22%" }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-100">{item.feature}</p>
                            <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
                              <div 
                                className="bg-gradient-to-r from-emerald-400 to-teal-400 h-2 rounded-full"
                                style={{ width: `${item.usage}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="ml-4 text-right">
                            <p className="text-sm font-semibold text-gray-100">{item.usage}%</p>
                            <p className="text-xs text-emerald-400">{item.change}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-lg font-semibold text-gray-100 mb-4">User Demographics</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Students</span>
                          <span className="text-violet-400">58% (4,381)</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div className="bg-gradient-to-r from-violet-400 to-purple-400 h-2 rounded-full" style={{ width: '58%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Alumni</span>
                          <span className="text-emerald-400">42% (3,142)</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div className="bg-gradient-to-r from-emerald-400 to-teal-400 h-2 rounded-full" style={{ width: '42%' }}></div>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-gray-700/50">
                        <h4 className="text-sm font-semibold text-gray-300 mb-3">Top Branches</h4>
                        <div className="space-y-2">
                          {[
                            { branch: "Computer Science", percentage: 45 },
                            { branch: "Electronics", percentage: 28 },
                            { branch: "Information Technology", percentage: 18 },
                            { branch: "Others", percentage: 9 }
                          ].map((item, index) => (
                            <div key={index} className="flex justify-between text-xs">
                              <span className="text-gray-400">{item.branch}</span>
                              <span className="text-gray-300">{item.percentage}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-100">Reports & Issues</h1>
                  <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <Filter className="w-4 h-4" />
                      <span>Filter</span>
                    </button>
                  </div>
                </div>

                {/* Issue Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-sm text-gray-400 mb-2">Open Issues</h3>
                    <p className="text-2xl font-bold text-rose-400">{reportedIssues.filter(i => i.status === 'pending').length}</p>
                    <p className="text-xs text-rose-300">Needs attention</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-sm text-gray-400 mb-2">Resolved Today</h3>
                    <p className="text-2xl font-bold text-emerald-400">8</p>
                    <p className="text-xs text-emerald-300">+3 vs yesterday</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-sm text-gray-400 mb-2">High Priority</h3>
                    <p className="text-2xl font-bold text-amber-400">{reportedIssues.filter(i => i.severity === 'high').length}</p>
                    <p className="text-xs text-amber-300">Urgent attention</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-sm text-gray-400 mb-2">Resolution Rate</h3>
                    <p className="text-2xl font-bold text-violet-400">94%</p>
                    <p className="text-xs text-violet-300">Within 24 hours</p>
                  </div>
                </div>

                {/* Issues List */}
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                  <h3 className="text-lg font-semibold text-gray-100 mb-4">Recent Issues</h3>
                  <div className="space-y-4">
                    {reportedIssues.map(issue => (
                      <div key={issue.id} className="p-4 bg-gray-700/30 rounded-lg">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              issue.type === 'technical' ? 'bg-rose-400/20 text-rose-400' :
                              issue.type === 'content' ? 'bg-amber-400/20 text-amber-400' :
                              'bg-violet-400/20 text-violet-400'
                            }`}>
                              {issue.type.toUpperCase()}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              issue.severity === 'high' ? 'bg-red-500/20 text-red-400' :
                              issue.severity === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                              'bg-green-500/20 text-green-400'
                            }`}>
                              {issue.severity.toUpperCase()}
                            </span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              issue.status === 'resolved' ? 'bg-green-400/20 text-green-400' :
                              issue.status === 'investigating' ? 'bg-amber-400/20 text-amber-400' :
                              'bg-red-400/20 text-red-400'
                            }`}>
                              {issue.status.toUpperCase()}
                            </span>
                            <span className="text-xs text-gray-500">{issue.date}</span>
                          </div>
                        </div>
                        
                        <h4 className="font-semibold text-gray-100 mb-2">{issue.title}</h4>
                        <p className="text-sm text-gray-400 mb-3">Reported by: {issue.reporter}</p>
                        
                        <div className="flex space-x-3">
                          <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-400 to-teal-400 text-black rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                            <CheckCircle className="w-4 h-4" />
                            <span>Resolve</span>
                          </button>
                          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-emerald-400 hover:text-emerald-400 transition-colors">
                            <Eye className="w-4 h-4" />
                            <span>Investigate</span>
                          </button>
                          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-amber-400 hover:text-amber-400 transition-colors">
                            <MessageSquare className="w-4 h-4" />
                            <span>Contact Reporter</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;