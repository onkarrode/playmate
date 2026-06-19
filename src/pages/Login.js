import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const login = (e) => {
    e.preventDefault();

    setError("");

    if (
      !email.trim() ||
      !password.trim()
    ) {
      setError(
        "Please enter email and password"
      );

      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify({
        name: "Onkar",
        email,
        location: "Pune",
        games: ["Badminton"],
        skillLevel: "Beginner",
        availability: ["Evening"],
        playingLocation:
          "Local Ground",
      })
    );

    navigate("/profile");
  };

  return (
    <div
      className="
      min-h-screen

      bg-gradient-to-br

      from-blue-50

      via-slate-50

      to-indigo-100

      flex

      items-center

      justify-center

      px-6
      "
    >

      <div
        className="
        w-full

        max-w-md

        bg-white

        rounded-3xl

        p-10

        shadow-2xl
        "
      >

        <div
          className="
          text-center
          mb-8
          "
        >

          <h1
            className="
            text-5xl

            font-black

            bg-gradient-to-r

            from-blue-600

            to-indigo-600

            bg-clip-text

            text-transparent
            "
          >

            PlayMate

          </h1>

          <p
            className="
            mt-3

            text-gray-500
            "
          >

            Find your next game partner

          </p>

        </div>

        <form
          onSubmit={login}
          className="
          space-y-5
          "
        >

          <input
            type="email"

            placeholder="Email"

            value={email}

            onChange={(e)=>
              setEmail(
                e.target.value
              )
            }

            className="
            w-full

            p-5

            rounded-2xl

            bg-slate-50

            border

            text-black
            "
          />

          <input
            type="password"

            placeholder="Password"

            value={password}

            onChange={(e)=>
              setPassword(
                e.target.value
              )
            }

            className="
            w-full

            p-5

            rounded-2xl

            bg-slate-50

            border

            text-black
            "
          />

          {error && (

            <p
              className="
              text-red-500
              "
            >

              {error}

            </p>

          )}

          <button
            type="submit"

            className="
            w-full

            bg-gradient-to-r

            from-blue-600

            to-indigo-600

            text-white

            p-5

            rounded-2xl

            font-bold
            "
          >

            Login

          </button>

        </form>

        <div
          className="
          text-center

          mt-8
          "
        >

          <span
            className="
            text-gray-500
            "
          >

            Don't have an account?

          </span>

          <Link
            to="/register"

            className="
            ml-2

            text-blue-600

            font-bold
            "
          >

            Register

          </Link>

        </div>

      </div>

    </div>
  );
}