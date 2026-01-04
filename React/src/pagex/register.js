import Axios from 'axios';
import Swal from 'sweetalert2';
function Register() {

    function postdata(event) {
        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let mobile = document.getElementById("mobile").value;
        let password = document.getElementById("password").value;

        if (!email || !name || !mobile || !password) {
            Swal.fire({
                title: "Fill details",
                text: "All fields are required.",
                icon: "warning",
                confirmButtonText: "Retry"
            });
            return;
        }

        Axios.post("http://localhost:7100/api/checkemail",
            {
                email: email
            }).then(res => {
                if (res.data.msg === "Email Already Exist") {
                    Swal.fire("Failed", "This email already exists!", "error");
                    document.getElementById("name").value = "";
                    document.getElementById("email").value = "";
                    document.getElementById("mobile").value = "";
                    document.getElementById("password").value = "";

                } else {
                    Axios.post('http://localhost:7100/api/insert', {
                        name: name,
                        email: email,
                        mobile: mobile,
                        password: password
                    }).then((res) => {
                        Swal.fire({
                            title: 'Success!',
                            text: 'User Registered!!!',
                            icon: 'success',
                            confirmButtonText: 'OK'
                        });
                    document.getElementById("name").value = "";
                    document.getElementById("email").value = "";
                    document.getElementById("mobile").value = "";
                    document.getElementById("password").value = "";
                    })
                        .catch((err) => {
                            console.error("Insert error:", err);
                            Swal.fire("Error", "Failed to register user.", "error");
                        });
                }
            })
            .catch(err => {
                console.error("Check email error:", err);
                Swal.fire("Error", "Server error. Try again later.", "error");
            });
    }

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
                                                type="email"
                                                name="w3lSender"
                                                id="email"
                                                placeholder="Your Email*"
                                                className="contact-input"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="number"
                                                name="w3lSubect"
                                                id="mobile"
                                                placeholder="Mobile*"
                                                className="contact-input"
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="password"
                                            name="w3lMessage"
                                            id="password"
                                            placeholder="Password*"
                                            required />
                                    </div>
                                    <div className="text-right">
                                        <button className="btn btn-style btn-primary yash" style={{ display: "flex", flex: "wrap-content" }} onClick={(e) => postdata(e)}>Register</button>
                                    </div><br></br>
                                </form>
                                <form action="/login">
                                    <div className="text-left">
                                        <button className="btn btn-style btn-primary yash" style={{ display: "flex" }}>Login</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default Register;