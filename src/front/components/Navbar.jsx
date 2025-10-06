import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
	const{ store } = useGlobalReducer();

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container d-flex justify-content-between">
				<Link className="link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover" to="/">
					<span className="navbar-brand mb-0 h1">React Boilerplate</span>
				</Link>
				<Link className="link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover"to="/register">
					<span className="navbar-brand mb-0 h1">register</span>
				</Link>
				<Link className="link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover"to="/login">
					<span className="navbar-brand mb-0 h1">login</span>
				</Link>
				{store.auth && <Link className="link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover"to="/private">
					<span className="navbar-brand mb-0 h1">private</span>
				</Link>}
				<div className="ml-auto">
					<Link className="link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover"to="/demo">
						<button className="btn btn-primary">Check the Context in action</button>
					</Link>
				</div>
			</div>
		</nav>
	);
};