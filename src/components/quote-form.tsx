"use client";

import { CheckCircle2, Send } from "lucide-react";
import { FormEvent, useState } from "react";

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={36} />
        <div>
          <h3>Đã ghi nhận yêu cầu demo</h3>
          <p>Phiên bản MVP chưa gửi dữ liệu thật. Khi tích hợp Strapi, yêu cầu sẽ được lưu và chuyển đến đội ngũ phụ trách.</p>
        </div>
        <button className="text-button" type="button" onClick={() => setSubmitted(false)}>Gửi yêu cầu khác</button>
      </div>
    );
  }

  return (
    <form className={`quote-form${compact ? " quote-form--compact" : ""}`} onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Họ và tên <span>*</span>
          <input name="name" required placeholder="Nguyễn Văn An" />
        </label>
        <label>
          Công ty <span>*</span>
          <input name="company" required placeholder="Tên doanh nghiệp" />
        </label>
        <label>
          Số điện thoại <span>*</span>
          <input name="phone" type="tel" required pattern="[0-9 +]{9,15}" placeholder="0900 000 000" />
        </label>
        <label>
          Email
          <input name="email" type="email" placeholder="email@congty.vn" />
        </label>
        <label>
          Nhóm khách hàng <span>*</span>
          <select name="customerType" required defaultValue="">
            <option value="" disabled>Chọn nhóm khách hàng</option>
            <option>Nhà hàng / HoReCa</option>
            <option>Siêu thị / Bán lẻ</option>
            <option>Đại lý / Nhà phân phối</option>
            <option>Khác</option>
          </select>
        </label>
        <label>
          Sản phẩm quan tâm <span>*</span>
          <select name="product" required defaultValue="">
            <option value="" disabled>Chọn nhóm sản phẩm</option>
            <option>Thịt nhập khẩu</option>
            <option>Thịt xuất khẩu</option>
            <option>Ready to Eat</option>
            <option>Ready to Cook</option>
          </select>
        </label>
        {!compact && (
          <>
            <label>
              Sản lượng dự kiến
              <input name="volume" placeholder="Ví dụ: 500 kg/tháng" />
            </label>
            <label>
              Khu vực giao hàng
              <input name="location" placeholder="Tỉnh / Thành phố" />
            </label>
            <label className="form-span">
              Nhu cầu cụ thể
              <textarea name="message" rows={4} placeholder="Mô tả sản phẩm, quy cách hoặc lịch giao hàng mong muốn..." />
            </label>
          </>
        )}
      </div>
      <label className="form-consent">
        <input type="checkbox" required />
        <span>Tôi đồng ý để đội ngũ liên hệ tư vấn theo thông tin đã cung cấp.</span>
      </label>
      <button className="button button--primary" type="submit">
        Gửi yêu cầu báo giá <Send size={17} />
      </button>
      <p className="form-note">Form đang ở chế độ demo và không truyền dữ liệu ra ngoài.</p>
    </form>
  );
}
