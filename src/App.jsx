import Navbar from './components/Navbar'
import Header from './components/Header'
import List from './components/List'
import Counter from './components/Counter'
import Form from './components/Form'

function App() {
    const names = ['T-shirt', 'Sneakers', 'Dress', 'Jeans', 'Jacket',]
    return (
        <>
            <Navbar />
            <Header />
            <List names={names} />
            <Counter />
            <Form />
        </>
    )
}

export default App