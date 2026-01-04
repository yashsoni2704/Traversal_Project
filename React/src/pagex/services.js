import React from 'react';

function Services() {
  return (
    <>
      <section className="w3l-about-breadcrumb text-left">
        <div className="breadcrumb-bg breadcrumb-bg-about py-sm-5 py-4">
          <div className="container">
            <h2 className="title">Destinations</h2>
            <ul className="breadcrumbs-custom-path mt-2">
              <li><a href="#url">Home</a></li>
              <li className="active">
                <span className="fa fa-arrow-right mx-2" aria-hidden="true"></span> Destinations
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Work gallery section */}
      <section className="grids-1 py-5">
        <div className="grids py-lg-5 py-md-4">
          <div className="container">
            <h3 className="hny-title mb-5">Destinations</h3>
            <div className="row">
              {[
                { name: "Paris", price: "$1750", img: "g1.jpg" },
                { name: "Bankok", price: "$1690", img: "g2.jpg" },
                { name: "Maldives", price: "$1650", img: "g3.jpg" },
                { name: "Greece", price: "$1950", img: "g4.jpg" },
                { name: "London", price: "$1850", img: "g5.jpg" },
                { name: "Julian Alps", price: "$1750", img: "g6.jpg" },
                { name: "Thailand", price: "$1650", img: "g7.jpg" },
                { name: "Singapore", price: "$1950", img: "g8.jpg" },
                { name: "Egypt", price: "$1450", img: "g9.jpg" },
              ].map((place, index) => (
                <div
                  key={index}
                  className={`col-lg-4 col-md-4 col-6 ${
                    index >= 3 ? "mt-lg-5 mt-4" : ""
                  }`}
                >
                  <div className="column">
                    <a href="blog-single.html">
                      <img
                        src={`assets/images/${place.img}`}
                        alt={place.name}
                        className="img-fluid"
                      />
                    </a>
                    <div className="info">
                      <h4>
                        <a href="blog-single.html">{place.name}</a>
                      </h4>
                      <p>3Days, 4 Nights</p>
                      <div className="dst-btm">
                        <h6>Start From</h6>
                        <span>{place.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;