import { useState } from "react";

export default function Search() {

const [game,setGame]=
useState("");

const [location,setLocation]=
useState("");

const [skill,setSkill]=
useState("");

const players=[

{
name:"Rohit",
game:"Badminton",
location:"Pune",
skill:"Beginner"
},

{
name:"Priya",
game:"Chess",
location:"Pune",
skill:"Intermediate"
},

{
name:"Amit",
game:"Football",
location:"Mumbai",
skill:"Advanced"
}

];

const filtered=
players.filter((p)=>

(!game || p.game===game)

&&

(!location ||

p.location
.toLowerCase()
.includes(
location
.toLowerCase()
)
)

&&

(!skill ||

p.skill===skill)

);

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

Find Players

</h1>

<p
className="
text-gray-500

mt-4

text-lg
"
>

Discover nearby sports partners

</p>

</div>

<div
className="
bg-white

rounded-[40px]

shadow-xl

p-8

mb-10
"
>

<div
className="
grid

md:grid-cols-4

gap-5
"
>

<select
value={game}

onChange={(e)=>
setGame(
e.target.value
)
}

className="
p-5

rounded-2xl

bg-slate-50

text-black

border
"
>

<option value="">
Game
</option>

<option>
Badminton
</option>

<option>
Football
</option>

<option>
Chess
</option>

</select>

<input
placeholder="Location"

value={location}

onChange={(e)=>
setLocation(
e.target.value
)
}

className="
p-5

rounded-2xl

bg-slate-50

border

text-black
"
/>

<select
value={skill}

onChange={(e)=>
setSkill(
e.target.value
)
}

className="
p-5

rounded-2xl

bg-slate-50

text-black

border
"
>

<option value="">
Skill
</option>

<option>
Beginner
</option>

<option>
Intermediate
</option>

<option>
Advanced
</option>

</select>

<button
className="
rounded-2xl

bg-gradient-to-r

from-blue-600

to-indigo-600

text-white

font-bold
"
>

Search

</button>

</div>

</div>

<div
className="
grid

md:grid-cols-2

lg:grid-cols-3

gap-8
"
>

{

filtered.map(
(player,index)=>(

<div
key={index}

className="
bg-white

rounded-[35px]

shadow-lg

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

🏅

</div>

<h2
className="
text-3xl

font-bold

text-black
"
>

{player.name}

</h2>

<p
className="
mt-4

text-gray-600
"
>

🎮
{" "}
{player.game}

</p>

<p>

📍
{" "}
{player.location}

</p>

<p>

⭐
{" "}
{player.skill}

</p>

<button
onClick={()=>
alert(
"Request Sent"
)
}

className="
mt-6

w-full

bg-blue-600

text-white

p-4

rounded-2xl

hover:bg-blue-700
"
>

Send Request

</button>

</div>

)

)

}

</div>

</div>

</div>

);

}