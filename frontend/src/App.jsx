import { useEffect, useState } from "react";
import axios from "axios";
import {
  Home, Compass, Search, Bell, Sun, Moon,
  Plus, Heart, MessageCircle, Send,
  MoreHorizontal, UserRound, LogOut
} from "lucide-react";

import "./App.css";

const API = "https://threew-social-connect.onrender.com/api";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [comments, setComments] = useState({});
  const [theme, setTheme] = useState(
  localStorage.getItem("theme") || "system");
  const [imageFile, setImageFile] = useState(null);

  async function handleAuth(e) {
  e.preventDefault();

  // Email Validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.com$/;

  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address ending with .com");
    return;
  }

  // Password Validation
  if (password.length < 8) {
    alert("Password must contain at least 8 characters");
    return;
  }

  if (!/^[A-Z]/.test(password)) {
    alert("Password must start with an uppercase letter");
    return;
  }

  if (!/[0-9]/.test(password)) {
    alert("Password must contain at least one number");
    return;
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    alert("Password must contain at least one special character");
    return;
  }

  if (isSignup && !name.trim()) {
    alert("Please enter your name");
    return;
  }

  try {
    if (isSignup) {
      await axios.post(`${API}/auth/signup`, {
        name,
        email,
        password,
      });
    }

    const response = await axios.post(`${API}/auth/login`, {
      email,
      password,
    });

    const loggedUser = response.data.user;
    const jwtToken = response.data.token;

    localStorage.setItem("user", JSON.stringify(loggedUser));
    localStorage.setItem("token", jwtToken);

    setUser(loggedUser);
    setToken(jwtToken);

    alert("Login Successful!");

  } catch (error) {
    alert(error.response?.data?.message || "Something went wrong");
  }
}

  // Get All Posts
  async function fetchPosts() {
    try {
      const response = await axios.get(`${API}/posts`);
      setPosts(response.data);
    } catch (error) {
      console.log("Posts loading failed:", error.message);
    }
  }

  useEffect(() => {
    if (token) {
      fetchPosts();
    }
  }, [token]);

  useEffect(() => {
    if (theme === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = theme;
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  // Create Post
async function handlePost() {
  if (!content.trim() && !imageFile && !image.trim()) {
    alert("Please enter text or select an image");
    return;
  }

  try {
    let uploadedImageUrl = image;

    // Upload selected image
    if (imageFile) {
      const formData = new FormData();
      formData.append("image", imageFile);

      const uploadResponse = await axios.post(
        `${API}/posts/upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      uploadedImageUrl = uploadResponse.data.imageUrl;
    }

    // Create Post
    await axios.post(
      `${API}/posts`,
      {
        content,
        image: uploadedImageUrl,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setContent("");
    setImage("");
    setImageFile(null);

    fetchPosts();

    alert("Post created successfully!");

  } catch (error) {
    alert(
      error.response?.data?.message || "Post creation failed"
    );
  }
}

  // Like Post
  async function handleLike(id) {
    try {
      await axios.put(
        `${API}/posts/${id}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchPosts();
    } catch (error) {
      alert("Please login again.");
    }
  }

  // Add Comment
  async function handleComment(id) {
    const text = comments[id];

    if (!text || !text.trim()) return;

    try {
      await axios.post(
        `${API}/posts/${id}/comment`,
        { text },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComments({ ...comments, [id]: "" });
      fetchPosts();
    } catch (error) {
      alert(error.response?.data?.message || "Comment failed");
    }
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);
    setToken("");
    setPosts([]);
  }

  // Theme
  function changeTheme() {
    const nextTheme =
      theme === "system" ? "light" :
      theme === "light" ? "dark" : "system";

    setTheme(nextTheme);

    if (nextTheme === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = nextTheme;
    }
  }

  // Login / Signup Screen
  if (!token || !user) {
    return (
      <div className="auth-container">
        <form className="auth-card" onSubmit={handleAuth}>
          <h1><span>3W</span> Social Connect</h1>

          <p className="auth-subtitle">
            Connect with people and share your world.
          </p>

          <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>

          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="auth-submit">
            {isSignup ? "Sign Up" : "Login"}
          </button>

          <p className="auth-switch">
            {isSignup ? "Already have an account?" : "New to 3W Social?"}

            <span onClick={() => setIsSignup(!isSignup)}>
              {isSignup ? " Login" : " Create Account"}
            </span>
          </p>
        </form>
      </div>
    );
  }

  // Social Feed
  return (
    <div className="app-container">

      <header className="header">
        <div className="logo">
          <span>3W</span> Social Connect
        </div>

        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search posts..." />
        </div>

        <div className="header-actions">
          <button className="icon-btn" onClick={changeTheme}>
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>

          <button className="icon-btn">
            <Bell />
          </button>

          <div className="profile-avatar">
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <button className="icon-btn" onClick={handleLogout}>
            <LogOut />
          </button>
        </div>
      </header>

      <div className="main-layout">

        <aside className="sidebar">
          <div className="sidebar-profile">
            <div className="large-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>

            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>

          <nav className="navigation">
            <a className="active"><Home /> Home</a>
            <a><Compass /> Explore</a>
            <a><Bell /> Notifications</a>
            <a><UserRound /> My Profile</a>
          </nav>

          <div className="sidebar-footer">
            <p>© 2026 3W Social Connect</p>
          </div>
        </aside>

        <main className="feed">

          <div className="feed-heading">
            <div>
              <h2>Social Feed</h2>
              <p>Connect, share and explore with everyone.</p>
            </div>

            <span className="online-badge">● Live Community</span>
          </div>

          {/* Create Post */}
          <div className="create-post">

            <div className="create-post-top">
              <div className="profile-avatar">
                {user.name?.charAt(0).toUpperCase()}
              </div>

              <textarea
                placeholder="What's on your mind?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>

            <div className="image-upload-area">
              <label className="upload-btn">
                <Plus size={18} />
                  Select Image

                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => setImageFile(e.target.files[0])}
                />
              </label>

              {imageFile && (
              <div>
                <p>{imageFile.name}</p>
                <button onClick={() => setImageFile(null)}>
                  Remove Image
                </button>
              </div>
            )}
          </div>

            <div className="create-post-bottom">
              <span className="upload-btn">
                <Plus size={18} /> Add Image URL
              </span>

              <button className="post-btn" onClick={handlePost}>
                <Plus size={18} /> Create Post
              </button>
            </div>
          </div>

          {/* All Posts */}
          {posts.map((post) => {
            const isLiked = post.likes?.some(
              (like) => like._id === user.id
            );

            return (
              <div className="post-card" key={post._id}>

                <div className="post-header">
                  <div className="post-user">
                    <div className="profile-avatar">
                      {post.user?.name?.charAt(0).toUpperCase() || "U"}
                    </div>

                    <div>
                      <h4>{post.user?.name || "Unknown User"}</h4>
                      <p>{new Date(post.createdAt).toLocaleString()}</p>
                    </div>
                  </div>

                  <button className="icon-btn">
                    <MoreHorizontal />
                  </button>
                </div>

                <div className="post-content">
                  {post.content && <p>{post.content}</p>}

                  {post.image && (
                    <img
                      className="post-image"
                      src={post.image}
                      alt="Post"
                    />
                  )}
                </div>

                <div className="post-stats">
                  <span>{post.likes?.length || 0} Likes</span>
                  <span>{post.comments?.length || 0} Comments</span>
                </div>

                <div className="post-actions">
                  <button
                    className={isLiked ? "liked" : ""}
                    onClick={() => handleLike(post._id)}
                  >
                    <Heart
                      size={19}
                      fill={isLiked ? "currentColor" : "none"}
                    />
                    Like
                  </button>

                  <button
                    onClick={() =>
                      document.getElementById(`comment-${post._id}`).focus()
                    }
                  >
                    <MessageCircle size={19} />
                    Comment
                  </button>

                  <button>
                    <Send size={19} />
                    Share
                  </button>
                </div>

                {/* Comments */}
                <div className="comments-section">

                  {post.comments?.map((comment, index) => (
                    <div className="comment" key={index}>
                      <div className="comment-avatar">
                        {comment.username?.charAt(0).toUpperCase() || "U"}
                      </div>

                      <p>
                        <strong>{comment.username}:</strong> {comment.text}
                      </p>
                    </div>
                  ))}

                  <div className="comment-input">
                    <input
                      id={`comment-${post._id}`}
                      placeholder="Write a comment..."
                      value={comments[post._id] || ""}
                      onChange={(e) =>
                        setComments({
                          ...comments,
                          [post._id]: e.target.value,
                        })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleComment(post._id);
                      }}
                    />

                    <button onClick={() => handleComment(post._id)}>
                      <Send size={18} />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}

          {posts.length === 0 && (
            <div className="post-card">
              <p>No posts yet. Be the first to create a post!</p>
            </div>
          )}

        </main>

        <aside className="right-sidebar">
          <div className="welcome-card">
            <h3>Welcome to 3W!</h3>
            <p>Share your thoughts and connect with people.</p>
            <div className="welcome-icon">✦</div>
          </div>

          <div className="trending-card">
            <h3>Trending Topics</h3>

            <div className="trend">
              <span>#</span>
              <div>
                <h4>#WebDevelopment</h4>
                <p>Trending topic</p>
              </div>
            </div>

            <div className="trend">
              <span>#</span>
              <div>
                <h4>#Technology</h4>
                <p>Trending topic</p>
              </div>
            </div>

            <div className="trend">
              <span>#</span>
              <div>
                <h4>#Learning</h4>
                <p>Trending topic</p>
              </div>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}

export default App;