import React from "react";
import Profile from "./Profile";
import { STYLISTS } from "../data/salonData";

function Artist() {
  return (
    <section className="ftco-section ftco-team bg-white" id="stylists-section">
      <div className="container">
        <div className="row justify-content-center pb-4">
          <div className="col-md-10 heading-section text-center">
            <span className="subheading">Your Artists</span>
            <h2 className="mb-3">Meet Our Stylists</h2>
            <p className="mb-0">
              Every look is crafted by a specialist. Pick the artist whose vibe
              matches yours and see their live availability in one click.
            </p>
          </div>
        </div>
        <div className="row">
          {STYLISTS.map((stylist) => (
            <Profile
              key={stylist.name}
              img={stylist.img}
              name={stylist.name}
              pos={stylist.role}
              specialty={stylist.specialty}
              experience={stylist.experience}
              recommendedService={stylist.recommendedService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Artist;
