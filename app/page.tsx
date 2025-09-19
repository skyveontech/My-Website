// app/page.tsx
import BrandMasthead from "./components/sections/BrandMasthead";
import StrengthsRow from "./components/sections/StrengthsRow";
import OutcomePromises from "./components/sections/OutcomePromises";
import SignaturePlaybooks from "./components/sections/SignaturePlaybooks";
import BottomStrip from "./components/sections/BottomStrip";

export default function HomePage() {
  return (
    <>
      <main className="pt-8 md:pt-10">
        <BrandMasthead />
        <StrengthsRow />   {/* animated row */}
        <OutcomePromises />
        <SignaturePlaybooks />
      </main>
      <BottomStrip />
    </>
  );
}