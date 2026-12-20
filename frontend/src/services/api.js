
import axios from "axios";

const API = axios.create({
  baseURL: "https://chronoverse-backend-rr8z.onrender.com/api/blogs",
});

export const getBlogs = () => API.get("/");
export const createBlog = (blogData) => API.post("/", blogData);
export const likeBlog = (id) => API.patch(`/like/${id}`);

export default API;
