"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";

export default function WhoWeAre() {
  return (
    <section className="relative overflow-hidden pt-12 sm:pt-16 pb-24">
     
      <div className="pointer-events-none absolute inset-0 -z-10">
        
        <div className="who-blur-bg" />
  
        {/* <div className="shape-bottom-large" /> */}
        
        <div
          className="absolute left-[4%] top-[6%] h-[220px] w-[420px] opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(rgba(125,168,245,0.9) 1px, rgba(125,168,245,0) 1px)",
            backgroundSize: "12px 12px",
          }}
        />
      </div>

      <div className="flex flex-col lg:flex-row-reverse ">
        <motion.div
          className="md:ml-0 lg:ml-0 pl-4"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          
          <motion.p
            className="flex justify-center lg:justify-start text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600 font-bold text-lg sm:text-xl md:text-2xl mb-3 sm:mb-4 uppercase tracking-widest drop-shadow-sm"
            initial={{ opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            
            WHO WE ARE
          </motion.p>
          
          <motion.h2
            className="mt-3 text-[30px] sm:text-[36px] md:text-[42px] font-bold text-[#1F2937]"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            Preparing for your success
          </motion.h2>
          <motion.p
            className=" mt-3 max-w-2xl text-[15px] sm:text-[16px] text-[#6B7280] leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Our company takes pride in our work with aluminum, iron, stainless
            steel, glass, and mirrors, including carports and railings, as well
            as all types of interior home decoration work.
          </motion.p>

          <motion.div
            className="mt-4 flex items-center gap-2 text-[15px] sm:text-[16px] font-medium"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#0B5FDD] bg-white text-[#0B5FDD]">
              <Check className="h-3 w-3" />
            </span>
            <span className="text-[#111827]">
              Professional installation and quality craftsmanship
            </span>
          </motion.div>
         
        </motion.div>

        {/* left image block - Side-by-Side with overlap */}
        <motion.div
          className=" relative pr-4 md:pr-8"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative z-0 flex items-center justify-center lg:justify-start pr-4 sm:pr-0">
            {/* Left Image (Front) */}
            <div className="relative z-10 w-60 sm:w-[280px] lg:w-[300px] shrink-0">
              <Image
                src="/whowreare.jpeg"
                alt="UTC team standing group photo"
                width={600}
                height={400}
                className="h-[280px] sm:h-80 w-full object-cover rounded-sm shadow-md grayscale"
                style={{ objectPosition: "center top" }}
                priority
              />
            </div>

            {/* Right Image (Back, overlapping) */}
            <div className="relative z-0 -ml-12 sm:-ml-16 mt-12 w-[260px] sm:w-[300px] lg:w-[320px] shrink-0">
              <Image
                src="/whowereare1.jpeg"
                alt="UTC team seated group photo"
                width={600}
                height={400}
                className="h-[300px] sm:h-[340px] w-full object-cover rounded-sm shadow-sm grayscale"
                style={{ objectPosition: "center" }}
              />
            </div>

            {/* decorative shapes */}
            <div className="thumb-shape z-20">
              <div className="shape" />
              <div className="shape" />
              <div className="shape" />
              <div className="shape" />
              <div className="shape" />
            </div>
          </div>
       
              <motion.div
                className="relative -mt-18 z-20 w-full flex items- justify-center gap-3"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="rounded-md w-72 md:w-80 bg-[#1e3a8a] px-5 py-2 text-white shadow-lg">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/30 p-1.5">
                  <Image
                    src="/medal.png"
                    alt="Medal"
                    width={32}
                    height={32}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-semibold leading-tight">
                    Certified Company
                  </p>
                  <p className="text-[10px] sm:text-[11px] opacity-90 leading-relaxed max-w-[140px]">
                    We adapt our delivery to the way you work.
                  </p>
                </div>
                </div>
              </motion.div>
        </motion.div>

        
      </div>
       <motion.div
            className=" lg:flex justify-center bg-[linear-gradient(90deg,#eaf2ff_0%,#f5f7ff_50%,#eaf2ff_100%)] lg:-mt-24 mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <div className=" ml-4 lg:ml-42 flex items-center gap-2">
              <span className="text-outline text-[72px] sm:text-[100px] leading-none font-bold select-none bg-linear-to-r from-blue-600 via-sky-500 to-purple-600 bg-clip-text text-transparent drop-shadow-md">
                5
              </span>
              <div className="flex flex-col">
                <p className="text-[14px] sm:text-lg font-medium text-blue-700 leading-tight">
                  Years
                </p>
                <p className="text-[14px] sm:text-lg text-slate-600 leading-tight">
                  of experience
                </p>
              </div>
            </div>
          </motion.div>
    </section>
  );
}
