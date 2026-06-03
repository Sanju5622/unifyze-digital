import Navbar from './Navbar';
import FireSparks from './FireSparks';
import Footer from './Footer';

export default function PageLayout({ children }) {
  return (
    <div className="min-h-screen bg-background relative">
      <FireSparks />
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  );
}