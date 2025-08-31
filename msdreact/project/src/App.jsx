import { useState } from "react";
import LandingPage from "./Pages/Landingpage";
import Login from "./Pages/Login";
import Registration from "./Pages/Registration";

function App() {
  const [page, setPage] = useState("landing");

  let CurrentPage;
  if (page === "login") {
    CurrentPage = <Login goTo={setPage} />;
  } else if (page === "register") {
    CurrentPage = <Registration goTo={setPage} />;
  } else {
    CurrentPage = <LandingPage goTo={setPage} />;
  }

  return <div>{CurrentPage}</div>;
}

export default App;
