import { useEffect, useState } from "react";
import style from "./components/style.module.css";
import TodoItem from "./components/todo-item/index.jsx";

function App() {
  const [loading, setloading] = useState(false);
  const [todoList, settodolist] = useState([]);
  const [error, seterror] = useState(null);
  async function fetchlist() {
    try {
      setloading(true);
      const APIresponse = await fetch("https://dummyjson.com/todos");
      const result = await APIresponse.json();
      console.log(result);

      if (result?.todos && result?.todos?.length > 0) {
        settodolist(result?.todos);
        setloading(false);
        seterror("");
      } else {
        settodolist([]);
        setloading(true);
        seterror("");
      }
    } catch (e) {
      console.log(e);
      seterror("some error occured");
    }
  }

  useEffect(() => {
    fetchlist();
  }, []);

  return (
    <>
      <div className={style.mainWrapper}>
        <h1 className={style.headertitle}>To Do App Using Material UI</h1>
        <div className={style.todoListWrapper}>
          {todoList && todoList.length > 0
            ? todoList.map((todoItem) => <TodoItem key={todoItem.id} todo={todoItem} />)
            : null}
        </div>
      </div>
    </>
  );
}

export default App;
