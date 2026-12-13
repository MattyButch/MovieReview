import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import pigleft from "../assets/pigleft.png"
import pigright from "../assets/pigright.png"

export default function Home() {
    //For recent releases
    const [movies, setMovies] = useState<any[]>([])
    const [page, setPage] = useState(0)
    //for genre 
    const [selectedGenre, setSelectedGenre] = useState("Animation")
    const [genrePage, setGenrePage] = useState(0)
    const [sortType, setSortType] = useState("release")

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
//Select
        const genres = [
        ...new Set(
        movies.map(movie => movie.genre.genreName)
        )
        ]
        const genreMovies =
            movies
                .filter(
                    movie =>
                        movie.genre.genreName === selectedGenre
                )
                .sort((a, b) => {

                    if (sortType === "alphabetical") {
                        return a.title.localeCompare(b.title)
                    }

                    return (
                        new Date(b.releaseDate).getTime() -
                        new Date(a.releaseDate).getTime()
                    )

                })
        const visibleGenreMovies =
        genreMovies.slice(
            genrePage * 5,
            genrePage * 5 + 5)
        //
        const visibleMovies =
            recentReleases.slice(
            page * 5,
            page * 5 + 5
            )

return (
    <div>
        <div className="bg-slate-900 text-white rounded-3xl p-4 mt-8">

            <div className="mb-6">
                <h3 className="text-2xl font-bold" style={{ fontFamily: "Aboreto" }}>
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

                            <h4 className="mt-3 font-semibold" style={{ fontFamily: "Aboreto" }}>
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
                            page === 0 ? 2 : page - 1
                        )
                    }
                    className="text-3xl"
                >
                    <img
                        src={pigleft}
                        alt="<-"
                        className="Left arrow"
                    />
                </button>

                <button
                    onClick={() =>
                        setPage(
                            page === 2 ? 0 : page + 1
                        )
                    }
                    className="text-3xl"
                >
                    <img
                        src={pigright}
                        alt="- >"
                        className="Right arrow"
                    />
                </button>

            </div>

        </div>

        <div className="bg-slate-900 text-white rounded-3xl p-4 mt-8">

            <h3 className="text-2xl font-bold mb-4 " style={{ fontFamily: "Aboreto" }}>
                Browse By Genre
            </h3>

            <select
                value={selectedGenre}
                onChange={(e) => {
                    setSelectedGenre(e.target.value)
                    setGenrePage(0)
                }}
                    className="bg-slate-800 text-white border border-amber-500 rounded-lg px-4 py-2 mr-4"
            >
                {genres.map(genre => (
                    <option
                        key={genre}
                        value={genre}
                    >
                        {genre}
                    </option>
                ))}
            </select>
            <select
                value={sortType}
                onChange={(e) =>
                    setSortType(e.target.value)
                }
                className="bg-slate-800 text-white border border-amber-500 rounded-lg px-4 py-2 mr-4"
            >

                <option value="release">
                    Release Date
                </option>

                <option value="alphabetical">
                    Alphabetical
                </option>

            </select>

            <div className="grid grid-cols-5 gap-2">

                {visibleGenreMovies.map(movie => (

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

                            <h4 className="mt-3 font-semibold " style={{ fontFamily: "Aboreto" }}>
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
                            setGenrePage(
                                genrePage === 0
                                    ? Math.ceil(genreMovies.length / 5) - 1
                                    : genrePage - 1
                            )
                        }
                        className="text-3xl"
                    >
                    <img
                        src={pigleft}
                        alt="<-"
                        className="Left arrow"
                    />
                    </button>
                    <button
                        onClick={() =>
                            setGenrePage(
                                genrePage === Math.ceil(genreMovies.length / 5) - 1
                                    ? 0
                                    : genrePage + 1
                            )
                        }
                        className="text-3xl"
                    >
                    <img
                        src={pigright}
                        alt="- >"
                        className="Right arrow"
                    />
                    </button>
                </div>

        </div>

    </div>
)
}
