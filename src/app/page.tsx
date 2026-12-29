import Image from "next/image";
import Searchfield from "../components/ui/Searchfield/SerachField";
import Maindivision from "../components/ui/Divisionfield/MainDivision";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Searchfield/>
      <Maindivision/>
    </main>
  );
}
