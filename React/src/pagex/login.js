import Axios from 'axios';
import Swal from 'sweetalert2';

function Login() {

  function postdata(event) {
    event.preventDefault(); // Prevent form refresh
    
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    
    Axios.post('http://localhost:7100/api/verify', {
      email: email,
      password: password
    }).then((res) => {
      if (res.data.msg) {
        Swal.fire({
          title: 'No data Found',
          text: res.data.msg,
          icon: 'warning',
          confirmButtonText: 'OK',
        }).then(() => {
          window.location = '/login';
        });
      } else {
        let obj = { name: res.data[0].NAME, email: email };
        localStorage.setItem('mydata', JSON.stringify(obj));
        Swal.fire({
          title: 'Success!',
          text: `Welcome ${res.data[0].NAME}`,
          icon: 'success',
          confirmButtonText: 'Continue',
        }).then(() => {
          window.location = '/';
        });
      }
    }).catch((err) => {
      if (err.response && err.response.data && err.response.data.msg) {
        // This is a response with an error message from server
        Swal.fire({
          title: 'No Data Found',
          text: err.response.data.msg,
          icon: 'warning',
          confirmButtonText: 'OK',
        }).then(() => {
          window.location = '/login';
        });
      } else {
        // Truly a network error
        Swal.fire({
          title: 'Network Error',
          text: 'Failed to connect to server.',
          icon: 'error',
          confirmButtonText: 'OK',
        });
        console.error("Axios error:", err);
      }
    });
  }

  return (
    <>
      <br /><br /><br />
      <section className="w3l-contact" id="contact">
        <div className="contact-infubd py-5">
          <div className="container py-lg-3">
            <div className="contact-grids row">
              <div className="col-lg-6 mt-lg-0 mt-6 contact-right">
                <form className="signin-form" onSubmit={postdata}>
                  <div className="input-grids">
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
                  </div>
                  <div className="form-group">
                    <input
                      type="password"
                      name="w3lMessage"
                      id="password"
                      placeholder="Password*"
                      required
                    />
                  </div>
                  <div className="text-left">
                    <button type='submit' className="btn btn-style btn-primary">Login</button>
                  </div><br />
                  {/* <div className="text-right"> */}
                </form>
                <form className="forgetpassword-form" action={"/forgetpassword"}>
                  <button type='submit' className="btn btn-style btn-primary">Forget Password</button>
                  <br />
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;
