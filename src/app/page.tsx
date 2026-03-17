import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { About } from "@/components/sections/about";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";

export default function Home() {
	return (
		<>
			<Header />
			<main className="pt-12">
				<Hero />
				<About />
				<Skills />
				<Experience />
				<Education />
			</main>
			<Footer />
		</>
	);
}
