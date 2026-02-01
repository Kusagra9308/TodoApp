import { useEffect, useState } from "react";
import style from "./components/style.module.css";
import TodoItem from "./components/todo-item/index.jsx";
import TodoDetails from "./components/todo-details/index.jsx"; // make sure this exists
import { Skeleton } from "@mui/material";

function App() {
  const [loading, setLoading] = useState(false);
  const [todoList, setTodoList] = useState([]);
  const [error, setError] = useState(null);
  const [todoDetails, setTodoDetails] = useState(null);
  const [dialogue, setDialogue] = useState(false);

  async function fetchlist() {
    try {
      setLoading(true);
      const APIresponse = await fetch("https://dummyjson.com/todos");
      const result = await APIresponse.json();

      setTodoList(result?.todos || []);
      setError(null);
    } catch (e) {
      setError("Some error occurred");
    } finally {
      setLoading(false);
    }
  }

  async function fetchdetails(gettodoid) {
    try {
      const apiresp = await fetch(`https://dummyjson.com/todos/${gettodoid}`);
      const result = await apiresp.json();

      setTodoDetails(result);
      setDialogue(true);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchlist();
  }, []);

  if (loading){
    return <Skeleton variant="rectangulat" width="650" height="650" > </Skeleton>
  }

  return (
    <div className={style.mainWrapper}>
      <h1 className={style.headertitle}>To Do App Using Material UI</h1>

      <div className={style.todoListWrapper}>
        {todoList.map((todoItem) => (
          <TodoItem
            key={todoItem.id}
            todo={todoItem}
            fetchdetails={fetchdetails}
          />
        ))}
      </div>

      {dialogue && (
        <TodoDetails
          dialogue={dialogue}
          todoDetails={todoDetails}
          setDialogue={setDialogue}
        />
      )}
    </div>
  );
}

export default App;
