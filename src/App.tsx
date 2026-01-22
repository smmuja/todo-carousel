import { useState, type ChangeEvent, type FormEvent } from "react";
import "./App.css";
import { Carousel } from "./components/Carousel";

interface Todo {
  id: number;
  task: string;
  done: boolean;
}

const data: Todo[] = [
  {
    id: 1,
    task: "Learn Javascript",
    done: false,
  },
  {
    id: 2,
    task: "Learn HTML",
    done: true,
  },
];

function App() {
  const [todos, setTodos] = useState<Todo[]>(data);
  const [filter, setFilter] = useState<"all" | "complete" | "incomplete">(
    "all"
  );

  const [selectedTodoId, setSelectedTodoId] = useState<number | null>(null);

  const [formData, setFormData] = useState<Todo>({
    id: data.length + 1,
    task: "",
    done: false,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  function addTodo(e: FormEvent) {
    e.preventDefault();
    const latestId = todos[todos.length - 1]?.id ?? 0;

    setTodos((prev) => [
      ...prev,
      {
        ...formData,
        // id: prev.length + 1,
        id: latestId + 1,
      },
    ]);
  }

  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function startEdit(todo: Todo) {
    setSelectedTodoId(todo.id);
    setFormData(todo);
  }

  function editTodo(e: FormEvent) {
    e.preventDefault();

    if (selectedTodoId === null) return;

    setTodos((prev) =>
      prev.map((todo) => (todo.id === selectedTodoId ? formData : todo))
    );
    setSelectedTodoId(null);
  }

  function toggleDone(id: number, checked: boolean) {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, done: checked } : todo))
    );
  }

  const filteredTodos = todos.filter((todo) => {
    switch (filter) {
      case "complete":
        return todo.done;
      case "incomplete":
        return !todo.done;
      default:
        return true;
    }
  });

  function handleFilter(value: typeof filter) {
    setFilter(value);
  }

  console.log(todos);
  return (
    <div className="flex flex-col items-center w-full min-h-screen px-4">
      <Carousel />
      <h2 className="my-6">Todo App</h2>

      {/* Filter */}
      <div className="flex gap-3 mb-3 ">
        <button
          onClick={() => handleFilter("all")}
          className={`${
            filter === "all" ? "bg-gray-500" : ""
          } border p-1 hover:cursor-pointer`}
        >
          All
        </button>
        <button
          onClick={() => handleFilter("complete")}
          className={`${
            filter === "complete" ? "bg-gray-500" : ""
          } border p-1 hover:cursor-pointer`}
        >
          Completed
        </button>
        <button
          onClick={() => handleFilter("incomplete")}
          className={`${
            filter === "incomplete" ? "bg-gray-500" : ""
          } border p-1 hover:cursor-pointer`}
        >
          Incomplete
        </button>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th className="border p-3">Id</th>
            <th className="border p-3">Task</th>
            <th className="border p-3">Done</th>
            <th className="border p-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredTodos.map((todo: Todo) => (
            <tr key={todo.id}>
              <td className="border p-3">{todo.id}</td>
              <td className="border p-3">{todo.task}</td>
              <td className="border p-3">
                {/* {todo.done ? "Done" : "InProgress"} */}
                {/* {todo.done ? <inup} */}
                <input
                  onChange={(e) => toggleDone(todo.id, e.target.checked)}
                  type="checkbox"
                  checked={todo.done}
                />
              </td>
              <td
                onClick={() => startEdit(todo)}
                className="flex flex-row border p-3 gap-2"
              >
                <button className="p-1 border rounded-lg hover:cursor-pointer">
                  Edit
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="p-1 border rounded-lg hover:cursor-pointer"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Form field */}
      <form
        onSubmit={selectedTodoId ? editTodo : addTodo}
        className="mt-3 text-left w-1/2"
      >
        {/* <div className="flex flex-col">
          <label htmlFor="id">Id</label>
          <input id="id" className="border border-gray-400/50" type="number" />
        </div> */}
        <div className="flex flex-col">
          <label htmlFor="task">Task</label>
          <input
            type="text"
            id="task"
            name="task"
            value={formData.task}
            onChange={handleChange}
            className="border border-gray-400/50"
          />
        </div>
        {/* <div className="flex flex-row gap-3 text-left">
          <label htmlFor="done">Done</label>
          <input
            className="border border-gray-400/50"
            type="checkbox"
            id="done"
            name="done"
          />
        </div> */}

        <button
          type="submit"
          className="border px-4 py-2 mt-2 rounded-md hover:cursor-pointer"
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default App;
