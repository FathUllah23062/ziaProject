
import './App.css';
import { NavigationBar } from './components/navbar/NavigationBar'
import { Home } from './components/home/Home';
import Services from './components/services/Services';
import Numbers from './components/numbers/Numbers';
import Team from './components/team/Team';
import Process from './components/process/Process';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';

function App() {
  return (
    <>
      <NavigationBar />
      <Home />
      <Services />
      <Numbers />
      <Team />
      <Contact />
      <Process />
      <Footer />
    </>
  );
}

export default App;
