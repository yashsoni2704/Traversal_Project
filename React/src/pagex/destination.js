import Axios from 'axios';
import Swal from 'sweetalert2';
function Destination() {
    function destinationadd(event) {
        event.preventDefault();
        let name = document.getElementById("name").value;
        let city = document.getElementById("city").value;
        let price = document.getElementById("price").value;
        let description = document.getElementById("description").value;
        let image = document.getElementById("image").value;
        Axios.post("http://localhost:7100/api/adddestination", {
            name: name,
            city: city,
            price: price,
            description: description,
            image: image
        }).then((res) => {
            if (res.data.msg) {
                Swal.fire({
                    title: "Failed",
                    text: res.data.msg,
                    icon: "error",
                    confirmButtonText: "OK"
                })

            }
            else {
                Swal.fire({
                    title: "Successful",
                    text: "Data Added Successfully",
                    icon: "success",
                    confirmButtonText: "OK"
                })
                window.location="/";
            }
        }).catch((err) => {
            console.error("Error:", err);
            Swal.fire({
                title: "Server Error",
                text: "Could not connect to server.",
                icon: "error",
                confirmButtonText: "OK"
            });
        });
    };
    return (
        <>
            <br />   <br />   <br />
            <section className="w3l-contact" id="contact">
                <div className="contact-infubd py-5">
                    <div className="container py-lg-3">
                        <div className="contact-grids row">
                            <div className="col-lg-6 mt-lg-0 mt-6 contact-right">
                                <form
                                    className="signin-form"
                                    onSubmit={destinationadd}
                                >
                                    <div className="input-grids">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                name="w3lName"
                                                id="name"
                                                placeholder="Your Name*"
                                                className="contact-input"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                name="w3lSender"
                                                id="city"
                                                placeholder="Enter City*"
                                                className="contact-input"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="number"
                                                name="w3lSubect"
                                                id="price"
                                                placeholder="Enter Price*"
                                                className="contact-input"
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            name="w3lMessage"
                                            id="description"
                                            placeholder="Enter Description*"
                                            required />
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            name="w3lMessage"
                                            id="image"
                                            placeholder="Enter Image URL*"
                                            required />
                                    </div>
                                    <div className="text-left">
                                        <button className="btn btn-style btn-primary yash" type='submit'>Add Destination</button><br></br><br></br>
                                        <form action="/home">
                                        <button className="btn btn-style btn-primary yash">Go Back</button>
                                        </form>
                                    </div><br></br>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};
export default Destination;