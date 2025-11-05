import { useState } from 'react';
import { BookOpen, LogIn, AlertCircle } from 'lucide-react';
import { login } from '../api';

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
    <div className="min-h-screen bg-gradient-to-br from-secondary via-accent to-secondary flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-2xl mb-4 shadow-lg">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-dark mb-3">AI Study Guide</h1>
          <p className="text-primary font-medium text-lg">Smart Learning Platform with Multi-Language Support</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-accent">
          <h2 className="text-2xl font-bold text-dark mb-6">Sign In</h2>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-dark mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-accent rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-secondary/30"
                placeholder="your.email@college.edu"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-dark mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-accent rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-secondary/30"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-4 px-4 rounded-xl font-semibold text-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-md hover:shadow-lg"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5 mr-2" />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Demo Accounts */}
          <div className="mt-6 pt-6 border-t-2 border-accent">
            <p className="text-sm text-dark font-semibold mb-3 text-center">Demo Accounts</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => fillDemoCredentials('faculty')}
                className="px-4 py-3 border-2 border-primary text-primary rounded-xl hover:bg-primary hover:text-white transition-all text-sm font-semibold"
              >
                Faculty Demo
              </button>
              <button
                onClick={() => fillDemoCredentials('student')}
                className="px-4 py-3 border-2 border-primary text-primary rounded-xl hover:bg-primary hover:text-white transition-all text-sm font-semibold"
              >
                Student Demo
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-dark font-medium mt-6">
          Built with ❤️ for education | Powered by Google Gemini AI
        </p>
      </div>
    </div>
  );
}

export default Login;
