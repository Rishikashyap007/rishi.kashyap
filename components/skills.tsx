// "use client"

// import { motion } from "framer-motion"
// import { Card } from "@/components/ui/card"
// import { skillsData } from "@/data/placeholder-data"

// export default function Skills() {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.2,
//       },
//     },
//   }

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6 },
//     },
//   }

//   return (
//     <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
//       <div className="max-w-6xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className="mb-16"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Skills & Expertise</h2>
//           <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
//         </motion.div>

//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//         >
//           {skillsData.map((category, index) => (
//             <motion.div key={index} variants={itemVariants}>
//               <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
//                 <h3 className="text-lg font-bold text-primary mb-4">{category.category}</h3>
//                 <div className="flex flex-wrap gap-2">
//                   {category.skills.map((skill, idx) => (
//                     <span
//                       key={idx}
//                       className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full hover:bg-primary/20 transition-colors"
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </Card>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   )
// }


// "use client"

// import { motion } from "framer-motion"
// import Image from "next/image"
// import { skillsData } from "@/data/placeholder-data"

// export default function Skills() {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.05, delayChildren: 0.2 },
//     },
//   }

//   const itemVariants = {
//     hidden: { opacity: 0, scale: 0.9 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: { duration: 0.4, ease: "easeOut" },
//     },
//   }

//   return (
//     <section id="skills" className="py-20 px-6 bg-muted/30 relative overflow-hidden">
//       {/* subtle gradient background accent */}
//       <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

//       <div className="max-w-6xl mx-auto relative">
//         {/* Section Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className=" mb-16"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
//             Skills & Technologies
//           </h2>
//           <div className=" w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
//           {/* <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
//             A blend of modern tools and technologies I use to build scalable, elegant, and performant applications.
//           </p> */}
//         </motion.div>

//         {/* Skills Icons Grid */}
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-8 md:gap-10 place-items-center"
//         >
//           {skillsData.map((skill, index) => (
//             <motion.div
//               key={index}
//               variants={itemVariants}
//               whileHover={{ scale: 1.1 }}
//               className="group relative flex flex-col items-center"
//             >
//               <div
//                 className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center 
//                 rounded-2xl bg-background shadow-md border border-border/40 
//                 hover:border-primary/50 hover:shadow-primary/30 transition-all duration-300"
//               >
//                 <Image
//                   src={skill.icon}
//                   alt={skill.name}
//                   width={48}
//                   height={48}
//                   className="object-contain group-hover:scale-110 transition-transform duration-300"
//                 />
//               </div>
//               <p className="mt-3 text-sm md:text-base text-foreground/80 font-medium">
//                 {skill.name}
//               </p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   )
// }


"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { skillsData } from "@/data/placeholder-data"

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  }

  return (
    <section id="skills" className="py-20 px-6 bg-muted/30 relative overflow-hidden">
      {/* soft gradient background accent */}
      <div className="absolute " />

      <div className="max-w-6xl mx-auto relative">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-left"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
            Skills & Technologies
          </h2>
          <div className=" w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-8 md:gap-10 place-items-center"
        >
          {skillsData.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.1 }}
              className="group relative flex flex-col items-center"
            >
              <div
                className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center 
                rounded-2xl border border-border/30 shadow-md transition-all duration-300 
                bg-gradient-to-br from-background/90 to-muted/60 
                hover:from-background hover:to-primary/5 
                hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="p-3 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Image
                    src={skill.icon}
                    alt={skill.name}
                    width={48}
                    height={48}
                    className="object-contain group-hover:scale-110 transition-transform duration-300 
                    brightness-110 contrast-125"
                  />
                </div>
              </div>
              <p className="mt-3 text-sm md:text-base text-foreground/80 font-medium">
                {skill.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
