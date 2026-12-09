import { useState } from 'react'
import Navbar from './components/Navbar'
import Header from './components/Header'
import List from './components/List'
import Counter from './components/Counter'
import Form from './components/Form'
import LoadingData from './components/LoadingData'

function App() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (event) => {
        event.preventDefault()
        setSubmitted(true)
    }
    return (
        <>
            <Navbar />
            <Header />
            <List>
                <List.Item>T-shirt</List.Item>
                <List.Item>Sneakers</List.Item>
                <List.Item>Dress</List.Item>
                <List.Item>Jeans</List.Item>
                <List.Item>Jacket</List.Item>
            </List>
            <Counter />
            <LoadingData />
            <Form onSubmit={handleSubmit}>
                <Form.Input
                    label="Name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}/>

                <Form.Input
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}/>

                <Form.Button>Submit</Form.Button>

                <Form.Card
                    name={name}
                    email={email}
                    submitted={submitted}/>
            </Form>
        </>
    )
}

export default App