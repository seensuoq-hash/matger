import { Order } from "./OrderTypes";

export const printOrderInvoice = (order: Order) => {
  const printContent = document.getElementById("invoice-print-area");
  if (!printContent) {
    window.print();
    return;
  }
  const win = window.open("", "_blank");
  if (!win) return;

  win.document.write(`<html dir="rtl"><head><title>فاتورة ${order.id}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet"><style>
    body{font-family:'Cairo',system-ui,sans-serif;padding:32px;font-size:13px;color:#1a1a1a;max-width:700px;margin:0 auto}
    .header{text-align:center;border-bottom:2px solid #333;padding-bottom:16px;margin-bottom:20px}
    .header h1{font-size:20px;margin:0 0 4px}
    .header p{color:#666;margin:2px 0;font-size:12px}
    .info-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px}
    .info-box{background:#f9f9f9;border:1px solid #eee;border-radius:8px;padding:12px}
    .info-box .label{font-size:10px;color:#888;margin-bottom:4px}
    .info-box .value{font-size:13px;font-weight:600}
    .info-box .sub{font-size:11px;color:#666}
    table{width:100%;border-collapse:collapse;margin:16px 0}
    th{background:#f5f5f5;font-size:11px;padding:8px;text-align:right;border-bottom:2px solid #ddd}
    td{padding:8px;text-align:right;border-bottom:1px solid #eee;font-size:12px}
    .totals{background:#f9f9f9;border-radius:8px;padding:12px;margin-top:8px}
    .totals .row{display:flex;justify-content:space-between;font-size:12px;padding:3px 0}
    .totals .total-row{font-weight:bold;font-size:14px;border-top:2px solid #333;padding-top:8px;margin-top:4px}
    .notes{background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:12px;margin-top:16px;font-size:12px}
    .footer{text-align:center;margin-top:24px;padding-top:12px;border-top:1px solid #eee;font-size:10px;color:#999}
    @media print{body{padding:16px}}
  </style></head><body>
    <div class="header">
      <h1>فاتورة ${order.id}</h1>
      <p>سين | Seen - قطع غيار السيارات بكل ثقة</p>
      <p>التاريخ: ${order.date}</p>
    </div>
    <div class="info-grid">
      <div class="info-box">
        <div class="label">العميل</div>
        <div class="value">${order.customer}</div>
        <div class="sub">${order.customerType} • ${order.phone}</div>
      </div>
      <div class="info-box">
        <div class="label">عنوان التوصيل</div>
        <div class="value">${order.city}</div>
        <div class="sub">${order.address}</div>
      </div>
    </div>
    <table>
      <thead><tr><th>#</th><th>المنتج</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead>
      <tbody>${order.items.map((item, i) => `<tr><td>${i + 1}</td><td>${item.name}<br><span style="color:#888;font-size:10px">${item.sku}</span></td><td>${item.qty}</td><td>${item.price} ر.س</td><td>${(item.qty * item.price).toLocaleString()} ر.س</td></tr>`).join("")}</tbody>
    </table>
    <div class="totals">
      <div class="row"><span>المنتجات</span><span>${(order.total - order.deliveryFee).toLocaleString()} ر.س</span></div>
      <div class="row"><span>التوصيل</span><span>${order.deliveryFee > 0 ? `${order.deliveryFee} ر.س` : "مجاني"}</span></div>
      <div class="row total-row"><span>الإجمالي</span><span>${order.total.toLocaleString()} ر.س</span></div>
    </div>
    ${order.notes ? `<div class="notes">📝 ${order.notes}</div>` : ""}
    <div class="footer">شكراً لتعاملكم معنا • سين | Seen</div>
  </body></html>`);
  win.document.close();
  win.print();
};
