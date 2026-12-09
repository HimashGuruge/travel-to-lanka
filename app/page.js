import { db } from "../lib/db.js";
import { Destination } from "../lib/models.js";
import Hero from "../components/Hero.jsx";
import Intro from "../components/Intro.jsx";
import Marquee from "../components/Marquee.jsx";
import Destinations from "../components/Destinations.jsx";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await db();
  // Serialize to plain objects so Mongoose docs can cross to client components.
  const items = JSON.parse(
    JSON.stringify(await Destination.find().sort({ order: 1 }).lean())
  );

  return (
    <div className="page-enter">
      <Hero />
      <Intro />
      <Marquee />
      <Destinations items={items} />
    </div>
  );
}