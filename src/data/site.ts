import type {
  Article,
  MarketingPage,
  Product,
  ProductCategory,
  Solution,
  NavigationItem,
} from "@/types/content";

export const siteConfig = {
  name: "Mộc Việt Foods",
  legalName: "Công ty Thực phẩm Mộc Việt (nội dung demo)",
  description:
    "Giải pháp thịt và thực phẩm chất lượng cho HoReCa, siêu thị và hệ thống đại lý.",
  phone: "0900 123 456",
  email: "hello@mocvietfoods.vn",
  address: "Khu công nghiệp Tân Tạo, TP. Hồ Chí Minh",
};

export const productCategories: ProductCategory[] = [
  {
    slug: "thit-nhap-khau",
    name: "Thịt nhập khẩu",
    eyebrow: "Nguồn hàng toàn cầu",
    description:
      "Danh mục thịt bò, heo và gia cầm tuyển chọn theo nhu cầu vận hành chuyên nghiệp.",
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1200&q=85",
  },
  {
    slug: "thit-xuat-khau",
    name: "Thịt xuất khẩu",
    eyebrow: "Tiêu chuẩn đồng nhất",
    description:
      "Giải pháp sản phẩm, quy cách và hồ sơ được thiết kế cho từng thị trường mục tiêu.",
    image:
      "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1200&q=85",
  },
  {
    slug: "ready-to-eat",
    name: "Ready to Eat",
    eyebrow: "Tiện lợi tức thì",
    description:
      "Sản phẩm chế biến sẵn giúp tối ưu thời gian phục vụ và duy trì chất lượng ổn định.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
  },
  {
    slug: "ready-to-cook",
    name: "Ready to Cook",
    eyebrow: "Sơ chế chuẩn bếp",
    description:
      "Nguyên liệu được chia phần, sơ chế và đóng gói phù hợp với quy trình bếp chuyên nghiệp.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85",
  },
];

export const products: Product[] = [
  {
    slug: "than-ngoai-bo-dong-lanh",
    category: "thit-nhap-khau",
    name: "Thăn ngoại bò đông lạnh",
    shortName: "Thăn ngoại bò",
    description:
      "Phần thịt cân bằng giữa độ mềm và vị đậm, phù hợp steak, nướng và thực đơn nhà hàng.",
    origin: "Nguồn nhập khẩu tuyển chọn",
    packaging: "Đóng gói nguyên khối",
    storage: "Bảo quản đông lạnh",
    image:
      "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=1200&q=85",
    featured: true,
  },
  {
    slug: "ba-chi-bo-cat-lat",
    category: "thit-nhap-khau",
    name: "Ba chỉ bò cắt lát",
    shortName: "Ba chỉ bò",
    description:
      "Cắt lát đồng đều, phù hợp lẩu, nướng và các mô hình bếp cần tốc độ phục vụ cao.",
    origin: "Nguồn nhập khẩu tuyển chọn",
    packaging: "Khay chia phần",
    storage: "Bảo quản đông lạnh",
    image:
      "https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=1200&q=85",
    featured: true,
  },
  {
    slug: "suon-heo-cat-khau",
    category: "thit-xuat-khau",
    name: "Sườn heo cắt khẩu",
    shortName: "Sườn heo",
    description:
      "Quy cách cắt và trọng lượng đồng nhất, thuận tiện kiểm soát định lượng theo khẩu phần.",
    origin: "Sản xuất theo đơn hàng",
    packaging: "Túi hút chân không",
    storage: "Mát hoặc đông lạnh",
    image:
      "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?auto=format&fit=crop&w=1200&q=85",
    featured: true,
  },
  {
    slug: "bo-sot-tieu-den",
    category: "ready-to-cook",
    name: "Bò sốt tiêu đen sơ chế",
    shortName: "Bò sốt tiêu đen",
    description:
      "Thịt được chia phần và tẩm ướp, giúp chuẩn hóa hương vị giữa nhiều điểm bán.",
    origin: "Chế biến tại Việt Nam",
    packaging: "Túi chia phần",
    storage: "Bảo quản đông lạnh",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=85",
    featured: true,
  },
  {
    slug: "ga-nuong-thao-moc",
    category: "ready-to-cook",
    name: "Gà nướng thảo mộc",
    shortName: "Gà thảo mộc",
    description:
      "Giải pháp bán thành phẩm cho bếp trung tâm, nhà hàng và quầy thực phẩm chế biến.",
    origin: "Chế biến tại Việt Nam",
    packaging: "Túi hút chân không",
    storage: "Bảo quản mát",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1200&q=85",
  },
  {
    slug: "pate-thit-truyen-thong",
    category: "ready-to-eat",
    name: "Pâté thịt truyền thống",
    shortName: "Pâté thịt",
    description:
      "Sản phẩm dùng liền với kết cấu mịn, phù hợp buffet sáng, bánh mì và kênh bán lẻ.",
    origin: "Chế biến tại Việt Nam",
    packaging: "Hộp tiện dụng",
    storage: "Theo hướng dẫn bao bì",
    image:
      "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=1200&q=85",
  },
];

export const solutions: Solution[] = [
  {
    slug: "horeca",
    name: "Nhà hàng & HoReCa",
    subtitle: "Chuẩn hóa chất lượng, tối ưu vận hành bếp",
    description:
      "Tư vấn danh mục, quy cách cắt và lịch giao hàng theo mô hình vận hành của nhà hàng, khách sạn và bếp công nghiệp.",
    image:
      "https://images.unsplash.com/photo-1516211697506-8360dbcfe9a4?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Quy cách theo món", "Nguồn hàng ổn định", "Tư vấn định lượng"],
  },
  {
    slug: "sieu-thi",
    name: "Siêu thị & bán lẻ",
    subtitle: "Danh mục linh hoạt cho từng điểm bán",
    description:
      "Phối hợp xây dựng danh mục, quy cách đóng gói và chương trình cung ứng phù hợp hành vi mua sắm.",
    image:
      "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Bao bì sẵn sàng lên kệ", "Danh mục đa dạng", "Kế hoạch cung ứng"],
  },
  {
    slug: "dai-ly",
    name: "Đại lý phân phối",
    subtitle: "Đồng hành phát triển thị trường bền vững",
    description:
      "Chính sách hợp tác minh bạch, hỗ trợ danh mục và tài liệu bán hàng cho đối tác phân phối.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Chính sách rõ ràng", "Hỗ trợ bán hàng", "Giao nhận linh hoạt"],
  },
];

export const articles: Article[] = [
  {
    slug: "chon-thit-dong-lanh-cho-bep-chuyen-nghiep",
    category: "kien-thuc",
    title: "Cách chọn thịt đông lạnh cho bếp chuyên nghiệp",
    excerpt: "Bốn tiêu chí giúp đội ngũ thu mua kiểm soát chất lượng và chi phí hiệu quả.",
    date: "10.07.2026",
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1200&q=80",
    readTime: "5 phút đọc",
  },
  {
    slug: "quy-trinh-bao-quan-thit-mat",
    category: "tin-cong-ty",
    title: "Quy trình bảo quản thịt mát từ kho đến điểm bán",
    excerpt: "Những điểm kiểm soát quan trọng để duy trì chất lượng trong chuỗi lạnh.",
    date: "02.07.2026",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
    readTime: "4 phút đọc",
  },
  {
    slug: "xu-huong-ready-to-cook-horeca",
    category: "tin-tuc",
    title: "Ready to Cook và bài toán tối ưu nhân sự HoReCa",
    excerpt: "Giải pháp bán thành phẩm giúp bếp vận hành nhanh và kiểm soát định lượng.",
    date: "25.06.2026",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
    readTime: "6 phút đọc",
  },
  {
    slug: "bo-ap-chao-sot-tieu",
    category: "cong-thuc",
    title: "Bò áp chảo sốt tiêu cho thực đơn trưa",
    excerpt: "Công thức dễ chuẩn hóa, phù hợp nhà hàng và bếp ăn phục vụ số lượng lớn.",
    date: "18.06.2026",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80",
    readTime: "20 phút",
  },
  {
    slug: "so-che-suon-dung-cach",
    category: "video",
    title: "Video: Sơ chế sườn đúng cách và hạn chế hao hụt",
    excerpt: "Hướng dẫn thao tác cơ bản dành cho đội ngũ bếp và nhân sự mới.",
    date: "11.06.2026",
    image:
      "https://images.unsplash.com/photo-1556910638-f7a5db0e7b2b?auto=format&fit=crop&w=1200&q=80",
    readTime: "08:42",
  },
];

export const marketingPages: MarketingPage[] = [
  {
    slug: "gioi-thieu",
    eyebrow: "Về chúng tôi",
    title: "Nền tảng cung ứng thực phẩm được xây từ sự thấu hiểu",
    description:
      "Mộc Việt Foods là thương hiệu minh họa cho bản demo. Nội dung chính thức về lịch sử, tầm nhìn và sứ mệnh sẽ được cập nhật sau khi khách hàng phê duyệt.",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=85",
    highlights: [
      { title: "Tầm nhìn", description: "Trở thành đối tác cung ứng đáng tin cậy cho khách hàng thực phẩm chuyên nghiệp." },
      { title: "Sứ mệnh", description: "Kết nối nguồn hàng phù hợp với nhu cầu vận hành và tăng trưởng của đối tác." },
      { title: "Giá trị", description: "Minh bạch, đồng hành và liên tục cải tiến trong từng điểm chạm." },
    ],
  },
  {
    slug: "tai-sao-chon-chung-toi",
    eyebrow: "Năng lực vận hành",
    title: "Một đầu mối, xuyên suốt chuỗi cung ứng",
    description:
      "Từ tư vấn danh mục đến quy cách, kho vận và kế hoạch giao nhận, mọi giải pháp được thiết kế theo nhu cầu thực tế của đối tác.",
    image:
      "https://images.unsplash.com/photo-1586864387789-628af9feed72?auto=format&fit=crop&w=1600&q=85",
    highlights: [
      { title: "Nguồn hàng", description: "Danh mục linh hoạt theo phân khúc, kênh bán và quy mô vận hành." },
      { title: "Kho vận", description: "Quy trình giao nhận và bảo quản được thiết kế cho chuỗi cung ứng lạnh." },
      { title: "Đồng hành", description: "Tư vấn quy cách, định lượng và kế hoạch cung ứng theo từng mô hình." },
    ],
  },
  {
    slug: "doi-tac-thuong-hieu",
    eyebrow: "Hệ sinh thái hợp tác",
    title: "Kết nối những năng lực tốt để tạo giá trị dài hạn",
    description:
      "Khu vực trình bày các thương hiệu, nhà cung cấp và đối tác phân phối. Logo hiện tại là placeholder và sẽ được thay bằng dữ liệu đã xác minh.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85",
    highlights: [
      { title: "Nhà cung cấp", description: "Hợp tác trên nền tảng tiêu chuẩn và thông tin minh bạch." },
      { title: "Khách hàng", description: "Giải pháp phù hợp từng kênh HoReCa, siêu thị và phân phối." },
      { title: "Cùng phát triển", description: "Ưu tiên quan hệ hợp tác ổn định và giá trị dài hạn." },
    ],
  },
  {
    slug: "chung-nhan",
    eyebrow: "Cam kết chất lượng",
    title: "Thông tin rõ ràng tạo nên sự an tâm",
    description:
      "Trang dành cho hồ sơ VSATTP, kiểm định và các chứng nhận liên quan. Tài liệu chính thức sẽ chỉ hiển thị sau khi được xác minh.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=85",
    highlights: [
      { title: "Hồ sơ pháp lý", description: "Tổ chức tài liệu rõ ràng để khách hàng dễ dàng tra cứu." },
      { title: "Kiểm soát", description: "Trình bày các điểm kiểm soát phù hợp với từng nhóm sản phẩm." },
      { title: "Truy xuất", description: "Cung cấp thông tin cần thiết theo yêu cầu của khách hàng B2B." },
    ],
  },
  {
    slug: "khach-hang-doi-tac",
    eyebrow: "Cùng nhau lớn mạnh",
    title: "Giá trị được chứng minh qua từng mối quan hệ",
    description:
      "Khu vực giới thiệu logo, câu chuyện hợp tác và phản hồi khách hàng. Dữ liệu hiện tại chỉ phục vụ trình bày giao diện.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=85",
    highlights: [
      { title: "HoReCa", description: "Đồng hành cùng nhà hàng, khách sạn và bếp ăn chuyên nghiệp." },
      { title: "Bán lẻ", description: "Cung ứng danh mục phù hợp siêu thị và cửa hàng thực phẩm." },
      { title: "Phân phối", description: "Hợp tác cùng đại lý phát triển thị trường theo khu vực." },
    ],
  },
];

export const navItems: NavigationItem[] = [
  { label: "Trang chủ", href: "/" },
  {
    label: "Giới thiệu",
    description: "Câu chuyện, năng lực và nền tảng tạo nên niềm tin.",
    children: [
      { label: "Tổng quan công ty", href: "/gioi-thieu/tong-quan-cong-ty" },
      { label: "Tại sao chọn chúng tôi", href: "/gioi-thieu/tai-sao-chon-chung-toi" },
      { label: "Đối tác & thương hiệu", href: "/gioi-thieu/doi-tac-thuong-hieu" },
      { label: "Chứng nhận", href: "/gioi-thieu/chung-nhan" },
    ],
  },
  {
    label: "Sản phẩm",
    description: "Danh mục thịt và thực phẩm cho từng mô hình B2B.",
    children: [
      {
        label: "Thịt nguyên liệu",
        children: [
          { label: "Nhập khẩu", href: "/san-pham/thit-nguyen-lieu/nhap-khau" },
          { label: "Xuất khẩu", href: "/san-pham/thit-nguyen-lieu/xuat-khau" },
        ],
      },
      {
        label: "Ready to Eat",
        children: [{ label: "Sản phẩm", href: "/san-pham/ready-to-eat" }],
      },
      {
        label: "Ready to Cook",
        children: [{ label: "Sản phẩm", href: "/san-pham/ready-to-cook" }],
      },
    ],
  },
  {
    label: "Giải pháp",
    description: "Hướng cung ứng phù hợp với từng kênh kinh doanh.",
    children: [
      { label: "Nhà hàng (HoReCa)", href: "/giai-phap/horeca" },
      { label: "Siêu thị", href: "/giai-phap/sieu-thi" },
      { label: "Đại lý", href: "/giai-phap/dai-ly" },
    ],
  },
  {
    label: "Thông tin",
    description: "Tin tức, kiến thức và cập nhật từ doanh nghiệp.",
    children: [
      { label: "Tin công ty", href: "/thong-tin/tin-cong-ty" },
      { label: "Kiến thức", href: "/thong-tin/kien-thuc" },
      { label: "Tin tức", href: "/thong-tin/tin-tuc" },
    ],
  },
  {
    label: "Vào bếp",
    description: "Cảm hứng món ngon và hướng dẫn trực quan.",
    children: [
      {
        label: "Các món ăn ngon",
        children: [{ label: "Danh sách món ăn", href: "/vao-bep/cac-mon-an-ngon" }],
      },
      {
        label: "Video hướng dẫn",
        children: [{ label: "Danh sách video", href: "/vao-bep/video-huong-dan" }],
      },
    ],
  },
  { label: "Khách hàng & đối tác", href: "/khach-hang-doi-tac" },
  { label: "Liên hệ", href: "/lien-he" },
  { label: "Tuyển dụng", href: "/tuyen-dung" },
];
