"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Mail, Download } from "lucide-react";
import Image from "next/image";
import { contactLinks } from "@/data/placeholder-data";

export default function Hero() {
  // const socialLinks = [
  //   { icon: Github, href: "https://github.com/Rishikashyap007", label: "GitHub" },
  //   {
  //     icon: Linkedin,
  //     href: "https://www.linkedin.com/in/rishi-kashyap-420a10218/",
  //     label: "LinkedIn",
  //   },
  //   // { icon: Twitter, href: "https://x.com/RishiKashy74222?t=e_VvcKZkxY4UzR1YuE1Wsw&s=09", label: "Twitter" },
  //   { icon: Mail, href: "mailto:kashyap1strishi@gmail.com", label: "Email" },
  // ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const handleResumeDownload = () => {
    const link = document.createElement("a");
    link.href = "/assets/rishi-kashyap.pdf"; // make sure this file exists in your /public folder
    link.download = "Rishi_Kashyap_Resume.pdf";
    link.click();
  };

  return (
    <section
      id="profile"
      className="min-h-screen flex items-center justify-center pt-20 pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.p
                variants={itemVariants}
                className="text-primary font-semibold text-sm tracking-widest uppercase"
              >
                Welcome to my portfolio
              </motion.p>
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-6xl font-bold text-foreground leading-tight"
              >
                Hi, I'm Rishi Kashyap
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl text-foreground/70 leading-relaxed"
              >
                Full-Stack Developer skilled in building robust web applications
                with the MERN stack, Next.js, and TypeScript. Dedicated to
                delivering maintainable code, scalable architectures, and
                exceptional user experiences.
              </motion.p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={handleResumeDownload}
              >
                <Download className="mr-2" size={20} />
                Download Resume
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Get in Touch
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-4 pt-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="p-3 rounded-lg bg-muted hover:bg-primary/10 text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <link.icon size={24} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right - Profile Image */}
          <motion.div
            variants={itemVariants}
            className="relative h-96 md:h-full min-h-96"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl" />
            <div className="relative h-full rounded-2xl overflow-hidden border border-border bg-muted/50 backdrop-blur-sm flex items-center justify-center">
              <Image
                src="/profile.jpg"
                alt="Profile"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
