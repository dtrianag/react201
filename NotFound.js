import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container not-found">
      <h2>404 — Page not found</h2>
      <p>Sorry, we couldn't find the page you were looking for.</p>
      <p>
        Try <Link to="/">Home</Link> or use the search to find a movie.
      </p>
    </div>
  );
};

export default NotFound;
