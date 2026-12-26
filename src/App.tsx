import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LegalSection } from './components/LegalSection';
import { ProductsPage } from './components/ProductsPage';
import { ProjectsAndCases } from './components/ProjectsAndCases';
import { Footer } from './components/Footer';
import { CompanyProfileModal } from './components/CompanyProfileModal';
import { SurveyBookingModal } from './components/SurveyBookingModal';
import { COMPANY_INFO } from './data/companyData';
import { ZaloIcon } from './components/ZaloIcon';
import { Phone, Calendar, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';

export default function App() {
  // Now activeSection determines which page/tab is shown
  const [activeSection, setActiveSection] = useState('legal');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<{
    deviceCount?: number;
    needs?: string[];
    notes?: string;
  }>({});

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBookingWithPrefill = (data: {
    deviceCount: number;
    needs: string[];
    notes: string;
  }) => {
    setBookingPrefill(data);
    setIsBookingModalOpen(true);
  };

  const handleOpenBookingGeneral = () => {
    setBookingPrefill({});
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-blue-600 selection:text-white pb-[72px] md:pb-0">
      {/* Sticky Header */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenBooking={handleOpenBookingGeneral}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Global Hero Header */}
        <Hero
          onNavigate={handleNavigate}
          onOpenProfile={() => setIsProfileModalOpen(true)}
          onOpenBooking={handleOpenBookingGeneral}
        />

        {/* PAGE 1: PHÁP LÝ */}
        {activeSection === 'legal' && (
          <LegalSection />
        )}

        {/* PAGE 2: SẢN PHẨM */}
        {activeSection === 'products' && (
          <ProductsPage onOpenBooking={handleOpenBookingGeneral} />
        )}

        {/* PAGE 3: ĐỐI TÁC VÀ TRƯỜNG HỌC */}
        {activeSection === 'partners' && (
          <div className="py-8 bg-slate-50" id="partners">
            <ProjectsAndCases onOpenBooking={handleOpenBookingGeneral} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenBooking={handleOpenBookingGeneral}
      />

      {/* Mobile Sticky Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-[0_-4px_10px_rgba(0,0,0,0.06)] flex items-center justify-between p-2 pb-3 gap-2">
        <a
          href={COMPANY_INFO.zaloLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-2 bg-[#0068FF] text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 active:scale-95 transition-transform shadow-sm"
          title={`Zalo: ${COMPANY_INFO.zalo}`}
        >
          <ZaloIcon variant="text-only" className="w-5 h-5 text-white shrink-0" />
          <span>Chat Zalo</span>
        </a>
        <a
          href={`tel:${COMPANY_INFO.hotline.replace(/\s+/g, '')}`}
          className="flex-1 py-2.5 px-2 bg-amber-400 text-slate-950 font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 active:scale-95 transition-transform shadow-sm"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Gọi Hotline</span>
        </a>
        <button
          onClick={handleOpenBookingGeneral}
          className="flex-1 py-2.5 px-2 bg-[#cc0000] text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 active:scale-95 transition-transform shadow-sm"
        >
          <Calendar className="w-4 h-4 shrink-0" />
          <span>Khảo Sát</span>
        </button>
      </div>

      {/* Floating Action Quick Access Button (Desktop) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-3">
        {/* Zalo Button */}
        <a
          href={COMPANY_INFO.zaloLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-[#0068FF] text-white font-bold shadow-xl shadow-blue-500/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
          title={`Chat Zalo: ${COMPANY_INFO.zalo}`}
        >
          <ZaloIcon variant="text-only" className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
          <span className="sr-only">Chat Zalo</span>
        </a>

        {/* Hotline Phone Button */}
        <a
          href={`tel:${COMPANY_INFO.hotline.replace(/\s+/g, '')}`}
          className="w-14 h-14 rounded-full bg-amber-400 text-slate-950 font-bold shadow-xl shadow-amber-400/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
          title={`Gọi Hotline: ${COMPANY_INFO.hotline}`}
        >
          <Phone className="w-6 h-6 group-hover:animate-bounce" />
          <span className="sr-only">Gọi Hotline</span>
        </a>

        {/* Booking / Survey Button */}
        <button
          onClick={handleOpenBookingGeneral}
          className="w-14 h-14 rounded-full bg-blue-600 text-white font-bold shadow-xl shadow-blue-600/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all group cursor-pointer"
          title="Đăng ký khảo sát miễn phí"
        >
          <Calendar className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span className="sr-only">Khảo sát</span>
        </button>
      </div>

      {/* Modals */}
      <CompanyProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onOpenBooking={handleOpenBookingGeneral}
      />
      <SurveyBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        initialData={bookingPrefill}
      />
    </div>
  );
}
