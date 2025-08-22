import react from "react";
import Navbar from "../navbar/Navbar";
import heroimg from "./heroimagefinal.png"
const Index = () => {
   
    return (
        <div>
            <section>
            <div className="w-full relative pb-10 px-6 xl:px-0">
                <img className="absolute w-full inset-0 h-full object-cover object-center" src="https://cdn.tuk.dev/assets/templates/weCare/hero2-bg.png" alt="we care family"/>
                {/* <Navbar/> */}
                <div className="pt-12 lg:flex items-center relative z-10 container mx-auto">
                    <div className="w-full lg:w-1/2 h-full lg:pr-10 xl:pr-0">
                        <img tabIndex="0" role="img" aria-label="people smiling" className="mx-auto" src={heroimg}  alt="people smiling" width={'400px'}/>
                    </div>
                    <div  role="contentinfo"  className="w-full lg:w-1/2 h-full">
                        <p tabIndex="0" className="text-indigo-700 uppercase text-2xl mb-4">Where Hope Meets Innovation: Locate Your Missing Loved Ones.</p>
                        <h1 tabIndex="0" className="text-indigo-700 text-4xl lg:text-6xl font-black mb-8">Pharos</h1>
                        <p tabIndex="0" className="text-gray-800 font-regular mb-8">AI-powered web platform to find and reunite missing persons through facial recognition.</p>
                        
                    </div>
                </div>
            </div>
        </section>

            <style>
                {`
            /* Top menu */
            .top-100 {
                animation: slideDown 0.5s ease-in-out;
            }
            @keyframes slideDown {
                0% {
                    top: -50%;
                }
                100% {
                    top: 0;
                }
            }
            * {
                outline: none !important;
                -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
                -webkit-tap-highlight-color: transparent;
            }`}
            </style>
        </div>
    );
};
export default Index;

// import React from "react";
// import Navbar from "../navbar/Navbar";
// import heroimg from "./heroimagefinal.png";

// const Index = () => {
//   return (
//     <div className="bg-[#1c0f45] text-white min-h-screen">
//       {/* Navbar */}
//       {/* <Navbar /> */}

//       {/* Hero Section */}
//       <section>
//         <div className="w-full relative pb-16 px-6 xl:px-0 overflow-hidden">
//           {/* Background Gradient */}
//           <div className="absolute inset-0 bg-gradient-to-r from-[#1c0f45] via-[#2b1d65] to-[#1c0f45] opacity-80"></div>

//           <div className="pt-20 lg:flex items-center relative z-10 container mx-auto">
//             {/* Left Image */}
//             <div className="w-full lg:w-1/2 mb-10 lg:mb-0 flex justify-center">
//               <img
//                 tabIndex="0"
//                 role="img"
//                 aria-label="missing poster"
//                 className="rounded-2xl shadow-2xl transition-transform hover:scale-105 duration-500"
//                 src={heroimg}
//                 alt="missing poster"
//                 width="400px"
//               />
//             </div>

//             {/* Right Content */}
//             <div role="contentinfo" className="w-full lg:w-1/2 px-4">
//               <p
//                 tabIndex="0"
//                 className="text-[#e75480] uppercase tracking-widest text-xl mb-4 font-semibold"
//               >
//                 Where Hope Meets Innovation
//               </p>
//               <h1
//                 tabIndex="0"
//                 className="text-5xl lg:text-7xl font-extrabold text-white mb-6 leading-tight"
//               >
//                 Pharos
//               </h1>
//               <p
//                 tabIndex="0"
//                 className="text-gray-200 text-lg mb-8 max-w-md"
//               >
//                 AI-powered web platform to find and reunite missing persons through facial recognition.
//               </p>
//               <button className="bg-[#e75480] hover:bg-[#ff6f9c] text-white py-3 px-8 rounded-full font-semibold shadow-xl transition duration-300">
//                 Get Started
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       <style>
//         {`
//           .top-100 {
//             animation: slideDown 0.5s ease-in-out;
//           }
//           @keyframes slideDown {
//             0% { top: -50%; }
//             100% { top: 0; }
//           }
//           * {
//             outline: none !important;
//             -webkit-tap-highlight-color: transparent;
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default Index;
