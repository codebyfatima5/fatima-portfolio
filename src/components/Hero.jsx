import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";

import { heroData } from "../data/heroData";
import { stats } from "../data/stats";

import Container from "./Container";
import PrimaryButton from "./PrimaryButton";
import SecondaryButton from "./SecondaryButton";


function Hero() {


return (

<section
id="home"
className="
relative
min-h-screen
flex
items-center
overflow-hidden
bg-slate-950
pt-28
"
>


{/* Glow Background */}

<div className="absolute inset-0">

<div
className="
absolute
w-[400px]
h-[400px]
rounded-full
bg-cyan-500/20
blur-[140px]
top-20
-left-20
"
/>


<div
className="
absolute
w-[400px]
h-[400px]
rounded-full
bg-violet-500/20
blur-[140px]
bottom-0
right-0
"
/>

</div>



<Container>


<div
className="
relative
z-10
grid
lg:grid-cols-2
gap-12
items-center
"
>


{/* LEFT */}


<motion.div

initial={{
opacity:0,
x:-60
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:.8
}}

>


<p
className="
text-cyan-400
uppercase
tracking-[5px]
font-semibold
mb-5
"
>

Welcome To My Portfolio

</p>



<h1
className="
text-4xl
md:text-6xl
font-bold
leading-tight
text-white
"
>

Hi, I'm

<br/>


<span
className="
bg-gradient-to-r
from-cyan-400
to-violet-500
bg-clip-text
text-transparent
"
>

{heroData.name}

</span>


</h1>




<div
className="
mt-6
text-2xl
font-semibold
text-gray-300
"
>


<TypeAnimation

sequence={[

"Frontend Developer",
2000,

"React Developer",
2000,

"JavaScript Developer",
2000,

"Future Full Stack Developer",
2000

]}

speed={40}

repeat={Infinity}

/>


</div>



<p
className="
mt-6
text-gray-400
leading-8
max-w-xl
"
>

{heroData.description}

</p>




<div
className="
flex
gap-5
flex-wrap
mt-8
"
>


<PrimaryButton href="#projects">

View Projects

</PrimaryButton>



<SecondaryButton href="/resume/Fatima-Haider-Resume.pdf">

<HiDownload className="mr-2"/>

Download CV

</SecondaryButton>



</div>




<div className="flex gap-6 mt-8">


<a
href={heroData.github}
target="_blank"
rel="noreferrer"
className="
text-3xl
text-white
hover:text-cyan-400
transition
"
>

<FaGithub/>

</a>



<a
href={heroData.linkedin}
target="_blank"
rel="noreferrer"
className="
text-3xl
text-white
hover:text-cyan-400
transition
"
>

<FaLinkedin/>

</a>


</div>


</motion.div>





{/* RIGHT */}



<motion.div

initial={{
opacity:0,
scale:.8
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:1
}}

className="
flex
justify-center
"


>


<div className="relative">


<div
className="
absolute
inset-0
bg-cyan-400/30
blur-3xl
rounded-full
"
/>


<div
className="
relative
w-[280px]
h-[280px]
md:w-[350px]
md:h-[350px]
rounded-full
border-4
border-cyan-400/40
p-3
bg-slate-900
"
>


<img

src="/profile/profile.png"

alt="Fatima"

className="
w-full
h-full
object-cover
rounded-full
"

 />


</div>


<div
className="
absolute
bottom-5
right-0
bg-slate-900
border
border-cyan-400
px-4
py-2
rounded-xl
text-cyan-400
text-sm
"
>

⚡ React Developer

</div>


</div>


</motion.div>



</div>





{/* STATS */}


<div
className="
mt-20
grid
grid-cols-2
md:grid-cols-4
gap-5
"
>


{
stats.map((item)=>(


<div

key={item.title}

className="
bg-white/5
backdrop-blur-lg
border
border-white/10
rounded-2xl
p-6
text-center
"

>


<h2
className="
text-3xl
font-bold
text-cyan-400
"
>

{item.number}

</h2>


<p
className="
text-gray-400
mt-2
"
>

{item.title}

</p>


</div>


))

}


</div>




</Container>


</section>

)

}


export default Hero;