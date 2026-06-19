export default function History() {

const history=[

{
game:"Badminton",
partner:"Rohit",
location:"Pune",
date:"18 June 2026",
status:"Completed"
},

{
game:"Chess",
partner:"Priya",
location:"Mumbai",
date:"12 June 2026",
status:"Completed"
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

Match History

</h1>

<p
className="
mt-4

text-gray-500
"
>

Your previous games and connections

</p>

</div>

<div
className="
grid

gap-8
"
>

{

history.map(
(match,index)=>(

<div
key={index}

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

🏆

</div>

<h2
className="
text-3xl

font-bold

text-black
"
>

{match.game}

</h2>

<p
className="
mt-3

text-gray-500
"
>

Partner:
{" "}

{match.partner}

</p>

<p>

📍
{" "}

{match.location}

</p>

<p>

📅
{" "}

{match.date}

</p>

</div>

<div>

<span
className="
bg-green-100

text-green-700

px-5

py-2

rounded-full

font-bold
"
>

{match.status}

</span>

</div>

</div>

</div>

)

)

}

</div>

</div>

</div>

);

}