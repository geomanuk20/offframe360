import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MessageCircle } from 'lucide-react';

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#101010] text-white">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <a
        href="https://wa.me/919876543210?text=Hi%20OFFFRAME360%2C%20we%20want%20to%20discuss%20a%20creative%20project!"
        target="_blank"
        rel="noreferrer"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#D5FA38] px-4 py-3 text-xs font-bold text-[#101010] shadow-lg shadow-[#D5FA38]/20 transition hover:scale-105"
        aria-label="WhatsApp Chat"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Studio</span>
      </a>
    </div>
  );
}
