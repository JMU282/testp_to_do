import { useState, useEffect, useRef } from 'react';

export default function TodoApp() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [input, setInput] = useState('');
  const isInitialized = useRef(false);

  // localStorage에 데이터 저장
  useEffect(() => {
    // 초기화 후 변경이 발생했을 때만 저장
    if (isInitialized.current) {
      localStorage.setItem('todos', JSON.stringify(todos));
    } else {
      isInitialized.current = true;
    }
  }, [todos]);

  // 할 일 추가
  const addTodo = () => {
    if (input.trim() === '') return;
    
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    
    setTodos([...todos, newTodo]);
    setInput('');
  };

  // Enter 키로 추가
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  // 완료 상태 토글
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // 할 일 삭제
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-8 md:py-0">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 md:p-8">
        {/* 제목 */}
        <h1 className="text-3xl md:text-4xl font-bold text-blue-700 mb-8 text-center">
          할 일 목록
        </h1>

        {/* 입력창 및 추가 버튼 */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="새로운 할 일을 입력하세요..."
            className="flex-1 px-4 py-2 md:py-3 border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-sm md:text-base"
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 md:px-6 py-2 md:py-3 rounded-lg transition-colors text-sm md:text-base"
          >
            추가
          </button>
        </div>

        {/* 할 일 목록 */}
        <div className="space-y-2">
          {todos.length === 0 ? (
            <p className="text-center text-gray-400 py-8 text-sm md:text-base">
              아직 할 일이 없습니다. 추가해보세요!
            </p>
          ) : (
            todos.map(todo => (
              <div
                key={todo.id}
                className="flex items-center gap-3 p-3 md:p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                {/* 체크박스 */}
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 md:w-6 md:h-6 accent-blue-500 cursor-pointer"
                />

                {/* 텍스트 */}
                <span
                  className={`flex-1 text-sm md:text-base ${
                    todo.completed
                      ? 'line-through text-gray-400'
                      : 'text-gray-800'
                  }`}
                >
                  {todo.text}
                </span>

                {/* 삭제 버튼 */}
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 md:p-2.5 rounded transition-colors flex-shrink-0 text-lg md:text-xl"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* 완료 통계 */}
        {todos.length > 0 && (
          <div className="mt-6 pt-4 border-t border-blue-200">
            <p className="text-center text-gray-600 text-sm md:text-base">
              <span className="font-semibold text-blue-600">
                {todos.filter(t => t.completed).length}
              </span>
              /{todos.length} 완료됨
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
