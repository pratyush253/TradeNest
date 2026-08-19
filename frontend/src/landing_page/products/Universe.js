import React from "react";

function Universe() {
  const platforms = [
    {
      img: "Media/images/smallcaseLogo.png",
      label: "Thematic investment platform",
    },
    {
      img: "Media/images/streakLogo.png",
      label: "Algo & strategy platform",
    },
    {
      img: "Media/images/sensibullLogo.svg",
      label: "Options trading platform",
    },
    {
      img: "Media/images/zerodhaFundhouse.png",
      label: "Asset management",
    },
    {
      img: "Media/images/goldenpiLogo.png",
      label: "Bonds trading platform",
    },
    {
      img: "Media/images/dittoLogo.png",
      label: "Insurance",
    },
  ];

  return (
    <div className="container mt-5">
      <div className="text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      <div className="row text-center">
        {platforms.map((platform, idx) => (
          <div className="col-md-4 p-4" key={idx}>
            <img
              src={platform.img}
              alt="Platform Logo"
              style={{ maxHeight: "60px", objectFit: "contain" }}
              className="img-fluid"
            />
            <p className="text-muted mt-2">{platform.label}</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-4 mb-5">
        <button className="btn btn-primary fs-5 px-4">Signup Now</button>
      </div>
    </div>
  );
}

export default Universe;
