function Registration({ goTo }) {
  return (
    <div className="form-container">
      <h2>Create Account</h2>
      <form>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account?{" "}
        <button className="link-btn" onClick={() => goTo("login")}>
          Login
        </button>
      </p>
      <button className="back-btn" onClick={() => goTo("landing")}>⬅ Back</button>
    </div>
  );
}

export default Registration;
