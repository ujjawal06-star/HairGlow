import React from 'react'

function Custfeed(props) {
  return (
    <>
        <div className="item">
                    <div className="testimony-wrap pb-4">
                      <div className="text">
                        <p className="mb-4">
                          I visited HairGlow before a major event. The staff was professional, and my hairstyle got tons of compliments! Definitely coming back.
                        </p>
                      </div>
                      <div className="d-flex">
                        <div
                          className="user-img"
                          style={{
                            backgroundImage: `url(${props.img})`,
                          }}
                        ></div>
                        <div className="pos ml-3">
                          <p className="name">{props.name}</p>
                          <span className="position">Businessman</span>
                        </div>
                      </div>
                    </div>
                  </div>
    </>
  )
}

export default Custfeed