import React from 'react'
import Project from './Project'
function Projects() {
  return (
    <>
        <section className="ftco-section ftco-no-pt ftco-no-pb">
        <div className="container">
          <div className="row no-gutters justify-content-center mb-5 pb-2">
            <div className="col-md-6 text-center heading-section ">
              <span className="subheading">Gallery</span>
              <h2 className="mb-4">Our gallery</h2>
              <p>
                Step into our world of beauty and elegance. Explore the vibrant styles and stunning transformations crafted at HairGlow Jaipur – where tradition meets modern trends.
              </p>
            </div>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row no-gutters">
            <Project img="images/work-1.jpg" shead="Stylist" head="Beard"/>
            <Project img="images/work-2.jpg" shead="Beauty" head="Haircut"/>
            <Project img="images/work-3.jpg" shead="Beauty" head="Hairstylist"/>
            <Project img="images/work-4.jpg" shead="Beauty" head="Haircut"/>
            <Project img="images/work-5.jpg" shead="Beauty" head="Makeup"/>
            <Project img="images/work-6.jpg" shead="Fashion" head="Model"/>
            <Project img="images/work-7.jpg" shead="Beauty" head="Makeup"/>
            <Project img="images/work-8.jpg" shead="Beauty" head="Makeup"/>
          </div>
        </div>
      </section>
    </>
  )
}

export default Projects