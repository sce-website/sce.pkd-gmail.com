import React, { useState, useEffect } from 'react';
import {
  CASE_STUDIES,
  CLIENT_SCHOOLS,
  FEATURED_DELIVERIES,
  PARTNERS
} from '../data/companyData';
import { DeliveryPhoto } from '../types';
import { ZaloIcon } from './ZaloIcon';
import {
  GraduationCap,
  Award,
  CheckCircle2,
  MapPin,
  Handshake,
  ArrowRight,
  Phone,
  Building2,
  Camera,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn
} from 'lucide-react';

interface ProjectsAndCasesProps {
  onOpenBooking: () => void;
}

export const ProjectsAndCases: React.FC<ProjectsAndCasesProps> = ({ onOpenBooking }) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [lightboxState, setLightboxState] = useState<{
    photos: DeliveryPhoto[];
    index: number;
    projectTitle: string;
  } | null>(null);

  const filteredCases = CASE_STUDIES.filter((item) => {
    if (filterType === 'all') return true;
    return item.schoolType === filterType;
  });

  useEffect(() => {
    if (!lightboxState) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxState(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
            : null
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxState]);

  const openLightbox = (photos: DeliveryPhoto[], index: number, projectTitle: string) => {
    setLightboxState({ photos, index, projectTitle });
  };

  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-blue-600" />
            Năng Lực Triển Khai Thực Tế
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Khách Hàng Tiêu Biểu & Dự Án Thực Tế
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            SCE tự hào đồng hành cùng hơn 15+ Trường Đại học, THCS, Tiểu học và Doanh nghiệp trong hành trình xây dựng hạ tầng công nghệ giáo dục an toàn và bền vững.
          </p>
        </div>

        {/* SCE In Numbers Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          <div className="p-6 rounded-3xl bg-slate-900 text-white text-center flex flex-col justify-center items-center">
            <span className="text-4xl sm:text-5xl font-black text-sky-400 font-mono">15+</span>
            <span className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Trường học đã phục vụ</span>
          </div>
          <div className="p-6 rounded-3xl bg-slate-900 text-white text-center flex flex-col justify-center items-center">
            <span className="text-4xl sm:text-5xl font-black text-emerald-400 font-mono">11</span>
            <span className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Dự án Tủ sạc Smart-Charge</span>
          </div>
          <div className="p-6 rounded-3xl bg-slate-900 text-white text-center flex flex-col justify-center items-center">
            <span className="text-4xl sm:text-5xl font-black text-amber-400 font-mono">04</span>
            <span className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Dự án Nâng cấp phòng máy</span>
          </div>
          <div className="p-6 rounded-3xl bg-slate-900 text-white text-center flex flex-col justify-center items-center">
            <span className="text-4xl sm:text-5xl font-black text-purple-400 font-mono">02</span>
            <span className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Dự án Bảo trì tổng thể</span>
          </div>
        </div>

        {/* Featured Real-World Delivery Showcase */}
        {FEATURED_DELIVERIES.map((delivery) => {
          const allPortrait = delivery.photos.every((p) => p.orientation === 'portrait');
          const heroPhoto = allPortrait ? null : delivery.photos[0];
          const remainingPhotos = allPortrait ? delivery.photos : delivery.photos.slice(1);
          const landscapeSidePhotos = remainingPhotos.filter((p) => p.orientation === 'landscape');
          const detailPhotos = remainingPhotos.filter((p) => p.orientation === 'portrait');
          const hasSideLandscape = landscapeSidePhotos.length > 0;
          const detailGridCols =
            detailPhotos.length === 3
              ? 'grid-cols-1 sm:grid-cols-3'
              : detailPhotos.length === 2
              ? 'grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto'
              : 'grid-cols-2 lg:grid-cols-4';

          return (
            <div
              key={delivery.id}
              className="mb-16 rounded-3xl bg-slate-50 border border-slate-200 overflow-hidden shadow-sm"
            >
              {/* Top Content Header */}
              <div className="p-6 sm:p-8 lg:p-10 bg-white border-b border-slate-200">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {delivery.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0f3b7d] text-xs font-semibold">
                        <MapPin className="w-3.5 h-3.5" />
                        {delivery.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold">
                        <Camera className="w-3.5 h-3.5" />
                        {delivery.photos.length} hình ảnh thực tế
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      {delivery.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-sm font-bold text-[#0f3b7d] mt-1.5">
                      <Building2 className="w-4 h-4 shrink-0" />
                      {delivery.companyName}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mt-3">
                      {delivery.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {delivery.scope.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-800">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Direct Consultation Card */}
                  <div className="w-full lg:w-80 shrink-0 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Liên hệ tư vấn dự án
                    </div>
                    <div className="text-lg font-extrabold text-slate-900">
                      {delivery.contactPhone}{' '}
                      <span className="text-sm font-semibold text-slate-600">
                        ({delivery.contactName})
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 mb-4">
                      Tư vấn cấu hình thiết bị, bản quyền phần mềm và khảo sát lắp đặt tận nơi.
                    </p>
                    <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
                      <a
                        href={`tel:${delivery.contactPhoneRaw}`}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#cc0000] hover:bg-red-700 text-white text-sm font-bold transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        Gọi ngay {delivery.contactPhone}
                      </a>
                      <a
                        href={delivery.zaloLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0068FF] hover:bg-blue-600 text-white text-sm font-bold transition-colors"
                      >
                        <ZaloIcon variant="text-only" className="w-5 h-5" />
                        Chat Zalo tư vấn
                      </a>
                    </div>
                  </div>
                </div>

                {/* Highlights Strip */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6 pt-6 border-t border-slate-200/80">
                  {delivery.highlights.map((h, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200"
                    >
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {h.label}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#0f3b7d] mt-1">
                        {h.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Photo Gallery Grid */}
              <div className="p-5 sm:p-8">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Camera className="w-4 h-4 text-[#0f3b7d]" />
                    Thư viện hình ảnh bàn giao & lắp đặt thực tế
                  </h4>
                  <span className="text-xs text-slate-500 hidden sm:inline">
                    Nhấn vào ảnh để xem phóng to
                  </span>
                </div>

                {/* Row 1: Featured Landscape (+ side landscape shots when present) */}
                {hasSideLandscape ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 mb-3 sm:mb-4">
                    {heroPhoto && (
                      <button
                        type="button"
                        onClick={() => openLightbox(delivery.photos, 0, delivery.title)}
                        className="lg:col-span-8 group relative rounded-2xl overflow-hidden bg-slate-200 aspect-[4/3] lg:aspect-auto lg:min-h-[360px] text-left focus:outline-none focus:ring-2 focus:ring-[#0f3b7d]"
                      >
                        <img
                          src={heroPhoto.src}
                          alt={heroPhoto.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                        <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-950/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <ZoomIn className="w-4 h-4" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-white">
                          <div className="text-sm sm:text-base font-bold leading-snug">
                            {heroPhoto.title}
                          </div>
                          <p className="text-xs text-slate-200 mt-1 line-clamp-2">
                            {heroPhoto.caption}
                          </p>
                        </div>
                      </button>
                    )}

                    <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
                      {landscapeSidePhotos.map((photo) => {
                        const realIndex = delivery.photos.indexOf(photo);
                        return (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={() => openLightbox(delivery.photos, realIndex, delivery.title)}
                            className="group relative rounded-2xl overflow-hidden bg-slate-200 aspect-[4/3] lg:aspect-[16/10] text-left focus:outline-none focus:ring-2 focus:ring-[#0f3b7d]"
                          >
                            <img
                              src={photo.src}
                              alt={photo.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                            <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-950/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <ZoomIn className="w-3.5 h-3.5" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                              <div className="text-xs sm:text-sm font-bold leading-snug line-clamp-1">
                                {photo.title}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  heroPhoto && (
                    <div className={detailPhotos.length > 0 ? 'mb-3 sm:mb-4' : 'max-w-4xl mx-auto'}>
                      <button
                        type="button"
                        onClick={() => openLightbox(delivery.photos, 0, delivery.title)}
                        className={`w-full group relative rounded-2xl overflow-hidden bg-slate-200 ${
                          detailPhotos.length > 0
                            ? 'aspect-[4/3] sm:aspect-[16/9] max-h-[520px]'
                            : 'aspect-[4/3]'
                        } text-left focus:outline-none focus:ring-2 focus:ring-[#0f3b7d]`}
                      >
                        <img
                          src={heroPhoto.src}
                          alt={heroPhoto.title}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                        <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-950/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <ZoomIn className="w-4 h-4" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
                          <div className="text-sm sm:text-lg font-bold leading-snug">
                            {heroPhoto.title}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-3xl">
                            {heroPhoto.caption}
                          </p>
                        </div>
                      </button>
                    </div>
                  )
                )}

                {/* Row 2: Portrait Transport, Staging & Installation Photos */}
                {detailPhotos.length > 0 && (
                  <div className={`grid ${detailGridCols} gap-3 sm:gap-4`}>
                    {detailPhotos.map((photo) => {
                      const realIndex = delivery.photos.indexOf(photo);
                      return (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => openLightbox(delivery.photos, realIndex, delivery.title)}
                          className={`group relative rounded-2xl overflow-hidden ${
                            photo.fit === 'contain' ? 'bg-white border border-slate-200' : 'bg-slate-200'
                          } aspect-[3/4] text-left focus:outline-none focus:ring-2 focus:ring-[#0f3b7d]`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.title}
                            className={`w-full h-full ${
                              photo.fit === 'contain' ? 'object-contain p-2' : 'object-cover'
                            } transition-transform duration-500 group-hover:scale-105`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" />
                          <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-950/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <ZoomIn className="w-3.5 h-3.5" />
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                            <div className="text-xs sm:text-sm font-bold leading-snug">
                              {photo.title}
                            </div>
                            <p className="text-[11px] text-slate-200 mt-0.5 line-clamp-2 hidden sm:block">
                              {photo.caption}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Case Studies Spotlight */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                Case Study Triển Khai Tiêu Biểu
              </h3>
              <p className="text-xs text-slate-500">
                Hình ảnh thực tế và kết quả đo lường sau khi SCE bàn giao
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex gap-1.5 p-1 bg-slate-100 rounded-xl">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filterType === 'all' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Tất cả
              </button>
              <button
                onClick={() => setFilterType('Đại học')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filterType === 'Đại học' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Đại học
              </button>
              <button
                onClick={() => setFilterType('THCS')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filterType === 'THCS' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                THCS
              </button>
              <button
                onClick={() => setFilterType('Tiểu học')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filterType === 'Tiểu học' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Tiểu học
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCases.map((cs) => (
              <div
                key={cs.id}
                className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-blue-100 text-blue-800 border border-blue-200">
                      {cs.tag}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {cs.location}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 mb-1">
                    {cs.schoolName}
                  </h4>
                  <div className="text-xs font-semibold text-blue-700 mb-3">
                    {cs.projectType}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {cs.description}
                  </p>

                  {/* Metrics cards */}
                  <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-white border border-slate-200 mb-4">
                    {cs.metrics.map((m, idx) => (
                      <div key={idx} className="text-center p-1.5">
                        <div className="text-xs font-black text-blue-700">{m.value}</div>
                        <div className="text-[10px] text-slate-500 leading-tight mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {cs.quote && (
                    <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200 text-xs italic text-blue-900 mb-2">
                      "{cs.quote}"
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Đã nghiệm thu hoàn tất
                  </span>
                  <button
                    onClick={onOpenBooking}
                    className="text-blue-600 font-bold hover:text-blue-800 flex items-center gap-1"
                  >
                    Khảo sát tương tự <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 15+ Client Schools Badges Matrix */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              Danh Sách Các Trường Học & Đối Tác Đã Triển Khai
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Các trường học tin tưởng và lựa chọn thiết bị & dịch vụ của SCE
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {CLIENT_SCHOOLS.map((school, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:bg-white hover:shadow-md transition-all flex flex-col items-center justify-center text-center group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center mb-2 font-black text-xs group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-slate-900 line-clamp-2">
                  {school.name}
                </div>
                <div className="text-[10px] text-slate-500 line-clamp-1 mt-1">
                  {school.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Partners & Ecosystem */}
        <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200">
          <div className="flex items-center gap-2 mb-6 justify-center">
            <Handshake className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-bold text-slate-900">
              Đối Tác & Hệ Sinh Thái Công Nghệ Giáo Dục
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {PARTNERS.map((partner, pIdx) => (
              <div
                key={pIdx}
                className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between hover:shadow-md hover:border-blue-300 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                      Đối tác {partner.category}
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-slate-900 mb-1">
                    {partner.name}
                  </div>
                  <div className="text-xs text-slate-500 leading-relaxed">
                    {partner.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Real Delivery Photos */}
      {lightboxState && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxState.projectTitle}
          onClick={() => setLightboxState(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between px-4 sm:px-6 py-4 text-white border-b border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 pr-4">
              <div className="text-xs text-slate-400 font-medium truncate">
                {lightboxState.projectTitle}
              </div>
              <div className="text-sm sm:text-base font-bold truncate">
                {lightboxState.photos[lightboxState.index].title}
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono text-slate-300 px-2.5 py-1 rounded-full bg-white/10">
                {lightboxState.index + 1} / {lightboxState.photos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Image Area */}
          <div
            className="flex-1 relative flex items-center justify-center p-4 sm:p-6 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxState((prev) =>
                  prev
                    ? {
                        ...prev,
                        index: (prev.index - 1 + prev.photos.length) % prev.photos.length
                      }
                    : null
                )
              }
              className="absolute left-3 sm:left-6 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={lightboxState.photos[lightboxState.index].src}
              alt={lightboxState.photos[lightboxState.index].title}
              className="max-h-full max-w-full object-contain rounded-xl shadow-2xl"
            />

            <button
              type="button"
              onClick={() =>
                setLightboxState((prev) =>
                  prev
                    ? { ...prev, index: (prev.index + 1) % prev.photos.length }
                    : null
                )
              }
              className="absolute right-3 sm:right-6 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              aria-label="Ảnh tiếp theo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Caption & Thumbnails */}
          <div
            className="px-4 sm:px-6 pb-4 pt-2 border-t border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs sm:text-sm text-slate-200 text-center max-w-3xl mx-auto mb-3">
              {lightboxState.photos[lightboxState.index].caption}
            </p>
            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1">
              {lightboxState.photos.map((thumb, idx) => (
                <button
                  key={thumb.src}
                  type="button"
                  onClick={() =>
                    setLightboxState((prev) => (prev ? { ...prev, index: idx } : null))
                  }
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    idx === lightboxState.index
                      ? 'border-sky-400 scale-105 opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt={thumb.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
