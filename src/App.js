import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Search from "./pages/Search";
import Requests from "./pages/Requests";
import History from "./pages/History";
import Admin from "./pages/Admin";
import Register from "./pages/Register";

function Navbar() {
  const navigate = useNavigate();

  const location = useLocation();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const nav = (path, label) => (
    <Link
      to={path}
      className={`
      px-5
      py-3
      rounded-full
      transition

      ${
        location.pathname === path
          ? "bg-blue-600 text-white"
          : "text-gray-700 hover:bg-slate-100"
      }
      `}
    >
      {label}
    </Link>
  );

  return (
    <nav
      className="
      sticky
      top-0
      z-50

      bg-white/90

      backdrop-blur

      border-b
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto

        px-6
        py-5

        flex
        flex-wrap

        justify-between

        items-center

        gap-4
        "
      >

        <Link
          to="/search"
          className="
          text-4xl

          font-black

          bg-gradient-to-r

          from-blue-600

          to-indigo-600

          bg-clip-text

          text-transparent
          "
        >
          PlayMate
        </Link>

        <div
          className="
          flex
          flex-wrap

          gap-3
          "
        >

          {nav("/search","Search")}

          {nav("/requests","Requests")}

          {nav("/history","History")}

          {nav("/profile","Profile")}

          {nav("/admin","Admin")}

          <button
            onClick={logout}

            className="
            px-5
            py-3

            rounded-full

            bg-red-500

            text-white
            "
          >

            Logout

          </button>

        </div>

      </div>

    </nav>
  );
}

function Footer() {
  return (
    <p
className="
mt-8

text-gray-400

text-center
"
>

© 2026 PlayMate

<br/>

Designed & Developed by {" "}

<span
className="
font-semibold

text-blue-600
"
>

 Onkar Rode

</span>

</p>
  );
}

function App() {
  return (
    <BrowserRouter>

      <div
        className="
        min-h-screen

        flex

        flex-col
        "
      >

        <Navbar />

        <div className="flex-1">

          <Routes>

            <Route
              path="/"
              element={<Login />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
            path="/register"
            element={<Register/>}
            />

            <Route
              path="/search"
              element={<Search />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

            <Route
              path="/requests"
              element={<Requests />}
            />

            <Route
              path="/history"
              element={<History />}
            />

            <Route
              path="/admin"
              element={<Admin />}
            />

          </Routes>

        </div>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;