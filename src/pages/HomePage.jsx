import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Calendar, DollarSign, Search, ArrowRight, Star, BookOpen, Briefcase, Heart } from 'lucide-react';


const HomePage = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const navigate = useNavigate();
  const features = [
    {
      icon: <Search className="w-8 h-8" />,
      title: "Alumni Discovery",
      description: "Find and connect with alumni based on skills, industry, and career goals",
      color: "from-emerald-400 via-teal-400 to-cyan-400"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Mentor Matching",
      description: "Get matched with experienced mentors who can guide your career journey",
      color: "from-violet-400 via-purple-400 to-fuchsia-400"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Events & Reunions",
      description: "Stay updated with college events, reunions, and networking sessions",
      color: "from-rose-400 via-pink-400 to-orange-400"
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Fundraising Hub",
      description: "Pitch your startup ideas and get funding from successful alumni",
      color: "from-amber-400 via-yellow-400 to-lime-400"
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Software Engineer @ Google",
      batch: "CSE 2019",
      content: "Connected with my mentor through this platform and landed my dream job!",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      role: "Startup Founder",
      batch: "ECE 2017",
      content: "Raised ₹50L for my startup through the fundraising module. Amazing platform!",
      rating: 5
    },
    {
      name: "Anita Patel",
      role: "Product Manager @ Microsoft",
      batch: "IT 2020",
      content: "Found incredible networking opportunities and attended great events.",
      rating: 5
    }
  ];

  const stats = [
    { number: "5,000+", label: "Active Alumni" },
    { number: "2,000+", label: "Students Connected" },
    { number: "500+", label: "Successful Mentorships" },
    { number: "₹10Cr+", label: "Funds Raised" }
  ];



  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      {/* Navigation */}
      <nav className="bg-gray-900/80 backdrop-blur-xl border-b border-gray-800/50 sticky top-0 z-50">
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
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-emerald-400 transition-colors duration-300">Features</a>
              <a href="#about" className="text-gray-300 hover:text-emerald-400 transition-colors duration-300">About</a>
              <a href="#testimonials" className="text-gray-300 hover:text-emerald-400 transition-colors duration-300">Stories</a>
              <button className="px-4 py-2 text-emerald-400 hover:bg-gray-800/50 rounded-lg transition-all duration-300" onClick={() => navigate('/login') }>
                Login
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 text-black rounded-lg hover:shadow-lg hover:shadow-emerald-400/25 transform hover:scale-105 transition-all duration-300 font-semibold" onClick={() => navigate('/signup')}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Ambient glow effects */}
        <div className="absolute top-40 left-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-60 right-40 w-64 h-64 bg-rose-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                Connect.
              </span>
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent animate-pulse delay-300">
                Mentor.
              </span>
              <br />
              <span className="bg-gradient-to-r from-rose-400 via-pink-400 to-orange-400 bg-clip-text text-transparent animate-pulse delay-700">
                Grow.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              The ultimate platform where students and alumni come together to build careers, 
              share knowledge, and create lasting professional relationships.
            </p>
            <div
             onClick={() => navigate('/signup')}
             className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button className="px-8 py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 text-black text-lg rounded-xl hover:shadow-2xl hover:shadow-emerald-400/25 transform hover:scale-105 transition-all duration-300 flex items-center justify-center group font-semibold">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className="px-8 py-4 border-2 border-gray-600 text-gray-300 text-lg rounded-xl hover:border-emerald-400 hover:text-emerald-400 hover:shadow-lg hover:shadow-emerald-400/10 transition-all duration-300">
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-emerald-400/50 transition-all duration-300 group">
                  <div className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">{stat.number}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              From finding the right mentor to funding your next big idea, we've got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group cursor-pointer"
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className={`p-8 rounded-2xl border backdrop-blur-sm transition-all duration-500 ${
                  activeFeature === index 
                    ? 'bg-gray-800/70 shadow-2xl shadow-emerald-500/10 transform scale-105 border-emerald-400/30' 
                    : 'bg-gray-800/30 hover:bg-gray-800/50 border-gray-700/50 hover:border-gray-600/50'
                }`}>
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-black mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-100">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id='about' className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-900/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Create Your Profile",
                description: "Sign up and build your profile with your skills, goals, and experiences. Upload your resume for smart skill matching.",
                icon: <Users className="w-8 h-8" />,
                color: "from-emerald-400 to-teal-400"
              },
              {
                step: "02",
                title: "Get Matched",
                description: "Our intelligent system connects you with the right mentors, opportunities, and events based on your profile.",
                icon: <Heart className="w-8 h-8" />,
                color: "from-violet-400 to-purple-400"
              },
              {
                step: "03",
                title: "Start Growing",
                description: "Engage with your network, attend events, find funding, and accelerate your career journey.",
                icon: <Briefcase className="w-8 h-8" />,
                color: "from-rose-400 to-pink-400"
              }
            ].map((step, index) => (
              <div key={index} className="text-center group">
                <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center text-black group-hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl`}>
                  {step.icon}
                </div>
                <div className="text-sm font-semibold text-emerald-400 mb-2">STEP {step.step}</div>
                <h3 className="text-xl font-semibold mb-4 text-gray-100">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
              Success Stories
            </h2>
            <p className="text-xl text-gray-400">Hear from our community members who found success</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-800/50 rounded-xl p-8 shadow-xl border border-gray-700/50 hover:border-emerald-400/30 transition-all duration-300 group backdrop-blur-sm">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current group-hover:scale-110 transition-transform duration-200" style={{ transitionDelay: `${i * 100}ms` }} />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                <div className="border-t border-gray-700/50 pt-4">
                  <div className="font-semibold text-gray-100">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.role}</div>
                  <div className="text-sm text-emerald-400">{testimonial.batch}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-500/90 via-teal-500/90 to-cyan-500/90 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 via-transparent to-cyan-600/20"></div>
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-gray-800 mb-8">
            Join thousands of students and alumni who are already building their future together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-black text-emerald-400 text-lg rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 font-semibold hover:bg-gray-900">
              Join as Student
            </button>
            <button className="px-8 py-4 border-2 border-black text-black text-lg rounded-xl hover:bg-black hover:text-emerald-400 transition-all duration-300 font-semibold">
              Join as Alumni
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">AlumniConnect</span>
              </div>
              <p className="text-gray-400">Connecting students and alumni for a brighter future.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-emerald-400">Platform</h3>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-emerald-400 transition-colors cursor-pointer">Features</div>
                <div className="hover:text-emerald-400 transition-colors cursor-pointer">How it Works</div>
                <div className="hover:text-emerald-400 transition-colors cursor-pointer">Pricing</div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-emerald-400">Support</h3>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-emerald-400 transition-colors cursor-pointer">Help Center</div>
                <div className="hover:text-emerald-400 transition-colors cursor-pointer">Contact Us</div>
                <div className="hover:text-emerald-400 transition-colors cursor-pointer">Privacy Policy</div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-emerald-400">Connect</h3>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-emerald-400 transition-colors cursor-pointer">LinkedIn</div>
                <div className="hover:text-emerald-400 transition-colors cursor-pointer">Twitter</div>
                <div className="hover:text-emerald-400 transition-colors cursor-pointer">Instagram</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 AlumniConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;