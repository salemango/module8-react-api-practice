import { useEffect, useState } from "react";

function TodoList() {
    
    // Store tool items returned from API
    const [todos, setTodos] = useState([]);

    // Track if the data's still loading
    const [loading, setLoading] = useState(true);

    // Store an error message if something goes wrong
    const [ error, setError ] = useState("");

    useEffect(() => {
        async function fetchTodos() {
            try {
                // Get the data
                const response = await fetch("https://jsonplaceholder.typicode.com/todos");

                // Throw an error if there was an error retrieving the data
                if (!response.ok) {
                    throw new Error("Unable to retrieve todo data.");
                }

                // Store data in variable
                const data = await response.json();

                // Show only the first 10 items; store data in setTodos variable
                setTodos(data.slice(0,10));
            } catch (err) {
                setError(err.message); // Display potential error
            } finally {
                setLoading(false); // No longer loading
            }
        }

        // Run the function
        fetchTodos();
    }, []);

    if (loading) { // Returns loading if still happening
        return <p>Loading todos...</p>;
    }

    if (error) { // Returns error
        return <p>Error: {error}</p>;
    }

    return (
        <section>
            <h2>Todo Items</h2>
            
            <ul>
                {todos.map((todo) => (
                    // Shows an unordered list of all todo items
                    <li key={todo.id}>
                        <strong>{todo.title}</strong>
                        <br />
                        Status: {todo.completed ? "Complete" : "Not Complete"}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default TodoList;