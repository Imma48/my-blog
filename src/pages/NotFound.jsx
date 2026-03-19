import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div
      className="d-flex justify-content-center 
				align-items-center"
    >
      <div className="col-md-12 text-center">
        <h1 className="text-muted">404</h1>
        <h2>Page Not Found</h2>
        <p>Sorry, the page you are looking for does not exist.</p>
        <Link className="btn btn-warning btn-sm" to={"/"} mb-5>
          Go Back to Home Page
        </Link>
      </div>
    </div>
  );
};
export default NotFound;
