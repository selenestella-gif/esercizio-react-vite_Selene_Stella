import { useState, useEffect } from "react"

function LoadingData() {
    const [users, setUsers] = useState([])
    const [trigger, setTrigger] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const getData = async () => {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        setUsers(data)
    }
    useEffect(() => {
        if (trigger) {
            const loadUsers = async () => {
                setTimeout(async () => {
                    await getData()
                    setIsLoading(false)
                }, 2000)
            }

            loadUsers()
        }
    }, [trigger])

    const handleClick = () => {
        setTrigger(true)
        setIsLoading(true)
    }
    return (
        <div className="loading-data">
            <h2>Lista utenti</h2>
            <button className="load-button" onClick={handleClick}>
                Carica utenti
            </button>
            {isLoading && <p>Caricamento utenti...</p>}

            <ul>
                {users.map((user) => {
                    return (
                        <li key={user.id}>
                            <h3>{user.name}</h3>
                            <p>{user.email}</p>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default LoadingData