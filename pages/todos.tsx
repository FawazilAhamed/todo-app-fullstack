import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import axios from 'axios'

const BACKEND_URL = 'http://localhost:5001'

interface Todo {
    id: number
    title: string
    completed: boolean
}

export default function TodosPage() {
    const [todos, setTodos] = useState<Todo[]>([])
    const [newTodo, setNewTodo] = useState('')
    const router = useRouter()

    const token =
        typeof window !== 'undefined'
            ? localStorage.getItem('token')
            : null

    useEffect(() => {
        if (!token) {
            router.push('/')
            return
        }

        fetchTodos()
    }, [])

    const fetchTodos = async () => {
        try {
            const res = await axios.get<Todo[]>(
                `${BACKEND_URL}/todos`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            )
            setTodos(res.data)
        } catch (err) {
            console.error(err)
        }
    }

    const addTodo = async () => {
        if (!newTodo) return

        try {
            await axios.post(
                `${BACKEND_URL}/todos`,
                { title: newTodo },
                { headers: { Authorization: `Bearer ${token}` } }
            )

            setNewTodo('')
            fetchTodos()
        } catch (err) {
            console.error(err)
        }
    }

    const toggleTodo = async (id: number, completed: boolean) => {
        try {
            await axios.put(
                `${BACKEND_URL}/todos/${id}`,
                { completed: !completed },
                { headers: { Authorization: `Bearer ${token}` } }
            )

            fetchTodos()
        } catch (err) {
            console.error(err)
        }
    }

    const deleteTodo = async (id: number) => {
        try {
            await axios.delete(
                `${BACKEND_URL}/todos/${id}`,
                { headers: { Authorization: `Bearer ${token}` } }
            )

            fetchTodos()
        } catch (err) {
            console.error(err)
        }
    }

    const clearCompleted = async () => {
        const completedTodos = todos.filter(t => t.completed)

        for (const todo of completedTodos) {
            await deleteTodo(todo.id)
        }
    }

    return (
        <div style={{ maxWidth: 500, margin: '50px auto', padding: 20, background: '#fff', borderRadius: 8 }}>
            <h2>My Todos</h2>

            <div style={{ display: 'flex', gap: 10 }}>
                <input
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="New todo"
                    style={{ flex: 1 }}
                />
                <button onClick={addTodo}>Add</button>
            </div>

            <ul style={{ marginTop: 20 }}>
                {todos.map(todo => (
                    <li key={todo.id} style={{ marginBottom: 10 }}>
                        <span
                            onClick={() => toggleTodo(todo.id, todo.completed)}
                            style={{
                                textDecoration: todo.completed ? 'line-through' : 'none',
                                cursor: 'pointer',
                                marginRight: 10
                            }}
                        >
                            {todo.title}
                        </span>
                        <button onClick={() => deleteTodo(todo.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

            <button onClick={clearCompleted} style={{ marginTop: 20 }}>
                Clear Completed
            </button>
        </div>
    )
}
