function TodoList({ userId }) {
  try {
    const [todos, setTodos] = React.useState([]);
    const [newTodo, setNewTodo] = React.useState('');

    React.useEffect(() => {
      const todosRef = window.firebaseDB.ref(`users/${userId}/todos`);
      todosRef.on('value', (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const todoList = Object.keys(data).map(key => ({
            id: key,
            ...data[key]
          }));
          setTodos(todoList);
        } else {
          setTodos([]);
        }
      });
      return () => todosRef.off();
    }, [userId]);

    const addTodo = () => {
      if (newTodo.trim()) {
        window.firebaseDB.ref(`users/${userId}/todos`).push({
          text: newTodo,
          completed: false,
          createdAt: Date.now()
        });
        setNewTodo('');
      }
    };

    const toggleTodo = (id, completed) => {
      window.firebaseDB.ref(`users/${userId}/todos/${id}`).update({ completed: !completed });
    };

    const deleteTodo = (id) => {
      window.firebaseDB.ref(`users/${userId}/todos/${id}`).remove();
    };

    return (
      <div className="card-batman" data-name="todo-list" data-file="components/TodoList.js">
        <h2 className="text-2xl font-bold text-[#FFD700] mb-4 flex items-center gap-2">
          <div className="icon-list-checks text-2xl"></div>
          Mission Log
        </h2>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Add new mission..."
            className="flex-1 px-4 py-2 bg-[#1a1a1a] border border-[#404040] rounded text-gray-100 focus:border-[#FFD700] focus:outline-none"
          />
          <button onClick={addTodo} className="btn-batman">Add</button>
        </div>

        <div className="space-y-2">
          {todos.map(todo => (
            <div key={todo.id} className="flex items-center gap-3 bg-[#1a1a1a] p-3 rounded border border-[#404040]">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id, todo.completed)}
                className="w-5 h-5 accent-[#FFD700]"
              />
              <span className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                {todo.text}
              </span>
              <button onClick={() => deleteTodo(todo.id)} className="text-red-500 hover:text-red-400">
                <div className="icon-trash-2 text-xl"></div>
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('TodoList component error:', error);
    return null;
  }
}