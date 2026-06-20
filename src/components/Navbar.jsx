import {Link } from "react-router-dom";

function Navbar(){
    return (
        <nav>
            <Link to="/">Home</Link>
            {" | "}

            <Link to="/jobs">Jobs</Link>
            {" | "}

            <Link to="/login">Login</Link>
            {" | "}

            <Link to="/register">Register</Link>

            {" | "}

            <Link to="/applied-jobs">
              Applied Jobs
            </Link>

            {" | "}
            
            <Link to="/favorite-jobs">
              Favorite Jobs
            </Link>


        
        </nav>
    );
}
export default Navbar;