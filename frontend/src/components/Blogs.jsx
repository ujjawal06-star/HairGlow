import React from "react";
import { Link } from "react-router-dom";

function Blogs({ img, date, author, comments, category, title, excerpt, service }) {
  return (
    <div className="col-md-12 d-flex mb-4">
      <div className="blog-entry align-self-stretch d-md-flex w-100 bg-white rounded overflow-hidden" style={{ border: "1px solid rgba(30,27,24,0.08)" }}>
        <div
          className="block-20"
          style={{ backgroundImage: `url(${img})`, minWidth: "240px" }}
        />
        <div className="text d-block p-4">
          <div className="meta mb-2">
            <div>
              <span>{date}</span>
            </div>
            <div>
              <span>{author}</span>
            </div>
            <div>
              <span className="badge badge-light">{category}</span>
            </div>
            <div>
              <span className="icon-chat" /> {comments}
            </div>
          </div>
          <h3 className="heading mb-2">{title}</h3>
          <p className="mb-3">{excerpt}</p>
          <Link
            to={`/contact?service=${encodeURIComponent(service)}#appointment-section`}
            className="btn btn-primary py-2 px-3"
          >
            Book {service} →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Blogs;
