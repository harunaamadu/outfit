import Collections from "@/components/home/Collections";
import Experience from "@/components/home/Experience";
import Hero from "@/components/home/Hero";
import NewArrival from "@/components/home/NewArrival";
import Sale from "@/components/home/Sale";

export default function Home() {
  return (
    <main>
      <Hero />
      <NewArrival />
      <Collections />
      <Sale />
      <Experience />
    </main>
  );
}
