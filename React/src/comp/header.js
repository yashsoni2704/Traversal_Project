import React from 'react';

function Header() {
    let user = JSON.parse(localStorage.getItem('mydata'));
    function logout() {
        localStorage.clear();
        window.location = "/";
    }
    return (
        <>
            <head>
                <meta charset="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
                <title>Traversal Travel Category Bootstrap Responsive Template | Home :: Yash</title>
                <link href="//fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700&display=swap" rel="stylesheet" />
                <link href="//fonts.googleapis.com/css2?family=Lato:ital,wght@0,300;0,400;0,700;1,400&display=swap" rel="stylesheet" />
                <link rel="stylesheet" href="assets/css/style-starter.css" />
            </head>
            <header id="site-header" className="fixed-top">
                <div className="container">
                    <nav className="navbar navbar-expand-lg stroke">
                        <h1>
                            <a className="navbar-brand mr-lg-5" href="/">
                                Traversal
                            </a>
                        </h1>
                        {/* <img
                            src="image-path"
                            alt="Your logo"
                            title="Your logo"
                            style={{ height: '35px' }}
                        /> */}

                        <button
                            className="navbar-toggler collapsed bg-gradient"
                            type="button"
                            data-toggle="collapse"
                            data-target="#navbarTogglerDemo02"
                            aria-controls="navbarTogglerDemo02"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span className="navbar-toggler-icon fa icon-expand fa-bars"></span>
                            <span className="navbar-toggler-icon fa icon-close fa-times"></span>
                        </button>

                        <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
                            <ul className="navbar-nav mr-auto">
                                <li className="nav-item active">
                                    <a className="nav-link" href="/">
                                        Home <span className="sr-only">(current)</span>
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="/about">About</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="/services">Destinations</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="/contact">Contact</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="/destination">Add Destination</a>
                                </li>
                            </ul>
                        </div>
                        {
                            // If NOT logged in
                            localStorage.getItem("mydata") == null
                                ?
                                <>
                                    <div className="d-lg-block d-none">
                                        <a href="/register" className="btn btn-style btn-secondary">Register</a>
                                        &nbsp;&nbsp;
                                        <a href="/login" className="btn btn-style btn-secondary">Login</a>
                                    </div>
                                </>
                                :
                                // If LOGGED IN
                                <>
                                    <div className="d-lg-block d-none">
                                        <b>Welcome: {user && user.name}</b>
                                    </div>
                                    &nbsp;&nbsp;&nbsp;&nbsp;
                                    <div className="d-lg-block d-none">
                                        <a className="btn btn-style btn-secondary" href="/" onClick={logout} style={{ color: "white" }}>
                                            Logout
                                        </a>
                                    </div>
                                </>
                        }

                        <div className="mobile-position">
                            <nav className="navigation">
                                <div className="theme-switch-wrapper">
                                    <label className="theme-switch" htmlFor="checkbox">
                                        <input type="checkbox" id="checkbox" />
                                        <div className="mode-container">
                                            <i className="gg-sun"></i>
                                            <i className="gg-moon"></i>
                                        </div>
                                    </label>
                                </div>
                            </nav>
                        </div>
                    </nav>
                </div>
            </header>
        </>
    );
}

export default Header;
