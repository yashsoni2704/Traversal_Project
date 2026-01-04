import React, { useEffect, useState } from 'react';
import Axios from 'axios';
import Swal from 'sweetalert2';
function Home() {
    const [list, setList] = useState([])
    useEffect(() => {
        Axios.get("http://localhost:7100/api/showall")
            .then((res) => {
                console.log(res.data);
                // Ensure res.data is an array before setting it
                if (Array.isArray(res.data) && res.data.length > 0) {
                    setList(res.data);
                } else {
                    console.log("No data from API, using fallback data");
                    // Fallback data when database is not available
                    setList([
                        {
                            ID: "1",
                            NAME: "Paris",
                            CITY: "Paris",
                            PRICE: 1750,
                            DESCRIPTION: "The City of Light, known for its art, fashion, and cuisine.",
                            IMAGE: "banner1.jpg"
                        },
                        {
                            ID: "2", 
                            NAME: "Tokyo",
                            CITY: "Tokyo",
                            PRICE: 1950,
                            DESCRIPTION: "A vibrant metropolis blending traditional culture with modern innovation.",
                            IMAGE: "banner2.jpg"
                        },
                        {
                            ID: "3",
                            NAME: "New York", 
                            CITY: "New York",
                            PRICE: 1850,
                            DESCRIPTION: "The city that never sleeps, home to iconic landmarks and endless entertainment.",
                            IMAGE: "banner3.jpg"
                        },
                        {
                            ID: "4",
                            NAME: "London",
                            CITY: "London", 
                            PRICE: 1650,
                            DESCRIPTION: "Rich in history and culture, with world-class museums and royal palaces.",
                            IMAGE: "banner4.jpg"
                        }
                    ]);
                }
            })
            .catch((error) => {
                console.error("Error fetching destinations:", error);
                // Fallback data when API fails
                setList([
                    {
                        ID: "1",
                        NAME: "Paris",
                        CITY: "Paris",
                        PRICE: 1750,
                        DESCRIPTION: "The City of Light, known for its art, fashion, and cuisine.",
                        IMAGE: "banner1.jpg"
                    },
                    {
                        ID: "2", 
                        NAME: "Tokyo",
                        CITY: "Tokyo",
                        PRICE: 1950,
                        DESCRIPTION: "A vibrant metropolis blending traditional culture with modern innovation.",
                        IMAGE: "banner2.jpg"
                    },
                    {
                        ID: "3",
                        NAME: "New York", 
                        CITY: "New York",
                        PRICE: 1850,
                        DESCRIPTION: "The city that never sleeps, home to iconic landmarks and endless entertainment.",
                        IMAGE: "banner3.jpg"
                    },
                    {
                        ID: "4",
                        NAME: "London",
                        CITY: "London", 
                        PRICE: 1650,
                        DESCRIPTION: "Rich in history and culture, with world-class museums and royal palaces.",
                        IMAGE: "banner4.jpg"
                    }
                ]);
            });
    }, []);
    let book = (id, price,name) => {
        // alert(id);
        // alert(price);
        var merchant_order_id = "123";


        var options = {
            "key": "rzp_test_60v2W0km5tB9fH",
            "amount": price * 100, // 2000 paise = INR 20
            "name": "Yash the Great",
            "description": " Booking for Destination",
            "currency": "INR",
            "netbanking": true,
            prefill: {
                name: "Yash",
                email: "yh@gmail.com",
                contact: 9898989898,
            },
            notes: {
                soolegal_order_id: merchant_order_id,
            },
            "handler": function (response) {
                Axios.post('http://localhost:7100/api/savebooking', {
                    destid: id, price,name
                }).then((response) => {
                    if (response.data.msg2) {
                        Swal.fire({
                            title: "Done",
                            text: response.data.msg2,
                            text: response.data.msg3,
                            icon: 'Success',
                            confirmButtonText: "ok"
                        });
                        window.location = "/"
                    } else {
                        Swal.fire({
                            title: "Failed",
                            text: response.data.msg1,
                            icon: 'Failed',
                            confirmButtonText: "Retry"
                        });
                        window.location = "/";
                    };
                });
                Swal.fire({
                    title: "Done",
                    text: "Payment Success",
                    icon: 'Success',
                    confirmButtonText: "ok"
                });
                window.location = "/"
            },
            "theme": {
                "color": "#528FF0"
            }
        };
        var rzp1 = new window.Razorpay(options);
        rzp1.open();
    }
    return (
        <>
            <section className="w3l-main-slider" id="home">
                <div className="banner-content">
                    <div
                        id="demo-1"
                        data-zs-src='["assets/images/banner1.jpg", "assets/images/banner2.jpg","assets/images/banner3.jpg", "assets/images/banner4.jpg"]'
                        data-zs-overlay="dots"
                    >
                        <div className="demo-inner-content">
                            <div className="container">
                                <div className="banner-infhny">
                                    <h3>You don't need to go far to find what matters.</h3>
                                    <h6 className="mb-3">Discover your next adventure</h6>
                                    <div className="flex-wrap search-wthree-field mt-md-5 mt-4">
                                        <form action="#" method="post" className="booking-form">
                                            <div className="row book-form">
                                                <div className="form-input col-md-4 mt-md-0 mt-3">
                                                    <select name="selectpicker" className="selectpicker">
                                                        <option value="">Destination</option>
                                                        <option value="africa">Africa</option>
                                                        <option value="america">America</option>
                                                        <option value="asia">Asia</option>
                                                        <option value="eastern-europe">Eastern Europe</option>
                                                        <option value="europe">Europe</option>
                                                        <option value="south-america">South America</option>
                                                    </select>
                                                </div>
                                                <div className="form-input col-md-4 mt-md-0 mt-3">
                                                    <input type="date" name="travelDate" placeholder="Date" required />
                                                </div>
                                                <div className="bottom-btn col-md-4 mt-md-0 mt-3">
                                                    <button className="btn btn-style btn-secondary">
                                                        <span className="fa fa-search mr-3" aria-hidden="true"></span>
                                                        Search
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section class="w3l-grids-3 py-5">
                <div class="container py-md-5">
                    <div class="title-content text-left mb-lg-5 mb-4">
                        <h6 class="sub-title">Visit</h6>
                        <h3 class="hny-title">Popular Destinations</h3>
                    </div>
                    <div class="row bottom-ab-grids">


                        {(Array.isArray(list) ? list : []).map((val) => {
                            return (
                                <div class="col-lg-6 subject-card mt-lg-0 mt-4">
                                    <div class="subject-card-header p-4">
                                        <a href="#" class="card_title p-lg-4d-block">
                                            <div class="row align-items-center">
                                                <div class="col-sm-5 subject-img">
                                                    <img src={"http://localhost:7100/public/" + val.IMAGE} class="img-fluid" alt="IMG" />
                                                </div>
                                                <div class="col-sm-7 subject-content mt-sm-0 mt-4">
                                                    <h4>{val.CITY}</h4>
                                                    <p>3Days, 4 Nights</p>
                                                    <div class="dst-btm">
                                                        <h6 class=""> Start From </h6>
                                                        <span>{val.PRICE}</span>
                                                    </div>
                                                    <p class="sub-para">{val.DESCRIPTION} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a className="btn btn-style-white btn-secondary" style={{ color: "white" }} onClick={() => book(val.ID, val.PRICE,val.NAME)}>Book</a></p>
                                                </div>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            )
                        })}



                    </div>
                </div>
            </section>
        </>
    );
}

export default Home;
