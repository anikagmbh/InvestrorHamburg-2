import Hero from './components/Hero';
import Countdown from './components/Countdown';
import TicketButton from './components/TicketButton';
import About from './components/About';
import Venue from './components/Venue';
import Program from './components/Program';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      <Hero />
      <Countdown />
      <TicketButton />
      <About />
      <Venue />
      <Program />
      <Footer />
    </div>
  );
}
