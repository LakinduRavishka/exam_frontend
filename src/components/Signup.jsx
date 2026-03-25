import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Img38 from "../assets/Group 31.png"

const Signup = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      navigate('/dashboard');
    } catch (err) {
      console.error('Registration error:', err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.data?.errors) {
        // Handle validation errors
        const validationErrors = err.response.data.errors;
        if (Array.isArray(validationErrors)) {
          setError(validationErrors.map(e => e.msg).join(', '));
        } else {
          setError('Validation failed. Please check your input.');
        }
      } else {
        setError('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      {/* Left Side - Dark Blue Illustration */}
      <div className="lg:w-1/2 bg-[#0A1428] flex items-center justify-center p-6 md:p-12 lg:p-16 relative overflow-hidden">
        <div className="max-w-md text-white w-full">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-9 h-9 bg-white rounded-2xl flex items-center justify-center">
              <span className="text-[#0A1428] font-bold text-3xl leading-none">V</span>
            </div>
            <h1 className="text-4xl font-semibold tracking-tight">Venture</h1>
          </div>

          {/* Heading */}
          <h2 className="text-5xl font-bold leading-tight mb-3">Sign up to</h2>
          <p className="text-5xl font-bold text-white/90 mb-8">Lorem Ipsum is simply</p>

          {/* Description */}
          <p className="text-white/70 text-lg leading-relaxed mb-12">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>

          {/* Illustration */}
          <div className="relative mx-auto max-w-[420px]">
            <img
              src={Img38}  
              alt="Venture Signup Illustration"
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 md:p-12 lg:p-16 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-3 mb-10">
            <div className="w-9 h-9 bg-[#0A1428] rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-3xl leading-none">V</span>
            </div>
            <h1 className="text-4xl font-semibold text-[#0A1428]">Venture</h1>
          </div>

          <h2 className="text-4xl font-semibold text-gray-900 mb-2">Create your account</h2>
          <p className="text-gray-500 mb-10 text-lg">Sign up</p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                {error}
              </div>
            )}

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-[#0A1428] focus:ring-1 focus:ring-[#0A1428] transition-all text-base"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-[#0A1428] focus:ring-1 focus:ring-[#0A1428] transition-all text-base"
                placeholder="Enter your email"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-[#0A1428] focus:ring-1 focus:ring-[#0A1428] transition-all text-base"
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xl"
                >
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-[#0A1428] focus:ring-1 focus:ring-[#0A1428] transition-all text-base"
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xl"
                >
                  {showConfirmPassword ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start gap-2 text-sm">
              <input 
                type="checkbox" 
                required
                className="w-5 h-5 accent-[#0A1428] rounded border-gray-300 mt-0.5"
              />
              <span className="text-gray-600 select-none">
                I agree to the{' '}
                <a href="#" className="text-[#0A1428] font-medium hover:underline">
                  Terms & Conditions
                </a>
                {' '}and{' '}
                <a href="#" className="text-[#0A1428] font-medium hover:underline">
                  Privacy Policy
                </a>
              </span>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0A1428] hover:bg-black text-white py-4 rounded-2xl font-semibold text-lg transition-colors mt-4 disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Sign up'}
            </button>

            {/* Google Sign Up */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 border border-gray-300 py-4 rounded-2xl hover:bg-gray-50 transition-colors"
            >
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/2048px-Google_%22G%22_logo.svg.png" 
                alt="Google" 
                className="h-6 w-6"
              />
              <span className="font-medium text-gray-700">Or sign up with Google</span>
            </button>
          </form>

          {/* Sign in link */}
          <p className="text-center text-gray-600 mt-10">
            Already have an account?{' '}
            <Link to="/login" className="text-[#0A1428] font-semibold hover:underline">
              Sign in now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;