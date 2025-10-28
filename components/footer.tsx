"use client";
import { contactLinks } from "@/data/placeholder-data";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // const socialLinks = [
  //   {
  //     icon: Github,
  //     href: "https://github.com/Rishikashyap007",
  //     label: "GitHub",
  //   },
  //   {
  //     icon: Linkedin,
  //     href: "https://www.linkedin.com/in/rishi-kashyap-420a10218/",
  //     label: "LinkedIn",
  //   },
  //   // { icon: Twitter, href: "https://x.com/RishiKashy74222?t=e_VvcKZkxY4UzR1YuE1Wsw&s=09", label: "Twitter" },
  //   { icon: Mail, href: "mailto:kashyap1strishi@gmail.com", label: "Email" },
  // ];

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-primary mb-2">Rishi.Kashyap</h3>
            <p className="text-sm text-foreground/60">
              Crafting elegant digital experiences with modern technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById("profile")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-foreground/60 hover:text-foreground transition-colors"
                >
                  Profile
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById("projects")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-foreground/60 hover:text-foreground transition-colors"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-foreground/60 hover:text-foreground transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="p-2 rounded-lg bg-muted hover:bg-primary/10 text-foreground/60 hover:text-primary transition-all duration-300"
                >
                  <link.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <p className="text-center text-sm text-foreground/60">
            © {currentYear} All rights reserved. Crafted with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
