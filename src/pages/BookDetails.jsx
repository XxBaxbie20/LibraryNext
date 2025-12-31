import { useParams } from "react-router-dom"

function BookDetails() {
  const { id } = useParams()

  return (
    <div className="min-h-screen p-6">
      <h2 className="text-2xl font-bold text-indigo-600">
        Book Details Page
      </h2>
      <p className="mt-4">Book ID: {id}</p>
    </div>
  )
}

export default BookDetails
