/**
 * Main App component
 * Follows Composition pattern - composes feature components
 * Follows Single Responsibility - orchestrates page layout
 */

import { Header } from './components/features/Header/Header';
import { Hero } from './components/features/Hero/Hero';
import { Services } from './components/features/Services/Services';
import { Gallery } from './components/features/Gallery/Gallery';
import { Contact } from './components/features/Contact/Contact';
import { Footer } from './components/features/Footer/Footer';
import './App.css';

/**
 * Main application component
 */
function App() {
  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <Hero />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
