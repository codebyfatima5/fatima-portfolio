import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";

import Container from "./Container";
import SectionTitle from "./SectionTitle";


function Contact(){

return (

<section
id="contact"
className="
py-28
bg-slate-900
"
>

<Container>

<SectionTitle
subtitle="Let's Connect"
title="Get In Touch"
/>



<div className="
grid
lg:grid-cols-2
gap-12
"
>


{/* LEFT */}


<div>


<h2 className="
text-3xl
font-bold
text-white
">

Let's Build Something Amazing 

</h2>


<p className="
text-gray-400
mt-5
leading-8
">

I'm open to internships, freelance projects,
collaborations and frontend development opportunities.

</p>



<div className="mt-8 space-y-5">


<div className="
flex
items-center
gap-4
bg-white/5
p-5
rounded-2xl
border
border-white/10
">

<FaEnvelope className="text-cyan-400 text-xl"/>

<p className="text-gray-300">
f88049669@gmail.com
</p>

</div>



<div className="
flex
items-center
gap-4
bg-white/5
p-5
rounded-2xl
border
border-white/10
">

<FaPhone className="text-cyan-400 text-xl"/>

<p className="text-gray-300">
+92 331 6079514
</p>

</div>




<div className="
flex
items-center
gap-4
bg-white/5
p-5
rounded-2xl
border
border-white/10
">

<FaMapMarkerAlt className="text-cyan-400 text-xl"/>

<p className="text-gray-300">
Punjab, Pakistan
</p>

</div>


</div>



<div className="flex gap-5 mt-8">


<a
href="https://github.com/codebyfatima5"
target="_blank"
className="
w-12
h-12
rounded-full
bg-white/10
flex
items-center
justify-center
text-white
hover:text-cyan-400
transition
"
>

<FaGithub/>

</a>



<a
href="https://www.linkedin.com/in/fatima-haider-801910373/"
target="_blank"
className="
w-12
h-12
rounded-full
bg-white/10
flex
items-center
justify-center
text-white
hover:text-cyan-400
transition
"
>

<FaLinkedin/>

</a>


</div>


</div>




{/* FORM */}


<form
className="
bg-white/5
border
border-white/10
rounded-3xl
p-8
space-y-5
"
>


<input
type="text"
placeholder="Your Name"
className="
w-full
bg-slate-800
rounded-xl
p-4
text-white
outline-none
"
/>



<input
type="email"
placeholder="Your Email"
className="
w-full
bg-slate-800
rounded-xl
p-4
text-white
outline-none
"
/>




<input
type="text"
placeholder="Subject"
className="
w-full
bg-slate-800
rounded-xl
p-4
text-white
outline-none
"
/>




<textarea

rows="5"

placeholder="Your Message"

className="
w-full
bg-slate-800
rounded-xl
p-4
text-white
outline-none
"

/>



<button

className="
w-full
py-4
rounded-xl
bg-cyan-400
text-slate-950
font-bold
hover:bg-cyan-300
transition
"

>

Send Message

</button>



</form>



</div>


</Container>


</section>


)

}


export default Contact;