import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Poster from '../components/Poster'
import { Link } from 'react-router-dom'
import Blogs from '../components/Blogs'

function Blog() {
  return (
    <>
  <Navbar blog="active"/>
  <Poster head="blog"/>
  <section className="ftco-section ftco-degree-bg">
    <div className="container">
      <div className="row">
        <div className="col-lg-8 ">
          <div className="row">
            <Blogs img="images/work-1.jpg"/>
            <Blogs img="images/work-2.jpg"/>
            <Blogs img="images/work-3.jpg"/>
            <Blogs img="images/work-4.jpg"/>
            <Blogs img="images/work-5.jpg"/>
            <Blogs img="images/work-6.jpg"/>
          </div>
          {/* <div className="row mt-5">
            <div className="col">
              <div className="block-27">
                <ul>
                  <li>
                    <Link to="#">&lt;</Link>
                  </li>
                  <li className="active">
                    <span>1</span>
                  </li>
                  <li>
                    <Link to="#">2</Link>
                  </li>
                  <li>
                    <Link to="#">3</Link>
                  </li>
                  <li>
                    <Link to="#">4</Link>
                  </li>
                  <li>
                    <Link to="#">5</Link>
                  </li>
                  <li>
                    <Link to="#">&gt;</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div> */}
        </div>{" "}
        {/* .col-md-8 */}
        <div className="col-lg-4 sidebar ">
          <div className="sidebar-box bg-light">
            <form action="#" className="search-form bg-light">
              <div className="form-group">
                <span className="icon ion-ios-search" />
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search..."
                />
              </div>
            </form>
          </div>
          <div className="sidebar-box bg-light ">
            <h3 className="heading-2">Categories</h3>
            <ul className="categories">
              <li>
                <Link to="#">
                  Bags <span>(12)</span>
                </Link>
              </li>
              <li>
                <Link to="#">
                  Shoes <span>(22)</span>
                </Link>
              </li>
              <li>
                <Link to="#">
                  Dress <span>(37)</span>
                </Link>
              </li>
              <li>
                <Link to="#">
                  Accessories <span>(42)</span>
                </Link>
              </li>
              <li>
                <Link to="#">
                  Makeup <span>(14)</span>
                </Link>
              </li>
              <li>
                <Link to="#">
                  Beauty <span>(140)</span>
                </Link>
              </li>
            </ul>
          </div>
          <div className="sidebar-box bg-light ">
            <h3 className="heading-2">Recent Blog</h3>
            <div className="block-21 mb-4 d-flex">
              <Link
                className="blog-img mr-4"
                style={{ backgroundImage: "url(images/work-1.jpg)" }}
              />
              <div className="text">
                <h3 className="heading-1">
                  <Link to="#">
                    Even the all-powerful Pointing has no control about the
                    blind texts
                  </Link>
                </h3>
                <div className="meta">
                  <div>
                    <Link to="#">
                      <span className="icon-calendar" /> Sept. 12, 2019
                    </Link>
                  </div>
                  <div>
                    <Link to="#">
                      <span className="icon-person" /> Admin
                    </Link>
                  </div>
                  <div>
                    <Link to="#">
                      <span className="icon-chat" /> 19
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="block-21 mb-4 d-flex">
              <Link
                className="blog-img mr-4"
                style={{ backgroundImage: "url(images/work-2.jpg)" }}
              />
              <div className="text">
                <h3 className="heading-1">
                  <Link to="#">
                    Even the all-powerful Pointing has no control about the
                    blind texts
                  </Link>
                </h3>
                <div className="meta">
                  <div>
                    <Link to="#">
                      <span className="icon-calendar" /> Sept. 12, 2019
                    </Link>
                  </div>
                  <div>
                    <Link to="#">
                      <span className="icon-person" /> Admin
                    </Link>
                  </div>
                  <div>
                    <Link to="#">
                      <span className="icon-chat" /> 19
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="block-21 mb-4 d-flex">
              <Link
                className="blog-img mr-4"
                style={{ backgroundImage: "url(images/work-3.jpg)" }}
              />
              <div className="text">
                <h3 className="heading-1">
                  <Link to="#">
                    Even the all-powerful Pointing has no control about the
                    blind texts
                  </Link>
                </h3>
                <div className="meta">
                  <div>
                    <Link to="#">
                      <span className="icon-calendar" /> Sept. 12, 2019
                    </Link>
                  </div>
                  <div>
                    <Link to="#">
                      <span className="icon-person" /> Admin
                    </Link>
                  </div>
                  <div>
                    <Link to="#">
                      <span className="icon-chat" /> 19
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="sidebar-box bg-light ">
            <h3 className="heading-2">Tag Cloud</h3>
            <div className="tagcloud">
              <Link to="#" className="tag-cloud-link">
                donate
              </Link>
              <Link to="#" className="tag-cloud-link">
                charity
              </Link>
              <Link to="#" className="tag-cloud-link">
                non-profit
              </Link>
              <Link to="#" className="tag-cloud-link">
                organization
              </Link>
              <Link to="#" className="tag-cloud-link">
                child
              </Link>
              <Link to="#" className="tag-cloud-link">
                abuse
              </Link>
              <Link to="#" className="tag-cloud-link">
                help
              </Link>
              <Link to="#" className="tag-cloud-link">
                volunteer
              </Link>
            </div>
          </div>
          <div className="sidebar-box bg-light ">
            <h3 className="heading-2">Paragraph</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus
              itaque, autem necessitatibus voluptate quod mollitia delectus aut,
              sunt placeat nam vero culpa sapiente consectetur similique,
              inventore eos fugit cupiditate numquam!
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <Footer/>
</>

  )
}

export default Blog