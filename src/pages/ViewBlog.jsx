import axios from "axios";
import useFetch from "../components/useFetch";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

function ViewBlog() {
  //All the logic (Axios/Fetch, Loading state, error handling)
  // should live inside this hook

  const { id } = useParams();
  const [setError] = useState(null);

  const navigate = useNavigate();

  const {
    data: blogs,
    loading,
    error,
  } = useFetch(`http://localhost:8000/blogs/${id}`);

  const handleDelete = () => {
    axios
      .delete(`http://localhost:8000/blogs/${id}`)
      .then(() => {
        navigate("/");
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  return (
    <div className="container mt-4">
      <Link className="btn btn-outline-primary btn-sm mb-3" to={"/"}>
        Back Home
      </Link>
      {loading && <div>Loading Blogs...</div>}
      {error && <div>{error}</div>}
      {blogs && (
        <div className="container">
          <h3 className="text-muted">{blogs.title}</h3>
          <p>Written by:{blogs.author}</p>
          <p>{blogs.content}</p>

          <button
            onClick={handleDelete}
            className="mb-3 btn btn-outline-danger btn-sm me-2"
          >
            Delete Blog
          </button>
          <Link
            to={`/edit/${id}`}
            className="mb-3 btn btn-outline-primary btn-sm mb-3"
          >
            Edit Blog
          </Link>
        </div>
      )}
    </div>
  );
}
export default ViewBlog;

// import { useNavigate, useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import axios from "axios";

// const ViewBlog = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [blog, setBlog] = useState(null);
//   const [setError] = useState(null);

//   useEffect(() => {
//     fetch(`http://localhost:8000/blogs/${id}`)
//       .then((res) => res.json())
//       .then((data) => setBlog(data));
//   }, [id]);

//   const handleDelete = () => {
//     axios
//       .delete(`http://localhost:8000/blogs/${id}`)
//       .then(() => {
//         navigate("/");
//       })
//       .catch((error) => {
//         setError(error);
//       });
//   };

//   if (!blog) {
//     return <div className="text-center mt-5">Loading...</div>;
//   }

//   return (
//     <div className="container mt-5">
//       <div className="card shadow-lg border-0">
//         {blog.imageUrl && (
//           <img
//             src={blog.imageUrl}
//             alt={blog.title}
//             className="card-img-top"
//             style={{ height: "400px", objectFit: "cover" }}
//           />
//         )}

//         <div className="card-body">
//           <h2 className="fw-bold">{blog.title}</h2>

//           <p className="text-muted">
//             By {blog.author} | {blog.publishedAt}
//           </p>

//           <p className="mt-4">{blog.content}</p>

//           <p className="mt-3">
//             <strong>Category:</strong> {blog.category}
//           </p>

//           {blog.tags && (
//             <div>
//               <strong>Tags:</strong>{" "}
//               {blog.tags.map((tag, index) => (
//                 <span
//                   key={index}
//                   className="badge rounded-pill text-bg-info me-1"
//                 >
//                   {tag}
//                 </span>
//               ))}
//             </div>
//           )}
//         </div>
//         <button
//           onClick={handleDelete}
//           className="mb-3 btn btn-outline-danger btn-sm"
//         >
//           Delete Blog
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ViewBlog;
