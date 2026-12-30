import Image from "next/image";
import Searchfield from "../components/ui/Searchfield/SerachField";
import Maindivision from "../components/ui/Divisionfield/MainDivision";
import { AdsSpace } from "../components/ui/Ads/AdvertisementSpace";
import Mostused from "../components/ui/Mostused/MostUsedCalculators";

export default function Home() {
  return (
    <main className="flex flex-col bg-paper">
      <Searchfield/>
      <Maindivision/>
      <div className="mx-auto max-w-6xl lg:max-w-7/12 h-36 px-4 flex flex-row items-center">
        <AdsSpace format="banner" />
      </div>
      <Mostused></Mostused>
    </main>
  );
}
