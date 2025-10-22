import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function BettingHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "#" },
    { name: "All Companies", href: "#companies" },
    { name: "About Ratings", href: "#about" },
    { name: "Responsible Gambling", href: "#responsible" },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <header
        className="bg-[#1B1B1B] h-16 md:h-18 px-6 border-b border-[#2E7D32]"
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      >
        <div className="max-w-[1200px] mx-auto flex items-center justify-between h-full">
          {/* Logo block */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-[#2E7D32] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">ZB</span>
            </div>
            <span className="text-white font-bold text-lg">
              Zambia Betting Ratings
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-white opacity-90 hover:opacity-100 hover:text-[#2E7D32] transition-colors duration-150 font-medium text-base focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:ring-offset-2 focus:ring-offset-[#1B1B1B] rounded-lg px-3 py-2"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:ring-offset-2 focus:ring-offset-[#1B1B1B] rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-[#1B1B1B] z-50 flex flex-col">
            {/* Mobile Header */}
            <div className="flex items-center justify-between h-16 px-6 border-b border-[#2E7D32]">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#2E7D32] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">ZB</span>
                </div>
                <span className="text-white font-bold text-lg">
                  Zambia Betting Ratings
                </span>
              </div>
              <button
                className="p-2 text-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:ring-offset-2 focus:ring-offset-[#1B1B1B] rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close mobile menu"
              >
                <X size={24} />
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="flex-1 px-6 py-6 space-y-4">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center justify-between py-3 text-white opacity-90 hover:opacity-100 hover:text-[#2E7D32] transition-colors duration-150 font-medium text-base border-b border-[#333333] last:border-b-0"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>{item.name}</span>
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
