import { Link } from "react-router-dom";

function Navbar(){
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">Home</Link>
                <Link to="/favourites">favourites</Link>

            </div>
        </nav>
    )
}

export default Navbar