function StickyNotes({ userId }) {
  try {
    const [notes, setNotes] = React.useState([]);
    const [newNote, setNewNote] = React.useState('');

    React.useEffect(() => {
      const notesRef = window.firebaseDB.ref(`users/${userId}/notes`);
      notesRef.on('value', (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const noteList = Object.keys(data).map(key => ({
            id: key,
            ...data[key]
          }));
          setNotes(noteList);
        }
      });
      return () => notesRef.off();
    }, [userId]);

    const addNote = () => {
      if (newNote.trim()) {
        window.firebaseDB.ref(`users/${userId}/notes`).push({
          content: newNote,
          createdAt: Date.now()
        });
        setNewNote('');
      }
    };

    const deleteNote = (id) => {
      window.firebaseDB.ref(`users/${userId}/notes/${id}`).remove();
    };

    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#95E1D3', '#F38181'];

    return (
      <div className="card-batman" data-name="sticky-notes" data-file="components/StickyNotes.js">
        <h2 className="text-2xl font-bold text-[#FFD700] mb-4 flex items-center gap-2">
          <div className="icon-sticky-note text-2xl"></div>
          Bat-Notes & Reminders
        </h2>

        <div className="mb-4">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Add a quick note or reminder..."
            className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#404040] rounded text-gray-100 focus:border-[#FFD700] focus:outline-none resize-none"
            rows="3"
          />
          <button onClick={addNote} className="btn-batman mt-2">Add Note</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note, index) => (
            <div
              key={note.id}
              className="p-4 rounded shadow-lg relative"
              style={{ backgroundColor: colors[index % colors.length] + '20', borderLeft: `4px solid ${colors[index % colors.length]}` }}
            >
              <button
                onClick={() => deleteNote(note.id)}
                className="absolute top-2 right-2 text-red-600 hover:text-red-500"
              >
                <div className="icon-x text-lg"></div>
              </button>
              <p className="text-gray-200 whitespace-pre-wrap pr-6">{note.content}</p>
              <p className="text-xs text-gray-400 mt-2">
                {new Date(note.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('StickyNotes component error:', error);
    return null;
  }
}