class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#1a1a1a]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-[#FFD700] mb-4">Something went wrong</h1>
            <p className="text-gray-400 mb-4">The Dark Knight encountered an error.</p>
            <button onClick={() => window.location.reload()} className="btn-batman">
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [user, setUser] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [activeTab, setActiveTab] = React.useState('todos');

    React.useEffect(() => {
      const unsubscribe = window.firebaseAuth.onAuthStateChanged((user) => {
        setUser(user);
        setLoading(false);
      });
      return () => unsubscribe();
    }, []);

    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#1a1a1a]">
          <div className="text-[#FFD700] text-2xl">Loading...</div>
        </div>
      );
    }

    if (!user) {
      return <AuthForm onAuthSuccess={(user) => setUser(user)} />;
    }

    return (
      <div className="min-h-screen bg-[#1a1a1a] p-4" data-name="app" data-file="app.js">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-bold text-[#FFD700] flex items-center gap-3">
              <div className="icon-zap text-4xl"></div>
              Batman Productivity Hub
            </h1>
            <button onClick={() => window.firebaseAuth.signOut()} className="btn-batman">
              Sign Out
            </button>
          </div>

          <div className="flex gap-2 mb-6 flex-wrap">
            {['todos', 'timer', 'notes', 'chat'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded font-bold transition-colors ${
                  activeTab === tab ? 'bg-[#FFD700] text-[#1a1a1a]' : 'bg-[#2d2d2d] text-gray-300 hover:bg-[#404040]'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6">
            {activeTab === 'todos' && <TodoList userId={user.uid} />}
            {activeTab === 'timer' && <StudyTimer userId={user.uid} />}
            {activeTab === 'notes' && <StickyNotes userId={user.uid} />}
            {activeTab === 'chat' && <ChatBot />}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);