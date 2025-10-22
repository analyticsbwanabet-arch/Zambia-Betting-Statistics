import BettingHeader from "../components/BettingHeader";
import CompanyGrid from "../components/CompanyGrid";
import BettingFooter from "../components/BettingFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* HEADER SECTION */}
      <BettingHeader />

      {/* COMPANY GRID SECTION */}
      <CompanyGrid />

      {/* FOOTER SECTION */}
      <BettingFooter />
    </div>
  );
}
