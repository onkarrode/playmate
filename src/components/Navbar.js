import { Link } from "react-router-dom";

export default function Navbar() {

const user =
JSON.parse(
localStorage.getItem("user")
);

const logout = () => {

localStorage.clear();

window.location.href =
"/login";

};

return (

<nav
className="
bg-white
shadow
px-10
py-5
flex
justify-between
items-center
"
>

<Link
to="/"
className="
text-3xl
font-bold
text-blue-600
"
>

PlayMate

</Link>

<div
className="
flex
gap-8
text-black
"
>

<Link to="/search">
Search
</Link>

<Link to="/requests">
Requests
</Link>

<Link to="/profile">
Profile
</Link>

{
user ? (

<button
onClick={logout}
className="
text-red-500
"
>

Logout

</button>

) : (

<Link to="/login">

Login

</Link>

)

}

</div>

</nav>

);

}