
import { useState, useEffect } from "react";
import {
  Clock,
  Search,
  Plus,
  Heart,
  Shield,
  X,
  LogIn,
  User,
} from "lucide-react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

import { auth } from "./firebase";
import Navbar from "./components/Navbar";

import {
  getBlogs,
  createBlog,
  likeBlog,
} from "./services/api";

import "./index.css";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  // FIREBASE AUTH STATE
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  // FETCH BLOGS
  const fetchBlogs = async () => {
    try {
      const response = await getBlogs();
      const data = response.data;

      const blogList = Array.isArray(data)
        ? data
        : Array.isArray(data?.blogs)
          ? data.blogs
          : null;

      if (blogList === null) {
        console.error("Invalid blog API response:", data);
        setBlogs([]);
        return;
      }

      setBlogs(blogList);
    } catch (error) {
      console.error("Fetch Error:", error);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // SIGNUP / LOGIN
  const handleAuth = async (e) => {
    e.preventDefault();

    try {
      setAuthLoading(true);

      if (isSignup) {
        if (!name.trim()) {
          alert("Please enter your name.");
          return;
        }

        const result = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );

        await updateProfile(result.user, {
          displayName: name.trim(),
        });

        setUser(result.user);

        alert("Account created successfully!");
      } else {
        await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );

        alert("Login successful!");
      }

      setName("");
      setEmail("");
      setPassword("");
      setShowAuth(false);
    } catch (error) {
      console.error("Authentication Error:", error);
      alert(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setShowForm(false);
      alert("Logged out successfully.");
    } catch (error) {
      console.error("Logout Error:", error);
      alert("Unable to logout.");
    }
  };

  // SEARCH
  const filteredBlogs = blogs.filter((blog) =>
    blog.newTitle?.toLowerCase().includes(search.toLowerCase())
  );

  // CREATE BLOG
  const addBlog = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login to publish your story.");
      setShowForm(false);
      setShowAuth(true);
      return;
    }

    if (!title.trim() || !content.trim()) {
      alert("Please enter title and content.");
      return;
    }

    try {
      setSaving(true);

      const response = await createBlog({
        newTitle: title.trim(),
        newContent: content.trim(),
        authorId: user.uid,
        authorName: user.displayName || user.email,
      });

      setBlogs((previous) => [
        response.data,
        ...previous,
      ]);

      setTitle("");
      setContent("");
      setShowForm(false);
      alert("Archive saved successfully!");
    } catch (error) {
      console.error("Create Error:", error);
      alert(
        error.response?.data?.message || "Unable to save blog."
      );
    } finally {
      setSaving(false);
    }
  };

  // LIKE BLOG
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

  if (!authReady) {
    return (
      <div className="app">
        <div className="empty-state">
          <Clock size={35} />
          <h3>INITIALIZING TIMELINE SYSTEM...</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="app">

      {/* NAVBAR COMPONENT */}
      <Navbar
        user={user}
        onLogout={handleLogout}
      />

      {/* LOGIN BUTTON WHEN LOGGED OUT */}
      {!user && (
        <div className="guest-login">
          <button
            type="button"
            className="create-btn"
            onClick={() => {
              setIsSignup(false);
              setShowAuth(true);
            }}
          >
            <LogIn size={16} />
            LOGIN
          </button>
        </div>
      )}

      <main className="container">

        {/* HERO */}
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

          {user ? (
            <button
              className="create-btn"
              onClick={() => setShowForm(true)}
            >
              <Plus size={18} />
              CREATE NEW ENTRY
            </button>
          ) : (
            <button
              className="create-btn"
              onClick={() => {
                setIsSignup(true);
                setShowAuth(true);
              }}
            >
              <User size={18} />
              JOIN THE ARCHIVES
            </button>
          )}
        </section>

        {/* ARCHIVES */}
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
                      {blog.likes || 0}
                    </button>
                  </div>

                  <p className="blog-author">
                    ARCHIVED BY: {blog.authorName || "Unknown Author"}
                  </p>
                </article>
              ))
            )}
          </div>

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

      {/* AUTH MODAL */}
      {showAuth && (
        <div className="modal-overlay">
          <form
            className="blog-form"
            onSubmit={handleAuth}
          >
            <button
              type="button"
              className="close-btn"
              onClick={() => setShowAuth(false)}
            >
              <X />
            </button>

            <span className="section-label">
              TVA IDENTITY VERIFICATION
            </span>

            <h2>
              {isSignup ? "Create Your Account" : "Welcome Back"}
            </h2>

            {isSignup && (
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password (minimum 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />

            <button
              className="create-btn"
              type="submit"
              disabled={authLoading}
            >
              {authLoading
                ? "PLEASE WAIT..."
                : isSignup
                  ? "CREATE ACCOUNT"
                  : "LOGIN"}
            </button>

            <p>
              {isSignup
                ? "Already have an account?"
                : "New to CHRONOVERSE?"}
              {" "}
              <button
                type="button"
                onClick={() => setIsSignup(!isSignup)}
              >
                {isSignup ? "Login" : "Sign up"}
              </button>
            </p>
          </form>
        </div>
      )}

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
