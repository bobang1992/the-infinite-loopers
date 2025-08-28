import { useState } from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import LoginPage from "./LoginPage";
import UserPage from "./UserPage.jsx";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <Header onNavigate={setPage} />

      <main>
        {page === "login" && <LoginPage />}
        {page === "home" && <h1>Welcome to the Infinite Loopers Blog</h1>}
        {page === "new" && <h1>Create a New Post</h1>}
        {page === "profile" && <UserPage />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
