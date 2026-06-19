import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {

const navigate=
useNavigate();

const [form,setForm]=
useState({

name:"",
email:"",
password:""

});

const [error,setError]=
useState("");

const submit=(e)=>{

e.preventDefault();

if(
!form.name ||
!form.email ||
!form.password
){

setError(
"Fill all fields"
);

return;

}

localStorage.setItem(
"user",

JSON.stringify({

name:form.name,

email:form.email,

location:"-",

games:[],

skillLevel:"-",

availability:[],

playingLocation:"-"

})

);

alert(
"Registered Successfully"
);

navigate(
"/login"
);

};

return(

<div
className="
min-h-screen

flex

items-center

justify-center

bg-gradient-to-br

from-blue-50

to-indigo-100
"
>

<div
className="
bg-white

w-full

max-w-md

rounded-3xl

shadow-xl

p-10
"
>

<h1
className="
text-5xl

font-black

text-center

text-blue-600

mb-8
"
>

Register

</h1>

<form
onSubmit={submit}

className="
space-y-5
"
>

<input

placeholder="Name"

value={form.name}

onChange={(e)=>

setForm({

...form,

name:e.target.value

})

}

className="
p-5

rounded-2xl

bg-slate-50

border
"
/>

<input

placeholder="Email"

value={form.email}

onChange={(e)=>

setForm({

...form,

email:e.target.value

})

}

className="
p-5

rounded-2xl

bg-slate-50

border
"
/>

<input

type="password"

placeholder="Password"

value={form.password}

onChange={(e)=>

setForm({

...form,

password:e.target.value

})

}

className="
p-5

rounded-2xl

bg-slate-50

border
"
/>

{

error &&

<p
className="
text-red-500
"
>

{error}

</p>

}

<button

className="
w-full

bg-blue-600

text-white

rounded-2xl

p-5
"
>

Register

</button>

</form>

<div
className="
mt-6

text-center
"
>

<Link
to="/login"

className="
text-blue-600
"
>

Already have account?

Login

</Link>

</div>

</div>

</div>

);

}