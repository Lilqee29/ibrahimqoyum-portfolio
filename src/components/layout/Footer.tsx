import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-cream py-16 px-6 relative overflow-hidden border-t border-gold/10">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-3xl font-bold mb-4">
              <span className="text-gradient-gold">IBRAHIM</span> QOYUM
            </h3>
            <p className="font-[family-name:var(--font-caveat)] text-xl text-gold/80 mb-4">Digital Craftsman</p>
            <p className="text-cream/50 text-sm leading-relaxed">I dey build digital things wey actually work. Web design, video editing, and AI automation for small businesses.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-gold">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              {[{ href: "/works", label: "Works" }, { href: "/services", label: "Services" }, { href: "/blog", label: "Blog" }].map((link) => (
                <Link key={link.href} href={link.href} className="text-cream/50 hover:text-gold transition-colors w-fit">{link.label}</Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-gold">Connect</h4>
            <div className="flex gap-4">
              {["Twitter", "LinkedIn", "GitHub", "Instagram"].map((social) => (
                <a key={social} href="#" className="w-10 h-10 flex items-center justify-center rounded-xl glass-dark text-cream/50 hover:text-gold hover:shadow-lg hover:shadow-gold/10 transition-all duration-200 text-xs font-medium">{social.slice(0, 2)}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gold/40 font-[family-name:var(--font-caveat)] text-lg">Made with passion in Rennes</p>
          <p className="text-cream/30 text-sm">&copy; {currentYear} Ibrahim Qoyum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
