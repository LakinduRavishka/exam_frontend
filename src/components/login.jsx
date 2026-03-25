import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Img38 from "../assets/Group 31.png"

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const from = location.state?.from?.pathname || '/dashboard';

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

    try {
      await login(formData);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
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
          <h2 className="text-5xl font-bold leading-tight mb-3">Sign in to</h2>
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
              alt="Venture Login Illustration"
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 md:p-12 lg:p-16 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-3 mb-10">
            <div className="w-9 h-9 bg-[#0A1428] rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-3xl leading-none">V</span>
            </div>
            <h1 className="text-4xl font-semibold text-[#0A1428]">Venture</h1>
          </div>

          <h2 className="text-4xl font-semibold text-gray-900 mb-2">Nice to see you again</h2>
          <p className="text-gray-500 mb-10 text-lg">Login</p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                {error}
              </div>
            )}
            {/* Email or Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email or phone number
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

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 accent-[#0A1428] rounded border-gray-300"
                />
                <span className="text-gray-600 select-none">Remember me</span>
              </label>
              <a href="#" className="text-[#0A1428] font-medium hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0A1428] hover:bg-black text-white py-4 rounded-2xl font-semibold text-lg transition-colors mt-4 disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>

            {/* Google Sign In */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 border border-gray-300 py-4 rounded-2xl hover:bg-gray-50 transition-colors"
            >
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/2048px-Google_%22G%22_logo.svg.png" 
                alt="Google" 
                className="h-6 w-6"
              />
              <span className="font-medium text-gray-700">Or sign in with Google</span>
            </button>
          </form>

          {/* Sign up link */}
          <p className="text-center text-gray-600 mt-10">
            Don't have an account?{' '}
            <Link to="/signup" className="text-[#0A1428] font-semibold hover:underline">
              Sign up now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;