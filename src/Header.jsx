import React from "react";
import image from "./assets/HeaderImage.jpg";
import { TypeAnimation } from "react-type-animation";
function Header() {
  return (
    <>
      <div>
        <img
          className="w-full h-161 object-cover opacity-100 mt-2 shadow-lg shadow-[#461106]/50"
          src={image}
          alt="Header Image"
        />
        <div className="absolute inset-0 pt-60 pl-210 text-[#461106] text-5xl font-extrabold ">
          <TypeAnimation
            sequence={[
              
              "Be beautiful. ",
              2000, 
              "Be bold. ",
              2000,
              "Be you.",
              2000, 
            ]}
            wrapper="span"
            speed={20}
            style={{ fontSize: "2em", display: "inline-block" }}
            repeat={Infinity}
          />
        </div>
        
      </div>
    </>
  );
}

export default Header;