import BookFinder from "./BookFinder"
import "../index.css"

const Header = () => {
    return (
        <div>
            <header>
                <div className="text-center py-3">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl capitalize">Find Your Book of Choice</h2>
                    <BookFinder/>
                </div>
            </header>
        </div>
    )
}

export default Header