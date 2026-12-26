import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { ShieldCheck, Building, CheckCircle2, Award } from 'lucide-react';

export const LegalSection: React.FC = () => {
  return (
    <section id="legal" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Hồ Sơ Năng Lực & Pháp Lý Doanh Nghiệp
          </h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {COMPANY_INFO.name} hoạt động dựa trên sự minh bạch, uy tín và năng lực thực thi chuyên nghiệp trong lĩnh vực công nghệ giáo dục.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header Card */}
          <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-sky-300 text-xs font-bold uppercase border border-blue-400/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              Pháp Lý Minh Bạch • Giấy ĐKKD {COMPANY_INFO.taxId}
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {COMPANY_INFO.name}
            </h3>
            
            <p className="text-sm md:text-base text-slate-300 italic">
              "{COMPANY_INFO.missionStatement}"
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-700/80 text-sm">
              <div>
                <span className="text-slate-400 block text-xs uppercase mb-1">Mã số thuế</span>
                <span className="font-mono font-bold text-sky-300">{COMPANY_INFO.taxId}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs uppercase mb-1">Đại diện pháp luật</span>
                <span className="font-bold text-white">{COMPANY_INFO.director}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs uppercase mb-1">Hotline PKD</span>
                <span className="font-bold text-amber-300">{COMPANY_INFO.hotline}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs uppercase mb-1">Email liên hệ</span>
                <span className="font-bold text-white truncate block">{COMPANY_INFO.email}</span>
              </div>
            </div>
          </div>

          {/* Legal Business Certificate Section */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Building className="w-6 h-6 text-blue-600" />
              Thông Tin Đăng Ký Kinh Doanh
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div>
                  <span className="text-slate-500 block mb-0.5">Tên công ty tiếng Việt:</span>
                  <span className="font-bold text-slate-900">{COMPANY_INFO.name}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">Tên công ty tiếng nước ngoài:</span>
                  <span className="font-bold text-slate-900">{COMPANY_INFO.internationalName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">Tên viết tắt:</span>
                  <span className="font-bold text-blue-700">SCE TRADING AND PRODUCTION CO.,LTD</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">Vốn điều lệ:</span>
                  <span className="font-bold text-slate-900">3.000.000.000 VNĐ (Ba tỷ đồng)</span>
                </div>
              </div>
              
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div>
                  <span className="text-slate-500 block mb-0.5">Người đại diện theo pháp luật:</span>
                  <span className="font-bold text-slate-900">Ông {COMPANY_INFO.director} - Giám đốc</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">Ngày cấp lần đầu:</span>
                  <span className="font-medium text-slate-800">{COMPANY_INFO.foundedDate}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">Địa chỉ trụ sở chính:</span>
                  <span className="font-medium text-slate-800">{COMPANY_INFO.registeredAddress}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">Địa chỉ văn phòng giao dịch:</span>
                  <span className="font-medium text-slate-800">{COMPANY_INFO.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sứ mệnh & Thông điệp gửi Hiệu trưởng */}
          <div className="p-6 md:p-8 rounded-2xl bg-blue-50 border border-blue-200 space-y-4">
            <h4 className="text-lg font-bold text-blue-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-700" />
              Thông Điệp Gửi Hiệu Trưởng & Quản Lý Trường Học
            </h4>
            <p className="text-base text-blue-950 font-medium italic leading-relaxed">
              "{COMPANY_INFO.principalMessage}"
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              Chúng tôi hiểu rằng an toàn tính mạng của học sinh và tài sản công là trên hết. Mọi sản phẩm tủ sạc và quy trình thi công phòng máy của SCE đều được thiết kế tỉ mỉ, có cầu dao chống giật RCBO 30mA, hệ thống ngắt sạc thông minh chống chai pin và dây cáp âm bàn gọn gàng.
            </p>
          </div>

          {/* Core Business Competencies */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              Danh Mục Năng Lực Cung Cấp & Sản Xuất
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block mb-1">Sản xuất Tủ sạc Smart-Charge SCE</strong> 
                  <span className="text-slate-600">Tủ sạc chống sốc điện, timer tự ngắt thông minh cho 30-40 Laptop/Tablet.</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block mb-1">Nâng cấp & Tối ưu phòng máy tính</strong> 
                  <span className="text-slate-600">Thay SSD, nâng RAM, tối ưu Windows, giảm thời gian boot từ 10p xuống &lt;30s.</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block mb-1">Phân phối phần mềm Microsoft</strong> 
                  <span className="text-slate-600">Windows 11 Pro OEM/FPP, Microsoft 365 Business, Office Pro Plus 2021.</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block mb-1">Dịch vụ bảo trì CNTT trọn gói</strong> 
                  <span className="text-slate-600">Vệ sinh công nghiệp, tra keo tản nhiệt MX-4, rà soát an toàn điện & mạng LAN.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
