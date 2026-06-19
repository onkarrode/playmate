export default function Profile() {

const user=
JSON.parse(
localStorage.getItem(
"user"
)
);

return(

<div
className="
min-h-screen

bg-gradient-to-b

from-slate-50

to-blue-50

py-14

px-6
"
>

<div
className="
max-w-5xl

mx-auto
"
>

<div
className="
bg-white

rounded-[40px]

shadow-xl

p-10
"
>

<div
className="
flex

flex-col

items-center

mb-10
"
>

<div
className="
w-32
h-32

rounded-full

bg-gradient-to-r

from-blue-600

to-indigo-600

flex

items-center

justify-center

text-white

text-5xl

font-bold
"
>

{user?.name?.[0] || "P"}

</div>

<h1
className="
mt-6

text-5xl

font-black

text-gray-900
"
>

{user?.name}

</h1>

<p
className="
text-gray-500

mt-2
"
>

{user?.email}

</p>

</div>

<div
className="
grid

md:grid-cols-2

gap-6
"
>

<Card
title="📍 Location"
value={
user?.location
}
/>

<Card
title="🎮 Games"
value={
user?.games?.join(
", "
)
}
/>

<Card
title="⭐ Skill"
value={
user?.skillLevel
}
/>

<Card
title="🕒 Availability"
value={
user?.availability?.join(
", "
)
}
/>

<Card
title="🏟 Playing Location"
value={
user?.playingLocation
}
/>

</div>

</div>

</div>

</div>

);

}

function Card({
title,
value
}){

return(

<div
className="
bg-slate-50

rounded-3xl

p-8

hover:shadow-lg

transition
"
>

<p
className="
text-gray-500

mb-2
"
>

{title}

</p>

<h2
className="
text-2xl

font-bold

text-black
"
>

{
value
||

"-"

}

</h2>

</div>

);

}