import { useState } from 'react';
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

export default function Login({ onSwitchToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) newErrors.email = 'Invalid email format';
    if (!password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;
    setIsLoading(true);
    // Mock login logic
    setTimeout(() => {
      const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
      if (storedUser.email === email && storedUser.password === btoa(password)) {
        alert('Login successful! (Mock)');
      } else {
        setErrors({ general: 'Invalid email or password' });
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleGoogleLogin = () => {
    alert('Google login not implemented (Mock)');
  };

  const handleAppleLogin = () => {
    alert('Apple login not implemented (Mock)');
  };

  const handleForgotPassword = () => {
    alert('Forgot password not implemented (Mock)');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#6A4DFB]">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-center text-xl font-semibold mb-6">Log in with</h2>

        {/* Social Buttons */}
        <div className="flex gap-3 mb-4">
          <button onClick={handleGoogleLogin} className="flex-1 flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-1.5">
            <FcGoogle size={22} />
            Google
          </button>

          <button onClick={handleAppleLogin} className="flex-1 flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-1.5">
            <FaApple size={22} />
            Apple
          </button>
        </div>

        <div className="flex items-center my-4">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-2 text-gray-500 text-sm">or</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Email Input */}
        <div className="mb-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Password Input */}
        <div className="mb-3">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </div>

        {errors.general && <p className="text-red-500 text-sm mb-4">{errors.general}</p>}

        <p className="mb-4">
          <button onClick={handleForgotPassword} className="text-sm text-purple-600 hover:underline">Forgot password?</button>
        </p>

        {/* Login Button */}
        <button onClick={handleLogin} disabled={isLoading} className="w-full bg-purple-600 text-white py-1.5 rounded-lg hover:bg-purple-700 transition disabled:opacity-50">
          {isLoading ? 'Logging in...' : 'Log in'}
        </button>

        <p className="text-center mt-4">Don’t have an account? <button onClick={onSwitchToSignUp} className="text-purple-600 hover:underline">Sign up</button></p>
      </div>
    </div>
  );
}
