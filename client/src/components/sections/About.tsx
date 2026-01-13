// import { motion } from "framer-motion";
// import aboutImage from "@assets/generated_images/yoga_pose_with_green_half-circle_background.png";
// import { Button } from "@/components/ui/button";
// import { ArrowUpRight, Users, Zap } from "lucide-react";

// export function About() {
//   return (
//     <section id="about" className="py-24 bg-white overflow-hidden">
//       <div className="container mx-auto px-6">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           {/* Left Column - Image with geometric shapes */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="relative flex justify-center lg:justify-start"
//           >
//             <div className="relative w-full max-w-[600px]">
//               <img
//                 src={aboutImage}
//                 alt="Yoga practitioner"
//                 className="relative z-10 w-full h-auto"
//               />

//               {/* Vertical "ABOUT US" text with outline style */}
//               <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-12 rotate-90 origin-center hidden xl:block">
//                 <span className="text-[120px] font-bold text-transparent stroke-gray-200 stroke-1 uppercase tracking-widest whitespace-nowrap" style={{ WebkitTextStroke: '1px #e5e7eb' }}>
//                   ABOUT US
//                 </span>
//               </div>
//             </div>
//           </motion.div>

//           {/* Right Column - Content */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="lg:pl-12"
//           >
//             <div className="flex items-center gap-3 mb-6">
//               <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-primary">
//                  <img src="https://api.iconify.design/solar:lotus-bold-duotone.svg" className="w-4 h-4" alt="lotus" />
//               </div>
//               <span className="text-primary font-medium tracking-widest text-sm uppercase">About Us</span>
//             </div>

//             <h2 className="text-5xl md:text-6xl font-serif font-medium mb-8 text-foreground leading-tight">
//               Transforming lives through <br/>
//               <span className="text-primary/60 italic font-normal">yoga and meditation</span>
//             </h2>

//             <p className="text-muted-foreground text-lg mb-12 font-light leading-relaxed max-w-xl">
//               Discover inner peace and well-being through yoga Our practice combines physical movement, mindfulness, and breathing techniques to help you achieve balance, reduce stress, and foster personal growth.
//             </p>

//             <div className="space-y-10 mb-12">
//               <div className="flex gap-6 items-start">
//                 <div className="w-14 h-14 rounded-full bg-accent/30 flex items-center justify-center shrink-0">
//                   <Users className="text-primary w-7 h-7" />
//                 </div>
//                 <div>
//                   <h4 className="text-xl font-serif font-medium mb-2">Community Support and Encouragement</h4>
//                   <p className="text-muted-foreground font-light leading-relaxed">
//                     Foster a sense of belonging with our supportive community. Share your journey, exchange experiences.
//                   </p>
//                 </div>
//               </div>

//               <div className="flex gap-6 items-start">
//                 <div className="w-14 h-14 rounded-full bg-accent/30 flex items-center justify-center shrink-0">
//                   <Zap className="text-primary w-7 h-7" />
//                 </div>
//                 <div>
//                   <h4 className="text-xl font-serif font-medium mb-2">Enhanced Physical Flexibility and Strength</h4>
//                   <p className="text-muted-foreground font-light leading-relaxed">
//                     Foster a sense of belonging with our supportive community. Share your journey, exchange experiences.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <Button className="rounded-md px-8 h-14 bg-[#3d4a3e] text-white hover:bg-[#2d3a2e] flex items-center gap-3 group">
//               More About Us
//               <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
//             </Button>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image with geometric shapes */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[600px]">
              {/* Main circular background */}
              {/* <div className="absolute inset-0 w-full h-full">
                <svg viewBox="0 0 600 700" className="w-full h-full">
                  <circle
                    cx="250"
                    cy="350"
                    r="320"
                    fill="#3d4a3e"
                    opacity="0.9"
                  />
                </svg>
              </div> */}

              {/* Top right X pattern */}
              {/* <div className="absolute top-0 right-12 grid grid-cols-5 gap-2 z-20">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 flex items-center justify-center text-[#3d4a3e] font-bold text-xs"
                  >
                    ×
                  </div>
                ))}
              </div> */}

              {/* Left side X pattern */}
              {/* <div className="absolute bottom-32 left-8 grid grid-cols-3 gap-2 z-20">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 flex items-center justify-center text-white font-bold text-xs"
                  >
                    ×
                  </div>
                ))}
              </div> */}

              {/* Yoga image placeholder - replace with your actual image */}
              <div className="relative z-10 w-full h-auto pt-12">
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=700&fit=crop"
                  alt="Yoga practitioner"
                  className="relative z-10 w-full h-120 object-cover"
                  style={{ mixBlendMode: "normal" }}
                />
              </div>

              {/* Vertical "ABOUT US" text with outline style */}
              {/* <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-12 rotate-90 origin-center hidden xl:block">
                <span
                  className="text-[120px] font-bold text-transparent uppercase tracking-[0.3em] whitespace-nowrap"
                  style={{ WebkitTextStroke: "1px #e5e7eb" }}
                >
                  ABOUT US
                </span>
              </div> */}
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:pl-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-[#b5a77f]"
                  fill="currentColor"
                >
                  <path d="M12 2C11.5 2 11 2.19 10.59 2.59L2.59 10.59C1.8 11.37 1.8 12.63 2.59 13.41L10.59 21.41C11.37 22.2 12.63 22.2 13.41 21.41L21.41 13.41C22.2 12.63 22.2 11.37 21.41 10.59L13.41 2.59C13 2.19 12.5 2 12 2M12 4L20 12L12 20L4 12L12 4Z" />
                </svg>
              </div>
              <span className="text-[#b5a77f] font-medium tracking-widest text-sm uppercase">
                About Us
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif font-normal mb-6 text-foreground leading-tight">
              Transforming lives through
              <br />
              <span className="text-[#b5a77f] italic font-light">
                yoga and meditation
              </span>
            </h2>

            <p className="text-muted-foreground text-base mb-10 font-light leading-relaxed max-w-xl">
              Discover inner peace and well-being through yoga Our practice
              combines physical movement, mindfulness, and breathing techniques
              to help you achieve balance, reduce stress, and foster personal
              growth.
            </p>

            <div className="space-y-8 mb-10">
              <div className="flex gap-5 items-start">
                <div className="w-12 h-12 rounded-full bg-[#b5a77f]/20 flex items-center justify-center shrink-0 p-2">
                  <svg
                    viewBox="0 0 48 48"
                    className="w-full h-full"
                    fill="#3d4a3e"
                  >
                    <path d="M24 8c-2 0-4 1-5 3l-3 5c-1 1-1 2 0 3l3 5c1 2 3 3 5 3s4-1 5-3l3-5c1-1 1-2 0-3l-3-5c-1-2-3-3-5-3zm-8 20c-1 0-2 0-3 1l-5 3c-1 1-2 2-2 4v6c0 1 1 2 2 2h8c1 0 2-1 2-2v-6c0-2-1-3-2-4l-5-3c-1-1-2-1-3-1zm16 0c-1 0-2 0-3 1l-5 3c-1 1-2 2-2 4v6c0 1 1 2 2 2h8c1 0 2-1 2-2v-6c0-2-1-3-2-4l-5-3c-1-1-2-1-3-1z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-serif font-medium mb-2 text-foreground">
                    Community Support and Encouragement
                  </h4>
                  <p className="text-muted-foreground font-light leading-relaxed text-sm">
                    Foster a sense of belonging with our supportive community.
                    Share your journey, exchange experiences.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 items-start">
                <div className="w-12 h-12 rounded-full bg-[#b5a77f]/20 flex items-center justify-center shrink-0 p-2">
                  <svg
                    viewBox="0 0 48 48"
                    className="w-full h-full"
                    fill="#3d4a3e"
                  >
                    <path d="M24 6c-3 0-5 2-6 4l-2 4c-1 2-1 4 0 6l2 4c1 2 3 4 6 4s5-2 6-4l2-4c1-2 1-4 0-6l-2-4c-1-2-3-4-6-4zm-12 24c-2 0-4 1-5 2l-4 3c-1 1-1 3-1 4v5c0 2 1 3 3 3h10c2 0 3-1 3-3v-5c0-1 0-3-1-4l-4-3c-1-1-3-2-5-2zm24 0c-2 0-4 1-5 2l-4 3c-1 1-1 3-1 4v5c0 2 1 3 3 3h10c2 0 3-1 3-3v-5c0-1 0-3-1-4l-4-3c-1-1-3-2-5-2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-serif font-medium mb-2 text-foreground">
                    Enhanced Physical Flexibility and Strength
                  </h4>
                  <p className="text-muted-foreground font-light leading-relaxed text-sm">
                    Foster a sense of belonging with our supportive community.
                    Share your journey, exchange experiences.
                  </p>
                </div>
              </div>
            </div>

            <Button className="rounded-md px-8 h-12 bg-[#3d4a3e] text-white hover:bg-[#2d3a2e] flex items-center gap-3 group">
              More About Us
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
