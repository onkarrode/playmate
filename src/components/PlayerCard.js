export default function PlayerCard({
player
}) {

return (

<div
className="
bg-white
rounded-3xl
shadow-lg
p-6
hover:scale-[1.02]
transition
"
>

<div
className="
w-16
h-16
rounded-full
bg-blue-100
flex
items-center
justify-center
text-2xl
mb-4
"
>

🏅

</div>

<h2 className="text-xl font-bold">

{player.name}

</h2>

<p className="text-gray-500">

📍 {player.location}

</p>

<p className="mt-3">

🎮 {player.games?.join(", ")}

</p>

<p>

⭐ {player.skillLevel}

</p>

<p>

🕒 {player.availability?.join(", ")}

</p>

<button
className="
mt-6
w-full
bg-blue-600
hover:bg-blue-700
text-white
py-3
rounded-2xl
"
>

Send Request

</button>

</div>

);

}