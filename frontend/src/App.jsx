
import { useState, useEffect } from "react";
import {
  Clock,
  Search,
  Plus,
  Heart,
  Shield,
  X,
} from "lucide-react";

import {
  getBlogs,
  createBlog,
  likeBlog,
} from "./services/api";

import "./index.css";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch blogs from MongoDB
  const fetchBlogs = async () => {
    try {
      const response = await getBlogs();
      setBlogs(response.data);
    } catch (error) {
      console.error("Fetch Error:", error);
      alert("Unable to load blogs. Please check backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Search blogs
  const filteredBlogs = blogs.filter((blog) =>
    blog.newTitle
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  // Create blog
  const addBlog = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please enter title and content.");
      return;
    }

    try {
      setSaving(true);

      const response = await createBlog({
        newTitle: title.trim(),
        newContent: content.trim(),
      });

      setBlogs((previous) => [
        response.data,
        ...previous,
      ]);

      setTitle("");
      setContent("");
      setShowForm(false);

    } catch (error) {
      console.error("Create Error:", error);
      alert("Unable to save blog.");
    } finally {
      setSaving(false);
    }
  };

  // Like blog
  const handleLike = async (id) => {
    try {
      const response = await likeBlog(id);

      setBlogs((previous) =>
        previous.map((blog) =>
          blog._id === id ? response.data : blog
        )
      );

    } catch (error) {
      console.error("Like Error:", error);
      alert("Unable to like this blog.");
    }
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="brand">
          <Clock size={28} />
          <span>CHRONOVERSE</span>
        </div>

        <div className="nav-status">
          <span className="status-dot"></span>
          TIMELINE SYSTEM ACTIVE
        </div>
      </nav>

      <main className="container">

        {/* HERO SECTION */}
        <section className="hero">
          <div className="classified">
            <Shield size={15} />
            TVA ARCHIVES // CLASSIFIED
          </div>

          <h1>
            EVERY STORY HAS
            <br />
            <span>A TIMELINE.</span>
          </h1>

          <p>
            Document your thoughts. Preserve your moments.
            <br />
            Every memory deserves a place in time.
          </p>

          <button
            className="create-btn"
            onClick={() => setShowForm(true)}
          >
            <Plus size={18} />
            CREATE NEW ENTRY
          </button>
        </section>

        {/* ARCHIVE SECTION */}
        <section className="archive">

          <div className="archive-heading">
            <div>
              <span className="section-label">
                THE ARCHIVES
              </span>
              <h2>Timeline Records</h2>
            </div>

            <span className="record-count">
              {blogs.length.toString().padStart(2, "0")} RECORDS
            </span>
          </div>

          {/* SEARCH */}
          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search timeline records..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* BLOG CARDS */}
          <div className="blog-grid">

            {loading ? (
              <p>Loading timeline records...</p>
            ) : (
              filteredBlogs.map((blog) => (
                <article
                  className="blog-card"
                  key={blog._id}
                >
                  <span className="record-label">
                    TEMPORAL RECORD
                  </span>

                  <h3>{blog.newTitle}</h3>

                  <p>{blog.newContent}</p>

                  <div className="card-footer">
                    <span>
                      {new Date(blog.date).toLocaleDateString()}
                    </span>

                    <button
                      onClick={() => handleLike(blog._id)}
                    >
                      <Heart size={17} />
                      {blog.likes}
                    </button>
                  </div>
                </article>
              ))
            )}

          </div>

          {/* EMPTY STATE */}
          {!loading && filteredBlogs.length === 0 && (
            <div className="empty-state">
              <Clock size={35} />

              <h3>NO TIMELINE RECORDS FOUND</h3>

              <p>
                Your archive is waiting for its first story.
              </p>
            </div>
          )}

        </section>
      </main>

      {/* CREATE BLOG MODAL */}
      {showForm && (
        <div className="modal-overlay">

          <form
            className="blog-form"
            onSubmit={addBlog}
          >

            <button
              type="button"
              className="close-btn"
              onClick={() => setShowForm(false)}
            >
              <X />
            </button>

            <span className="section-label">
              NEW ARCHIVE ENTRY
            </span>

            <h2>Document Your Story</h2>

            <input
              type="text"
              placeholder="Enter your title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Write your story..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />

            <button
              className="create-btn"
              type="submit"
              disabled={saving}
            >
              <Plus size={18} />
              {saving ? "SAVING..." : "SAVE ENTRY"}
            </button>

          </form>
        </div>
      )}

      {/* FOOTER */}
      <footer>
        TIME VARIANCE AUTHORITY • CHRONOVERSE ARCHIVES
      </footer>

    </div>
  );
}

export default App;
