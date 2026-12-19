import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getBlogs = () => API.get("/");
export const createBlog = (blogData) => API.post("/", blogData);
export const likeBlog = (id) => API.patch(`/like/${id}`);

export default API;