import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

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
    <div className="max-w-6xl mx-auto">

        <div className="bg-slate-900 text-white rounded-3xl p-8">

            <h2 className="text-4xl font-bold mb-6">
                {movie.title}
            </h2>

            <div className="flex gap-8">

                <img
                    src={movie.imageUrl}
                    alt={movie.title}
                    className="w-64 rounded-xl"
                />

                <div className="flex-1">

                    <p className="mb-2">
                        <strong>Genre:</strong> {movie.genre.genreName}
                    </p>

                    <p className="mb-2">
                        <strong>Runtime:</strong> {movie.length} minutes
                    </p>

                    <p className="mb-4">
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

                    <p>
                        {movie.description}
                    </p>

                </div>

            </div>

        </div>

        <div className="bg-slate-900 text-white rounded-3xl p-8 mt-8">

            <h3 className="text-2xl font-bold mb-4">
                Reviews
            </h3>

            <div className="h-64 overflow-y-auto">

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
)
}