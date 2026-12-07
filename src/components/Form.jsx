import { useState } from 'react'
function Form(){
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)
    const handleSubmit = (event) => {
        event.preventDefault()
        setSubmitted(true)
    }
    return (
        <>
        <form onSubmit={handleSubmit}>
            <label>
                Name:
                <input type="text" 
                value={name}
                onChange={(event) => setName(event.target.value)}
                />
            </label>

            <label>
                Email:
                <input type="email" 
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                />
            </label>

            <button type="submit">Submit</button>
        </form>
           {submitted && (
            <div className="card">
                <h2>{name}</h2>
                <p>{email}</p>
            </div>
        )}
    </>
)
}
export default Form