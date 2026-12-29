import React, { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Poster from "../components/Poster";
import Blogs from "../components/Blogs";
import { BLOG_POSTS } from "../data/salonData";
import { Link } from "react-router-dom";

const CATEGORIES = ["All", "Hair Care", "Bridal Makeup", "Nails", "Spa & Wellness"];

function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat = category === "All" || post.category === category;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [search, category]);

  return (
    <>
      <Navbar blog="active" />
      <Poster head="Style Guide & Blog" />
      <section className="ftco-section ftco-degree-bg">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="row">
                {filteredPosts.length === 0 ? (
                  <div className="col-12">
                    <div className="alert alert-light">
                      No articles matched your filter. Try clearing the search.
                    </div>
                  </div>
                ) : (
                  filteredPosts.map((post) => (
                    <Blogs key={post.id} {...post} />
                  ))
                )}
              </div>
            </div>

            <div className="col-lg-4 sidebar">
              <div className="sidebar-box bg-white rounded p-4 mb-4" style={{ border: "1px solid rgba(30,27,24,0.08)" }}>
                <div className="form-group mb-0">
                  <label className="font-weight-bold small text-uppercase">
                    Search Tips
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search hair care, bridal, nails..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="sidebar-box bg-white rounded p-4 mb-4" style={{ border: "1px solid rgba(30,27,24,0.08)" }}>
                <h3 className="heading-2">Categories</h3>
                <div className="hg-chip-row mt-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`hg-chip ${category === cat ? "active" : ""}`}
                      onClick={() => setCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sidebar-box bg-white rounded p-4" style={{ border: "1px solid rgba(30,27,24,0.08)" }}>
                <h3 className="heading-2">Need a Recommendation?</h3>
                <p>
                  Skip the guesswork — take our 30-second Glow Match quiz and
                  book the stylist who fits your goal.
                </p>
                <Link to="/#glow-quiz" className="btn btn-primary btn-block">
                  Take Glow Quiz
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Blog;
