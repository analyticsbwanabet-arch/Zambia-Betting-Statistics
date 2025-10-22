import { useState } from "react";
import { Star, ExternalLink } from "lucide-react";

export default function CompanyGrid() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const companies = [
    {
      id: 1,
      name: "Bwanabet",
      description:
        "A popular betting platform with various sports options and competitive odds.",
      rating: 9.5,
      website: "https://bwanabet.co.zm",
    },
    {
      id: 2,
      name: "1xbet",
      description:
        "International betting site with extensive markets and live betting features.",
      rating: 9.0,
      website: "https://www.1xbet.com",
    },
    {
      id: 3,
      name: "Betway",
      description:
        "Trusted global brand offering sports betting and casino games.",
      rating: 8.8,
      website: "https://www.betway.com",
    },
    {
      id: 4,
      name: "Bolabet",
      description:
        "Local favorite with user-friendly interface and mobile betting options.",
      rating: 7.8,
      website: "https://www.bolabet.zm",
    },
    {
      id: 5,
      name: "Gal Sports Betting",
      description: "East African betting company with diverse sports coverage.",
      rating: 8.2,
      website: "https://www.galsport.com",
    },
    {
      id: 6,
      name: "22bet",
      description:
        "Wide range of betting markets with attractive bonuses and promotions.",
      rating: 8.6,
      website: "https://www.22bet.com",
    },
    {
      id: 7,
      name: "Betika",
      description:
        "Popular platform known for quick payouts and jackpot offerings.",
      rating: 8.4,
      website: "https://www.betika.com",
    },
    {
      id: 8,
      name: "Castlebet Lite",
      description:
        "Streamlined betting experience with focus on mobile accessibility.",
      rating: 7.6,
      website: "https://www.castlebet.co.zm",
    },
    {
      id: 9,
      name: "Betpawa",
      description: "Simple and affordable betting with low minimum stakes.",
      rating: 8.0,
      website: "https://www.betpawa.co.zm",
    },
  ];

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 10; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} size={20} className="fill-[#2E7D32] text-[#2E7D32]" />,
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <div key={i} className="relative">
            <Star size={20} className="text-[#2E7D32] opacity-30" />
            <div className="absolute inset-0 overflow-hidden w-1/2">
              <Star size={20} className="fill-[#2E7D32] text-[#2E7D32]" />
            </div>
          </div>,
        );
      } else {
        stars.push(
          <Star key={i} size={20} className="text-[#2E7D32] opacity-30" />,
        );
      }
    }

    return stars;
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:wght@400&display=swap"
        rel="stylesheet"
      />

      <section
        id="companies"
        className="py-16 md:py-24 px-6 bg-gradient-to-b from-[#0A0A0A] to-[#1B1B1B]"
      >
        <div className="max-w-[1200px] mx-auto">
          {/* Section heading */}
          <div className="text-center mb-12 md:mb-16">
            <h1
              className="text-4xl md:text-6xl leading-tight text-white mb-6"
              style={{
                fontFamily: "Instrument Serif, serif",
                letterSpacing: "-0.02em",
              }}
            >
              Top Betting Companies in Zambia
            </h1>

            <p
              className="text-base md:text-lg text-[#B0B0B0] max-w-2xl mx-auto"
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              Compare the best betting platforms available in Zambia based on
              features, user experience, and reliability
            </p>
          </div>

          {/* Company cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company) => {
              const isHovered = hoveredCard === company.id;

              return (
                <div
                  key={company.id}
                  className={`
                    relative p-6 rounded-2xl border transition-all duration-200 ease-out cursor-pointer
                    ${
                      isHovered
                        ? "bg-[#2E7D32] border-[#2E7D32] transform scale-105 shadow-2xl"
                        : "bg-[#1E1E1E] border-[#333333] hover:border-[#2E7D32]"
                    }
                  `}
                  onMouseEnter={() => setHoveredCard(company.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Company name */}
                  <h3
                    className={`
                      text-2xl font-bold mb-3 transition-colors duration-200
                      ${isHovered ? "text-white" : "text-white"}
                    `}
                    style={{
                      fontFamily: "Inter, system-ui, sans-serif",
                    }}
                  >
                    {company.name}
                  </h3>

                  {/* Star rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      {renderStars(company.rating)}
                    </div>
                    <span
                      className={`
                        text-sm font-semibold transition-colors duration-200
                        ${isHovered ? "text-white" : "text-[#2E7D32]"}
                      `}
                    >
                      {company.rating.toFixed(1)}/10
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    className={`
                      text-base leading-relaxed mb-5 transition-colors duration-200
                      ${isHovered ? "text-white opacity-90" : "text-[#B0B0B0]"}
                    `}
                    style={{
                      fontFamily: "Inter, system-ui, sans-serif",
                    }}
                  >
                    {company.description}
                  </p>

                  {/* Visit website link */}
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
                      inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200
                      ${
                        isHovered
                          ? "bg-white text-[#2E7D32] hover:bg-[#F0F0F0]"
                          : "bg-[#2E7D32] text-white hover:bg-[#256629]"
                      }
                    `}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>Visit Site</span>
                    <ExternalLink size={16} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
