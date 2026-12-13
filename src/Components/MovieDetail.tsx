import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Link } from "react-router-dom"

export default function MovieDetail() {
    const { id } = useParams()
    const [movie, setMovie] = useState<any>(null)
    useEffect(() => {
    fetch(`https://localhost:7068/api/movies/${id}`)
        .then(response => response.json())
        .then(data => setMovie(data))
        }, [id])
    if (!movie) {
        return <div>Loading...</div>
    }
    
return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

        <div className="bg-slate-900 text-white rounded-3xl p-6 max-w-7xl w-full mx-8">

            <div className="grid grid-cols-3 gap-6">

                <div className="bg-slate-800 rounded-3xl p-6 flex items-center justify-center">

                    <img
                        src={movie.imageUrl}
                        alt={movie.title}
                        className="rounded-xl max-h-[500px]"
                    />

                </div>

                <div className="col-span-2 flex flex-col gap-6">

                    <div className="bg-slate-800 rounded-3xl p-6">

                        <div className="flex justify-between items-start">

                            <h2 className="text-3xl font-bold " style={{ fontFamily: "Aboreto" }}>
                                {movie.title}
                            </h2>

                            <Link
                                to="/"
                                className="text-3xl font-bold hover:text-red-400"
                            >
                                ×
                            </Link>

                        </div>

                        <div className="mt-6 space-y-3">

                            <p>
                                <strong>Genre:</strong> {movie.genre.genreName}
                            </p>

                            <p>
                                <strong>Runtime:</strong> {movie.length} minutes
                            </p>

                            <p>
                                <strong>Released:</strong>{" "}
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

                            <p className="pt-4">
                                {movie.description}
                            </p>

                        </div>

                    </div>

                    <div className="bg-slate-800 rounded-3xl p-6 h-80 overflow-y-auto">

                        <h3 className="text-2xl font-bold mb-4">
                            Reviews
                        </h3>

                        {movie.reviews.map((review: any) => (

                            <div
                                key={review.id}
                                className="border-b border-slate-700 py-4"
                            >

                                <p className="font-bold">
                                    Rating: {review.rating}/5
                                </p>

                                <p className="text-sm text-gray-300 mb-2">
                                    {new Date(review.createdDate)
                                        .toLocaleDateString(
                                            "en-CA",
                                            {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric"
                                            }
                                        )}
                                </p>

                                <p>
                                    {review.description}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>

    </div>
)
}