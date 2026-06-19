import { useState } from "react";

export default function Requests() {

const [requests,setRequests]=
useState([

{
id:1,
name:"Rohit",
game:"Badminton",
status:"pending"
},

{
id:2,
name:"Priya",
game:"Chess",
status:"pending"
}

]);

const updateStatus=(

id,

newStatus

)=>{

setRequests(

requests.map((r)=>

r.id===id

?

{
...r,
status:newStatus
}

:

r

)

);

};

return(

<div
className="
min-h-screen

bg-gradient-to-b

from-slate-50

to-blue-50

p-8
"
>

<div
className="
max-w-6xl

mx-auto
"
>

<div
className="
text-center

mb-12
"
>

<h1
className="
text-6xl

font-black

bg-gradient-to-r

from-blue-600

to-indigo-600

bg-clip-text

text-transparent
"
>

Play Requests

</h1>

<p
className="
mt-4

text-gray-500
"
>

Manage your incoming requests

</p>

</div>

<div
className="
grid

gap-8
"
>

{

requests.map(
(req)=>(

<div
key={req.id}

className="
bg-white

rounded-[35px]

shadow-xl

p-8
"
>

<div
className="
flex

justify-between

items-start
"
>

<div>

<div
className="
w-20
h-20

rounded-full

bg-blue-100

flex

items-center

justify-center

text-4xl

mb-5
"
>

🏅

</div>

<h2
className="
text-3xl

font-bold

text-black
"
>

{req.name}

</h2>

<p
className="
text-gray-500

mt-2
"
>

🎮
{" "}
{req.game}

</p>

</div>

<div>

<span
className={`

px-5
py-2

rounded-full

font-semibold

${

req.status==="accepted"

?

"bg-green-100 text-green-700"

:

req.status==="declined"

?

"bg-red-100 text-red-700"

:

"bg-yellow-100 text-yellow-700"

}

`}
>

{req.status}

</span>

</div>

</div>

{

req.status==="pending"

&&

<div
className="
flex

gap-4

mt-8
"
>

<button

onClick={()=>

updateStatus(
req.id,
"accepted"
)

}

className="
flex-1

bg-green-600

text-white

p-4

rounded-2xl

hover:bg-green-700
"
>

Accept

</button>

<button

onClick={()=>

updateStatus(
req.id,
"declined"
)

}

className="
flex-1

bg-red-600

text-white

p-4

rounded-2xl

hover:bg-red-700
"
>

Decline

</button>

</div>

}

</div>

)

)

}

</div>

</div>

</div>

);

}