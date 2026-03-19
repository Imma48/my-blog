import React from "react";
import BlogList from "../components/BlogList";
import useFetch from "../components/useFetch";

function Home() {
  const {
    data: blogs,
    loading,
    error,
  } = useFetch("http://localhost:8000/blogs");

  return (
    <div>
      {loading && <div>Loading Blogs...</div>}
      {error && <div>{error}</div>}
      {blogs && (
        <BlogList blogs={blogs} title="For any development related blogs!" />
      )}
    </div>
  );
}
export default Home;
