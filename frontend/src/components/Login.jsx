import { useState } from 'react';
import { BookOpen, LogIn, AlertCircle, Sparkles, Zap, Star } from 'lucide-react';
import { login } from '../api';
import LightRays from './LightRays';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login(email, password);
      onLogin(data.user, data.access_token);
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = (role) => {
    if (role === 'faculty') {
      setEmail('faculty@college.edu');
      setPassword('faculty123');
    } else {
      setEmail('student@college.edu');
      setPassword('student123');
    }
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-4 relative">
      <LightRays
        raysOrigin="top-center"
        raysColor="#ffffff"
        raysSpeed={1.5}
        lightSpread={0.8}
        rayLength={1.2}
        followMouse={true}
        mouseInfluence={0.1}
        noiseAmount={0.1}
        distortion={0.05}
      />
      <div className="max-w-md w-full relative z-10">
        {/* Header with Glow Effect */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-primary rounded-3xl mb-6 shadow-2xl shadow-primary/20">
            <BookOpen className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            AI STUDY GUIDE
          </h1>
          <div className="inline-block px-6 py-2 bg-secondary rounded-full border border-primary/30">
            <p className="text-gray-300 font-medium text-sm">
              Powered by AI • Multi-Language Support
            </p>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-secondary rounded-3xl shadow-2xl p-8 border border-primary/20">
          <div>
            <h2 className="text-2xl font-semibold text-white mb-6">Sign In</h2>

            {error && (
              <div className="mb-6 p-4 bg-red-500/20 backdrop-blur-md border-2 border-red-400/50 rounded-2xl flex items-start animate-bounce">
                <AlertCircle className="w-6 h-6 text-red-200 mr-3 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-100 font-medium">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-black placeholder-gray-400 font-medium"
                  placeholder="your.email@college.edu"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-black placeholder-gray-400 font-medium"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white py-5 px-6 rounded-xl font-bold text-lg hover:bg-primary-600 hover:shadow-lg hover:shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white relative z-10"></div>
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-6 h-6" />
                    <span>Sign In</span>
                  </>
                )}
              </button>
            </form>

            {/* Demo Accounts */}
            <div className="mt-8 pt-6 border-t border-gray-700">
              <p className="text-sm text-gray-400 font-semibold mb-4 text-center">
                Quick Demo Access
              </p>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => fillDemoCredentials('faculty')}
                  className="px-5 py-4 bg-dark-card border border-gray-700 text-gray-300 rounded-xl hover:bg-secondary hover:border-primary transition-all text-sm font-semibold"
                >
                  👨‍🏫 Faculty
                </button>
                <button
                  onClick={() => fillDemoCredentials('student')}
                  className="px-5 py-4 bg-dark-card border border-gray-700 text-gray-300 rounded-xl hover:bg-secondary hover:border-primary transition-all text-sm font-semibold"
                >
                  🎓 Student
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 font-medium">
            Built with ❤️ for Education | Powered by Gemini AI
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
