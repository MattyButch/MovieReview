import { BrowserRouter, Routes, Route } from "react-router-dom"
import "./App.css"
import Home from "./Components/Home"
import MovieDetail from "./Components/MovieDetail"
import { Link } from "react-router-dom"
import logo from "./assets/logo.png"

function App() {
return (
    <BrowserRouter>
        <>
            <header>
                <Link to="/">
                {/* Link to home */}
                <img
                    src={logo}
                    alt="Truffle Pig Movies"
                    className="site-logo"
                />
                </Link>
                <h1>Truffle Pig Movies</h1>

            </header>

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/movies/:id" element={<MovieDetail />} />
                </Routes>
            </main>

            <footer>
                <p>© 2026 Truffle Pig Movies</p>
            </footer>
        </>
    </BrowserRouter>
)
}

export default App