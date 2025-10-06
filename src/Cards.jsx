import React from 'react'


function Cards(props) {
  return (
   <>
    <div>
       <div className="h-80 w-[80%] bg-[#DACCCB] mt-5 mb-2 ml-40 border-1 border-[#461106] rounded-2xl shadow-lg shadow-[#461106]/50">
         <img
        className="w-full h-[40%] object-cover rounded-2xl"
        src={props.image}
        alt=""
      />

    <h1 className='text-5xl font-extrabold text-center pt-3 text-[#461106]'>{props.heading}
    </h1>

    <p className='text-base font-medium  text-center pt-3 text-[#461106] '>{props.description}
    </p>

    <button className="pl-10 pr-10 pt-3 pb-3 mt-6  text-[#461106] border-2 border-[#461106] rounded-2xl bg-transparent 
             hover:bg-[#461106] hover:text-[#B48C8C] transition-all duration-200 ml-130 text-l font-semibold cursor-pointer"> Explore More
    </button>

    </div>
    </div>
   </>
  )
}

export default Cards
