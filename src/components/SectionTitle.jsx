function SectionTitle({subtitle,title}) {

return (

<div className="text-center mb-20">


<p className="
text-cyan-400
uppercase
tracking-[5px]
font-semibold
mb-4
">

{subtitle}

</p>


<h2 className="
text-4xl
md:text-5xl
font-bold
text-white
">

{title}

</h2>


</div>

)

}


export default SectionTitle;