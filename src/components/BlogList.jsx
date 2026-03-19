import { Link } from "react-router-dom";

const BlogList = ({ blogs, title }) => {
  return (
    <div className="container mt-5">
      <h4 className="text-center text-muted">{title}</h4>
      <div className="row">
        {blogs.map((blog) => (
          <div className="col-md-6 col-lg-4 mb-4" key={blog.id}>
            <div className="card h-100 shadow-lg border-o block-card">
              <img
                src={blog.imageUrl}
                className="card-img-top"
                alt={blog.title}
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{blog.title}</h5>
                <p className="card-text text-muted small">
                  {blog.content.substring(0, 100) + "..."}
                </p>
                <div className="mt-auto">
                  <p className="small text-secondary">
                    Published on:{blog.publishedAt}
                  </p>
                  <Link
                    to={`blogs/${blog.id}`}
                    className="btn btn-outline-primary btn-sm w-100"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogList;
