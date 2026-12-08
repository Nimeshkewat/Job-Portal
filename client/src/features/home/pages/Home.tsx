import { useSearchParams } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import CategoryStrip from "../components/CategoryStrip";
import FeaturedJobs from "../components/FeaturedJobs";
import CallToAction from "../components/CallToAction";
import HomeFooter from "../components/HomeFooter";

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";

  const submitSearch = (value: string) => {
    const nextSearch = value.trim();
    if (nextSearch) setSearchParams({ search: nextSearch });
    else setSearchParams({});
  };

  return (
    <main>
      <HeroSection
        initialSearch={search}
        key={search}
        onSearch={submitSearch}
      />
      <CategoryStrip onSelect={submitSearch} />
      <FeaturedJobs search={search} />
      <CallToAction />
      <HomeFooter />
    </main>
  );
}

export default Home;
