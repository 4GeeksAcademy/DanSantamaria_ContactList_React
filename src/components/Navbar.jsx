import { Link, Navigate } from "react-router-dom";

export const Navbar = () => {

	return (
		<nav className="navbar navbar-light bg-light d-flex">
			<div className="container m-2 justify-content-end m-auto" style={{maxWidth:'800px'}}>
				<Link to="/add">
					<button className="btn btn-success">Add Contact</button>
				</Link>
			</div>
		</nav>
	);
};