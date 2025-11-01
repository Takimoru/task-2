import { useContext, useState } from "react";
import Header from "./components/header";
import Footer from "./components/footer";
import { useCount } from "./context";

function App() {
  const { items, addTask, deleteTask } = useCount();
  const [task, setTask] = useState("");

  const handleAddTask = () => {
    addTask(task);
    setTask("");
  };

  // handleDelete sekarang akan memanggil deleteTask dari context

  return (
    <>
      <Header />
      <div className="container">
        <h1>My Tasks</h1>

        <textarea
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="What needs to be done?"
        ></textarea>

        <button onClick={handleAddTask}> Tambah</button>

        <ul>
          {items.map((item, index) => (
            <li key={index}>
              {item}
              <button onClick={() => deleteTask(item)}>Hapus</button>
            </li>
          ))}
        </ul>
      </div>
      <Footer />
    </>
  );
}

export default App;
