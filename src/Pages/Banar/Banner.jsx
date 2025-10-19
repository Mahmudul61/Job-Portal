// import React from 'react';
// import { motion } from "motion/react" 
// const Banner = () => {
//     return (
//         <div className="hero bg-base-200 min-h-screen">
//  <motion.div>
//         <div className="hero-content flex-col lg:flex-row-reverse">
//           {/* Image */}
//           <img
//             src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
//             className="max-w-sm rounded-lg shadow-2xl"
//           />
//       <motion.h1 
//       animate={{
//         rotate:180,
//         transition:{duration:2}
//       }} className="text-5xl font-bold">Latest Job for You!</motion.h1>
//       <p className="py-6">
//         Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
//         quasi. In deleniti eaque aut repudiandae et a id nisi.
//       </p>
//       <button className="btn btn-primary">Get Started</button>
//     </div>
//   </div>
// </div>
//     );
// };

// export default Banner;

import React from 'react';
import { motion } from "motion/react";
import tem1 from '../../assets/team/corporate-workers-brainstorming-together (1).jpg'
import tem2 from '../../assets/team/corporate-workers-brainstorming-together.jpg'
const Banner = () => {
  return (
    <div className="hero bg-base-200 min-h-screen my-10">
      {/* Motion wrapper */}
      
        <div 
        
        className="hero-content flex-col lg:flex-row-reverse p-10">
          {/* Image */}
       <div className='flex-1'>
       <motion.img className='rounded-t-[20%] rounded-br-[5%] border-s-8 border-b-8  border-white shadow-2xl w-100'
       animate={
        {y:[100,150,100]}

        } 
        transition={{duration:5 , delay:5, repeat: Infinity}} src={tem1} alt="" />

       <motion.img className='rounded-t-[20%] rounded-br-[5%] border-s-8 border-b-8  border-white shadow-2xl w-100 '
       animate={
        {x:[100,150,100]}
  } 
        transition={{duration:10 , repeat: Infinity}} src={tem2} alt="" />

       </div>

          {/* Text section */}
          <div className='flex-1'>
                  {/* </motion.div> */}

            {/* <motion.h1
              animate={{
                rotate: 180,
                transition: { duration: 2 },
              }}
              className="text-5xl font-bold"
            >
              Latest Job for You!
            </motion.h1> */}
            <h1 className='text-4xl text-center'>  Latest  <motion.span
            animate={
                {color:['#EB340E','#0E8FEB','8B0EEB'], transition: { duration: 4 , repeat:Infinity}}
        }
            >  Job </motion.span> for You!</h1>
                
            <p className="py-6 text-center">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda <br />
              excepturi exercitationem quasi. In deleniti eaque aut repudiandae
              et a id nisi.
            </p>

            <div className='text-center'>
                <button className="btn btn-primary">Get Started</button>
            </div>
          </div>
        </div>
    </div>
  );
};

export default Banner;
