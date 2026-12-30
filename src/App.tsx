import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { TentangKami } from './components/TentangKami';
import { Produk } from './components/Produk';
import { Galeri } from './components/Galeri';
import { Lokasi } from './components/Lokasi';
import { Kontak } from './components/Kontak';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian-ground text-cream-ink font-sans">
      <Navbar />
      <main className="flex-1">
        <Home />
        <TentangKami />
        <Produk />
        <Galeri />
        <Lokasi />
        <Kontak />
      </main>
      <Footer />
    </div>
  );
}

export default App;
