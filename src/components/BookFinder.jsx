import {useState} from "react"
import Spinner from "./Spinner"

export default function BookFinder() {
    const [loading, setLoading] = useState(false)
    const [query, setQuery] = useState("")
    const [books, setBooks] = useState([])
    const [found, setFound] = useState(true)

    const searchBooks=async() => {
        if(!query)  return
        setLoading(true)
        setFound(true)
        setBooks([])
        const res=await fetch(`https://openlibrary.org/search.json?q=${query}`)
        const data=await res.json()
        setBooks(data.docs.slice(0,100))
        if(!data)  setFound(false)
        else  setFound(true)
        setLoading(false)
    }

    return (
        <div className="p-6">
            <div className="flex gap-2 mb-6">
                <input type="text" className="border p-2 flex-1" placeholder="Search books by title, author, or ISBN" value={query} onChange={(e) => setQuery(e.target.value)} />
                <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={searchBooks}>Search</button>
            </div>
            {loading && <Spinner/>}
            {found || <p className="text-2xl font-bold">No Books Found</p>}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {books.map((book,i) => (
                    <div key={i} className="border p-2 rounded shadow">
                        {book.cover_i ? (
                            <img src={`https://covers.openlibrary.org/b/id/${book.cover_i}.jpg`} alt={book.title} className="h-48 mb-2 mx-auto" />
                        ) : (
                            <div className="bg-gray-200 h-40 flex items-center justify-center mb-2">No Cover</div>
                        )}
                        <h2 className="font-semibold">{book.title}</h2>
                        <p className="text-sm text-gray-600">{book.author_name?.[0]}</p>
                        <p className="text-xs text-gray-500">{book.first_publish_year}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
