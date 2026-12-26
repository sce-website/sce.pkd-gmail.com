import React from "react";
import { SMART_CABINETS } from "../data/companyData";
import { BatteryCharging, ArrowRight, ShieldCheck, Zap } from "lucide-react";

interface SmartCabinetsCatalogProps {
  onOpenBooking: () => void;
}

export const SmartCabinetsCatalog: React.FC<SmartCabinetsCatalogProps> = ({
  onOpenBooking,
}) => {
  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-emerald-100/50 text-emerald-800 text-[11px] font-bold uppercase tracking-widest mb-3">
              <BatteryCharging className="w-3.5 h-3.5" />
              Tủ sạc đa năng
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f3b7d] tracking-tight">
              Tủ Sạc Thông Minh Smart-Charge
            </h2>
            <p className="text-slate-700 text-[15px] mt-3 leading-relaxed">
              Giải pháp lưu trữ và sạc an toàn, bảo vệ chống cháy nổ và tăng tuổi thọ pin. Thiết kế chuyên dụng bảo vệ tài sản công cho trường học và doanh nghiệp.
            </p>
          </div>
          <button
            onClick={onOpenBooking}
            className="shrink-0 px-6 py-3 rounded bg-[#cc0000] hover:bg-[#aa0000] text-white text-sm font-bold shadow transition-colors flex items-center gap-2"
          >
            Nhận báo giá dự án
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Structured Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SMART_CABINETS.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-lg p-6 md:p-8 border-2 border-slate-100 hover:border-emerald-500/30 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
            >
              {/* Product Image */}
              {item.image && (
                <div className="relative w-full h-80 sm:h-96 mb-5 rounded-md overflow-hidden bg-slate-50 border border-slate-200/80 flex items-center justify-center group/img">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 bg-slate-900/75 text-white text-[11px] font-semibold rounded backdrop-blur-sm pointer-events-none shadow-sm">
                    Hình ảnh thực tế xưởng sản xuất SCE
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-sm bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-wider border border-emerald-200">
                    Sức chứa: {item.capacity}
                  </span>
                  {item.badge && (
                    <span className="px-2.5 py-1 rounded-sm bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200">
                      {item.badge}
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 group-hover:text-emerald-700 transition-colors">
                {item.name}
              </h3>
              
              <p className="text-sm text-slate-600 mb-6 font-medium">
                Vật liệu: {item.material}
              </p>

              {/* Specs Box */}
              <div className="mt-auto bg-slate-50 border border-slate-200 rounded p-5 space-y-4">
                
                {/* Kích thước */}
                <div className="flex items-start gap-3 border-b border-slate-200 pb-3">
                  <ShieldCheck className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Kích thước & Thiết kế</div>
                    <div className="text-sm font-semibold text-slate-800">{item.dimensions}</div>
                  </div>
                </div>

                {/* An toàn điện */}
                <div className="flex items-start gap-3 border-b border-slate-200 pb-3">
                  <Zap className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Hệ thống An toàn điện</div>
                    <ul className="text-sm text-slate-700 space-y-1 list-disc list-inside">
                      {item.electricalSafety.map((safety, idx) => (
                         <li key={idx}>{safety}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tính năng */}
                <div className="flex items-start gap-3">
                  <BatteryCharging className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Bảo vệ Pin & Tính năng nổi bật</div>
                    <div className="text-sm font-semibold text-emerald-700 mb-2">{item.batteryProtection}</div>
                    <ul className="text-sm text-slate-700 space-y-1 list-disc list-inside">
                      {item.features.map((feature, idx) => (
                         <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
