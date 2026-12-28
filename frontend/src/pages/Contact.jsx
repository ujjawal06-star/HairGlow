import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Appoint from "../components/Appoint";
import Poster from "../components/Poster";
function Contact() {
  return (
    <>
      <Navbar cont="active" />
      <Poster head="contact"/>
      <Appoint />
      <section className="ftco-section">
        <div className="comment-form-wrap pt-5 container">
          <h3 className="mb-5">Leave a comment</h3>
          <form action="#" className="p-5 bg-light">
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input type="text" className="form-control" id="name" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input type="email" className="form-control" id="email" />
            </div>
            <div className="form-group">
              <label htmlFor="website">Website</label>
              <input type="url" className="form-control" id="website" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                name=""
                id="message"
                cols={30}
                rows={10}
                className="form-control"
                defaultValue={""}
              />
            </div>
            <div className="form-group">
              <input
                type="submit"
                defaultValue="Post Comment"
                className="btn py-3 px-4 btn-primary"
              />
            </div>
          </form>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Contact;
