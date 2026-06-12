
import './App.css';
import { Navbar } from './layouts/navbar';
import CurriculumSection from './components/curriculumsection';


const App = () => (
  <main className="pt-20">
    <Navbar />
    <CurriculumSection />
  </main>
);

export default App
