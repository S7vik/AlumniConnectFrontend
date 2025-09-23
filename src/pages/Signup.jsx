import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, BookOpen, ArrowRight, Eye, EyeOff, Upload, GraduationCap, Briefcase, Shield, Calendar, Building, ChevronLeft, Check } from 'lucide-react';
import { signupStudent, signupAlumni } from '../api';

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: '',
    branch: '',
    yearOfPassing: '',
    skills: '',
    experience: '',
    careerGoals: '',
    resumeFile: null
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const roles = [
    {
      id: 'student',
      title: 'Student',
      description: 'Connect with alumni and find mentors',
      icon: <GraduationCap className="w-8 h-8" />,
      color: 'from-emerald-400 to-cyan-400'
    },
    {
      id: 'alumni',
      title: 'Alumni',
      description: 'Mentor students and give back',
      icon: <Briefcase className="w-8 h-8" />,
      color: 'from-violet-400 to-purple-400'
    },
    {
      id: 'admin',
      title: 'Admin',
      description: 'Manage platform and events',
      icon: <Shield className="w-8 h-8" />,
      color: 'from-rose-400 to-pink-400'
    }
  ];

  const colleges = [
    'Punjab Engineering College'
  ];

  const branches = [
    'Computer Science',
    'Information Technology',
    'Electronics & Communication',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Chemical Engineering',
    'Aerospace Engineering',
    'Biotechnology',
    'Other'
  ];

  const years = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type === 'application/pdf') {
        if (file.size <= 5 * 1024 * 1024) { // 5MB limit
          setFormData(prev => ({
            ...prev,
            resumeFile: file
          }));
          setErrors(prev => ({
            ...prev,
            resumeFile: ''
          }));
        } else {
          setErrors(prev => ({
            ...prev,
            resumeFile: 'File size should be less than 5MB'
          }));
        }
      } else {
        setErrors(prev => ({
          ...prev,
          resumeFile: 'Please upload a PDF file'
        }));
      }
    }
  };

  const validateStep1 = () => {
    if (!selectedRole) {
      setErrors({ role: 'Please select a role' });
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors = {};
    
    if (!formData.college) {
      newErrors.college = 'College is required';
    }
    
    if (!formData.branch) {
      newErrors.branch = 'Branch is required';
    }
    
    if (!formData.yearOfPassing) {
      newErrors.yearOfPassing = 'Year is required';
    }
    
    if (selectedRole === 'student' && !formData.careerGoals.trim()) {
      newErrors.careerGoals = 'Career goals are required';
    }
    
    if (selectedRole === 'alumni' && !formData.experience.trim()) {
      newErrors.experience = 'Experience is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    } else if (currentStep === 2 && validateStep2()) {
      setCurrentStep(3);
    } else if (currentStep === 3 && validateStep3()) {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // const handleSubmit = async () => {
  //   setIsLoading(true);
    
  //   try {
  //     // Create FormData for file upload
  //     const formDataToSend = new FormData();
      
  //     // Add all form fields
  //     Object.keys(formData).forEach(key => {
  //       if (key === 'resumeFile' && formData[key]) {
  //         formDataToSend.append('resume', formData[key]);
  //       } else if (key === 'skills' && formData[key]) {
  //         // Convert skills string to array
  //         const skillsArray = formData[key].split(',').map(skill => skill.trim()).filter(skill => skill);
  //         formDataToSend.append(key, JSON.stringify(skillsArray));
  //       } else {
  //         formDataToSend.append(key, formData[key]);
  //       }
  //     });

  
  const handleSubmit = async () => {
  setIsLoading(true);

  try {
    const formDataToSend = new FormData();
    Object.keys(formData).forEach(key => {
      if (key === 'resumeFile' && formData[key]) {
        formDataToSend.append('resume', formData[key]);
      } else if (key === 'skills' && formData[key]) {
        const skillsArray = formData[key].split(',').map(s => s.trim()).filter(s => s);
        formDataToSend.append(key, JSON.stringify(skillsArray));
      } else {
        formDataToSend.append(key, formData[key]);
      }
    });

    if (selectedRole === 'student') {
      await signupStudent(formDataToSend);
    } else if (selectedRole === 'alumni') {
      await signupAlumni(formDataToSend);
    }

    navigate('/verify-otp', { state: { email: formData.email } });
  } catch (err) {
    setErrors({ general: err || 'Something went wrong. Please try again.' });
  } finally {
    setIsLoading(false);
  }
}

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((step) => (
        <React.Fragment key={step}>
          <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
            currentStep >= step 
              ? 'bg-emerald-400 border-emerald-400 text-black' 
              : 'border-gray-600 text-gray-600'
          }`}>
            {currentStep > step ? <Check className="w-5 h-5" /> : step}
          </div>
          {step < 3 && (
            <div className={`w-20 h-0.5 transition-all duration-300 ${
              currentStep > step ? 'bg-emerald-400' : 'bg-gray-600'
            }`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          Choose Your Role
        </h2>
        <p className="text-gray-400">Select how you want to join AlumniConnect</p>
      </div>

      {errors.role && (
        <div className="mb-6 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm text-center">
          {errors.role}
        </div>
      )}

      <div className="grid gap-4">
        {roles.map((role) => (
          <button
            key={role.id}
            type="button"
            onClick={() => {
              setSelectedRole(role.id);
              setErrors({});
            }}
            className={`p-6 rounded-xl border-2 transition-all duration-300 group ${
              selectedRole === role.id
                ? 'border-emerald-400 bg-emerald-400/10'
                : 'border-gray-700 hover:border-gray-600 bg-gray-800/30'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${role.color} flex items-center justify-center text-black group-hover:scale-110 transition-transform duration-300`}>
                {role.icon}
              </div>
              <div className="text-left flex-1">
                <h3 className="text-xl font-semibold text-gray-100 mb-1">{role.title}</h3>
                <p className="text-gray-400">{role.description}</p>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 transition-all duration-300 ${
                selectedRole === role.id
                  ? 'border-emerald-400 bg-emerald-400'
                  : 'border-gray-600'
              }`}>
                {selectedRole === role.id && (
                  <Check className="w-full h-full p-0.5 text-black" />
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          Create Your Account
        </h2>
        <p className="text-gray-400">Let's get you started with the basics</p>
      </div>

      {/* Name Field */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Full Name
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-5 w-5 text-gray-500" />
          </div>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full pl-10 pr-3 py-3 bg-gray-900/50 border rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 ${
              errors.name 
                ? 'border-red-500/50 focus:ring-red-500/50' 
                : 'border-gray-600 focus:ring-emerald-500/50 focus:border-emerald-500/50'
            }`}
            placeholder="John Doe"
          />
        </div>
        {errors.name && (
          <p className="mt-1 text-sm text-red-400">{errors.name}</p>
        )}
      </div>

      {/* Email Field */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Email Address
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-gray-500" />
          </div>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full pl-10 pr-3 py-3 bg-gray-900/50 border rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 ${
              errors.email 
                ? 'border-red-500/50 focus:ring-red-500/50' 
                : 'border-gray-600 focus:ring-emerald-500/50 focus:border-emerald-500/50'
            }`}
            placeholder="you@example.com"
          />
        </div>
        {errors.email && (
          <p className="mt-1 text-sm text-red-400">{errors.email}</p>
        )}
      </div>

      {/* Password Field */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Password
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock className="h-5 w-5 text-gray-500" />
          </div>
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`w-full pl-10 pr-10 py-3 bg-gray-900/50 border rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 ${
              errors.password 
                ? 'border-red-500/50 focus:ring-red-500/50' 
                : 'border-gray-600 focus:ring-emerald-500/50 focus:border-emerald-500/50'
            }`}
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5 text-gray-500 hover:text-gray-300" />
            ) : (
              <Eye className="h-5 w-5 text-gray-500 hover:text-gray-300" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="mt-1 text-sm text-red-400">{errors.password}</p>
        )}
      </div>

      {/* Confirm Password Field */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Confirm Password
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock className="h-5 w-5 text-gray-500" />
          </div>
          <input
            type={showPassword ? 'text' : 'password'}
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={`w-full pl-10 pr-3 py-3 bg-gray-900/50 border rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 ${
              errors.confirmPassword 
                ? 'border-red-500/50 focus:ring-red-500/50' 
                : 'border-gray-600 focus:ring-emerald-500/50 focus:border-emerald-500/50'
            }`}
            placeholder="••••••••"
          />
        </div>
        {errors.confirmPassword && (
          <p className="mt-1 text-sm text-red-400">{errors.confirmPassword}</p>
        )}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          Complete Your Profile
        </h2>
        <p className="text-gray-400">Tell us more about yourself</p>
      </div>

      {/* College Field */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          College
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Building className="h-5 w-5 text-gray-500" />
          </div>
          <select
            name="college"
            value={formData.college}
            onChange={handleChange}
            className={`w-full pl-10 pr-3 py-3 bg-gray-900/50 border rounded-lg text-gray-100 focus:outline-none focus:ring-2 transition-all duration-300 appearance-none ${
              errors.college 
                ? 'border-red-500/50 focus:ring-red-500/50' 
                : 'border-gray-600 focus:ring-emerald-500/50 focus:border-emerald-500/50'
            }`}
          >
            <option value="" className="bg-gray-900">Select your college</option>
            {colleges.map(college => (
              <option key={college} value={college} className="bg-gray-900">
                {college}
              </option>
            ))}
          </select>
        </div>
        {errors.college && (
          <p className="mt-1 text-sm text-red-400">{errors.college}</p>
        )}
      </div>

      {/* Branch Field */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Branch
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <BookOpen className="h-5 w-5 text-gray-500" />
          </div>
          <select
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            className={`w-full pl-10 pr-3 py-3 bg-gray-900/50 border rounded-lg text-gray-100 focus:outline-none focus:ring-2 transition-all duration-300 appearance-none ${
              errors.branch 
                ? 'border-red-500/50 focus:ring-red-500/50' 
                : 'border-gray-600 focus:ring-emerald-500/50 focus:border-emerald-500/50'
            }`}
          >
            <option value="" className="bg-gray-900">Select your branch</option>
            {branches.map(branch => (
              <option key={branch} value={branch} className="bg-gray-900">
                {branch}
              </option>
            ))}
          </select>
        </div>
        {errors.branch && (
          <p className="mt-1 text-sm text-red-400">{errors.branch}</p>
        )}
      </div>

      {/* Year of Passing */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Year of {selectedRole === 'student' ? 'Passing (Expected)' : 'Passing'}
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Calendar className="h-5 w-5 text-gray-500" />
          </div>
          <select
            name="yearOfPassing"
            value={formData.yearOfPassing}
            onChange={handleChange}
            className={`w-full pl-10 pr-3 py-3 bg-gray-900/50 border rounded-lg text-gray-100 focus:outline-none focus:ring-2 transition-all duration-300 appearance-none ${
              errors.yearOfPassing 
                ? 'border-red-500/50 focus:ring-red-500/50' 
                : 'border-gray-600 focus:ring-emerald-500/50 focus:border-emerald-500/50'
            }`}
          >
            <option value="" className="bg-gray-900">Select year</option>
            {years.map(year => (
              <option key={year} value={year} className="bg-gray-900">
                {year}
              </option>
            ))}
          </select>
        </div>
        {errors.yearOfPassing && (
          <p className="mt-1 text-sm text-red-400">{errors.yearOfPassing}</p>
        )}
      </div>

      {/* Skills Field */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Skills (comma separated)
        </label>
        <input
          type="text"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          className="w-full px-3 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300"
          placeholder="React, Java, Machine Learning, Cloud Computing"
        />
      </div>

      {/* Role-specific fields */}
      {selectedRole === 'student' && (
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Career Goals
          </label>
          <textarea
            name="careerGoals"
            value={formData.careerGoals}
            onChange={handleChange}
            rows={3}
            className={`w-full px-3 py-3 bg-gray-900/50 border rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 ${
              errors.careerGoals 
                ? 'border-red-500/50 focus:ring-red-500/50' 
                : 'border-gray-600 focus:ring-emerald-500/50 focus:border-emerald-500/50'
            }`}
            placeholder="Describe your career aspirations and what you hope to achieve..."
          />
          {errors.careerGoals && (
            <p className="mt-1 text-sm text-red-400">{errors.careerGoals}</p>
          )}
        </div>
      )}

      {selectedRole === 'alumni' && (
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Professional Experience
          </label>
          <textarea
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            rows={3}
            className={`w-full px-3 py-3 bg-gray-900/50 border rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 ${
              errors.experience 
                ? 'border-red-500/50 focus:ring-red-500/50' 
                : 'border-gray-600 focus:ring-emerald-500/50 focus:border-emerald-500/50'
            }`}
            placeholder="Software Engineer at Google, 5 years experience in ML..."
          />
          {errors.experience && (
            <p className="mt-1 text-sm text-red-400">{errors.experience}</p>
          )}
        </div>
      )}

      {/* Resume Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Resume (Optional)
        </label>
        <div className="relative">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="hidden"
            id="resume-upload"
          />
          <label
            htmlFor="resume-upload"
            className={`flex items-center justify-center w-full px-4 py-3 bg-gray-900/50 border-2 border-dashed rounded-lg cursor-pointer transition-all duration-300 ${
              errors.resumeFile
                ? 'border-red-500/50 hover:border-red-500'
                : 'border-gray-600 hover:border-emerald-500/50'
            }`}
          >
            <Upload className="w-5 h-5 mr-2 text-gray-500" />
            <span className="text-gray-400">
              {formData.resumeFile ? formData.resumeFile.name : 'Upload Resume (PDF, max 5MB)'}
            </span>
          </label>
        </div>
        {errors.resumeFile && (
          <p className="mt-1 text-sm text-red-400">{errors.resumeFile}</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700/50 p-8">
          {/* Logo/Brand */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-6 h-6 text-black" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                AlumniConnect
              </span>
            </Link>
          </div>

          {/* Step Indicator */}
          {renderStepIndicator()}

          {/* Form Content */}
          <form onSubmit={(e) => e.preventDefault()}>
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}

            {/* Error Message */}
            {errors.general && (
              <div className="mt-6 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
                {errors.general}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-8 flex items-center justify-between">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex items-center space-x-2 px-4 py-2 text-gray-400 hover:text-gray-200 transition-colors duration-300"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Back</span>
                </button>
              )}
              
              <button
                type="button"
                onClick={handleNext}
                disabled={isLoading}
                className={`${currentStep === 1 ? 'w-full' : 'ml-auto'} flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-500/25 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{currentStep === 3 ? 'Create Account' : 'Continue'}</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Already have an account?{' '}
              <Link to="/login" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors duration-300">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
            