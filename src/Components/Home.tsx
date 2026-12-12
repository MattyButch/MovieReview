import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import pigleft from "../assets/pigleft.png"
import pigright from "../assets/pigright.png"

export default function Home() {
    const [movies, setMovies] = useState<any[]>([])
    const [page, setPage] = useState(0)

    useEffect(() => {
        fetch("https://localhost:7068/api/movies")
            .then(response => response.json())
            .then(data => setMovies(data))
    }, [])

    const recentReleases = [...movies]
        .sort(
            (a, b) =>
                new Date(b.releaseDate).getTime() -
                new Date(a.releaseDate).getTime()
        )
        .slice(0, 15)

    const visibleMovies =
        recentReleases.slice(
        page * 5,
        page * 5 + 5
        )

    return (
        <div>
            <h2>Welcome to Truffle Pig Movies</h2>

            <p>
                We sort through trash to find treasure so you don't have to.
            </p>

            <div className="bg-slate-900 text-white rounded-3xl p-8 mt-8">

                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold">
                        Recent Releases
                    </h3>
                </div>

                <div className="grid grid-cols-5 gap-2">

                    {visibleMovies.map(movie => (

                        <div
                            key={movie.id}
                            className="text-center"
                        >
                            <Link to={`/movies/${movie.id}`}>

                                <img
                                    src={movie.imageUrl}
                                    alt={movie.title}
                                    className="rounded-lg w-full"
                                />

                                <h4 className="mt-3 font-semibold">
                                    {movie.title}
                                </h4>
                                <p>
                                        {new Date(movie.releaseDate)
                                        .toLocaleDateString(
                                            "en-CA",
                                            {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric"
                                            }
                                        )}
                                </p>

                            </Link>
                        </div>

                    ))}

                </div>

                <div className="flex justify-between mt-6">

                    <button
                        onClick={() =>
                            setPage(
                                page === 2 ? 0 : page + 1
                            )
                        }
                        className="text-3xl"
                    >
                    <img
                        src={pigleft}
                        alt="<-"
                        className="nav-arrow"
                    />
                    </button>

                    <button
                        onClick={() =>
                            setPage(
                                page === 0 ? 2 : page - 1
                            )
                        }
                        className="text-3xl"
                    >
                    <img
                        src={pigright}
                        alt="<-"
                        className="nav-arrow"
                    />
                    </button>

                </div>

            </div>
        </div>
    )
}
