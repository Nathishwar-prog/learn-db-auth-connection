"use client";

import { useEffect, useState } from "react";
import api from "./services/api";

import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import Filter from "./components/AddFilter";

function App() {
    const [todos, setTodos] = useState([]);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        fetchTodos();
    }, []);

    async function fetchTodos() {
        try {
            const res = await api.get("/todos");
            setTodos(res.data);
        } catch (err) {
            console.log(err);
        }
    }

    async function addTodo(title) {
        try {
            await api.post("/todos", {
                title,
            });

            fetchTodos();
        } catch (err) {
            console.log(err);
        }
    }

    async function deleteTodo(id) {
        try {
            await api.delete(`/todos/${id}`);

            fetchTodos();
        } catch (err) {
            console.log(err);
        }
    }

    async function toggleTodo(todo) {
        try {
            await api.patch(`/todos/${todo.id}`, {
                completed: !todo.completed,
            });

            fetchTodos();
        } catch (err) {
            console.log(err);
        }
    }

    const filteredTodos = todos.filter((todo) => {
        if (filter === "completed") return todo.completed;
        
        if (filter === "pending") return !todo.completed;

        return true;
    });

    return (
        <div
            style={{
                width: "400px",
                margin: "40px auto",
            }}
        >
            <h1>Todo App</h1>

            <AddTodo onAdd={addTodo} />

            <TodoList
                todos={filteredTodos}
                onDelete={deleteTodo}
                onToggle={toggleTodo}
            />

            <Filter
                filter={filter}
                setFilter={setFilter}
            />
        </div>
    );
}

export default App;