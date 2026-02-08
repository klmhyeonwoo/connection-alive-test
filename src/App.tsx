import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [todo, setTodo] = useState<{
    completed: boolean;
    id: number;
    userId: number;
    title: string;
  }>();

  const POST_API_URL = "/log";

  const handleNavigate = () => {
    fetch(POST_API_URL, {
      method: "POST",
      body: JSON.stringify({
        title: "keepalive-test",
        body: "bar",
        userId: 1,
      }),
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
      },
    });
  };

  const fetching = () => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then((response) => response.json())
      .then((json) => setTodo(json));
  };

  useEffect(() => {
    fetching();

    window.addEventListener("unload", () => {
      const formData = new FormData();
      formData.append("title", "foo");
      formData.append("body", "bar");
      formData.append("userId", "1");
    });
  }, []);

  return (
    <>
      <div>{todo?.title}</div>
      <div>{todo?.userId}</div>
      <button>
        <a href="/test" onClick={handleNavigate}>
          Navigator.SendBeacon
        </a>
      </button>
    </>
  );
}

export default App;
