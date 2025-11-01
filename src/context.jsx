import { createContext, useState, useContext } from "react";

export const CountContext = createContext();

export function CountProvider({ children }) {
  const [items, setItems] = useState([]);
  const [deletedCount, setDeletedCount] = useState(0);

  const addTask = (taskText) => {
    if (taskText.trim() !== "") {
      setItems((prevItems) => [...prevItems, taskText]);
    }
  };

  const deleteTask = (itemToDelete) => {
    setItems((prevItems) => prevItems.filter((item) => item !== itemToDelete));
    setDeletedCount((prevCount) => prevCount + 1);
  };

  const countTask = items.length;

  return (
    <CountContext.Provider
      value={{ items, countTask, addTask, deleteTask, deletedCount }}
    >
      {children}
    </CountContext.Provider>
  );
}

export const useCount = () => useContext(CountContext);
