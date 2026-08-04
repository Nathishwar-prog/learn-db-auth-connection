import api from "./api";


export async function fetchTodos() {
    try {
      const response = await api.get("/todos");
      setTodos(response.data);
    } catch (err) {
      console.error(err);
    }
  }
