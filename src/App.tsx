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
                    <img
                        src={logo}
                        alt="Truffle Pig Movies"
                        className="site-logo"
                    />
                </Link>

                <div>
                    <h1 style={{ fontFamily: "Aboreto" }}>
                        Truffle Pig
                    </h1>

                    <p className="mt-1 text-sm">
                        We sort through trash to find you treasure.
                    </p>
                </div>
            </header>

            <main>
                <Home />

                <Routes>
                    <Route
                        path="/movies/:id"
                        element={<MovieDetail />}
                    />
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