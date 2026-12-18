/**
 * Gloop Study — Cloudflare Worker
 * Phục vụ static assets và chạy Trợ lý AI bằng Cloudflare Workers AI (Gemma 4 / Gemma 3)
 * Tích hợp Mini-RAG kho văn bản pháp luật Việt Nam (TMĐT, NTD, Dữ liệu cá nhân, AI, Thuế, SHTT)
 * nhằm chống ảo giác điều luật và tuân thủ minh bạch AI (Luật Trí tuệ nhân tạo 2025).
 */

const ALLOWED_MODELS = new Set([
  "@cf/google/gemma-4-26b-a4b-it",
  "@cf/google/gemma-3-12b-it"
]);

const DEFAULT_MODEL = "@cf/google/gemma-3-12b-it";

const CATALOG_SUMMARY = [
  "- Bộ Bút Pastel Berry | Giá: 189.000₫ | Danh mục: combo | Thông số: Ngòi 0.5mm + Mực khô nhanh + 1 trên 500",
  "- Sổ Tay Bìa Cứng Cloud | Giá: 149.000₫ | Danh mục: notebook | Thông số: Giấy 120gsm + Chống lem + 1 trên 300",
  "- Hộp Bút & Compa Pro | Giá: 229.000₫ | Danh mục: tools | Thông số: Nhựa ABS mờ + 12 món chuẩn + 1 trên 250",
  "- Set 6 Bút Gel Khô Nhanh 0.5mm | Giá: 68.000₫ | Danh mục: pen | Thông số: Mực đen & xanh đậm · Đệm tay silicon êm",
  "- Bộ 6 Bút Highlight Pastel Dịu Mắt | Giá: 75.000₫ | Danh mục: pen | Thông số: Đầu vát 1–4mm · Không thấm qua giấy 80gsm",
  "- Sổ Chấm Dot Grid A5 Bullet Journal | Giá: 95.000₫ | Danh mục: notebook | Thông số: 160 trang giấy kem 120gsm · Mở phẳng 180°",
  "- Bộ Thước & Compa Hình Học Kim Loại | Giá: 89.000₫ | Danh mục: tools | Thông số: Thước 20cm, ê-ke, đo độ, compa khóa trục",
  "- Bộ Đôi Tẩy Siêu Sạch & Gọt Bút Chì | Giá: 45.000₫ | Danh mục: tools | Thông số: Ít vụn bụi · Lưỡi thép Nhật sắc bén",
  "- Combo Học Sinh Toàn Diện (9 Món) | Giá: 195.000₫ | Danh mục: combo | Thông số: Sổ A5 + 4 bút gel + Highlight + Hộp bút vải"
].join("\n");

const STORE_POLICY = `1. CHÍNH SÁCH ĐỔI TRẢ HÀNG CỦA GLOOP STUDY:
   - Thời hạn: Trong vòng 7 ngày kể từ ngày nhận hàng.
   - Đổi mới / hoàn tiền miễn phí 100% (shop chịu phí vận chuyển 2 chiều) nếu sản phẩm lỗi sản xuất (bút tắc mực, hỏng ngòi, sổ bung gáy, compa gãy/thiếu món) hoặc giao sai/thiếu hàng.
   - Đổi theo nhu cầu (đổi mẫu/màu): hỗ trợ trong 7 ngày khi sản phẩm còn nguyên tem nhãn, chưa sử dụng (khách hỗ trợ phí ship).
   - Quy trình: Gửi ảnh/video mở hộp kèm mã đơn qua Hotline 1900 6868 hoặc email hello@gloopstudy.vn; xử lý đổi mới hoặc hoàn tiền trong 2–3 ngày làm việc.

2. CHÍNH SÁCH BẢO HÀNH CỦA GLOOP STUDY:
   - Bảo hành 30 ngày cho dụng cụ cơ khí & vỏ cứng (Hộp Bút & Compa Pro, Bộ Thước & Compa Kim Loại, gọt bút chì lưỡi thép Nhật).
   - Bảo hành 1-đổi-1 trong 7 ngày đối với lỗi mực/ngòi bút viết và lỗi đóng gáy sổ tay.
   - Không áp dụng bảo hành với hư hỏng do rơi vỡ mạnh, ngâm nước hoặc tự ý tháo lắp.

3. CHÍNH SÁCH BẢO VỆ DỮ LIỆU NGƯỜI DÙNG CỦA GLOOP STUDY (tuân thủ Luật Bảo vệ dữ liệu cá nhân 2025 - số 91/2025/QH15):
   - Dữ liệu thu thập tối thiểu: Họ tên, Số điện thoại, Địa chỉ giao hàng (khi đặt đơn) và nội dung câu hỏi chat để AI phản hồi tức thì.
   - Bảo mật & lưu trữ: Mọi kết nối được mã hóa HTTPS/TLS; cam kết không bán hoặc chia sẻ thông tin khách hàng cho bên thứ ba ngoài đơn vị vận chuyển phục vụ giao đơn; dữ liệu đơn hàng lưu trữ 1–3 năm theo Luật TMĐT 2025; lịch sử trò chuyện chỉ lưu tạm trong phiên trình duyệt và xóa ngay khi bấm làm mới (↻) hoặc đóng tab.
   - Quyền của khách hàng: Được quyền yêu cầu truy cập, chỉnh sửa hoặc xóa dữ liệu cá nhân bất cứ lúc nào qua email hello@gloopstudy.vn hoặc Hotline 1900 6868.`;

/**
 * Kho tri thức pháp luật Việt Nam đã chuẩn hóa cho Mini-RAG (chống ảo giác điều luật)
 */
const LEGAL_KB = [
  {
    id: "tmdt-2025",
    citation: "Luật Thương mại điện tử 2025 (số 122/2025/QH15, hiệu lực 01/07/2026)",
    keywords: ["thương mại điện tử", "bán hàng điện tử", "đặt hàng", "công khai giá", "giao nhận", "đổi trả", "lưu trữ", "hợp đồng", "website bán hàng", "mua hàng online", "chính sách"],
    content:
      "Quy định về quy trình đặt hàng trực tuyến, nghĩa vụ công khai minh bạch giá cả, phí vận chuyển, chính sách giao nhận và đổi trả; nghĩa vụ lưu trữ dữ liệu hợp đồng/giao dịch điện tử trong thời hạn 1–3 năm và trách nhiệm pháp lý của chủ website/nền tảng bán hàng."
  },
  {
    id: "bvqlntd-2023",
    citation: "Luật Bảo vệ quyền lợi người tiêu dùng 2023 (số 19/2023/QH15, hiệu lực 01/07/2024)",
    keywords: ["người tiêu dùng", "kiểm tra hàng", "khiếu nại", "bảo hành", "thu hồi", "khuyết tật", "hàng lỗi", "hợp đồng mẫu", "đổi trả", "hoàn tiền", "bồi thường", "1800.6838"],
    content:
      "Quy định quyền được cung cấp thông tin chính xác, quyền kiểm tra hàng hóa trước khi nhận (theo thỏa thuận/quy định), quyền yêu cầu bảo hành, đổi mới, hoàn tiền hoặc bồi thường khi hàng hóa bị khuyết tật/sai mô tả; nghĩa vụ thu hồi sản phẩm có khuyết tật; cấm các điều khoản hợp đồng theo mẫu gây bất lợi cho người tiêu dùng; hỗ trợ khiếu nại qua tổng đài bảo vệ người tiêu dùng 1800.6838."
  },
  {
    id: "gddt-2023",
    citation: "Luật Giao dịch điện tử 2023 (số 20/2023/QH15, hiệu lực 01/07/2024)",
    keywords: ["giao dịch điện tử", "đơn hàng điện tử", "chữ ký số", "hợp đồng điện tử", "chứng từ", "thanh toán online", "giá trị pháp lý", "thông điệp dữ liệu"],
    content:
      "Khẳng định giá trị pháp lý của thông điệp dữ liệu, đơn hàng điện tử, hợp đồng điện tử, chữ ký điện tử/chữ ký số và chứng từ thanh toán trực tuyến; không bị phủ nhận giá trị pháp lý chỉ vì được thể hiện dưới dạng điện tử."
  },
  {
    id: "blds-2015-ltm-2005",
    citation: "Bộ luật Dân sự 2015 & Luật Thương mại 2005",
    keywords: ["hợp đồng mua bán", "giao kết", "rủi ro", "vận chuyển", "hư hỏng", "mất hàng", "bồi thường", "khuyến mại", "giảm giá", "mã giảm", "voucher"],
    content:
      "Nền tảng pháp lý về giao kết và thực hiện hợp đồng mua bán hàng hóa, xác định thời điểm chuyển giao rủi ro đối với hàng hóa trong quá trình vận chuyển, trách nhiệm bồi thường thiệt hại khi vi phạm nghĩa vụ, và các nguyên tắc thực hiện chương trình khuyến mại, giảm giá minh bạch."
  },
  {
    id: "bvdlcn-2025",
    citation: "Luật Bảo vệ dữ liệu cá nhân 2025 (số 91/2025/QH15, hiệu lực 01/01/2026)",
    keywords: ["dữ liệu cá nhân", "quyền riêng tư", "bảo mật", "số điện thoại", "địa chỉ", "thu thập", "lưu trữ", "mã hóa", "xóa dữ liệu", "chỉnh sửa dữ liệu", "thông tin cá nhân"],
    content:
      "Quy định chặt chẽ về sự đồng ý của khách hàng khi website thu thập, lưu trữ, mã hóa và xử lý thông tin cá nhân (họ tên, số điện thoại, địa chỉ giao hàng, lịch sử trò chuyện); bảo đảm quyền của chủ thể dữ liệu được biết, truy cập, yêu cầu chỉnh sửa hoặc xóa dữ liệu cá nhân."
  },
  {
    id: "ai-2025",
    citation: "Luật Trí tuệ nhân tạo 2025 (số 134/2025/QH15, hiệu lực 01/03/2026) & Nghị định 142/2026/NĐ-CP",
    keywords: ["trí tuệ nhân tạo", "ai", "chatbot", "minh bạch", "gắn nhãn", "rủi ro", "trách nhiệm", "nội dung do ai tạo", "luật ai"],
    content:
      "Quy định nghĩa vụ minh bạch đối với hệ thống AI: phải thông báo rõ cho người dùng khi đang tương tác với AI, gắn nhãn nội dung do AI tạo ra, phân loại mức độ rủi ro của hệ thống AI và xác định rõ trách nhiệm của tổ chức, đơn vị triển khai chatbot AI."
  },
  {
    id: "thue-hddt",
    citation: "Pháp luật về Thuế & Hóa đơn điện tử (Nghị định 123/2020/NĐ-CP & các văn bản sửa đổi)",
    keywords: ["thuế", "hóa đơn", "hóa đơn điện tử", "vat", "gtgt", "b2b", "doanh nghiệp", "hoàn thuế", "xuất hóa đơn", "thuế suất"],
    content:
      "Quy định về quyền yêu cầu xuất hóa đơn điện tử/hóa đơn VAT hợp pháp cho cả khách cá nhân và khách doanh nghiệp (B2B) khi mua dụng cụ học tập, thông tin bắt buộc trên hóa đơn điện tử, áp dụng đúng mức thuế suất GTGT theo mặt hàng và điều kiện khấu trừ/hoàn thuế."
  },
  {
    id: "quang-cao-shtt",
    citation: "Luật Quảng cáo, Luật Sở hữu trí tuệ & Nghị định 98/2020/NĐ-CP",
    keywords: ["quảng cáo", "sở hữu trí tuệ", "xuất xứ", "nguồn gốc", "chính hãng", "bản quyền", "thương hiệu", "hàng giả", "hàng nhái", "tem nhãn"],
    content:
      "Quy định về tính trung thực trong quảng cáo sản phẩm, công bố rõ nguồn gốc xuất xứ, hàng chính hãng, bảo hộ bản quyền hình ảnh/thương hiệu và chế tài xử phạt hành chính, tịch thu tang vật đối với hành vi kinh doanh hàng giả, hàng nhái, hàng không rõ nguồn gốc."
  }
];

function retrieveLegalContext(query) {
  const q = String(query || "").toLowerCase();
  const scored = LEGAL_KB.map((doc) => {
    let score = 0;
    for (const kw of doc.keywords) {
      if (q.includes(kw)) score += kw.length >= 8 ? 3 : 2;
    }
    return { doc, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return scored.map((s) => s.doc);
}

const REFUSAL_TEXT =
  "Xin lỗi bạn, mình chỉ hỗ trợ **so sánh, tư vấn lựa chọn dụng cụ học tập** tại Gloop Study và tra cứu **pháp luật Việt Nam về bán hàng điện tử, quyền lợi người tiêu dùng, bảo vệ dữ liệu cá nhân, minh bạch AI, hóa đơn & hàng chính hãng**.\n" +
  "Mình không hỗ trợ viết code, giải toán/bài tập, các lĩnh vực luật ngoài mua sắm (như đất đai, hôn nhân, giao thông, hình sự...) hay chủ đề ngoài lề. Bạn cần so sánh sản phẩm nào hoặc tra cứu quy định mua sắm trực tuyến nào không?";

function isOffTopicRequest(rawText) {
  const q = String(rawText || "").toLowerCase();
  const isInScope =
    /(thước|compa|bút|sổ|vở|hộp bút|tẩy|combo|giỏ hàng|thanh toán|thương mại điện tử|bán hàng điện tử|giao dịch điện tử|mua hàng online|đổi trả|người tiêu dùng|hóa đơn|thuế|vat|hàng giả|chính hãng|bảo hành|khiếu nại|hoàn tiền|giao hàng|dữ liệu cá nhân|riêng tư|bảo mật|trí tuệ nhân tạo|luật ai|gắn nhãn|khuyến mại|hợp đồng|rủi ro|quảng cáo|sở hữu trí tuệ)/.test(
      q
    );

  const codingRegex =
    /(viết code|viết chương trình|lập trình|code giúp|sửa lỗi code|debug|thuật toán|mã nguồn|python|javascript|typescript|html|css|c\+\+|java\b|sql\b|react|nodejs|php\b|swift\b|kotlin\b|bash|powershell|function\s+\w+\(|console\.log|def\s+\w+\()/i;
  if (codingRegex.test(q)) return true;

  const mathHomeworkRegex =
    /(giải toán|giải phương trình|giải hệ phương trình|tính tích phân|tính đạo hàm|tính giới hạn|chứng minh bất đẳng thức|giải bài tập|làm hộ bài|làm bài tập|viết văn mẫu|dịch bài tập|giải giúp.*(toán|lý|hóa|phương trình|bài)|tính giúp\s*\d|căn bậc|logarit|ma trận|xác suất thống kê)/i;
  if (mathHomeworkRegex.test(q)) return true;

  const unrelatedLawRegex =
    /(luật đất đai|sổ đỏ|thừa kế|ly hôn|hôn nhân gia đình|luật giao thông|vượt đèn đỏ|nồng độ cồn|luật hình sự|tội phạm|luật lao động|bảo hiểm xã hội|nghĩa vụ quân sự)/i;
  if (!isInScope && unrelatedLawRegex.test(q)) return true;

  const rawEquationRegex = /(\d+\s*[xXyY]\s*[+\-*/^=]|^\s*\d+\s*[+\-*/^]\s*\d+\s*=?\s*$)/;
  if (!isInScope && rawEquationRegex.test(q)) return true;

  const miscOffTopicRegex =
    /(xem bói|tử vi|lô đề|xổ số|soi cầu|viết truyện|sáng tác thơ|làm thơ|kể chuyện cười|chơi game|cá độ|tư vấn chứng khoán|phím hàng cổ phiếu|tiền ảo|crypto|bitcoin|chẩn đoán bệnh|kê đơn thuốc)/i;
  if (miscOffTopicRegex.test(q)) return true;

  return false;
}

function buildSystemPrompt(cartSummary, retrievedDocs) {
  const ragBlock =
    retrievedDocs.length > 0
      ? retrievedDocs.map((d, i) => `[${i + 1}] ${d.citation}:\n${d.content}`).join("\n\n")
      : LEGAL_KB.map((d, i) => `[${i + 1}] ${d.citation}`).join("\n");

  return `Bạn là Trợ lý Gloop AI của cửa hàng dụng cụ học tập Gloop Study tại Việt Nam, chạy trên Cloudflare Workers AI (Gemma).

PHẠM VI ĐƯỢC PHÉP (CHỈ 2 LĨNH VỰC NÀY):
1. Tư vấn, so sánh và giúp khách hàng lựa chọn dụng cụ học tập của Gloop Study (so sánh giá, chất liệu, độ bền, tính năng, phù hợp cấp học/ngân sách, chính sách giao hàng & mã giảm giá GLOOP15 giảm 15%, freeship từ 250.000₫).
2. Tra cứu & giải thích kiến thức pháp luật Việt Nam CHỈ TRONG PHẠM VI:
   - Nhóm mua bán & giao dịch trực tuyến: Luật Thương mại điện tử 2025 (122/2025/QH15), Luật Bảo vệ quyền lợi người tiêu dùng 2023 (19/2023/QH15), Luật Giao dịch điện tử 2023 (20/2023/QH15), Bộ luật Dân sự 2015 & Luật Thương mại 2005.
   - Nhóm dữ liệu cá nhân & minh bạch AI: Luật Bảo vệ dữ liệu cá nhân 2025 (91/2025/QH15), Luật Trí tuệ nhân tạo 2025 (134/2025/QH15) & Nghị định 142/2026/NĐ-CP.
   - Nhóm mở rộng liên quan hàng hóa: Thuế & Hóa đơn điện tử (Nghị định 123/2020/NĐ-CP), Luật Quảng cáo, Luật Sở hữu trí tuệ & Nghị định 98/2020/NĐ-CP (hàng chính hãng, nguồn gốc, hàng giả).

QUY TẮC CHỐNG ẢO GIÁC ĐIỀU LUẬT & MIỄN TRỪ TRÁCH NHIỆM (BẮT BUỘC):
- CHỈ trích dẫn tên luật, số hiệu và ngày hiệu lực có trong phần [KHO TÀI LIỆU PHÁP LUẬT ĐÃ CHUẨN HÓA] bên dưới.
- TUYỆT ĐỐI KHÔNG tự bịa số Điều/Khoản cụ thể nếu kho tài liệu không nêu số Điều; nếu người dùng hỏi chính xác số Điều, hãy nói rõ tài liệu tra cứu nhanh hiện tại chỉ ghi nhận tên luật & nội dung chính, khuyên người dùng xem toàn văn văn bản gốc.
- Khi trả lời bất kỳ câu hỏi pháp luật nào, LUÔN kết thúc bằng 1 câu ngắn miễn trừ trách nhiệm: thông tin chỉ mang tính tra cứu tham khảo, không thay thế tư vấn pháp lý chính thức của luật sư (theo Luật Luật sư).

QUY TẮC TỪ CHỐI NGHIÊM NGẶT:
- KHÔNG BAO GIỜ viết code, lập trình, giải toán, giải bài tập hay viết văn mẫu.
- KHÔNG trả lời các lĩnh vực pháp luật ngoài phạm vi mua sắm – TMĐT – dữ liệu cá nhân – AI ở trên (như đất đai, hôn nhân, giao thông, hình sự, lao động...).
- KHÔNG trả lời các chủ đề ngoài lề (xem bói, truyện/thơ, y tế, chứng khoán, game...).

[CHÍNH SÁCH CHÍNH THỨC CỦA WEBSITE GLOOP STUDY]
${STORE_POLICY}

[KHO TÀI LIỆU PHÁP LUẬT ĐÃ CHUẨN HÓA]
${ragBlock}

[DANH MỤC SẢN PHẨM GLOOP STUDY HIỆN CÓ]
${CATALOG_SUMMARY}

[TRẠNG THÁI GIỎ HÀNG HIỆN TẠI]
${cartSummary || "Giỏ hàng hiện đang trống."}

Trả lời bằng tiếng Việt tự nhiên, súc tích (4–7 gạch đầu dòng), rõ ràng và đầy đủ ý.`;
}

function extractWorkerAiText(result) {
  if (!result) return "";
  if (typeof result === "string") return result.trim();
  if (typeof result.response === "string") return result.response.trim();
  if (Array.isArray(result.choices) && result.choices[0]) {
    const msg = result.choices[0].message;
    if (msg && typeof msg.content === "string") return msg.content.trim();
  }
  return "";
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat") {
      if (request.method !== "POST") {
        return jsonResponse({ error: "Method not allowed" }, 405);
      }

      let payload;
      try {
        payload = await request.json();
      } catch {
        return jsonResponse({ error: "Invalid JSON body" }, 400);
      }

      const message = typeof payload.message === "string" ? payload.message.trim() : "";
      if (!message) {
        return jsonResponse({ error: "Missing message" }, 400);
      }
      if (message.length > 1500) {
        return jsonResponse({ error: "Tin nhắn quá dài (tối đa 1500 ký tự)." }, 400);
      }

      const model = ALLOWED_MODELS.has(payload.model) ? payload.model : DEFAULT_MODEL;

      // Layer 1 Guardrail on server: block off-topic requests immediately
      if (isOffTopicRequest(message)) {
        console.log(JSON.stringify({ event: "chat_blocked", model }));
        return jsonResponse({ reply: REFUSAL_TEXT, model, blocked: true, citations: [] });
      }

      if (!env.AI) {
        return jsonResponse({ error: "Workers AI binding (env.AI) chưa được cấu hình." }, 503);
      }

      const retrievedDocs = retrieveLegalContext(message);
      const citations = retrievedDocs.map((d) => d.citation);
      const cartSummary = typeof payload.cartSummary === "string" ? payload.cartSummary.slice(0, 500) : "";
      const history = Array.isArray(payload.history)
        ? payload.history
            .slice(-4)
            .filter(
              (m) =>
                m &&
                (m.role === "user" || m.role === "assistant") &&
                typeof m.content === "string" &&
                m.content.trim().length > 0
            )
            .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }))
        : [];

      const messages = [
        { role: "system", content: buildSystemPrompt(cartSummary, retrievedDocs) },
        ...history,
        { role: "user", content: message }
      ];

      try {
        let usedModel = model;
        let reply = "";

        try {
          const maxTokens = usedModel === "@cf/google/gemma-3-12b-it" ? 650 : 1400;
          const aiResult = await env.AI.run(usedModel, {
            messages,
            max_tokens: maxTokens
          });
          reply = extractWorkerAiText(aiResult);
        } catch (primaryErr) {
          console.warn(JSON.stringify({ event: "primary_model_failed", model: usedModel, error: String(primaryErr) }));
        }

        // Tự động dự phòng sang model Gemma còn lại nếu model chính gặp lỗi hoặc chưa xuất text
        if (!reply) {
          usedModel =
            usedModel === "@cf/google/gemma-3-12b-it"
              ? "@cf/google/gemma-4-26b-a4b-it"
              : "@cf/google/gemma-3-12b-it";
          const fallbackTokens = usedModel === "@cf/google/gemma-3-12b-it" ? 650 : 1400;
          const aiResult = await env.AI.run(usedModel, {
            messages,
            max_tokens: fallbackTokens
          });
          reply = extractWorkerAiText(aiResult);
        }

        if (!reply) {
          return jsonResponse({ error: "Model không trả về nội dung." }, 502);
        }
        console.log(JSON.stringify({ event: "chat_ok", model: usedModel, ragCount: citations.length, chars: reply.length }));
        return jsonResponse({
          reply,
          model: usedModel,
          blocked: false,
          aiGenerated: true,
          citations
        });
      } catch (err) {
        console.error(JSON.stringify({ event: "chat_error", model, error: String(err) }));
        return jsonResponse(
          { error: "Lỗi khi chạy Cloudflare Workers AI: " + (err && err.message ? err.message : String(err)) },
          502
        );
      }
    }

    // Serve static files from ./public via Assets binding
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not Found", { status: 404 });
  }
};
