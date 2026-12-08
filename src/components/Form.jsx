function Form({ children, onSubmit }) {
    return (
        <form onSubmit={onSubmit}>{children}</form>
    )
}
function Input({ label, type, value, onChange }) {
    return (
        <label>
            {label}:
            <input
                type={type}
                value={value}
                onChange={onChange}
            />
        </label>
    )
}
function Button({ children }) {
    return (
        <button type="submit">{children}</button>
    )
}
function Card({ name, email, submitted }) {
    if (!submitted) {
        return null
    }

    return (
        <div className="card">
            <h2>{name}</h2>
            <p>{email}</p>
        </div>
    )
}
Form.Input = Input
Form.Button = Button
Form.Card = Card
export default Form