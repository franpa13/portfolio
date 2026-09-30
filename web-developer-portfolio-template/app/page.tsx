import { HeroSection } from './components/HeroSection';
import { ExperiencieSection } from './components/ExperiencieSection';
import { ProjectsSection } from './components/ProjectsSection';
import { WebCapabilitiesSection } from './components/WebCapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { AboutSection } from './components/AboutSection';
import { GoToHero } from './layout/GoToHero';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppButton } from './components/WhatsAppButton';


export default function WebDeveloperPortfolio() {
	return (
		<main className="min-h-screen bg-[#0D1117] text-white">
			<Header />
			<HeroSection />
			<GoToHero>
				<ProjectsSection />
				<ExperiencieSection />
				<AboutSection />
				<WebCapabilitiesSection />
				<ContactSection />
				<Footer />
			</GoToHero>
			<WhatsAppButton />

		</main>
	);
}
