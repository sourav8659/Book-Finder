import {useState} from "react"
import {Link} from "react-router-dom"
import logoImg from "../images/logoImage.jpg"
import {HiOutlineMenu} from "react-icons/hi"

const Navbar = () => {
    const [toggleMenu, setToggleMenu] = useState(false)
    const handleNavbar=() => setToggleMenu(!toggleMenu)
    return (
        <nav className="py-1 shadow-lg">
            <div className="p-3 flex w-full items-center">
                <div className="flex w-full items-center sm:justify-between">
                    <Link to="/" className="w-16 flex items-center gap-1 hover:opacity-90 active:opacity-80">
                        <img src={logoImg} alt="site logo" />
                        <span className="text-2xl sm:text-3xl font-bold tracking-wider whitespace-nowrap">Book Finder</span>
                    </Link>
                    <button type="button" className="absolute right-3 sm:static transition-all z-10 sm:hidden" onClick={handleNavbar}>
                        <HiOutlineMenu size={35} className={`${toggleMenu ? 'text-white' : 'text-black'}`} />
                    </button>
                </div>
                <div className={`fixed top-0 right-0 z-[8] sm:relative h-full w-44 sm:h-auto sm:w-full bg-gray-800 sm:bg-transparent flex sm:justify-end pt-28 px-9 sm:p-0 sm:pr-5 transition-all sm:translate-x-0 ${toggleMenu ? "!translate-x-0" : "translate-x-full"}`}>
                    <ul className="sm:flex gap-4">
                        <li className='mb-5 sm:mb-0 sm:ml-10'>
                            <Link to="/" className='transition-all sm:text-black sm:!font-medium opacity-80 text-white text-2xl font-semibold tracking-wider hover:opacity-70 active:opacity-60 hover:underline'>Home</Link>
                        </li>
                        <li className='nav-item'>
                            <Link to="/about" className='transition-all sm:text-black sm:!font-medium opacity-80 text-white text-2xl font-semibold tracking-wider hover:opacity-70 active:opacity-60 hover:underline'>About</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}
export default Navbar