import './Login.css'
import '../index.css'

function Login() {
  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <main className="login-page">
      <section className="login-art" aria-label="Study Anatomy">
        <img className="login-art-logo" src="/resources/study_anatomy_logo.png" alt="Study Anatomy"/>
      </section>

      <section className="login-panel">
        <div className="login-content">
          <div className="login-heading">
            <h1>Login</h1>
            <img
              className="login-logo" src="/resources/study_anatomy_logo.png" alt="Study Anatomy"
            />
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-field">
              <span>Email*</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email"
                required
              />
            </label>

            <label className="login-field">
              <span>Password*</span>
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                required
              />
            </label>

            <a className="login-forgot-link" href="#forgot-password">Forgot Password?</a>
            <button className="login-submit" type="submit">Log in</button>
          </form>

          <button className="login-google" type="button">
            <span className="google-mark" aria-hidden="true">
              <img src="/resources/google-logo.jpg" alt="" />
            </span>
            <span>Login with Google</span>
          </button>

          <p className="login-switch">
            Don't have an account? <span>Create account</span>
          </p>
        </div>
      </section>
    </main>
  )
}

export default Login
