import {
  SoftwareProduct,
  HardwareProduct,
  SmartCabinetModel,
  UpgradePackage,
  MaintenanceService,
  CaseStudy,
  FeaturedDelivery,
  Partner
} from '../types';
import { PRODUCT_IMAGES } from './productImages';

export const COMPANY_INFO = {
  name: 'CÔNG TY TNHH SẢN XUẤT VÀ THƯƠNG MẠI SCE',
  internationalName: 'SCE TRADING AND PRODUCTION COMPANY LIMITED',
  shortName: 'SCE (Smart Company Education)',
  taxId: '0318877762',
  charterCapital: '3.000.000.000 VNĐ (Ba tỷ đồng)',
  foundedDate: '21/03/2025 (Thay đổi lần 1: 28/01/2026)',
  director: 'VÕ TẤN DUY',
  hotline: '0946 260 370',
  zalo: '0946 260 370',
  zaloLink: 'https://zalo.me/0946260370',
  email: 'sce.pkd@gmail.com',
  website: 'smartcompanyedu.com',
  address: '47 đường 22, Phường Bình Hưng Hoà, TP. Hồ Chí Minh, Việt Nam',
  registeredAddress: '47 đường 22, Phường Bình Hưng Hòa, TP. Hồ Chí Minh, Việt Nam',
  slogan: 'KẾ THỪA HẠ TẦNG - NÂNG TẦM GIÁO DỤC',
  missionStatement: 'Chúng tôi không chỉ cung cấp thiết bị. Chúng tôi đồng hành cùng nhà trường xây dựng môi trường học tập an toàn và hiện đại.',
  principalMessage: 'Ngân sách nhà trường là hữu hạn. Nhưng sự an toàn và cơ hội tiếp cận công nghệ của học sinh là vô hạn.',
  brandMeaning: {
    s: { letter: 'S', word: 'Smart', desc: 'Giải pháp hạ tầng công nghệ thông minh, tích hợp quản lý tự động và tiết kiệm điện.' },
    c: { letter: 'C', word: 'Company', desc: 'Đơn vị sản xuất & thương mại uy tín, tập trung chuyên sâu vào môi trường giáo dục & doanh nghiệp.' },
    e: { letter: 'E', word: 'Education', desc: 'Thiết kế kỹ thuật chuyên biệt, chuẩn sư phạm, an toàn tối đa cho học sinh và giáo viên.' }
  },
  stats: [
    { label: 'Đối tác & Khách hàng', value: '15+', icon: 'Building2' },
    { label: 'Máy tính đồng bộ phân phối', value: '1000+', icon: 'Monitor' },
    { label: 'License Phần mềm triển khai', value: '500+', icon: 'Key' },
    { label: 'Đối tác hãng công nghệ', value: '5+', icon: 'Handshake' },
  ],
  pillars: [
    {
      number: '01',
      title: 'SAFETY FIRST (AN TOÀN)',
      desc: 'An toàn điện, chống sốc, tự ngắt thông minh và bảo vệ tài sản công của trường học là ưu tiên số 1.'
    },
    {
      number: '02',
      title: 'EFFICIENCY (TIẾT KIỆM)',
      desc: 'Tối ưu chi phí đầu tư, nâng cấp tận dụng máy cũ giúp tiết kiệm hàng trăm triệu đồng cho ngân sách.'
    },
    {
      number: '03',
      title: 'EDUCATION FOCUS (HIỆU QUẢ)',
      desc: 'Thiết kế chuyên biệt cho môi trường sư phạm, đội ngũ kỹ thuật am hiểu văn hóa trường học.'
    }
  ],
  commitments: [
    { number: 1, title: 'An toàn hệ thống', desc: 'Hệ thống điện & thiết bị được kiểm định, đảm bảo tiêu chuẩn chống cháy nổ trong trường học.' },
    { number: 2, title: 'Minh bạch chi phí', desc: 'Khảo sát tận nơi miễn phí, báo giá chi tiết từng hạng mục, không phát sinh chi phí phụ.' },
    { number: 3, title: 'Hỗ trợ kỹ thuật dài hạn', desc: 'Đội ngũ kỹ sư CNTT trực tiếp hỗ trợ, xử lý sự cố trong vòng 2 - 4 giờ làm việc.' },
    { number: 4, title: 'Bảo trì định kỳ', desc: 'Chế độ bảo dưỡng, vệ sinh công nghiệp và kiểm tra tải định kỳ mỗi học kỳ.' }
  ],
  workflowSteps: [
    { step: 1, title: 'Khảo sát (Miễn phí)', desc: 'Kỹ sư SCE đến tận trường kiểm tra thực trạng phòng máy, hạ tầng điện, số lượng máy.' },
    { step: 2, title: 'Thiết kế giải pháp', desc: 'Lên phương án nâng cấp tối ưu, tính toán bài toán tiết kiệm chi phí trình Ban Giám Hiệu.' },
    { step: 3, title: 'Ký hợp đồng', desc: 'Thống nhất phương án, cam kết chất lượng linh kiện, thời gian bàn giao và bảo hành.' },
    { step: 4, title: 'Thi công chuyên nghiệp', desc: 'Triển khai thay thế linh kiện, vệ sinh công nghiệp, luồn gọn dây điện theo chuẩn an toàn.' },
    { step: 5, title: 'Nghiệm thu & Bàn giao', desc: 'Test tốc độ khởi động (<30s), kiểm tra phần mềm dạy học, hướng dẫn vận hành cho giáo viên.' },
    { step: 6, title: 'Bảo trì định kỳ', desc: 'Đồng hành xuyên suốt năm học, kiểm tra định kỳ và hỗ trợ xử lý sự cố phát sinh.' }
  ]
};

export const SOFTWARE_PRODUCTS: SoftwareProduct[] = [
  {
    id: 'm365-family',
    name: 'Microsoft 365 Family',
    category: 'software',
    subCategory: 'office365',
    unit: 'Tài khoản',
    duration: '12 tháng',
    summary: 'Gói cá nhân & gia đình cao cấp với 6 tài khoản riêng biệt, 6TB Cloud và đầy đủ ứng dụng Office tích hợp AI Copilot.',
    badge: 'Tiết kiệm nhất cho cá nhân/GV',
    features: [
      'Tối đa 6 tài khoản riêng biệt (1 tài khoản chính và 5 tài khoản phụ)',
      'Mỗi người dùng đăng nhập đồng thời trên 5 thiết bị (PC, Mac, iPad, iPhone, Android)',
      '1 TB lưu trữ OneDrive riêng biệt cho mỗi thành viên (tổng cộng 6 TB)',
      'Dữ liệu hoàn toàn riêng tư giữa các thành viên',
      'Đầy đủ bộ ứng dụng Word, Excel, PowerPoint, Outlook, OneNote cập nhật liên tục',
      'Tích hợp AI Copilot thông minh soạn thảo văn bản và phân tích số liệu'
    ],
    targetAudience: 'Cá nhân & Gia đình',
    pros: ['Chi phí tiết kiệm, tối ưu cho cá nhân và gia đình', 'Dung lượng cloud 1TB/người', 'Hỗ trợ đa nền tảng PC/Mac/Mobile'],
    consOrNotes: 'Lưu ý: Đối với Trường học / Doanh nghiệp không dùng bản này được vì sai mục đích sử dụng bản quyền. Không dùng email đuôi EDU để tạo.',
    popular: false,
    image: PRODUCT_IMAGES['m365-family']
  },
  {
    id: 'm365-business-standard',
    name: 'Microsoft 365 Business Standard',
    category: 'software',
    subCategory: 'office365',
    unit: 'Máy / User',
    duration: '12 tháng',
    summary: 'Giải pháp toàn diện cho Doanh nghiệp & Quản lý Giáo dục: Email doanh nghiệp tên miền riêng, họp MS Teams, 1TB OneDrive và trọn bộ Office.',
    badge: 'Chuẩn Doanh Nghiệp & Quản Lý',
    features: [
      'Ứng dụng Office đầy đủ cài đặt máy tính (PC/Mac) & Web: Word, Excel, PowerPoint, Outlook, OneNote',
      'Access và Publisher chuyên sâu cho máy tính Windows',
      'Email doanh nghiệp 50 GB theo tên miền tùy chỉnh (ten_ban@ten_doanh_nghiep.com)',
      '1 TB OneDrive Cloud bảo mật cấp doanh nghiệp cho mỗi người dùng',
      'Microsoft Teams: Chat, gọi thoại, họp video trực tuyến & tổ chức Webinar hội thảo',
      'Ứng dụng hiện đại bổ sung: Microsoft Loop, Clipchamp, Bookings, Planner và Forms',
      'Hỗ trợ cài đặt trên tối đa 5 máy tính (PC/Mac), 5 máy tính bảng và 5 điện thoại'
    ],
    targetAudience: 'Doanh nghiệp',
    pros: [
      'Có Email doanh nghiệp tên miền riêng 50GB',
      'Có công cụ hội thảo trực tuyến MS Teams & đặt lịch Bookings',
      'Cài đặt đầy đủ trên 5 máy tính/User'
    ],
    consOrNotes: 'Thích hợp cho Ban giám hiệu, Phòng ban văn phòng, Doanh nghiệp và Tổ chức giáo dục.',
    popular: true,
    image: PRODUCT_IMAGES['m365-business-standard']
  },
  {
    id: 'office-pro-plus-2021',
    name: 'Microsoft Office Professional Plus 2021',
    category: 'software',
    subCategory: 'office',
    unit: 'Tài khoản',
    duration: 'Vĩnh viễn',
    summary: 'Bản quyền Office trọn đời không cần gia hạn hàng năm. Đầy đủ Word, Excel, PowerPoint, Outlook, Access, Publisher 2021.',
    badge: 'Bản quyền Vĩnh Viễn',
    features: [
      'Microsoft Word 2021: Soạn thảo tài liệu văn bản chuyên nghiệp',
      'Microsoft Excel 2021: Quản lý, phân tích bảng tính và biểu đồ nâng cao',
      'Microsoft PowerPoint 2021: Thiết kế bài thuyết trình trực quan, sinh động',
      'Microsoft Outlook 2021: Quản lý Email cá nhân và đơn vị thông minh',
      'Microsoft Access 2021: Xây dựng và quản trị hệ thống cơ sở dữ liệu',
      'Microsoft Publisher 2021: Thiết kế ấn phẩm truyền thông và bố cục trang',
      'Microsoft OneNote 2021: Ghi chú nhanh và lưu trữ ý tưởng số'
    ],
    targetAudience: 'Tất cả',
    systemRequirements: 'Windows 10/11, CPU 1.6 GHz trở lên (2 nhân), RAM tối thiểu 4GB (64-bit) hoặc 2GB (32-bit), Ổ cứng trống 4.0 GB.',
    pros: ['Mua 1 lần dùng vĩnh viễn', 'Không phát sinh chi phí gia hạn', 'Hoạt động offline ổn định'],
    consOrNotes: 'Gắn liền với 1 tài khoản/thiết bị cài đặt, phù hợp trang bị lâu dài cho phòng ban chuyên môn.',
    popular: true,
    image: PRODUCT_IMAGES['office-pro-plus-2021']
  },
  {
    id: 'office-home-business-2024',
    name: 'Microsoft Office Home and Business 2024 Vĩnh viễn',
    category: 'software',
    subCategory: 'office',
    unit: 'Bộ',
    duration: 'Vĩnh viễn',
    summary: 'Phần mềm bản quyền cho máy tính cá nhân, bản quyền vĩnh viễn, 01 giấy phép/01 thiết bị. Phiên bản 2024 mới nhất với các ứng dụng Office kinh điển.',
    badge: 'Phiên Bản 2024 Mới Nhất',
    features: [
      'Phần mềm bản quyền cho máy tính cá nhân (PC hoặc Mac)',
      'Số lượng giấy phép: 01 license / 01 thiết bị',
      'Thời hạn sử dụng: Vĩnh viễn, mua một lần sử dụng trọn đời',
      'Trọn bộ ứng dụng văn phòng kinh điển phiên bản 2024: Word, Excel, PowerPoint, Outlook, OneNote',
      'Được phép sử dụng cho mục đích thương mại và gia đình',
      'Tương thích hoàn hảo với Windows 11, Windows 10 và các phiên bản macOS mới nhất'
    ],
    targetAudience: 'Tất cả',
    systemRequirements: 'Windows 11 / Windows 10 hoặc 3 phiên bản macOS mới nhất. Kết nối Internet để kích hoạt ban đầu.',
    pros: [
      'Bản quyền vĩnh viễn 01 license / 01 thiết bị',
      'Hỗ trợ cả Windows và macOS',
      'Được phép sử dụng cho công việc doanh nghiệp và thương mại'
    ],
    consOrNotes: 'Thích hợp cho cá nhân, doanh nghiệp và trường học cần trang bị bản quyền Office 2024 vĩnh viễn.',
    popular: true,
    image: PRODUCT_IMAGES['office-home-business-2024']
  },
  {
    id: 'win11-pro-dsp-oem',
    name: 'Windows 11 Pro 64Bit DSP OEI DVD',
    category: 'software',
    subCategory: 'windows',
    unit: 'Bộ',
    duration: 'Vĩnh viễn',
    summary: 'Bản quyền Windows 11 Pro chính hãng dạng đĩa DVD + Tem Product Key OEM, gắn liền phần cứng máy tính lắp mới hoặc máy mua mới.',
    badge: 'OEM Tối Ưu Chi Phí',
    features: [
      'Đặc điểm: Vỏ hộp, đĩa DVD cài đặt 64-bit và tem Product Key xác thực COA',
      'Quyền lợi: Bản quyền vĩnh viễn gắn liền với phần cứng của máy tính',
      'Tính năng bảo mật cao cấp: BitLocker, Windows Sandbox, Remote Desktop, Hyper-V',
      'Phù hợp cho máy tính lắp ráp mới, trang bị phòng máy trường học, phòng tin học'
    ],
    targetAudience: 'Trường học',
    pros: ['Chi phí rất tiết kiệm cho phòng máy mới', 'Bản quyền vĩnh viễn theo máy', 'Bảo mật Windows 11 Pro tối ưu'],
    consOrNotes: 'Bản quyền OEM gắn liền với bo mạch chủ máy tính, không hỗ trợ chuyển đổi sang máy khác khi thay máy.',
    popular: false,
    image: PRODUCT_IMAGES['win11-pro-dsp-oem']
  },
  {
    id: 'win11-pro-fpp',
    name: 'Windows 11 Pro FPP (Full Packaged Product)',
    category: 'software',
    subCategory: 'windows',
    unit: 'Bộ (Box)',
    duration: 'Vĩnh viễn',
    summary: 'Bản quyền cao cấp nhất dạng Hộp Box vật lý chính hãng kèm USB cài đặt + Key bản quyền. Cho phép chuyển đổi sang máy tính khác linh hoạt.',
    badge: 'Bản Quyền Đầy Đủ (FPP)',
    features: [
      'Mã sản phẩm chính hãng (PN): HAV-00163 (Phiên bản phổ biến chính thức tại Việt Nam)',
      'Hình thức đóng gói: Hộp giấy vật lý nguyên seal, bên trong chứa USB cài đặt chính hãng và thẻ Key bản quyền',
      'Thời hạn bản quyền: Vĩnh viễn, không cần gia hạn định kỳ',
      'Khả năng tái sử dụng độc quyền: Cho phép gỡ bỏ, cài đặt lại nhiều lần và chuyển đổi sang máy tính khác khi nâng cấp phần cứng',
      'Kiến trúc hệ thống: 64-bit hiện đại, hỗ trợ nâng cấp cập nhật bảo mật Microsoft dài hạn'
    ],
    targetAudience: 'Tất cả',
    pros: [
      'Tự do chuyển bản quyền sang máy tính mới không bị mất bản quyền',
      'Có sẵn USB cài đặt chính hãng Microsoft tốc độ cao',
      'Đầy đủ hóa đơn và giấy phép FPP chuẩn kiểm toán doanh nghiệp'
    ],
    consOrNotes: 'Khoản đầu tư trọn đời dài hạn tốt nhất cho máy tính quản lý và giáo viên.',
    popular: false,
    image: PRODUCT_IMAGES['win11-pro-fpp']
  },
  {
    id: 'kaspersky-plus-1u',
    name: 'Phần mềm Diệt Virus Kaspersky Plus 1U',
    category: 'software',
    subCategory: 'antivirus',
    unit: 'Hộp / 1 thiết bị',
    duration: '12 tháng',
    summary: 'Phiên bản Kaspersky Plus - 1 thiết bị, hộp chứa key bản quyền chính hãng, ngôn ngữ Tiếng Việt, tương thích Windows, macOS, Android, iOS.',
    badge: 'Bảo mật toàn diện',
    features: [
      'Phiên bản: Kaspersky Plus - 1 thiết bị',
      'Hình thức cấp phép: Hộp chứa key bản quyền',
      'Số lượng thiết bị cài đặt: 1 thiết bị',
      'Thời hạn bản quyền: 12 tháng',
      'Ngôn ngữ: Tiếng Việt',
      'Dùng cho khách hàng: Cá nhân / Doanh nghiệp',
      'Tương thích hệ điều hành: Windows, macOS, Android, iOS'
    ],
    targetAudience: 'Tất cả',
    systemRequirements: 'Tương thích hệ điều hành Windows, macOS, Android, iOS.',
    pros: [
      'Hộp chứa key bản quyền chính hãng, ngôn ngữ Tiếng Việt dễ sử dụng',
      'Hỗ trợ đa nền tảng: Windows, macOS, Android và iOS',
      'Phù hợp cho cả khách hàng Cá nhân và Doanh nghiệp'
    ],
    consOrNotes: 'Số lượng giấy phép: 1 thiết bị, thời hạn sử dụng 12 tháng kể từ ngày kích hoạt.',
    popular: true,
    image: PRODUCT_IMAGES['kaspersky-plus-1u'],
    imageFit: 'contain'
  }
];

export const SMART_CABINETS: SmartCabinetModel[] = [
  {
    id: 'smart-charge-25',
    name: 'Tủ sạc thông minh Smart-Charge SCE 25 Khay',
    capacity: '25 Laptop / Tablet / iPad',
    dimensions: 'Cao 1150mm x Rộng 850mm x Sâu 550mm',
    material: 'Khung thép dập định hình cao cấp sơn tĩnh điện chống cháy nổ, cánh mở 2 bên',
    electricalSafety: [
      'Hệ thống Smart Timer tự động ngắt điện khi toàn bộ thiết bị đã sạc đầy',
      'Hệ thống chia pha sạc tuần tự tránh quá tải nguồn điện lưới của trường',
      'Đèn LED chiếu sáng từng khoang máy'
    ],
    features: [
      'Tăng tuổi thọ pin Laptop/Tablet thêm 40% nhờ công nghệ ngắt thông minh chống chai phồng',
      'Ổ cắm chuyên dụng chịu nhiệt và chống cháy lan',
      'Khóa an toàn bảo vệ tài sản công khỏi nguy cơ thất thoát',
      'Bánh xe công nghiệp chịu tải 250kg có khóa hãm cố định, xoay 360 độ êm ái',
      'Hệ thống quạt làm mát đối lưu khí tự động kích hoạt theo nhiệt độ bên trong tủ',
      'Dây sạc được luồn ngầm trong các rãnh kỹ thuật, xóa bỏ hoàn toàn cảnh dây điện rối rắm'
    ],
    batteryProtection: 'Ngắt tự động + Kiểm soát dòng nạp giúp tăng tuổi thọ pin thiết bị 40%',
    image: PRODUCT_IMAGES['smart-charge-25'],
    badge: 'Bán chạy nhất cho Trường học'
  },
  {
    id: 'smart-charge-40',
    name: 'Tủ sạc thông minh Smart-Charge SCE 40 Khay',
    capacity: '40 Laptop / Tablet / iPad',
    dimensions: 'Cao 1350mm x Rộng 950mm x Sâu 600mm',
    material: 'Thép mạ kẽm dập gân tăng cứng, sơn tĩnh điện sần cao cấp màu ghi/vàng kem theo chuẩn',
    electricalSafety: [
      'Timer kỹ thuật số lập trình chu kỳ sạc thông minh theo tiết học',
      'Chống sét lan truyền & chống xung điện áp đột ngột',
      'Aptomat chống giật tự động ngắt khi phát hiện dòng rò >30mA trong 0.03 giây',
      'Công tắc khẩn cấp bên ngoài tủ'
    ],
    features: [
      'Thiết kế 4 tầng chia ngăn chuyên dụng có đệm cao su chống trầy xước vỏ máy',
      'Quản lý tập trung 40 máy trong một diện tích sàn chỉ chưa đến 0.6m²',
      'Quạt thông gió kép êm ái không gây ồn trong không gian lớp học',
      'Tích hợp bánh xe trợ lực đẩy di chuyển giữa các phòng học bộ môn dễ dàng',
      'Bảo hành chính hãng 12 tháng'
    ],
    batteryProtection: 'Kiểm soát nhiệt độ khoang sạc, bảo vệ pin tuyệt đối khỏi nguy cơ cháy nổ',
    image: PRODUCT_IMAGES['smart-charge-40'],
  }
];

export const UPGRADE_PACKAGES: UpgradePackage[] = [
  {
    id: 'package-standard-lab',
    title: 'Gói Nâng Cấp Tốc Độ Chuẩn Phòng Máy (SSD + RAM)',
    targetDevice: 'Phòng máy tính 25 - 50 máy tính để bàn (Dell/HP/Lenovo) đang chạy ổ HDD cũ',
    beforeStatus: 'Thời gian khởi động từ 5 - 10 phút; hay bị đơ treo máy; mở Word/Scratch giật lag; học sinh mất 15 phút đầu giờ chỉ để mở máy.',
    afterStatus: 'Khởi động máy thần tốc < 30 giây; mở ứng dụng tức thì; chạy mượt mà Scratch, Python, Office 2021, Photoshop cơ bản; tiết kiệm 100% thời gian tiết học.',
    components: [
      'Thay thế ổ HDD cũ bằng Ổ cứng thể rắn SSD SATA III / NVMe 240GB - 512GB chính hãng',
      'Nâng cấp dung lượng RAM lên 8GB - 16GB DDR3/DDR4 tương thích tối đa bo mạch',
      'Vệ sinh công nghiệp toàn bộ máy, thay keo tản nhiệt CPU cao cấp MX-4',
      'Cài đặt hệ điều hành Windows & Office bản quyền, tinh chỉnh tắt dịch vụ thừa',
      'Thiết lập phần mềm đóng băng ổ đĩa Deep Freeze / Tool bảo vệ dữ liệu trường học'
    ],
    savingsPercent: 85,
    highlight: 'Tiết kiệm tới ~350 triệu đồng so với việc đầu tư dàn 30 máy tính mới!'
  },
  {
    id: 'package-pro-lab',
    title: 'Gói Tối Ưu Toàn Diện & Hạ Tầng Mạng Phòng Tin Học',
    targetDevice: 'Phòng máy tính cần nâng cấp đồng bộ cả máy trạm lẫn hệ thống dây điện & switch mạng',
    beforeStatus: 'Máy chậm, dây mạng lộn xộn dưới chân bàn, ổ cắm lỏng lẻo dễ tóe lửa nguy hiểm.',
    afterStatus: 'Toàn bộ dàn máy chạy tốc độ cao, hệ thống dây điện - dây mạng được luồn máng gen âm an toàn, mạng LAN gigabit thông suốt.',
    components: [
      'Gói nâng cấp SSD + RAM + Keo tản nhiệt cho từng máy tính',
      'Bấm lại đầu cáp mạng Cat6 chuẩn AMP/CommScope, kiểm tra băng thông từng nút mạng',
      'Lắp đặt lại máng nẹp dây điện chống cháy, thay thế ổ cắm công nghiệp an toàn',
      'Tối ưu hóa Server máy giáo viên quản lý lớp học (NetSupport School / Mythware)'
    ],
    savingsPercent: 78,
    highlight: 'Chuẩn hóa phòng tin học đạt tiêu chuẩn phòng học chất lượng cao của Sở GD&ĐT'
  }
];

export const HARDWARE_PRODUCTS: HardwareProduct[] = [
  {
    id: 'pc-dell-optiplex-edu',
    name: 'Máy tính đồng bộ thương hiệu Việt Nam VTB, Thánh Gióng',
    category: 'hardware',
    subCategory: 'desktop',
    brand: 'VTB, Thánh Gióng',
    specs: {
      cpu: 'Intel Core i3 / i5 thế hệ mới',
      ram: '8GB / 16GB DDR4 bus 3200MHz',
      storage: 'SSD NVMe 256GB - 512GB siêu tốc',
      display: 'Màn hình 21.5" - 24" FHD IPS chống mỏi mắt',
      gpu: 'Intel UHD Graphics',
      ports: 'USB 3.2, HDMI, DisplayPort, LAN Gigabit',
      warranty: '24 - 36 tháng chính hãng tận nơi'
    },
    highlight: 'Độ bền vượt trội 24/7, tiêu thụ điện thấp, vỏ case nhỏ gọn tiết kiệm diện tích phòng máy.',
    tags: ['Phòng Tin Học', 'Doanh Nghiệp', 'Thương Hiệu Việt'],
    imageType: 'dell-optiplex',
    image: PRODUCT_IMAGES['pc-dell-optiplex-edu'],
    images: [
      '/assets/aistudio/image_419e44f8.png',
      '/assets/aistudio/image_30156208.png'
    ],
    imageFit: 'contain'
  },
  {
    id: 'pc-msi',
    name: 'Máy tính PC thương hiệu MSI',
    category: 'hardware',
    subCategory: 'desktop',
    brand: 'MSI',
    specs: {
      cpu: 'Intel Core i3 / i5 / i7 thế hệ mới',
      ram: '8GB - 16GB DDR4 / DDR5',
      storage: 'SSD NVMe 256GB - 512GB',
      display: 'Màn hình MSI 22" FHD (1920x1080) IPS 100Hz, bảo vệ mắt TÜV Rheinland',
      gpu: 'Đồ họa tích hợp tiết kiệm điện',
      ports: 'USB Type-C, USB 3.2, HDMI, DisplayPort, LAN, khe đọc thẻ SD',
      warranty: '24 - 36 tháng chính hãng'
    },
    highlight: 'Thiết kế nhỏ gọn hiện đại, kết hợp màn hình MSI IPS 100Hz giảm ánh sáng xanh, chống nhấp nháy bảo vệ mắt khi học tập & làm việc.',
    tags: ['MSI', 'Phòng Tin Học', 'Văn Phòng'],
    imageType: 'pc-msi',
    image: PRODUCT_IMAGES['pc-msi'],
    images: [
      '/assets/aistudio/image_a49c0028.png',
      '/assets/aistudio/image_3c04f3b1.png'
    ],
    imageFit: 'contain'
  },
  {
    id: 'laptop-msi',
    name: 'Laptop MSI Chuyên Dụng Giáo Dục & Văn Phòng',
    category: 'hardware',
    subCategory: 'laptop',
    brand: 'MSI',
    specs: {
      cpu: 'Intel Core i3 / i5 / AMD Ryzen 5',
      ram: '8GB - 16GB RAM',
      storage: 'SSD 512GB',
      display: '14" - 15.6" FHD IPS chống chói',
      gpu: 'Đồ họa tích hợp tiết kiệm pin',
      warranty: '24 tháng'
    },
    highlight: 'Thiết kế mỏng nhẹ hiện đại, hiệu năng ổn định cho giảng dạy & văn phòng, kết nối đầy đủ cổng ngoại vi.',
    tags: ['MSI', 'Giáo Viên', 'Văn Phòng'],
    imageType: 'laptop-msi',
    image: PRODUCT_IMAGES['laptop-msi'],
    images: [
      '/assets/aistudio/image_c862084b.png',
      '/assets/aistudio/image_75ea7393.png',
      '/assets/aistudio/image_dae6eef3.png'
    ],
    imageFit: 'contain'
  },
  {
    id: 'tablet-hmay-tab-11-fe',
    name: 'Máy tính bảng HMAY Tab 11 FE',
    category: 'hardware',
    subCategory: 'tablet',
    brand: 'HMAY',
    specs: {
      ram: '8GB',
      storage: '128GB',
      display: '10.95 inch',
      warranty: '12 tháng'
    },
    highlight: 'Thiết kế mỏng nhẹ hiện đại, màn hình lớn 10.95 inch sắc nét, cấu hình RAM 8GB / ROM 128GB đáp ứng tốt nhu cầu học tập và giảng dạy.',
    tags: ['HMAY', 'Máy Tính Bảng', 'Giáo Dục'],
    imageType: 'tablet-hmay',
    image: PRODUCT_IMAGES['tablet-hmay-tab-11-fe'],
    imageFit: 'contain'
  },
  {
    id: 'ssd-upgrade-ram',
    name: 'Linh Kiện Nâng Cấp Chính Hãng',
    category: 'hardware',
    subCategory: 'component',
    brand: 'Kingston, Crucial, Samsung, Kingmax',
    specs: {
      storage: 'SSD 2.5" SATA III 240GB/480GB & M.2 NVMe',
      ram: 'RAM DDR3/DDR4 4GB/8GB/16GB',
      warranty: '36 tháng 1 đổi 1'
    },
    highlight: 'Linh kiện chính hãng 100%, bảo hành đổi mới ngay lập tức, tương thích 100% mainboard cũ.',
    tags: ['Nâng Cấp', 'Chính Hãng', 'Bảo Hành 36T'],
    imageType: 'components',
    image: PRODUCT_IMAGES['ssd-upgrade-ram']
  }
];

export const MAINTENANCE_SERVICES: MaintenanceService[] = [
  {
    id: 'service-cleaning',
    title: 'Vệ sinh công nghiệp phòng máy tính',
    stepNumber: 1,
    description: 'Thổi bụi toàn bộ quạt tản nhiệt, bo mạch chủ, bộ nguồn, lau chùi khe RAM và màn hình chuyên dụng.',
    details: [
      'Dùng máy thổi áp lực chuyên dụng làm sạch bụi bám lâu năm',
      'Lau sạch từng cánh quạt CPU, quạt nguồn và lưới tản nhiệt',
      'Vệ sinh chân cắm RAM, khe PCIe tránh tiếp xúc kém gây dump màn hình xanh',
      'Lau chùi khử khuẩn bề mặt bàn phím, chuột và màn hình lớp học'
    ],
    frequency: 'Mỗi 6 tháng / Lần',
    iconName: 'Sparkles'
  },
  {
    id: 'service-thermal',
    title: 'Thay keo tản nhiệt CPU cao cấp',
    stepNumber: 2,
    description: 'Làm sạch keo cũ bị khô cứng và tra keo dẫn nhiệt cao cấp Arctic MX-4 / Thermal Grizzly giúp hạ nhiệt 10-15°C.',
    details: [
      'Tẩy sạch keo tản nhiệt cũ bị khô chai trên mặt lưng CPU và đế đồng tản nhiệt',
      'Tra keo tản nhiệt công nghiệp chính hãng độ dẫn nhiệt cao',
      'Lắp đặt lại khóa chân tản nhiệt cân bằng áp lực tiếp xúc',
      'Giúp máy chạy êm, không bị sập nguồn do quá nhiệt trong mùa hè oi bức'
    ],
    frequency: 'Định kỳ hàng năm',
    iconName: 'Flame'
  },
  {
    id: 'service-electrical-lan',
    title: 'Kiểm tra an toàn hệ thống điện & Mạng nội bộ',
    stepNumber: 3,
    description: 'Rà soát toàn bộ đường dây điện, ổ cắm, tủ điện phòng máy và đường truyền cáp mạng LAN.',
    details: [
      'Đo điện áp, kiểm tra nguy cơ chập cháy tại các mối nối và ổ cắm lỏng lẻo',
      'Kiểm tra độ nhạy của cầu dao chống giật ELCB bảo vệ học sinh',
      'Bấm lại các đầu cáp mạng bị gãy lẫy, chập chờn tín hiệu',
      'Kiểm tra và cấu hình tối ưu Switch chia mạng, cân bằng tải Internet'
    ],
    frequency: 'Trước mỗi năm học mới',
    iconName: 'ShieldAlert'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-dh-su-pham',
    schoolName: 'Trường Đại Học Sư Phạm TP.HCM (HCMUE)',
    schoolType: 'Đại học',
    location: 'Quận 5, TP. Hồ Chí Minh',
    projectType: 'Nâng cấp máy tính cũ',
    description: 'Nâng cấp 129 máy tính cũ.',
    metrics: [
      { label: 'Số lượng thiết bị', value: '129 máy' },
      { label: 'Cấp phép phần mềm', value: '150+ user' },
      { label: 'Độ ổn định hệ thống', value: '100% bảo hành tận nơi' }
    ],
    quote: 'Giải pháp của SCE giúp Trung tâm tối ưu hóa chi phí cực lớn, đảm bảo tính bản quyền và chất lượng phòng máy ổn định cho sinh viên.',
    tag: 'Đại Học Tiêu Biểu'
  },
  {
    id: 'case-thcs-ly-thanh-tong',
    schoolName: 'Trường THCS Lý Thánh Tông',
    schoolType: 'THCS',
    location: 'Quận 8, TP. Hồ Chí Minh',
    projectType: 'Nâng cấp máy tính cũ',
    description: 'Nâng cấp 65 máy tính cũ.',
    metrics: [
      { label: 'Thời gian triển khai', value: 'Trong vòng 48h' },
      { label: 'Thiết bị nâng cấp', value: '65 máy' },
      { label: 'Bảo hành chính hãng', value: '36 tháng' }
    ],
    tag: 'THCS Tiêu Biểu'
  },
  {
    id: 'case-tieu-hoc-pham-van-chinh',
    schoolName: 'Trường Tiểu Học Nguyễn Văn Banh',
    schoolType: 'Tiểu học',
    location: 'TP. Hồ Chí Minh',
    projectType: 'Tủ sạc đa năng',
    description: 'Sản phẩm tủ sạc đa năng phục vụ cho nhà trường, an toàn phòng chống cháy nổ và bảo vệ thiết bị công.',
    metrics: [
      { label: 'Tiêu chuẩn', value: 'Chuẩn an toàn điện' },
      { label: 'Sản phẩm', value: 'Tủ sạc đa năng' },
      { label: 'Bảo vệ pin', value: 'Tự động ngắt' }
    ],
    tag: 'Tiểu Học Tiêu Biểu'
  },
  {
    id: 'case-thcs-hong-bang',
    schoolName: 'Trường THCS Nguyễn Văn Tố',
    schoolType: 'THCS',
    location: 'Quận 10, TP. Hồ Chí Minh',
    projectType: 'Cài đặt phần mềm Windows + Office 365',
    description: 'Cài đặt phần mềm Windows + Office 365.',
    metrics: [
      { label: 'Phần mềm', value: 'Windows + Office 365' },
      { label: 'Tỉ lệ sẵn sàng', value: '100% bản quyền' }
    ],
    tag: 'THCS Tiêu Biểu'
  }
];

export const FEATURED_DELIVERIES: FeaturedDelivery[] = [
  {
    id: 'delivery-hcm-dong-nai-software',
    badge: 'Bàn giao thực tế',
    title: 'Cài đặt phần mềm bản quyền Windows và Office cho Trường học tại TP.HCM và Đồng Nai',
    companyName: 'Công ty TNHH SX&TM SCE',
    location: 'TP. Hồ Chí Minh & Đồng Nai',
    summary:
      'Triển khai cung cấp, cài đặt và kích hoạt bản quyền phần mềm Windows 11 Pro và Microsoft Office chính hãng tận nơi hoàn thiện cho hệ thống trường học tại TP.HCM và Đồng Nai (điểm trường Trường Tiểu học Xuân Tâm 1).',
    scope: [
      'Cung cấp & kích hoạt bản quyền Windows 11 Pro chính hãng (nguyên hộp, nguyên seal)',
      'Cung cấp & cài đặt Microsoft Office bản quyền đồng bộ cho nhà trường',
      'Kiểm tra xác thực bản quyền trực tiếp từng máy và bàn giao hoàn thiện tận nơi'
    ],
    highlights: [
      { label: 'Phần mềm bản quyền', value: 'Windows 11 Pro • Microsoft Office' },
      { label: 'Khu vực triển khai', value: 'Trường học tại TP.HCM & Đồng Nai' },
      { label: 'Dịch vụ triển khai', value: 'Lắp đặt tận nơi hoàn thiện' }
    ],
    contactName: 'Duy',
    contactPhone: '0946 260 370',
    contactPhoneRaw: '0946260370',
    zaloLink: 'https://zalo.me/0946260370',
    photos: [
      {
        src: '/assets/aistudio/image_3bc5f65d.png',
        title: 'Điểm trường Trường Tiểu học Xuân Tâm 1, Đồng Nai',
        caption:
          'Triển khai cài đặt phần mềm bản quyền tận nơi tại Trường Tiểu học Xuân Tâm 1, xã Xuân Hòa, tỉnh Đồng Nai.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_3c1951f7.png',
        title: 'Hộp bản quyền Microsoft Windows 11 Pro chính hãng',
        caption:
          'Bộ phần mềm bản quyền Windows 11 Pro nguyên seal được chuẩn bị đầy đủ để cài đặt và kích hoạt cho các trường học.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_7088ab22.png',
        title: 'Kiểm tra & xác thực trạng thái bản quyền Windows',
        caption:
          'Kỹ thuật viên SCE kiểm tra trực tiếp bằng lệnh hệ thống (slmgr /dlv) xác nhận trạng thái bản quyền Windows chính hãng đã kích hoạt thành công.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_419e44f8.png',
        title: 'Hệ thống PC Thánh Gióng đồng bộ bản quyền',
        caption:
          'Bộ máy tính để bàn PC Thánh Gióng được cấu hình đồng bộ cùng hệ điều hành Windows và Office bản quyền phục vụ giảng dạy.',
        orientation: 'portrait',
        fit: 'contain'
      }
    ]
  },
  {
    id: 'delivery-long-an-ubnd-asus',
    badge: 'Bàn giao thực tế',
    title: 'Bàn giao 45 Laptop Asus và 45 tài khoản Office cho cơ quan UBND tại Long An',
    companyName: 'Công ty TNHH SX&TM SCE',
    location: 'Cơ quan UBND, Long An',
    summary:
      'Vận chuyển, bàn giao và cài đặt hoàn thiện 45 laptop Asus Vivobook chính hãng nguyên seal cùng 45 tài khoản Microsoft Office bản quyền tận nơi cho cơ quan UBND tại tỉnh Long An.',
    scope: [
      'Cung cấp 45 Laptop Asus Vivobook chính hãng (nguyên thùng, nguyên seal)',
      'Cung cấp 45 tài khoản Microsoft Office bản quyền',
      'Cung cấp dịch vụ lắp đặt tận nơi hoàn thiện'
    ],
    highlights: [
      { label: 'Thiết bị bàn giao', value: '45 Laptop Asus Vivobook' },
      { label: 'Phần mềm bản quyền', value: '45 tài khoản Microsoft Office' },
      { label: 'Dịch vụ triển khai', value: 'Lắp đặt tận nơi hoàn thiện' }
    ],
    contactName: 'Duy',
    contactPhone: '0946 260 370',
    contactPhoneRaw: '0946260370',
    zaloLink: 'https://zalo.me/0946260370',
    photos: [
      {
        src: '/assets/aistudio/image_59322172.png',
        title: 'Vận chuyển lô laptop Asus Vivobook về Long An',
        caption:
          'Các thùng laptop Asus Vivobook (E1404F) nguyên seal được xếp cẩn thận lên xe vận chuyển giao trực tiếp đến cơ quan UBND tại Long An.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_b3ec74fe.png',
        title: 'Tập kết & kiểm đếm đầy đủ 45 laptop Asus',
        caption:
          'Toàn bộ lô 45 laptop Asus Vivobook mới nguyên đai, nguyên kiện được xếp ngay ngắn, kiểm đếm đầy đủ trước khi bàn giao và cài đặt.',
        orientation: 'portrait'
      }
    ]
  },
  {
    id: 'delivery-hcm-90-hmay',
    badge: 'Bàn giao thực tế',
    title: 'Bàn giao 90 Máy tính bảng HMAY cho Đối Tác tại TP.HCM',
    companyName: 'Công ty TNHH SX&TM SCE',
    location: 'TP. Hồ Chí Minh',
    summary:
      'Bàn giao số lượng lớn 90 máy tính bảng HMAY nguyên thùng, nguyên seal kèm dịch vụ kiểm tra, cài đặt và bàn giao hoàn thiện tận nơi cho đối tác tại TP. Hồ Chí Minh.',
    scope: [
      'Cung cấp 90 Máy tính bảng HMAY nguyên thùng, nguyên seal',
      'Kiểm đếm, đóng gói bảo vệ cẩn thận và giao nhận đúng tiến độ',
      'Cung cấp dịch vụ lắp đặt tận nơi hoàn thiện'
    ],
    highlights: [
      { label: 'Thiết bị bàn giao', value: '90 Máy tính bảng HMAY' },
      { label: 'Khu vực triển khai', value: 'Đối tác tại TP.HCM' },
      { label: 'Dịch vụ triển khai', value: 'Lắp đặt tận nơi hoàn thiện' }
    ],
    contactName: 'Duy',
    contactPhone: '0946 260 370',
    contactPhoneRaw: '0946260370',
    zaloLink: 'https://zalo.me/0946260370',
    photos: [
      {
        src: '/assets/aistudio/image_dd826c5f.png',
        title: 'Lô 90 máy tính bảng HMAY nguyên kiện bàn giao',
        caption:
          'Các thùng máy tính bảng HMAY Tablet PC mới 100% được xếp gọn, kiểm đếm đầy đủ số lượng trước khi bàn giao tận nơi cho đối tác tại TP.HCM.',
        orientation: 'landscape'
      }
    ]
  },
  {
    id: 'delivery-dang-thi-ranh-chromebook',
    badge: 'Bàn giao thực tế',
    title: 'Bàn giao 50 Laptop Chromebook và 2 Tủ sạc đa năng tại Trường Tiểu học Đặng Thị Rành, TP.HCM',
    companyName: 'Công ty TNHH SX&TM SCE',
    location: 'Trường Tiểu học Đặng Thị Rành, TP.HCM',
    summary:
      'Bàn giao và lắp đặt đồng bộ 50 laptop Galaxy Chromebook Go kèm 02 tủ sạc đa năng tận nơi hoàn thiện phục vụ giảng dạy tại Trường Tiểu học Đặng Thị Rành, TP.HCM.',
    scope: [
      'Cung cấp 50 Laptop Galaxy Chromebook Go chính hãng nguyên seal',
      'Cung cấp 02 Tủ sạc đa năng bảo quản và sạc thiết bị an toàn',
      'Cung cấp dịch vụ lắp đặt tận nơi hoàn thiện'
    ],
    highlights: [
      { label: 'Thiết bị học tập', value: '50 Laptop Chromebook' },
      { label: 'Thiết bị lưu trữ & sạc', value: '02 Tủ sạc đa năng' },
      { label: 'Dịch vụ triển khai', value: 'Lắp đặt tận nơi hoàn thiện' }
    ],
    contactName: 'Duy',
    contactPhone: '0946 260 370',
    contactPhoneRaw: '0946260370',
    zaloLink: 'https://zalo.me/0946260370',
    photos: [
      {
        src: '/assets/aistudio/image_2d006327.png',
        title: 'Bàn giao lô Galaxy Chromebook & tủ bảo quản',
        caption:
          'Các thùng laptop Samsung Galaxy Chromebook Go nguyên seal tập kết đầy đủ cùng tủ lưu trữ tại Trường Tiểu học Đặng Thị Rành, TP.HCM.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_fd75f08a.png',
        title: 'Kiểm tra khui hộp thiết bị nguyên kiện',
        caption:
          'Cận cảnh bên trong hộp laptop Galaxy Chromebook Go mới 100%, đầy đủ phụ kiện bộ sạc và cáp chính hãng sẵn sàng bàn giao.',
        orientation: 'portrait'
      }
    ]
  },
  {
    id: 'delivery-tram-chim-dong-thap',
    badge: 'Bàn giao thực tế',
    title: 'Bàn giao 24 PC THÁNH GIÓNG và 07 Tablet HMAY Khu vực Tràm Chim - Đồng Tháp',
    companyName: 'Công ty TNHH SX&TM SCE',
    location: 'Tràm Chim, Đồng Tháp',
    summary:
      'Vận chuyển, bàn giao và lắp đặt đồng bộ 24 bộ máy tính PC Thánh Gióng, 07 máy tính bảng HMAY cùng phần mềm Windows bản quyền tận nơi hoàn thiện tại khu vực Tràm Chim - Đồng Tháp.',
    scope: [
      'Cung cấp phần mềm bản quyền Windows',
      'Cung cấp thiết bị máy tính PC THÁNH GIÓNG (24 bộ đồng bộ)',
      'Cung cấp máy tính bảng HMAY (07 thiết bị)',
      'Cung cấp dịch vụ lắp đặt tận nơi hoàn thiện'
    ],
    highlights: [
      { label: 'Thiết bị bàn giao', value: '24 PC THÁNH GIÓNG • 07 Tablet HMAY' },
      { label: 'Phần mềm cung cấp', value: 'Bản quyền Windows' },
      { label: 'Dịch vụ triển khai', value: 'Lắp đặt tận nơi hoàn thiện' }
    ],
    contactName: 'Duy',
    contactPhone: '0946 260 370',
    contactPhoneRaw: '0946260370',
    zaloLink: 'https://zalo.me/0946260370',
    photos: [
      {
        src: '/assets/aistudio/image_93bd41da.png',
        title: 'Vận chuyển lô máy tính Thánh Gióng nguyên kiện',
        caption:
          'Lô 24 bộ máy tính Việt Nam Thánh Gióng (đạt chuẩn ISO 9001:2015) được xếp gọn gàng trên xe tải vận chuyển đến Tràm Chim, Đồng Tháp.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_9b7190c8.png',
        title: 'Bố trí PC & hồ sơ bản quyền tại phòng máy',
        caption:
          'Dàn máy tính PC Thánh Gióng cùng phong bì bản quyền Windows được sắp xếp đồng bộ trên từng bàn học sinh trong phòng tin học.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_12fae154.png',
        title: 'Lắp đặt & cấu hình phần mềm Windows',
        caption:
          'Kỹ thuật viên SCE trực tiếp kiểm tra phần cứng, kết nối thiết bị ngoại vi và cài đặt hoàn thiện hệ điều hành Windows trên từng máy.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_59cddb34.png',
        title: 'Cận cảnh bộ máy tính PC Thánh Gióng hoàn thiện',
        caption:
          'Trọn bộ thùng máy, màn hình viền mỏng, bàn phím và chuột đồng bộ thương hiệu Thánh Gióng đã cài đặt sẵn sàng đưa vào sử dụng.',
        orientation: 'portrait'
      }
    ]
  },
  {
    id: 'delivery-binh-phuoc-46pc',
    badge: 'Bàn giao thực tế',
    title: 'Bàn giao 46 PC THCS Khu vực Bình Phước',
    companyName: 'Công ty TNHH SX&TM SCE',
    location: 'Khu vực Bình Phước',
    summary:
      'Triển khai vận chuyển, lắp đặt đồng bộ 46 bộ máy tính để bàn PC VTB và cài đặt phần mềm Windows tận nơi hoàn thiện cho trường THCS tại khu vực Bình Phước.',
    scope: [
      'Cung cấp phần mềm bản quyền Windows',
      'Cung cấp thiết bị máy tính PC VTB (46 bộ đồng bộ)',
      'Cung cấp dịch vụ lắp đặt, hoàn thiện tận nơi'
    ],
    highlights: [
      { label: 'Quy mô bàn giao', value: '46 bộ PC VTB đồng bộ' },
      { label: 'Phần mềm cung cấp', value: 'Bản quyền Windows' },
      { label: 'Dịch vụ triển khai', value: 'Lắp đặt tận nơi hoàn thiện' }
    ],
    contactName: 'Duy',
    contactPhone: '0946 260 370',
    contactPhoneRaw: '0946260370',
    zaloLink: 'https://zalo.me/0946260370',
    photos: [
      {
        src: '/assets/aistudio/image_9fdc0875.png',
        title: 'Hoàn tất lắp đặt 46 PC cùng đội ngũ kỹ thuật',
        caption:
          'Đội ngũ SCE và VTB trực tiếp triển khai, hoàn thiện đồng bộ phòng máy 46 bộ PC VTB sẵn sàng bàn giao cho trường THCS tại Bình Phước.',
        orientation: 'landscape'
      },
      {
        src: '/assets/aistudio/image_69a4feaa.png',
        title: 'Vận chuyển & bốc xếp lô 46 PC VTB',
        caption:
          'Hạ tải an toàn toàn bộ thùng máy tính PC VTB bằng xe nâng tay từ xe vận chuyển ngay tại sân trường.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_002841f1.png',
        title: 'Tập kết thiết bị nguyên đai, nguyên kiện',
        caption:
          'Toàn bộ thùng máy tính và màn hình PC VTB được tập kết gọn gàng, kiểm đếm đầy đủ trước khi tiến hành lắp đặt.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_316feac4.png',
        title: 'Bố trí đồng bộ trên từng dãy bàn học',
        caption:
          'Các bộ màn hình, thùng máy PC VTB cùng bàn phím và chuột mới nguyên hộp được sắp xếp ngay ngắn tại phòng tin học.',
        orientation: 'portrait'
      }
    ]
  },
  {
    id: 'delivery-dong-thap',
    badge: 'Bàn giao thực tế',
    title: 'Bàn giao và lắp đặt Khu vực Đồng Tháp',
    companyName: 'Công ty TNHH SX&TM SCE',
    location: 'Khu vực Đồng Tháp',
    summary:
      'Triển khai đồng bộ từ vận chuyển, tập kết thiết bị, cài đặt bản quyền phần mềm đến lắp đặt hoàn thiện và bàn giao tận nơi cho đơn vị khách hàng tại khu vực Đồng Tháp.',
    scope: [
      'Cung cấp phần mềm bản quyền Windows, Office 2024, diệt Virus…',
      'Cung cấp thiết bị máy tính PC VTB, Laptop MSI, máy in Canon, đàn Piano Yamaha,…',
      'Cung cấp dịch vụ lắp đặt, cài đặt và bàn giao tận nơi hoàn thiện'
    ],
    highlights: [
      { label: 'Phần mềm bản quyền', value: 'Windows • Office 2024 • Diệt Virus' },
      { label: 'Thiết bị cung cấp', value: 'PC VTB • Laptop MSI • Máy in Canon • Piano Yamaha' },
      { label: 'Dịch vụ triển khai', value: 'Lắp đặt tận nơi hoàn thiện' }
    ],
    contactName: 'Duy',
    contactPhone: '0946 260 370',
    contactPhoneRaw: '0946260370',
    zaloLink: 'https://zalo.me/0946260370',
    photos: [
      {
        src: '/assets/aistudio/image_90146e5f.png',
        title: 'Hoàn thiện phòng máy tin học',
        caption:
          'Dàn máy tính để bàn PC VTB, màn hình và tai nghe đã được lắp đặt đồng bộ, gọn gàng và sẵn sàng đưa vào giảng dạy.',
        orientation: 'landscape'
      },
      {
        src: '/assets/aistudio/image_01b4f055.png',
        title: 'Cài đặt & kích hoạt phần mềm bản quyền',
        caption:
          'Kỹ thuật viên SCE trực tiếp cấu hình hệ thống, cài đặt và kích hoạt bản quyền Microsoft trên từng máy tính tại phòng học.',
        orientation: 'landscape'
      },
      {
        src: '/assets/aistudio/image_bbb82f47.png',
        title: 'Nghiệm thu đồng loạt máy trạm',
        caption:
          'Kiểm tra vận hành toàn bộ dãy máy tính PC VTB cùng bộ hồ sơ phong bì bản quyền Microsoft bàn giao trực tiếp tại bàn máy.',
        orientation: 'landscape'
      },
      {
        src: '/assets/aistudio/image_66b32cc7.png',
        title: 'Đóng gói & vận chuyển an toàn',
        caption:
          'Thiết bị được bọc lót cẩn thận, dán nhãn hàng dễ vỡ và cố định chắc chắn trên xe tải trước khi bàn giao về Đồng Tháp.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_69a8a2f0.png',
        title: 'Tập kết thiết bị chính hãng',
        caption:
          'Đầy đủ máy in Canon imageCLASS LBP122dw II, màn hình & PC VTB cùng laptop MSI nguyên thùng, nguyên seal tại điểm giao.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_78a51ced.png',
        title: 'Bàn giao máy tính & bộ bản quyền',
        caption:
          'Các thùng máy PC VTB và xấp bộ bản quyền Microsoft chính hãng được tập kết ngay tại phòng tin học chuẩn bị lắp ráp.',
        orientation: 'portrait'
      },
      {
        src: '/assets/aistudio/image_979f6d9c.png',
        title: 'Khui thùng & phân loại tại công trình',
        caption:
          'Đội ngũ kỹ thuật tiến hành mở hộp, kiểm tra ngoại quan từng màn hình và thùng máy VTB ngay tại hành lang trường học.',
        orientation: 'portrait'
      }
    ]
  }
];

export const CLIENT_SCHOOLS = [
  { name: 'Trường ĐH Sư Phạm TP.HCM', code: 'DHSP', desc: 'Đại học trọng điểm sư phạm miền Nam' },
  { name: 'Trường THCS Lý Thánh Tông', code: 'LTTONG', desc: 'Trường THCS Quận 8, TP.HCM' },
  { name: 'Trường Tiểu Học Nguyễn Văn Banh', code: 'NVBANH', desc: 'Trường Tiểu học TP.HCM' },
  { name: 'Trường THCS Nguyễn Văn Tố', code: 'NVTO', desc: 'Trường THCS Quận 10, TP.HCM' },
  { name: 'Trường THCS Cát Lái', code: 'CLAI', desc: 'Trường THCS TP. Thủ Đức' },
  { name: 'Trường Tiểu Học Đức Lập Thượng B', code: 'DLTHUONG', desc: 'Đức Hòa, Long An' },
  { name: 'Trường Tiểu Học Tân Lập', code: 'TLAP', desc: 'Đồng Nai / TP.HCM' },
  { name: 'Trường THCS Trần Hưng Đạo', code: 'THDAO', desc: 'Trường THCS tiêu chuẩn' },
  { name: 'Trường Tiểu Học Nguyễn Huệ', code: 'NHUE', desc: 'Trường Tiểu Học Bến Thành' },
  { name: 'Trường Tiểu Học Nguyễn Thị Hạnh', code: 'NTHANH', desc: 'Trường Tiểu Học chuẩn quốc gia' },
  { name: 'Trường THCS Nguyễn Chí Thanh', code: 'NCTHANH', desc: 'Trường THCS Quận 12' },
  { name: 'Trường THCS Thạnh Mỹ Lợi', code: 'TMLOI', desc: 'Trường THCS Quận 2 / TP. Thủ Đức' },
  { name: 'Trường THCS Cần Thạnh', code: 'CTHANH', desc: 'Huyện Cần Giờ, TP.HCM' },
  { name: 'Trường Tiểu Học Thạnh An', code: 'THAN', desc: 'Xã đảo Thạnh An, Cần Giờ' },
  { name: 'Trường THCS Lý Phong', code: 'LPHONG', desc: 'Phường An Đông, Quận 5' },
  { name: 'Trường THCS Trần Quốc Toản', code: 'TQTOAN', desc: 'Trường THCS tiêu chuẩn chất lượng' },
  { name: 'Tập Đoàn Vina 1D', code: 'VINA1D', desc: 'Doanh nghiệp đối tác thiết bị' }
];

export const PARTNERS: Partner[] = [
  { name: 'Google for Education', category: 'Công nghệ', role: 'Giải pháp học tập số và công cụ giáo dục thông minh', logoText: 'Google for Education' },
  { name: 'AI Education', category: 'Công nghệ', role: 'Nền tảng trí tuệ nhân tạo tích hợp trong dạy và học', logoText: 'AI Education' },
  { name: 'Hòa Phát (Sách & TBGD)', category: 'Hạ tầng', role: 'Công ty CP Sách và Thiết bị Giáo dục Hòa Phát', logoText: 'GD Hòa Phát' },
  { name: 'Nam & Co. London', category: 'Hạ tầng', role: 'Đối tác thiết kế & sản xuất cơ khí chính xác', logoText: 'NAM & Co.' },
  { name: 'KETA Educational', category: 'Hạ tầng', role: 'Mở khóa tiềm năng thế hệ trẻ - Unlock Youth Potential', logoText: 'KETA' },
  { name: 'Trường ĐH Sư Phạm TP.HCM', category: 'Giáo dục', role: 'Hợp tác nghiên cứu thực nghiệm phòng máy sư phạm', logoText: 'ĐH Sư Phạm TP.HCM' },
  { name: 'Rồng Việt Education', category: 'Giáo dục', role: 'Hệ sinh thái đào tạo kỹ năng & công nghệ trường học', logoText: 'Rồng Việt' },
  { name: 'Gara STEM', category: 'Giáo dục', role: 'Hạ tầng & giải pháp giáo dục STEM ứng dụng', logoText: 'Gara STEM' }
];
