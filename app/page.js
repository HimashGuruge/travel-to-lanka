import { db } from "../lib/db.js";
import { Destination } from "../lib/models.js";
import Hero from "../components/Hero.jsx";
import Intro from "../components/Intro.jsx";
import Destinations from "../components/Destinations.jsx";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await db();
  const items = await Destination.find().sort({ order: 1 }).lean();

  return (
    <>
      <Hero />
      <Intro />
      <Destinations items={items} />
    </>
  );
}