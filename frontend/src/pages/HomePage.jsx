import HeroSection from '../components/HeroSection';
import ElectionJourney from '../components/ElectionJourney';
import TimelineSection from '../components/TimelineSection';
import DocumentsSection from '../components/DocumentsSection';
import EligibilityChecker from '../components/EligibilityChecker';
import ChatAssistant from '../components/ChatAssistant';
import LocationFinder from '../components/LocationFinder';
import QuizSection from '../components/QuizSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ElectionJourney />
      <TimelineSection />
      <DocumentsSection />
      <EligibilityChecker />
      <ChatAssistant />
      <LocationFinder />
      <QuizSection />
    </>
  );
}
