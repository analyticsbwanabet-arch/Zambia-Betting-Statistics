import { AlertTriangle } from "lucide-react";

export default function BettingFooter() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <footer
        id="responsible"
        className="bg-[#0A0A0A] border-t border-[#2E7D32] py-12 px-6"
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      >
        <div className="max-w-[1200px] mx-auto">
          {/* Disclaimer Section */}
          <div className="bg-[#1E1E1E] border border-[#2E7D32] rounded-2xl p-6 md:p-8 mb-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <AlertTriangle size={24} className="text-[#2E7D32]" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">
                  Important Disclaimer
                </h3>
                <p className="text-[#B0B0B0] text-sm leading-relaxed">
                  Ratings are based on user reviews and features; gamble responsibly. 
                  Betting can be addictive. Please only bet what you can afford to lose. 
                  If you need help, contact the National Gambling Helpline. 
                  You must be 18+ to participate in betting activities.
                </p>
              </div>
            </div>
          </div>

          {/* Footer Navigation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-white font-semibold mb-4">About Us</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#about"
                    className="text-[#B0B0B0] hover:text-[#2E7D32] transition-colors text-sm"
                  >
                    How We Rate
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-[#B0B0B0] hover:text-[#2E7D32] transition-colors text-sm"
                  >
                    Our Team
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-[#B0B0B0] hover:text-[#2E7D32] transition-colors text-sm"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-[#B0B0B0] hover:text-[#2E7D32] transition-colors text-sm"
                  >
                    Betting Guide
                  </a>
                </li>
                <li>
                  <a
                    href="#responsible"
                    className="text-[#B0B0B0] hover:text-[#2E7D32] transition-colors text-sm"
                  >
                    Responsible Gambling
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-[#B0B0B0] hover:text-[#2E7D32] transition-colors text-sm"
                  >
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-[#B0B0B0] hover:text-[#2E7D32] transition-colors text-sm"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-[#B0B0B0] hover:text-[#2E7D32] transition-colors text-sm"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-[#B0B0B0] hover:text-[#2E7D32] transition-colors text-sm"
                  >
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom row - Copyright */}
          <div className="pt-8 border-t border-[#333333] text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-8 bg-[#2E7D32] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">ZB</span>
              </div>
              <span className="text-white font-bold text-lg">
                Zambia Betting Ratings
              </span>
            </div>
            <p className="text-[#6B6B6B] text-sm">
              © 2025 Zambia Betting Ratings. All rights reserved.
            </p>
            <p className="text-[#6B6B6B] text-xs mt-2">
              This site provides information and ratings only. We are not affiliated with any betting companies.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
