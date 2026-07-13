import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return <section className="not-found"><div><span>404</span><h1>Trang bạn tìm chưa sẵn sàng</h1><p>Liên kết có thể đã thay đổi hoặc nội dung đang được cập nhật.</p><Link className="button button--primary" href="/"><ArrowLeft size={18} /> Quay về trang chủ</Link></div></section>;
}

