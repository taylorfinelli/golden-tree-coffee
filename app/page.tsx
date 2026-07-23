import Hero from "./components/hero";
import Differences from "./components/differences";
import FeaturedDrinks from "./components/featured-drinks";
import QuoteBand from "./components/quote-band";
import FindUs from "./components/find-us";

export default function Home() {
  return (
    <>
      <Hero />
      <Differences />
      <FeaturedDrinks />
      <QuoteBand />
      <FindUs />
    </>
  );
}
