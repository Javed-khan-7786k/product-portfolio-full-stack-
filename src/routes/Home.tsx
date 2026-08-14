import Hero from "../components/Hero";
import { useState } from "react";
import { Content as initialContent, content2 as initialContent2, desc as initialDesc, btn1 as initialBtn1, btn2 as initialBtn2 } from "../data/hero";

interface HomeProps {
  adminToken?: string | null;
}

export function Home({ adminToken }: HomeProps) {
  const [heroData, setHeroData] = useState({
    Content: initialContent,
    content2: initialContent2,
    desc: initialDesc,
    btn1: initialBtn1,
    btn2: initialBtn2
  });

  const handleUpdateHero = (newData: any) => {
    setHeroData(newData);
  };

  return (
    <>
      <Hero
        Content={heroData.Content}
        content2={heroData.content2}
        desc={heroData.desc}
        btn1={heroData.btn1}
        btn2={heroData.btn2}
        adminToken={adminToken}
        onUpdateHero={handleUpdateHero}
      />
    </>
  );
}

export default Home;
