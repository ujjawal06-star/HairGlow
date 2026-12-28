import React from 'react'
import { Link } from 'react-router-dom'
function Blogs(props) {
  return (
    <>
        <div className="col-md-12 d-flex ">
              <div className="blog-entry align-self-stretch d-md-flex">
                <Link
                  to="blog-single.html"
                  className="block-20"
                  style={{ backgroundImage: `url(${props.img})` }}
                ></Link>
                <div className="text d-block pl-md-4">
                  <div className="meta mb-3">
                    <div>
                      <Link to="#">Sept. 12, 2019</Link>
                    </div>
                    <div>
                      <Link to="#">Admin</Link>
                    </div>
                    <div>
                      <Link to="#" className="meta-chat">
                        <span className="icon-chat" /> 3
                      </Link>
                    </div>
                  </div>
                  <h3 className="heading">
                    <Link to="#">
                      Even the all-powerful Pointing has no control about the
                      blind texts
                    </Link>
                  </h3>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries Vokalia and Consonantia, there live the blind
                    texts.
                  </p>
                  <p>
                    <Link
                      to="blog-single.html"
                      className="btn btn-primary py-2 px-3"
                    >
                      Read more
                    </Link>
                  </p>
                </div>
              </div>
            </div>
    </>
  )
}

export default Blogs