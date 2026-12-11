// Thông tin công ty — theo bảng hiệu công ty
export const site = {
  name: "Phan Hoàng Minh",
  legalName: "Công ty TNHH SX TM DV Vận tải Phan Hoàng Minh",
  taxCode: "3603443215",
  hotline: "0938 352 789",
  hotlineHref: "tel:0938352789",
  zalo: "https://zalo.me/0938352789",
  email: "info@phanhoangminh.vn", // TODO: thay email thật
  address: "Ấp 1, Xã Phước Bình, Huyện Long Thành, Tỉnh Đồng Nai",
  sisterSite: "https://minhnamanh.vn", // TODO: tên miền Minh Nam Anh
  /** Đường dẫn video phỏng vấn: dán link YouTube (https://youtu.be/...) hoặc file trong /public/videos/phong-su.mp4 */
  interviewVideoUrl: "",
};

export const locales = ["vi", "en", "zh", "ko", "ja"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export const localeMeta: Record<Locale, { code: string; label: string; short: string }> = {
  vi: { code: "VI", label: "Tiếng Việt", short: "VI" },
  en: { code: "EN", label: "English", short: "EN" },
  zh: { code: "ZH", label: "中文", short: "中文" },
  ko: { code: "KO", label: "한국어", short: "한국어" },
  ja: { code: "JA", label: "日本語", short: "日本語" },
};

// Ảnh banner trang chủ: thêm/bớt dòng tuỳ ý (ảnh đặt trong /public/images)
export const heroSlides: { src?: string; caption: string }[] = [
  { src: "/images/linh-vuc/xe-ben-cong-truong.jpg", caption: "Đội xe ben tại công trường" },
  { src: "/images/linh-vuc/cang-boc-xep.jpg", caption: "Bốc xếp hàng rời tại cảng" },
  { src: "/images/linh-vuc/san-bay-long-thanh.jpg", caption: "Công trường sân bay" },
  { src: "/images/linh-vuc/tau-container.jpg", caption: "Cảng biển & container" },
  { src: "/images/banner/logistics-da-phuong-thuc.jpg", caption: "Logistics đa phương thức" },
];

// Ảnh cho quả cầu xoay: thumb (ảnh vuông nhỏ trên cầu) + full (ảnh lớn khi bấm phóng to)
// Chú thích từng ảnh nằm trong lib/dict.ts → gallery
export const galleryKeys = [
  "xe-ben-cong-truong", "san-bay-long-thanh", "thep-cuon", "cang-boc-xep", "cao-toc", "kho-hoa-chat",
  "bai-vat-lieu", "boc-xep-xi-mang", "tau-container", "hang-khong", "bang-hieu", "da-phuong-thuc",
] as const;
export type GalleryKey = (typeof galleryKeys)[number];
const fullOverride: Partial<Record<GalleryKey, string>> = {
  "bang-hieu": "/images/bang-hieu-cong-ty.jpg",
  "da-phuong-thuc": "/images/banner/logistics-da-phuong-thuc.jpg",
};
export const gallery = galleryKeys.map((k) => ({
  key: k,
  thumb: `/images/sphere/${k}.jpg`,
  full: fullOverride[k] ?? `/images/linh-vuc/${k}.jpg`,
}));

// Ảnh dự án tiêu biểu trên trang chủ (theo thứ tự trong lib/dict.ts)
export const projectPhotos = [
  "/images/linh-vuc/san-bay-long-thanh.jpg",
  "/images/linh-vuc/cao-toc.jpg",
  "/images/linh-vuc/thep-cuon.jpg",
  "/images/linh-vuc/bai-vat-lieu.jpg",
];

// Dự án tiêu biểu: ảnh theo thứ tự trong lib/dict.ts → projects.items (ảnh trích từ hồ sơ năng lực)
export const projectImages = [
  "/images/du-an/san-bay-long-thanh.jpg",
  "/images/du-an/cao-toc-1.jpg",
  "/images/du-an/cao-toc-2.jpg",
  "/images/du-an/kcn-1.jpg",
  "/images/du-an/kcn-2.jpg",
  "/images/du-an/kcn-3.jpg",
];

// Khách hàng tiêu biểu (theo hồ sơ năng lực). group: 0 Xây dựng & bê tông, 1 Thép & VL công nghiệp, 2 Cảng & hạ tầng
// logo: file trong /public/images/doi-tac; không có logo thì hiện tên
export const clients: { name: string; zh?: string; logo?: string; group: 0 | 1 | 2 }[] = [
  { name: "Bê tông Bình An", zh: "平安混凝土公司", logo: "be-tong-binh-an.png", group: 0 },
  { name: "Bê tông Hồng Tín", zh: "红信混凝土公司", logo: "hong-tin.png", group: 0 },
  { name: "CC1", zh: "第一建设总公司", logo: "cc1.png", group: 0 },
  { name: "Vinaconex", zh: "越南进出口建设总公司", logo: "vinaconex.png", group: 0 },
  { name: "Dacinco", zh: "岘港建设投资公司", logo: "dacinco.png", group: 0 },
  { name: "Newsun", zh: "新阳公司", logo: "newsun.png", group: 0 },
  { name: "SHT Construction", logo: "sht.png", group: 0 },
  { name: "Hoa Sen Group", logo: "hoa-sen.png", group: 1 },
  { name: "Pomina", zh: "POMINA钢铁", logo: "pomina.png", group: 1 },
  { name: "Thép Tiến Lên", zh: "前进钢铁", logo: "thep-tien-len.png", group: 1 },
  { name: "Tôn Đông Á", zh: "东亚钢板", logo: "ton-dong-a.png", group: 1 },
  { name: "Tôn Nam Kim", zh: "南金钢板", logo: "ton-nam-kim.png", group: 1 },
  { name: "POSCO VST", logo: "posco-vst.png", group: 1 },
  { name: "POSCO VHPC", logo: "posco-vhpc.png", group: 1 },
  { name: "BlueScope", logo: "bluescope.png", group: 1 },
  { name: "Thép Nam Kim", zh: "南金钢铁", group: 1 },
  { name: "Thiên Sơn", zh: "天山公司", group: 1 },
  { name: "Cảng Đồng Nai", zh: "同奈港", logo: "cang-dong-nai.png", group: 2 },
  { name: "Cảng Cái Mép (TP.HCM)", zh: "盖梅港（胡志明市）", group: 2 },
  { name: "Cảng Thạnh Phước", zh: "盛福港", group: 2 },
];
