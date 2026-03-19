import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditBlog() {
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [publish, setPublish] = useState(false);

  const navigate = useNavigate();

  const { id } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:8000/blogs/${id}`).then((response) => {
      setAuthor(response.data.author);
      setTitle(response.data.title);
      setCategory(response.data.category);
      setContent(response.data.content);
    });
  }, [id]);

  const handleDelete = (e) => {
    e.preventDefault();

    const updateBlog = { author, title, category, content };

    setPublish(true);

    axios.put(`http://localhost:8000/blogs/${id}`, updateBlog).then(() => {
      navigate("/");
    });
  };

  return (
    <div className="container my-4">
      <h4 className="text-center text-muted">Create a New Blog Here !</h4>
      <div className="row justify-content-center p-2">
        <div className="col-md-7 card shadow-lg">
          <form onSubmit={handleDelete}>
            <div className="mb-3">
              <label className="form-label">Author's Name</label>
              <input
                type="text"
                className="form-control"
                required
                placeholder="e.g John Doe"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Blog Title</label>
              <input
                type="text"
                className="form-control"
                required
                placeholder="Enter blog title here"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Select Category</label>
              <select
                className="form-select"
                value={category}
                required
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select Category</option>
                <option value="Technology">Technology</option>
                <option value="Health">Health</option>
                <option value="Business">Business</option>
              </select>
              <div className="mb-3">
                <label className="form-label">Blog Content</label>
                <textarea
                  className="form-control"
                  required
                  placeholder="Type your blog content here..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>
              <div className="mb-3">
                {!publish ? (
                  <button className="btn btn-outline-primary w-100 btn-sm">
                    Publish Blog
                  </button>
                ) : (
                  <button className="btn btn-outline-primary w-100 btn-sm">
                    Publishing Blog ...
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
export default EditBlog;
