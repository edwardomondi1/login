import { useState } from 'react';
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

export default function SignUp({ onSwitchToLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) newErrors.email = 'Invalid email format';
    if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = async () => {
    if (!validateForm()) return;
    setIsLoading(true);
    // Mock sign up logic
    setTimeout(() => {
      alert('Sign up successful! (Mock)');
      // Simulate storing user data
      localStorage.setItem('user', JSON.stringify({ email, password: btoa(password) })); // Basic encoding
      setIsLoading(false);
    }, 1000);
  };

  const handleGoogleSignUp = () => {
    alert('Google sign up not implemented (Mock)');
  };

  const handleAppleSignUp = () => {
    alert('Apple sign up not implemented (Mock)');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#6A4DFB]">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-center text-xl font-semibold mb-6">Sign up with</h2>

        {/* Social Buttons */}
        <div className="flex gap-3 mb-4">
          <button onClick={handleGoogleSignUp} className="flex-1 flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-1">
            <FcGoogle size={20} />
            Google
          </button>

          <button onClick={handleAppleSignUp} className="flex-1 flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-1">
            <FaApple size={20} />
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
            placeholder="Email address"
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

        {/* Confirm Password Input */}
        <div className="mb-3">
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
        </div>

        {/* Sign Up Button */}
        <button onClick={handleSignUp} disabled={isLoading} className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition disabled:opacity-50">
          {isLoading ? 'Signing up...' : 'Sign up'}
        </button>

        <p className="text-center mt-4">Already have an account? <button onClick={onSwitchToLogin} className="text-purple-600 hover:underline">Log in</button></p>
      </div>
    </div>
  );
}
