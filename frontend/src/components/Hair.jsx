import React from "react";
import Cprice from "./Cprice";
import { Link } from "react-router-dom";
function Hair() {
  return (
    <>
      <section className="ftco-section ftco-no-pt ftco-no-pb">
        <div className="container-fluid px-0">
          <div className="row no-gutters">
            <Cprice text={"For Men"} bgimage={"images/formen.jpg"} />
            <div className="col-md-3 text-center d-flex align-items-stretch">
              <div className="text-about py-5 px-4">
                <h1 className="logo">
                  <Link to="#">
                    <span className="flaticon-scissors-in-Link-hair-salon-badge" />
                    HairGlow
                  </Link>
                </h1>
                <h2>Your Beauty, Our Passion</h2>
                <p>
                  At HairGlow, we don’t just style hair — we craft confidence.
                  Nestled in a cozy, relaxing environment, we bring you the
                  latest in hair and beauty trends. Step into a world where
                  expert hands meet your unique style, and walk out feeling
                  truly radiant. Let your glow speak before you do.
                </p>
                <p className="mt-3">
                  <Link to="#" className="btn btn-primary btn-outline-primary">
                    Read more
                  </Link>
                </p>
              </div>
            </div>
            <Cprice text={"For Women"} bgimage={"images/forwomen.jpg"} />
          </div>
        </div>
      </section>
    </>
  );
}

export default Hair;
