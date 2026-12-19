
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/blogs",
});

export const getBlogs = () => API.get("/");

export const createBlog = (blogData) => API.post("/", blogData);

export const likeBlog = (id) => API.patch(`/like/${id}`);

export default API;
