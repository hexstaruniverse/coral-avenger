/*
  DESIGN: Cyberpunk Matrix Aesthetic
  - Dark footer with circuit pattern
  - Glowing cyan accents
*/

import { Shield, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-background border-t border-border/50 py-16">
      {/* Circuit pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0v60M0 30h60M15 15h30v30H15z' stroke='%2300FFE5' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-primary pulse-glow" />
              <span className="font-mono font-bold text-xl">
                <span className="text-primary">Encryption</span>
                <span className="text-foreground">Solution</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              Hardware-based encryption platform with quantum-resilient algorithms. 
              Protecting your data in the post-quantum era with FPGA-powered security.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-mono font-semibold text-foreground mb-6 text-glow-cyan">
              Navigation
            </h4>
            <ul className="space-y-3">
              {["Features", "Architecture", "FPGA", "Crypto Engine", "Products"].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="font-mono font-semibold text-foreground mb-6 text-glow-cyan">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary" />
                <span>info@encryption.telero.com</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Enterprise Security Solutions</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Encryption Solution. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-muted-foreground font-mono">
              QUANTUM-RESILIENT • FPGA-POWERED • HARDWARE-ONLY
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
