export default function Admin() {

const cards=[

{
title:"Users",
value:"25",
icon:"👥"
},

{
title:"Requests",
value:"10",
icon:"📩"
},

{
title:"Games",
value:"8",
icon:"🏸"
},

{
title:"Matches",
value:"16",
icon:"🏆"
}

];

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
max-w-7xl

mx-auto
"
>

<div
className="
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

Admin Dashboard

</h1>

<p
className="
text-gray-500

mt-4
"
>

Manage platform activity

</p>

</div>

<div
className="
grid

md:grid-cols-2

lg:grid-cols-4

gap-8
"
>

{

cards.map(
(card,index)=>(

<div
key={index}

className="
bg-white

rounded-[35px]

shadow-xl

p-8

hover:-translate-y-1

transition
"
>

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

mb-6
"
>

{card.icon}

</div>

<h2
className="
text-gray-500

text-xl
"
>

{card.title}

</h2>

<h1
className="
text-5xl

font-black

mt-3

text-black
"
>

{card.value}

</h1>

</div>

)

)

}

</div>

<div
className="
bg-white

rounded-[35px]

shadow-xl

p-10

mt-10
"
>

<h2
className="
text-3xl

font-bold

text-black

mb-8
"
>

Quick Actions

</h2>

<div
className="
flex

gap-5

flex-wrap
"
>

<button
className="
bg-blue-600

text-white

px-8

py-4

rounded-2xl
"
>

Manage Users

</button>

<button
className="
bg-indigo-600

text-white

px-8

py-4

rounded-2xl
"
>

Manage Games

</button>

<button
className="
bg-green-600

text-white

px-8

py-4

rounded-2xl
"
>

View Requests

</button>

</div>

</div>

</div>

</div>

);

}