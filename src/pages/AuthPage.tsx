import { useState } from 'react';
import { Mail, Lock, User, Phone, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';
import { validateEmail, validatePassword, validatePhone } from '../utils/validation';

interface AuthPageProps {
  onLogin: () => void;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  password: string;
  confirmPassword: string;
}

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

const countryCodes = [
  { code: '+1', country: 'USA/Canada' },
  { code: '+44', country: 'UK' },
  { code: '+91', country: 'India' },
  { code: '+92', country: 'Pakistan' },
  { code: '+93', country: 'Afghanistan' },
  { code: '+61', country: 'Australia' },
  { code: '+86', country: 'China' },
  { code: '+81', country: 'Japan' },
  { code: '+82', country: 'South Korea' },
  { code: '+33', country: 'France' },
  { code: '+49', country: 'Germany' },
  { code: '+39', country: 'Italy' },
  { code: '+34', country: 'Spain' },
  { code: '+31', country: 'Netherlands' },
  { code: '+46', country: 'Sweden' },
  { code: '+47', country: 'Norway' },
  { code: '+45', country: 'Denmark' },
  { code: '+41', country: 'Switzerland' },
  { code: '+43', country: 'Austria' },
  { code: '+32', country: 'Belgium' },
];

export default function AuthPage({ onLogin }: AuthPageProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    countryCode: '+1',
    password: '',
    confirmPassword: '',
  });

  const validateForm = () => {
    const newErrors: Errors = {};

    if (isSignUp) {
      if (!formData.name.trim()) {
        newErrors.name = 'Name is required';
      } else if (formData.name.length < 2) {
        newErrors.name = 'Name must be at least 2 characters';
      }

      if (!validateEmail(formData.email)) {
        newErrors.email = 'Please enter a valid email';
      }

      if (!validatePhone(formData.phone)) {
        newErrors.phone = 'Please enter a valid phone number';
      }

      if (!validatePassword(formData.password)) {
        newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, and number';
      }

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    } else {
      const loginInput = formData.email;
      const isEmail = loginInput.includes('@');

      if (isEmail && !validateEmail(loginInput)) {
        newErrors.email = 'Please enter a valid email';
      } else if (!isEmail && !validatePhone(loginInput)) {
        newErrors.email = 'Please enter a valid email or phone number';
      }

      if (!formData.password) {
        newErrors.password = 'Password is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSuccess('');

    setTimeout(() => {
      setLoading(false);
      if (isSignUp) {
        setSuccess('Account created successfully! Logging you in...');
        setTimeout(() => {
          onLogin();
        }, 1500);
      } else {
        setSuccess('Logged in successfully!');
        setTimeout(() => {
          onLogin();
        }, 1500);
      }
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name as keyof Errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 overflow-hidden flex items-center justify-center p-4">
      <style>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideOutRight {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(100%);
          }
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideOutLeft {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(-100%);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.5s ease-out;
        }
        .animate-slide-out-right {
          animation: slideOutRight 0.5s ease-out;
        }
        .animate-slide-in-left {
          animation: slideInLeft 0.5s ease-out;
        }
        .animate-slide-out-left {
          animation: slideOutLeft 0.5s ease-out;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        input:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.8) inset !important;
          -webkit-text-fill-color: white !important;
        }
      `}</style>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl">
        {/* Illustration Side */}
        <div className="hidden lg:flex flex-col items-center justify-center relative">
          <div className="relative w-full h-96">
            {/* Animated background shapes */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-48 h-48 bg-yellow-300 rounded-full opacity-20 animate-float" style={{ animationDelay: '0s' }}></div>
              <div className="absolute w-64 h-64 bg-orange-300 rounded-full opacity-10 animate-float" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Shoe Store Illustration */}
            <svg viewBox="0 0 400 350" className="w-full h-full relative z-10">
              {/* Store Building */}
              <rect x="80" y="120" width="240" height="180" fill="#FFD700" rx="10" />

              {/* Roof */}
              <polygon points="80,120 160,40 240,120" fill="#FFA500" />
              <polygon points="160,120 240,40 320,120" fill="#FFB84D" />

              {/* Door */}
              <rect x="155" y="220" width="90" height="80" fill="#8B4513" rx="5" />
              <circle cx="240" cy="260" r="5" fill="#FFD700" />

              {/* Windows */}
              <rect x="110" y="150" width="50" height="50" fill="#87CEEB" rx="5" />
              <rect x="240" y="150" width="50" height="50" fill="#87CEEB" rx="5" />

              {/* Window dividers */}
              <line x1="135" y1="150" x2="135" y2="200" stroke="#1F2937" strokeWidth="2" />
              <line x1="110" y1="175" x2="160" y2="175" stroke="#1F2937" strokeWidth="2" />
              <line x1="265" y1="150" x2="265" y2="200" stroke="#1F2937" strokeWidth="2" />
              <line x1="240" y1="175" x2="290" y2="175" stroke="#1F2937" strokeWidth="2" />

              {/* Store sign */}
              <rect x="100" y="80" width="200" height="30" fill="#FF6B35" rx="5" />
              <text x="200" y="102" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle" fontFamily="Arial">Arman Super Shoes</text>

              {/* Shoes display - left */}
              <ellipse cx="130" cy="240" rx="15" ry="8" fill="#FF6B35" opacity="0.6" />
              <path d="M 115 240 Q 120 220 130 215 Q 140 220 145 240" fill="#FF6B35" opacity="0.8" />

              {/* Shoes display - center */}
              <ellipse cx="200" cy="245" rx="15" ry="8" fill="#FF6B35" opacity="0.6" />
              <path d="M 185 245 Q 190 225 200 220 Q 210 225 215 245" fill="#FF6B35" opacity="0.8" />

              {/* Shoes display - right */}
              <ellipse cx="270" cy="240" rx="15" ry="8" fill="#FF6B35" opacity="0.6" />
              <path d="M 255 240 Q 260 220 270 215 Q 280 220 285 240" fill="#FF6B35" opacity="0.8" />

              {/* Flag on roof */}
              <rect x="158" y="35" width="4" height="15" fill="#1F2937" />
              <polygon points="162,40 162,50 175,45" fill="#FF6B35" />
            </svg>
          </div>

          <div className="text-center mt-8 relative z-10">
            <h2 className="text-3xl font-black text-white mb-2">Arman Super Shoes</h2>
            <p className="text-blue-100 text-lg">Premium Footwear Collection</p>
            <p className="text-blue-200 text-sm mt-4">Need help? Contact us</p>
            <p className="text-yellow-300 font-semibold">+92-300-123-4567</p>
            <p className="text-blue-100 text-sm">support@armanshoes.com</p>
          </div>
        </div>

        {/* Form Side */}
        <div className="flex items-center justify-center min-h-screen lg:min-h-auto">
          <div className="w-full max-w-md">
            {/* Form Container */}
            <div className="relative">
              {/* Login Form */}
              <div
                className={`transition-all duration-500 ${
                  isSignUp
                    ? 'opacity-0 scale-95 pointer-events-none'
                    : 'opacity-100 scale-100 animate-slide-in-left'
                }`}
              >
                <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
                  <h1 className="text-3xl font-black text-gray-800 mb-2">Welcome Back!</h1>
                  <p className="text-gray-600 mb-8">Sign in to continue shopping</p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email/Phone Input */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email or Phone Number
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                        <input
                          type="text"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email or phone"
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                            errors.email
                              ? 'border-red-500 focus:border-red-600 bg-red-50'
                              : 'border-gray-300 focus:border-blue-600 bg-white'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={16} /> {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Password Input */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Enter your password"
                          className={`w-full pl-10 pr-12 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                            errors.password
                              ? 'border-red-500 focus:border-red-600 bg-red-50'
                              : 'border-gray-300 focus:border-blue-600 bg-white'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={16} /> {errors.password}
                        </p>
                      )}
                    </div>

                    {/* Forgot Password Link */}
                    <div className="text-right">
                      <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-semibold">
                        Forgot your password?
                      </a>
                    </div>

                    {/* Success Message */}
                    {success && (
                      <div className="bg-green-50 border-2 border-green-500 rounded-lg p-3 flex items-center gap-2 text-green-700">
                        <CheckCircle size={20} />
                        <span className="text-sm font-semibold">{success}</span>
                      </div>
                    )}

                    {/* Login Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      {loading ? 'Logging in...' : 'LOG IN'}
                    </button>
                  </form>

                  {/* Signup Link */}
                  <div className="mt-6 text-center text-gray-700">
                    <p className="text-sm">
                      Don't have an account?{' '}
                      <button
                        onClick={() => {
                          setIsSignUp(true);
                          setErrors({});
                          setSuccess('');
                        }}
                        className="text-blue-600 hover:text-blue-700 font-bold cursor-pointer"
                      >
                        SIGN UP
                      </button>
                    </p>
                  </div>

                  {/* Cancel Button */}
                  <button className="w-full mt-4 text-gray-600 hover:text-gray-800 font-semibold py-2 transition-colors">
                    CANCEL
                  </button>
                </div>
              </div>

              {/* Signup Form */}
              <div
                className={`transition-all duration-500 absolute top-0 left-0 w-full ${
                  isSignUp
                    ? 'opacity-100 scale-100 animate-slide-in-right'
                    : 'opacity-0 scale-95 pointer-events-none'
                }`}
              >
                <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
                  <h1 className="text-3xl font-black text-gray-800 mb-2">Create Account</h1>
                  <p className="text-gray-600 mb-8">Join us to start shopping</p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 text-gray-400" size={20} />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                            errors.name
                              ? 'border-red-500 focus:border-red-600 bg-red-50'
                              : 'border-gray-300 focus:border-blue-600 bg-white'
                          }`}
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={16} /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                            errors.email
                              ? 'border-red-500 focus:border-red-600 bg-red-50'
                              : 'border-gray-300 focus:border-blue-600 bg-white'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={16} /> {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <div className="flex gap-2">
                        <select
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className="w-24 px-3 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 bg-white font-semibold text-gray-700"
                        >
                          {countryCodes.map(({ code, country }) => (
                            <option key={code} value={code}>
                              {code}
                            </option>
                          ))}
                        </select>
                        <div className="flex-1 relative">
                          <Phone className="absolute left-3 top-3 text-gray-400" size={20} />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Phone number"
                            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                              errors.phone
                                ? 'border-red-500 focus:border-red-600 bg-red-50'
                                : 'border-gray-300 focus:border-blue-600 bg-white'
                            }`}
                          />
                        </div>
                      </div>
                      {errors.phone && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={16} /> {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Min 8 chars, 1 uppercase, 1 number"
                          className={`w-full pl-10 pr-12 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                            errors.password
                              ? 'border-red-500 focus:border-red-600 bg-red-50'
                              : 'border-gray-300 focus:border-blue-600 bg-white'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={16} /> {errors.password}
                        </p>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="Confirm your password"
                          className={`w-full pl-10 pr-12 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                            errors.confirmPassword
                              ? 'border-red-500 focus:border-red-600 bg-red-50'
                              : 'border-gray-300 focus:border-blue-600 bg-white'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                        >
                          {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={16} /> {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Success Message */}
                    {success && (
                      <div className="bg-green-50 border-2 border-green-500 rounded-lg p-3 flex items-center gap-2 text-green-700">
                        <CheckCircle size={20} />
                        <span className="text-sm font-semibold">{success}</span>
                      </div>
                    )}

                    {/* Signup Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      {loading ? 'Creating Account...' : 'CREATE ACCOUNT'}
                    </button>
                  </form>

                  {/* Login Link */}
                  <div className="mt-6 text-center text-gray-700">
                    <p className="text-sm">
                      Already have an account?{' '}
                      <button
                        onClick={() => {
                          setIsSignUp(false);
                          setErrors({});
                          setSuccess('');
                        }}
                        className="text-blue-600 hover:text-blue-700 font-bold cursor-pointer"
                      >
                        SIGN IN
                      </button>
                    </p>
                  </div>

                  {/* Cancel Button */}
                  <button className="w-full mt-4 text-gray-600 hover:text-gray-800 font-semibold py-2 transition-colors">
                    CANCEL
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
