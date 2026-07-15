import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [open, setOpen] = useState(false);


  const links = [
    "Home",
    "About",
    "Experience",
    "Skills",
    "Projects",
    "Certifications",
    "Resume",
    "Contact",
  ];


  return (

    <nav
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      bg-slate-950/70
      backdrop-blur-xl
      border-b
      border-slate-800
      "
    >

      <div className="
      max-w-7xl
      mx-auto
      px-6
      h-20
      flex
      items-center
      justify-between
      ">


        {/* Logo */}

        <a
          href="#home"
          className="
          text-2xl
          font-bold
          text-white
          "
        >

          Fatima
          <span className="text-cyan-400">
            .
          </span>

        </a>



        {/* Desktop */}

        <ul className="
        hidden
        md:flex
        items-center
        gap-8
        ">


          {links.map((link)=>(

            <li key={link}>

              <a
                href={
                  link === "Home"
                  ? "#home"
                  : `#${link.toLowerCase()}`
                }
                className="
                text-gray-300
                hover:text-cyan-400
                transition
                duration-300
                text-sm
                font-medium
                "
              >

                {link}

              </a>

            </li>

          ))}


        </ul>




        {/* Mobile Button */}

        <button
          onClick={()=>setOpen(!open)}
          className="
          md:hidden
          text-white
          text-2xl
          "
        >

          {
            open
            ?
            <FaTimes/>
            :
            <FaBars/>
          }


        </button>


      </div>




      {/* Mobile Menu */}


      {
        open && (

          <div
          className="
          md:hidden
          bg-slate-900
          border-t
          border-slate-800
          px-6
          py-6
          "
          >

            <ul className="space-y-5">


            {
              links.map((link)=>(

                <li key={link}>

                  <a
                  onClick={()=>setOpen(false)}
                  href={
                    link === "Home"
                    ? "#home"
                    : `#${link.toLowerCase()}`
                  }
                  className="
                  block
                  text-gray-300
                  hover:text-cyan-400
                  transition
                  "
                  >

                    {link}

                  </a>

                </li>

              ))
            }


            </ul>


          </div>

        )
      }


    </nav>


  );

}


export default Navbar;