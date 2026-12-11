import { useNavigate, useSearchParams } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import CategoryStrip from "../components/CategoryStrip";
import FeaturedJobs from "../components/FeaturedJobs";
import CallToAction from "../components/CallToAction";
import HomeFooter from "../components/HomeFooter";

function Home() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";

  const submitSearch = (value: string) => {
    const nextSearch = value.trim();
    const params = new URLSearchParams();
    if (nextSearch) params.set("search", nextSearch);
    navigate({
      pathname: "/jobs",
      search: params.toString() ? `?${params}` : "",
    });
  };

  const selectCategory = (value: string) => {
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
      <CategoryStrip onSelect={selectCategory} />
      <FeaturedJobs search={search} />
      <CallToAction />
      <HomeFooter />
    </main>
  );
}

export default Home;
