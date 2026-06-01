import {
    Link
}
from "react-router-dom";

import {
    logout
}
from "../../services/UserService";

function Navbar()
{
    const signOut = () =>
    {
        logout();

        window.location.href = "/";
    };

    return (

        <nav
            className="navbar"
        >

            <div
                className="nav-left"
            >

                <Link to="/auctions">
                    Auctions
                </Link>

                <Link to="/create">
                    Create Auction
                </Link>

            </div>

            <div
                className="nav-right"
            >

                <button
                    onClick={signOut}
                >
                    Logout
                </button>

            </div>

        </nav>

    );
}

export default Navbar;