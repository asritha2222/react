function Login({ goTo }) {
  return (
    <div className="form-container">
      <h2>Login</h2>
      <form>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
      <p>
        Don’t have an account?{" "}
        <button className="link-btn" onClick={() => goTo("register")}>
          Register
        </button>
      </p>
      <button className="back-btn" onClick={() => goTo("landing")}>⬅ Back</button>
    </div>
  );
}

export default Login;
