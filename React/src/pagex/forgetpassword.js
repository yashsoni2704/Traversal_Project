import Axios from 'axios';
import Swal from 'sweetalert2';

function ForgetPassword() {

  function forgetpass(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;

    Axios.post("http://localhost:7100/api/forgetpassword", {
      email: email
    }).then((res) => {
      const result = res.data;

      if (result.length > 0) {
        Swal.fire({
          title: 'Your Credential',
          text: `Password: ${result[0].PASSWORD}`,
          icon: 'success',
          confirmButtonText: 'OK'
        });
      } else {
        Swal.fire({
          title: 'Not Found',
          text: 'No user found with this email.',
          icon: 'error',
          confirmButtonText: 'OK'
        });
      }
    }).catch((err) => {
      console.error("Error:", err);
      Swal.fire({
        title: 'Server Error',
        text: 'Unable to fetch data from server.',
        icon: 'error',
        confirmButtonText: 'OK'
      });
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
                <form className="forgetpassword-form" onSubmit={forgetpass}>
                  <div className="input-grids">
                    <div className="form-group">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Your Email*"
                        className="contact-input"
                        required
                      />
                    </div>
                  </div>
                  <div className="text-right">
                    <button type="submit" className="btn btn-style btn-primary">
                      Forget Password
                    </button>
                  </div>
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

export default ForgetPassword;
