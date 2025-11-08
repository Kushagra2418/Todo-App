function StudyTimer({ userId }) {
  try {
    const [minutes, setMinutes] = React.useState('');
    const [timeLeft, setTimeLeft] = React.useState(0);
    const [isRunning, setIsRunning] = React.useState(false);
    const [selectedTask, setSelectedTask] = React.useState('Free Study Session');

    React.useEffect(() => {
      let interval = null;
      if (isRunning && timeLeft > 0) {
        interval = setInterval(() => {
          setTimeLeft(time => time - 1);
        }, 1000);
      } else if (timeLeft === 0 && isRunning) {
        setIsRunning(false);
        saveSession();
      }
      return () => clearInterval(interval);
    }, [isRunning, timeLeft]);

    const startTimer = () => {
      if (minutes && parseInt(minutes) > 0) {
        setTimeLeft(parseInt(minutes) * 60);
        setIsRunning(true);
      }
    };

    const stopTimer = () => {
      setIsRunning(false);
      if (timeLeft > 0) {
        saveSession();
      }
      setTimeLeft(0);
    };

    const saveSession = () => {
      const studiedTime = parseInt(minutes) * 60 - timeLeft;
      window.firebaseDB.ref(`users/${userId}/sessions`).push({
        task: selectedTask,
        duration: studiedTime,
        timestamp: Date.now()
      });
    };

    const formatTime = (seconds) => {
      const hrs = Math.floor(seconds / 3600);
      const mins = Math.floor((seconds % 3600) / 60);
      const secs = seconds % 60;
      return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    return (
      <div className="card-batman" data-name="study-timer" data-file="components/StudyTimer.js">
        <h2 className="text-2xl font-bold text-[#FFD700] mb-4 flex items-center gap-2">
          <div className="icon-clock text-2xl"></div>
          Study Timer
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Select Task (Optional)</label>
            <select
              value={selectedTask}
              onChange={(e) => setSelectedTask(e.target.value)}
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#404040] rounded text-gray-100 focus:border-[#FFD700] focus:outline-none"
            >
              <option>Free Study Session</option>
              <option>Programming</option>
              <option>Break</option>
              <option>Study</option>
            </select>
            <p className="text-sm text-gray-400 mt-1">This session won't be linked to any specific task</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Set Study Time (minutes)</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                placeholder="Enter minutes"
                disabled={isRunning}
                className="flex-1 px-4 py-2 bg-[#1a1a1a] border border-[#404040] rounded text-gray-100 focus:border-[#FFD700] focus:outline-none disabled:opacity-50"
              />
              <button onClick={startTimer} disabled={isRunning} className="btn-batman disabled:opacity-50">
                Set
              </button>
            </div>
          </div>

          <div className="text-center py-8">
            <div className="text-6xl font-bold text-[#FFD700]">
              {formatTime(timeLeft)}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={startTimer}
              disabled={isRunning || !minutes}
              className="flex-1 btn-batman disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <div className="icon-play text-xl"></div>
              Start
            </button>
            <button
              onClick={stopTimer}
              disabled={!isRunning}
              className="flex-1 bg-red-600 text-white px-4 py-2 rounded font-bold hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <div className="icon-square text-xl"></div>
              Stop & Save
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('StudyTimer component error:', error);
    return null;
  }
}