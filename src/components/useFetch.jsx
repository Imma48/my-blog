import { useEffect, useState } from "react";
import axios from "axios";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //ASYNC AWAIT
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(url);
        setData(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);
  return { data, loading, error };
};
export default useFetch;

//AXIOS GET REQUEST
//Fetching data
// useEffect(() => {
//   axios
//     .get(url)
//     .then((res) => {
//       setData(res.data);
//       setLoading(false);
//     })
//     .catch((err) => {
//       setError(err.message);
//       setLoading(false);
//     });
// }, [url]);

//FETCH API
// fetch("http://localhost:8000/blogs")
//   .then((res) => {
//     if (!res.ok) {
//       throw Error("Failed to fetch requested resource");
//     }
//     return res.json();
//   })
//   .then((data) => {
//     setBlogs(data);
//     setLoading(false);
//   })
//   .catch((err) => {
//     setError(err.message);
//     setLoading(false);
//   });
