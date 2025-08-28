import  { useReducer, useEffect, useState } from "react";
const ACTIONS = {
  ADD_TODO: "add_todo",
  DELETE_TODO: "delete_todo",
  INIT_TODOS: "init_todos",
};
function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.INIT_TODOS:
      return action.payload;
    case ACTIONS.ADD_TODO:
      const newTodos = [...state, action.payload];
      localStorage.setItem("todos", JSON.stringify(newTodos));
      return newTodos;
    case ACTIONS.DELETE_TODO:
      const updated = state.filter((_, index) => index !== action.payload);
      localStorage.setItem("todos", JSON.stringify(updated));
      return updated;
    default:
      return state;
  }
}
export default function TodoApp() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState("");
  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos") || "[]") ;
    dispatch({ type: ACTIONS.INIT_TODOS, payload: storedTodos });
  }, []);
  const handleAdd = () => {
    if (input.trim() === "") return;
    dispatch({ type: ACTIONS.ADD_TODO, payload: input });
    setInput("");
  };
  const handleDelete = (index: number) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa công việc này?");
    if (confirmDelete) {
      dispatch({ type: ACTIONS.DELETE_TODO, payload: index });
    }
  };
  return (
    <div>
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />
       <div style={{border: '1px solid black', width: 'fit-content', marginTop: '20px', padding: '10px'}}>
        {todos.map((todo, index) => (
          <div style={{borderBottom: '1px solid black'}}
            key={index}
          >
            <span >{todo}</span>
            <button style ={{marginLeft: '30px'}}
              onClick={() => handleDelete(index)}
            >
              Xóa
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
