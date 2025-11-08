function AuthForm({ onAuthSuccess }) {
  try {
    const [isLogin, setIsLogin] = React.useState(true);
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');
      
      try {
        if (isLogin) {
          await window.firebaseAuth.signInWithEmailAndPassword(email, password);
        } else {
          await window.firebaseAuth.createUserWithEmailAndPassword(email, password);
        }
      } catch (err) {
        setError(err.message);
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center p-4" data-name="auth-form" data-file="components/AuthForm.js">
        <div className="card-batman max-w-md w-full">
          <div className="text-center mb-6">
            <div className="icon-shield text-6xl text-[#FFD700] mb-4"></div>
            <h2 className="text-3xl font-bold text-[#FFD700]">Batman Vault</h2>
            <p className="text-gray-400 mt-2">{isLogin ? 'Enter the Batcave' : 'Join the League'}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#404040] rounded text-gray-100 focus:border-[#FFD700] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#404040] rounded text-gray-100 focus:border-[#FFD700] focus:outline-none"
                required
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button type="submit" className="w-full btn-batman">
              {isLogin ? 'Sign In' : 'Sign Up'}
            </button>
          </form>

          <p className="text-center text-gray-400 mt-4">
            {isLogin ? "Don't have access? " : 'Already registered? '}
            <button onClick={() => setIsLogin(!isLogin)} className="text-[#FFD700] hover:underline">
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AuthForm component error:', error);
    return null;
  }
}