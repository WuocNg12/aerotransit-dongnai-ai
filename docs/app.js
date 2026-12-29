/*
 * AeroTransit DongNai AI v3.0
 * Full 4-language i18n (VI, EN, KO, JA) + Dark Mode + UI Zoom + Intro/Outro Animations
 * Dual-mode: connects seamlessly to FastAPI (Gemini 4 Neon Low) or runs offline on GitHub Pages.
 */

const I18N = {
  vi: {
    splash_sub: "Trợ lý quá cảnh thông minh tại Sân bay Long Thành",
    nav_planner: "Hành trình",
    nav_vision: "Ống kính AI",
    nav_ocop: "Quà cổng bay",
    m_planner: "Hành trình",
    m_vision: "Ống kính AI",
    m_ocop: "Quà cổng bay",
    hero_badge: "✈️ Cảng HKQT Long Thành • Đồng Nai",
    hero_title: "Khám phá Đồng Nai trọn vẹn. Luôn đúng giờ lên máy bay.",
    hero_desc: "Chọn thời gian chờ nối chuyến, trợ lý AI sẽ trừ sẵn thủ tục sân bay, tính đường đi an toàn và gợi ý điểm dừng đẹp nhất dành riêng cho bạn.",
    feat_1: "🛡️ Dự phòng an toàn 60 phút",
    feat_2: "🌐 Hỗ trợ 4 ngôn ngữ",
    feat_3: "🎁 Quà OCOP giao tận cổng chờ",
    q_time: "1. Bạn chờ nối chuyến bao lâu?",
    dur_short: "Ngắn",
    dur_half: "Nửa ngày",
    dur_mid: "Thoải mái",
    dur_full: "Trọn ngày",
    dur_long: "Nghỉ dài",
    lbl_arrival: "Giờ hạ cánh",
    lbl_flight: "Chặng bay",
    opt_int: "Quốc tế",
    opt_dom: "Nội địa",
    q_exit: "2. Di chuyển ra ngoài sân bay?",
    visa_yes: "✅ Ra ngoài được",
    visa_no: "🛂 Ở trong nhà ga",
    q_style: "3. Trải nghiệm bạn thích",
    lbl_peak: "Giờ đông xe",
    int_eco: "🌿 Thiên nhiên",
    int_culture: "🏺 Văn hóa",
    int_food: "🍜 Ẩm thực",
    btn_plan: "✨ Tạo hành trình an toàn ngay",
    btn_planning: "Đang sắp xếp hành trình...",
    btn_go_ocop: "🎁 Chọn quà đặc sản giao tận cổng →",
    status_safe: "🛡️ Chế độ an toàn trong nhà ga",
    status_go: "✓ Đủ thời gian an toàn",
    head_safe: "Hãy thư giãn ngay trong nhà ga để bảo đảm giờ bay!",
    head_go: "Bạn có thể khám phá {n} điểm đến tại Đồng Nai!",
    sub_safe: "Quỹ thời gian hiện không đủ để ra ngoài thong thả. Hãy trải nghiệm văn hóa số hoặc đặt quà OCOP giao tận cổng chờ trong 15 đến 25 phút.",
    sub_go: "Còn {t} trải nghiệm thực tế sau khi đã trừ thủ tục sân bay, đường đi và giữ dư 60 phút dự phòng.",
    stub_safe: "Có mặt tại cổng bay",
    stub_go: "Khởi hành về LTIA",
    lbl_arr: "Hạ cánh",
    lbl_next: "Chuyến kế tiếp",
    leg_airport: "Thủ tục",
    leg_travel: "Di chuyển",
    leg_buffer: "Dự phòng",
    leg_play: "Trải nghiệm",
    ai_title: "Trợ lý AeroTransit AI",
    ai_sub: "Tư vấn thông minh theo thời gian bay của bạn",
    qq_1: "Đi bằng xe gì tiện nhất?",
    qq_2: "Có món nào ít cay, dễ ăn?",
    qq_3: "Trời mưa thì đi đâu hợp?",
    chat_ph: "Hỏi nhanh AI về đường đi, ăn uống, hành lý...",
    btn_send: "Gửi",
    sec_spots: "Điểm dừng được chọn dành cho bạn",
    sec_timeline: "Lịch trình từng chặng",
    chip_safe: "✓ Đã dự phòng 60 phút",
    min_visit: "Tham quan ~{m} phút",
    dist_km: "Cách sân bay {d} km",
    v_eyebrow: "📸 Cẩm nang ẩm thực & di sản",
    v_title: "Ống kính Ẩm thực & Văn hóa AI",
    v_desc: "Chạm chọn đặc trưng Đồng Nai hoặc chụp ảnh trực tiếp để AI kể câu chuyện nguồn gốc bằng ngôn ngữ của bạn và nhắc dị ứng thực phẩm.",
    v_pick: "Chọn nhanh đặc sản địa phương",
    v_or: "hoặc chụp từ điện thoại",
    v_upload: "Chụp hoặc chọn ảnh món ăn, gốm, biển hiệu",
    v_upload_sub: "Tự động nhận diện và cảnh báo thành phần dị ứng",
    v_analyze: "✨ Phân tích ảnh bằng AI",
    v_story_lbl: "Câu chuyện văn hóa",
    v_tip_lbl: "Gợi ý thưởng thức",
    v_allergy_lbl: "Lưu ý thành phần dị ứng",
    o_eyebrow: "🎁 Giao nhanh tại cổng chờ bay",
    o_title: "Đặc sản OCOP Đồng Nai chuẩn xách tay",
    o_desc: "Tất cả quà tặng đều đạt chuẩn OCOP 4 sao, đóng gói an toàn qua cửa soi chiếu và giao tận cửa lên máy bay trong 15 đến 25 phút.",
    o_bag: "Giỏ quà của bạn",
    o_fast: "15 đến 25 phút",
    o_empty: "Bạn chưa chọn món quà nào. Hãy nhấn nút Thêm ở bên trái.",
    o_total: "Tạm tính",
    o_gate: "Cổng chờ",
    o_flight: "Mã chuyến bay",
    o_name: "Tên người nhận",
    o_submit: "Xác nhận giao tại cổng bay",
    o_add: "+ Thêm",
    o_deliv: "Giao ~{m}p",
    o_cabin: "Chuẩn xách tay",
    m_order_ok: "Đặt quà thành công!",
    m_order_code: "Mã nhận quà tại cổng",
    m_order_msg: "Quà OCOP sẽ được giao tới {g} trong khoảng {m} phút.",
    m_done: "Hoàn tất",
    footer_school: "Đại học Công nghệ Đồng Nai (DNTU)",
    mob_cart: "Xem giỏ quà",
  },
  en: {
    splash_sub: "Smart Layover Companion at Long Thanh Airport",
    nav_planner: "Itinerary",
    nav_vision: "AI Lens",
    nav_ocop: "Gate Gifts",
    m_planner: "Trip",
    m_vision: "AI Lens",
    m_ocop: "Gifts",
    hero_badge: "✈️ Long Thanh Airport • Dong Nai",
    hero_title: "Explore Dong Nai effortlessly. Always back on time.",
    hero_desc: "Pick your layover window and let AI handle immigration checks, traffic buffers, and the safest scenic stops curated just for you.",
    feat_1: "🛡️ 60-min safety buffer",
    feat_2: "🌐 4 languages live",
    feat_3: "🎁 OCOP gifts to your gate",
    q_time: "1. How long is your layover?",
    dur_short: "Short",
    dur_half: "Half day",
    dur_mid: "Relaxed",
    dur_full: "Full day",
    dur_long: "Extended",
    lbl_arrival: "Arrival time",
    lbl_flight: "Flight type",
    opt_int: "International",
    opt_dom: "Domestic",
    q_exit: "2. Can you exit the airport?",
    visa_yes: "✅ Exit airport",
    visa_no: "🛂 Stay inside",
    q_style: "3. What do you enjoy?",
    lbl_peak: "Busy traffic",
    int_eco: "🌿 Nature",
    int_culture: "🏺 Culture",
    int_food: "🍜 Food",
    btn_plan: "✨ Build my safe itinerary",
    btn_planning: "Building itinerary...",
    btn_go_ocop: "🎁 Browse gate-delivered gifts →",
    status_safe: "🛡️ Safe in-terminal mode",
    status_go: "✓ Safe to explore",
    head_safe: "Relax inside the terminal to protect your flight!",
    head_go: "You can safely explore {n} stops in Dong Nai!",
    sub_safe: "Your current window is best spent inside. Browse local culture stories or order OCOP gifts delivered to your gate in 15 to 25 minutes.",
    sub_go: "You have {t} of real exploration after airport checks, transit, and a full 60-minute safety cushion.",
    stub_safe: "Be at boarding gate",
    stub_go: "Depart back to LTIA",
    lbl_arr: "Arrival",
    lbl_next: "Next flight",
    leg_airport: "Checks",
    leg_travel: "Transit",
    leg_buffer: "Buffer",
    leg_play: "Explore",
    ai_title: "AeroTransit AI Assistant",
    ai_sub: "Tailored guidance for your flight schedule",
    qq_1: "Best ride from airport?",
    qq_2: "Mild, less-spicy dishes?",
    qq_3: "Where to go if it rains?",
    chat_ph: "Ask AI about rides, food, luggage...",
    btn_send: "Ask",
    sec_spots: "Curated stops for your layover",
    sec_timeline: "Step-by-step schedule",
    chip_safe: "✓ 60-min buffer included",
    min_visit: "Visit ~{m} min",
    dist_km: "{d} km away",
    v_eyebrow: "📸 Food & heritage guide",
    v_title: "AI Culinary & Culture Lens",
    v_desc: "Tap a Dong Nai highlight or snap a photo to hear its cultural story in your language and spot food allergens right away.",
    v_pick: "Try a local signature",
    v_or: "or take a photo",
    v_upload: "Snap or choose food, pottery, or signage",
    v_upload_sub: "Instant story translation and allergen notes",
    v_analyze: "✨ Analyze with AI",
    v_story_lbl: "Cultural story",
    v_tip_lbl: "Tasting tip",
    v_allergy_lbl: "Allergen notes",
    o_eyebrow: "🎁 Gate delivery express",
    o_title: "Cabin-ready Dong Nai OCOP Gifts",
    o_desc: "Every gift is OCOP 4-star certified, security compliant, and delivered straight to your boarding gate in 15 to 25 minutes.",
    o_bag: "Your gift bag",
    o_fast: "15 to 25 min",
    o_empty: "No gifts yet. Tap Add on any item to get started.",
    o_total: "Subtotal",
    o_gate: "Gate",
    o_flight: "Flight code",
    o_name: "Recipient name",
    o_submit: "Confirm gate delivery",
    o_add: "+ Add",
    o_deliv: "~{m}m delivery",
    o_cabin: "Carry-on safe",
    m_order_ok: "Gift order confirmed!",
    m_order_code: "Pickup code at gate",
    m_order_msg: "Your OCOP gifts will arrive at {g} in about {m} minutes.",
    m_done: "Done",
    footer_school: "Dong Nai Technology University (DNTU)",
    mob_cart: "View gift bag",
  },
  ko: {
    splash_sub: "롱탄 공항 스마트 환승 여행 도우미",
    nav_planner: "여정 설계",
    nav_vision: "AI 렌즈",
    nav_ocop: "게이트 선물",
    m_planner: "여정",
    m_vision: "AI 렌즈",
    m_ocop: "선물",
    hero_badge: "✈️ 롱탄 국제공항 • 동나이",
    hero_title: "동나이를 여유롭게 여행하세요. 탑승 시간은 완벽히 지킵니다.",
    hero_desc: "환승 시간을 선택하면 AI가 출입국 수속과 교통 여유를 계산해 가장 안전한 맞춤 코스를 제안합니다.",
    feat_1: "🛡️ 60분 안전 여유 확보",
    feat_2: "🌐 4개 국어 즉시 지원",
    feat_3: "🎁 탑승구 OCOP 선물 배달",
    q_time: "1. 환승 대기 시간은 얼마인가요?",
    dur_short: "단기",
    dur_half: "반나절",
    dur_mid: "여유",
    dur_full: "종일",
    dur_long: "장기",
    lbl_arrival: "도착 시각",
    lbl_flight: "항공편 유형",
    opt_int: "국제선",
    opt_dom: "국내선",
    q_exit: "2. 공항 밖으로 나갈 수 있나요?",
    visa_yes: "✅ 외부 이동 가능",
    visa_no: "🛂 터미널 내 체류",
    q_style: "3. 선호하는 여행 스타일",
    lbl_peak: "혼잡 시간대",
    int_eco: "🌿 자연",
    int_culture: "🏺 문화",
    int_food: "🍜 미식",
    btn_plan: "✨ 안전 환승 코스 만들기",
    btn_planning: "코스 계산 중...",
    btn_go_ocop: "🎁 탑승구 배달 선물 보기 →",
    status_safe: "🛡️ 터미널 내 안전 모드",
    status_go: "✓ 안전한 외부 여행 가능",
    head_safe: "항공편 보호를 위해 터미널 내에서 쉬어보세요!",
    head_go: "동나이 추천 명소 {n}곳을 여유롭게 다녀올 수 있습니다!",
    sub_safe: "현재 대기 시간은 공항 내부 휴식이 가장 안전합니다. 15~25분 내로 탑승구에서 OCOP 특산품을 받아보세요.",
    sub_go: "수속, 이동, 60분 안전 여유 시간을 제외하고 실제 체험 시간 {t}이 확보됩니다.",
    stub_safe: "탑승구 도착 권장",
    stub_go: "공항 복귀 출발",
    lbl_arr: "도착",
    lbl_next: "다음 항공편",
    leg_airport: "수속",
    leg_travel: "이동",
    leg_buffer: "여유",
    leg_play: "체험",
    ai_title: "AeroTransit AI 도우미",
    ai_sub: "항공 일정에 맞춘 실시간 여행 안내",
    qq_1: "가장 편한 이동 수단은?",
    qq_2: "맵지 않고 담백한 음식은?",
    qq_3: "비가 오면 어디가 좋을까요?",
    chat_ph: "교통, 음식, 수하물에 대해 물어보세요...",
    btn_send: "전송",
    sec_spots: "맞춤 추천 방문지",
    sec_timeline: "시간대별 상세 일정",
    chip_safe: "✓ 60분 안전 여유 포함",
    min_visit: "체류 약 {m}분",
    dist_km: "공항에서 {d}km",
    v_eyebrow: "📸 미식 & 문화 가이드",
    v_title: "AI 미식 & 문화 렌즈",
    v_desc: "동나이 대표 항목을 선택하거나 사진을 올리면 AI가 한국어로 유래와 알레르기 성분을 안내합니다.",
    v_pick: "대표 특산품 빠르게 보기",
    v_or: "또는 사진 촬영하기",
    v_upload: "음식, 도자기, 안내판 사진 선택",
    v_upload_sub: "자동 인식 및 알레르기 성분 안내",
    v_analyze: "✨ AI로 사진 분석",
    v_story_lbl: "문화 스토리",
    v_tip_lbl: "즐기는 팁",
    v_allergy_lbl: "알레르기 주의 성분",
    o_eyebrow: "🎁 탑승구 빠른 배송",
    o_title: "기내 반입 가능한 동나이 OCOP 선물",
    o_desc: "모든 상품은 OCOP 4성 인증을 받았으며 15~25분 내에 탑승구로 안전하게 전달됩니다.",
    o_bag: "선물 장바구니",
    o_fast: "15~25분",
    o_empty: "선택한 선물이 없습니다. 왼쪽에서 추가를 눌러주세요.",
    o_total: "합계",
    o_gate: "탑승구",
    o_flight: "항공편명",
    o_name: "수령인 이름",
    o_submit: "탑승구 배달 확정",
    o_add: "+ 추가",
    o_deliv: "약 {m}분 배달",
    o_cabin: "기내 반입 가능",
    m_order_ok: "선물 주문이 완료되었습니다!",
    m_order_code: "게이트 수령 코드",
    m_order_msg: "주문하신 OCOP 선물이 약 {m}분 후 {g}로 도착합니다.",
    m_done: "확인",
    footer_school: "동나이 공과대학교 (DNTU)",
    mob_cart: "장바구니 보기",
  },
  ja: {
    splash_sub: "ロンタン国際空港のスマート乗り継ぎ案内",
    nav_planner: "ルート作成",
    nav_vision: "AIレンズ",
    nav_ocop: "ゲート土産",
    m_planner: "ルート",
    m_vision: "AIレンズ",
    m_ocop: "お土産",
    hero_badge: "✈️ ロンタン国際空港 • ドンナイ",
    hero_title: "ドンナイを満喫。搭乗時刻はしっかり厳守。",
    hero_desc: "乗り継ぎ時間を選ぶだけで、手続きや渋滞の余裕を計算し、安全に楽しめる最適プランをご提案します。",
    feat_1: "🛡️ 60分の安全余裕を確保",
    feat_2: "🌐 4言語に完全対応",
    feat_3: "🎁 搭乗ゲートへOCOP配送",
    q_time: "1. 乗り継ぎ時間はどれくらいですか？",
    dur_short: "短時間",
    dur_half: "半日",
    dur_mid: "ゆとり",
    dur_full: "終日",
    dur_long: "長期",
    lbl_arrival: "到着時刻",
    lbl_flight: "便の種類",
    opt_int: "国際線",
    opt_dom: "国内線",
    q_exit: "2. 空港外へ出られますか？",
    visa_yes: "✅ 外出できます",
    visa_no: "🛂 ターミナル滞在",
    q_style: "3. ご希望の体験",
    lbl_peak: "混雑時間帯",
    int_eco: "🌿 自然",
    int_culture: "🏺 文化",
    int_food: "🍜 グルメ",
    btn_plan: "✨ 安全プランを作成する",
    btn_planning: "プランを計算中...",
    btn_go_ocop: "🎁 ゲートお届け土産を見る →",
    status_safe: "🛡️ ターミナル安心モード",
    status_go: "✓ 外出観光が可能",
    head_safe: "フライトを守るため、空港内でのんびりお過ごしください",
    head_go: "ドンナイのおすすめ{n}スポットを安全に巡れます",
    sub_safe: "現在の待ち時間は空港内での滞在が最適です。15〜25分でOCOP名産品をゲートにお届けします。",
    sub_go: "手続き・移動・60分の安全余裕を差し引いても、実際に{t}楽しめます。",
    stub_safe: "ゲート集合目安",
    stub_go: "空港へ出発",
    lbl_arr: "到着",
    lbl_next: "次の便",
    leg_airport: "手続き",
    leg_travel: "移動",
    leg_buffer: "余裕",
    leg_play: "体験",
    ai_title: "AeroTransit AIアシスタント",
    ai_sub: "あなたの便に合わせたスマート案内",
    qq_1: "空港からの移動手段は？",
    qq_2: "辛くない食べやすい料理は？",
    qq_3: "雨の日におすすめの場所は？",
    chat_ph: "移動・食事・荷物について質問する...",
    btn_send: "送信",
    sec_spots: "おすすめの立ち寄り先",
    sec_timeline: "タイムスケジュール",
    chip_safe: "✓ 60分の安全余裕込み",
    min_visit: "滞在 約{m}分",
    dist_km: "空港から {d}km",
    v_eyebrow: "📸 グルメ & 文化ガイド",
    v_title: "AIグルメ & 文化レンズ",
    v_desc: "名産を選ぶか写真をアップロードすると、由来とアレルゲン情報を日本語でご案内します。",
    v_pick: "代表的な名物を試す",
    v_or: "または写真を撮影",
    v_upload: "料理・陶器・看板の写真を選択",
    v_upload_sub: "自動認識とアレルゲン表示に対応",
    v_analyze: "✨ AIで写真を解析",
    v_story_lbl: "文化ストーリー",
    v_tip_lbl: "楽しみ方のヒント",
    v_allergy_lbl: "アレルギー注意",
    o_eyebrow: "🎁 搭乗ゲートお届け便",
    o_title: "機内持ち込み対応のOCOPお土産",
    o_desc: "すべてOCOP 4つ星認証済み。保安基準対応の包装で15〜25分以内に搭乗ゲートへお届けします。",
    o_bag: "ギフトバッグ",
    o_fast: "15〜25分",
    o_empty: "まだ商品が選ばれていません。左のボタンから追加してください。",
    o_total: "小計",
    o_gate: "搭乗ゲート",
    o_flight: "便名",
    o_name: "お受け取り名",
    o_submit: "ゲート受け取りを確定",
    o_add: "+ 追加",
    o_deliv: "約{m}分でお届け",
    o_cabin: "機内持ち込み可",
    m_order_ok: "ご注文が完了しました",
    m_order_code: "ゲート受取コード",
    m_order_msg: "OCOPギフトは約{m}分で{g}へお届けします。",
    m_done: "完了",
    footer_school: "ドンナイ工科大学 (DNTU)",
    mob_cart: "バッグを見る",
  },
};

const ZOOM_STEPS = [88, 94, 100, 108, 116];

const state = {
  lang: localStorage.getItem("aero_lang") || "vi",
  theme: localStorage.getItem("aero_theme") || "light",
  zoomIdx: Number(localStorage.getItem("aero_zoom_idx") ?? 2),
  activeTab: "planner",
  useBackend: false,
  catalog: null,
  lastPlan: null,
  layoverHours: 7,
  visaEligible: true,
  selectedSampleId: "goi-buoi",
  uploadedB64: null,
  uploadedMime: "image/jpeg",
  cart: {},
};

const t = (key, vars = {}) => {
  let s = (I18N[state.lang] && I18N[state.lang][key]) || I18N.vi[key] || key;
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
  return s;
};
const loc = (obj) => (obj && typeof obj === "object" ? obj[state.lang] || obj.vi || Object.values(obj)[0] : String(obj || ""));
const formatVnd = (n) => `${Number(n || 0).toLocaleString("vi-VN")}đ`;
const pad2 = (n) => String(n).padStart(2, "0");
const parseHHMM = (s) => {
  const [h, m] = (s || "09:00").split(":").map(Number);
  return (Number.isFinite(h) ? h : 9) * 60 + (Number.isFinite(m) ? m : 0);
};
const fmtHHMM = (m) => {
  const n = ((m % 1440) + 1440) % 1440;
  return `${pad2(Math.floor(n / 60))}:${pad2(n % 60)}`;
};
const fmtDuration = (mins) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (state.lang === "en") return h ? (m ? `${h}h ${m}m` : `${h}h`) : `${m}m`;
  if (state.lang === "ko") return h ? (m ? `${h}시간 ${m}분` : `${h}시간`) : `${m}분`;
  if (state.lang === "ja") return h ? (m ? `${h}時間${m}分` : `${h}時間`) : `${m}分`;
  return h ? (m ? `${h} giờ ${m} phút` : `${h} giờ`) : `${m} phút`;
};

// ---------- Custom Scenic SVG Artwork ----------
function getScenicSvg(theme) {
  const palettes = {
    river: ["#0369A1", "#0D9488", "#7DD3FC", "#0F766E"],
    waterfall: ["#0F766E", "#0284C7", "#99F6E4", "#115E59"],
    temple: ["#1E3A8A", "#0369A1", "#FBBF24", "#172554"],
    pottery: ["#0E7490", "#0D9488", "#5EEAD4", "#164E63"],
    pomelo: ["#B45309", "#15803D", "#FDE68A", "#166534"],
    lake: ["#0C4A6E", "#0284C7", "#BAE6FD", "#0F172A"],
    culinary: ["#C2410C", "#D97706", "#FED7AA", "#9A3412"],
    park: ["#047857", "#0284C7", "#6EE7B7", "#065F46"],
  };
  const [c1, c2, acc, dark] = palettes[theme] || palettes.river;
  const uid = `${theme}_${Math.random().toString(36).slice(2, 6)}`;
  return `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g_${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="400" height="160" fill="url(#g_${uid})"/>
    <circle cx="318" cy="42" r="34" fill="${acc}" opacity="0.28"/>
    <circle cx="318" cy="42" r="19" fill="${acc}" opacity="0.5"/>
    <path d="M0 112 Q95 66 195 104 T400 94 L400 160 L0 160 Z" fill="${dark}" opacity="0.34"/>
    <path d="M0 128 Q120 98 250 126 T400 116 L400 160 L0 160 Z" fill="${dark}" opacity="0.56"/>
    <path d="M40 132 C120 118, 220 144, 380 128" stroke="${acc}" stroke-width="2" fill="none" opacity="0.45"/>
  </svg>`;
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", async () => {
  const qs = new URLSearchParams(location.search);
  if (["vi", "en", "ko", "ja"].includes(qs.get("lang"))) state.lang = qs.get("lang");
  if (["light", "dark"].includes(qs.get("theme"))) state.theme = qs.get("theme");
  applyTheme(state.theme);
  applyZoom(state.zoomIdx);
  if (qs.get("nosplash") === "1") {
    document.getElementById("introSplash")?.classList.add("hidden");
  } else {
    initIntroSplash();
  }
  bindEvents();
  await initDataSource();
  applyStaticI18n();
  renderVisionSamples();
  renderOcopProducts();
  renderCart();
  await runPlan();
  await loadVisionSample(state.selectedSampleId);
});

function initIntroSplash() {
  const splash = document.getElementById("introSplash");
  if (!splash) return;
  const dismiss = () => {
    splash.classList.add("is-leaving");
    setTimeout(() => splash.classList.add("hidden"), 540);
  };
  splash.addEventListener("click", dismiss);
  setTimeout(dismiss, 980);
}

async function initDataSource() {
  const isStaticGithubPages = location.hostname.endsWith("github.io");
  if (!isStaticGithubPages) {
    try {
      const res = await fetch("/api/catalog", { cache: "no-store" });
      const ctype = res.headers.get("content-type") || "";
      if (res.ok && ctype.includes("application/json")) {
        state.catalog = await res.json();
        state.useBackend = true;
        return;
      }
    } catch (_) {
      /* fallback static JSON */
    }
  }
  const res = await fetch("./data/dongnai_data.json");
  state.catalog = await res.json();
  state.useBackend = false;
}

function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", state.theme);
  localStorage.setItem("aero_theme", state.theme);
}

function applyZoom(idx) {
  state.zoomIdx = Math.max(0, Math.min(ZOOM_STEPS.length - 1, idx));
  const pct = ZOOM_STEPS[state.zoomIdx];
  document.documentElement.style.fontSize = `${(16 * pct) / 100}px`;
  document.getElementById("zoomVal").textContent = `${pct}%`;
  localStorage.setItem("aero_zoom_idx", String(state.zoomIdx));
}

function applyStaticI18n() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === state.lang);
  });
}

function bindEvents() {
  // Brand home
  document.getElementById("brandHomeLink").addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("planner");
  });

  // Tab buttons (both desktop & mobile bottom nav)
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  document.getElementById("jumpToOcopBtn").addEventListener("click", () => switchTab("ocop"));

  // Language switcher -> translates ENTIRE page smoothly!
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (btn.dataset.lang === state.lang) return;
      state.lang = btn.dataset.lang;
      localStorage.setItem("aero_lang", state.lang);
      applyStaticI18n();
      renderVisionSamples();
      renderOcopProducts();
      renderCart();
      document.getElementById("chatReplyBox").classList.add("hidden");
      await runPlan();
      if (!state.uploadedB64) await loadVisionSample(state.selectedSampleId);
    });
  });

  // Zoom controls
  document.getElementById("zoomOutBtn").addEventListener("click", () => applyZoom(state.zoomIdx - 1));
  document.getElementById("zoomInBtn").addEventListener("click", () => applyZoom(state.zoomIdx + 1));

  // Theme toggle
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  // Duration pills
  document.querySelectorAll(".dur-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".dur-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.layoverHours = Number(pill.dataset.hours);
      document.getElementById("arrivalTime").value = pill.dataset.arrival;
      setVisa(pill.dataset.visa === "true");
    });
  });

  // Visa toggle
  document.getElementById("visaYesBtn").addEventListener("click", () => setVisa(true));
  document.getElementById("visaNoBtn").addEventListener("click", () => setVisa(false));

  // Interest chips
  document.querySelectorAll("#interestChips input").forEach((cb) => {
    cb.addEventListener("change", () => cb.parentElement.classList.toggle("active", cb.checked));
  });

  // Plan submit
  document.getElementById("planForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    await runPlan(true);
  });

  // Quick ask & chat
  document.querySelectorAll(".quick-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("chatInput").value = btn.textContent;
      askChat(btn.textContent);
    });
  });
  document.getElementById("chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("chatInput").value.trim();
    if (q) askChat(q);
  });

  // Vision upload
  document.getElementById("visionFileInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.uploadedB64 = reader.result;
      state.uploadedMime = file.type || "image/jpeg";
      document.getElementById("imagePreview").src = reader.result;
      document.getElementById("imagePreviewWrap").classList.remove("hidden");
    };
    reader.readAsDataURL(file);
  });
  document.getElementById("analyzeUploadBtn").addEventListener("click", analyzeUploadedImage);

  // OCOP order & mobile cart FAB
  document.getElementById("ocopOrderForm").addEventListener("submit", submitOcopOrder);
  document.getElementById("mobileCartFab").addEventListener("click", () => {
    document.getElementById("bagPanel").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Modal close with outro animation
  const closeModal = () => {
    const modal = document.getElementById("orderModal");
    const card = document.getElementById("orderModalCard");
    modal.classList.add("is-leaving");
    card.classList.add("is-leaving");
    setTimeout(() => {
      modal.classList.add("hidden");
      modal.classList.remove("is-leaving");
      card.classList.remove("is-leaving");
    }, 190);
  };
  document.getElementById("closeOrderModalBtn").addEventListener("click", closeModal);
  document.getElementById("doneOrderModalBtn").addEventListener("click", closeModal);
  document.getElementById("orderModal").addEventListener("click", (e) => {
    if (e.target.id === "orderModal") closeModal();
  });
}

function setVisa(ok) {
  state.visaEligible = ok;
  document.getElementById("visaYesBtn").classList.toggle("active", ok);
  document.getElementById("visaNoBtn").classList.toggle("active", !ok);
}

function switchTab(nextTab) {
  if (nextTab === state.activeTab) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const currentPanel = document.getElementById(`tab-${state.activeTab}`);
  const nextPanel = document.getElementById(`tab-${nextTab}`);
  document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tab === nextTab));

  currentPanel.classList.add("is-leaving");
  setTimeout(() => {
    currentPanel.classList.remove("active", "is-leaving");
    nextPanel.classList.add("active");
    state.activeTab = nextTab;
    updateMobileFab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 150);
}

// ---------- Client-side Engine (matches backend/engine.py for GitHub Pages) ----------
function computePlanClient(payload) {
  const destinations = state.catalog.destinations;
  const lang = state.lang;
  const hours = Math.max(1, Math.min(24, Number(payload.layover_hours)));
  const totalMin = Math.round(hours * 60);
  const tImm = payload.flight_type === "domestic" ? 20 : 45;
  const tSec = payload.flight_type === "domestic" ? 50 : 75;
  const alpha = payload.peak_traffic ? 1.45 : 1.15;
  const buffer = 60;
  const arrMin = parseHHMM(payload.arrival_time);
  const nextMin = arrMin + totalMin;
  const net = totalMin - (tImm + tSec) - buffer;

  const isSafe = !payload.visa_eligible || hours < 4.5 || net < 130;
  if (isSafe) {
    const timelineCopy = {
      vi: [
        ["Thư giãn và khám phá văn hóa Đồng Nai tại sảnh", "Mở mục Ống kính AI để đọc câu chuyện ẩm thực, làng nghề bằng 4 ngôn ngữ.", "terminal"],
        ["Đặt đặc sản OCOP giao tận cổng chờ bay", "Bưởi Tân Triều, gốm Biên Hòa mini, trái cây sấy chuẩn xách tay, giao trong 15 đến 25 phút.", "ocop"],
        ["Có mặt tại cửa ra máy bay", "Thảnh thơi lên chuyến bay kế tiếp với sự an tâm trọn vẹn.", "alert"],
      ],
      en: [
        ["Unwind with Dong Nai stories inside the terminal", "Open AI Lens to explore local cuisine and heritage in 4 languages.", "terminal"],
        ["Order OCOP gifts straight to your gate", "Tan Trieu pomelo, mini ceramics, and dried fruits delivered in 15 to 25 minutes.", "ocop"],
        ["Arrive comfortably at your boarding gate", "Board your onward flight relaxed with zero delay risk.", "alert"],
      ],
      ko: [
        ["터미널에서 동나이 문화 스토리 즐기기", "AI 렌즈로 현지 음식과 도자기 이야기를 4개 국어로 만나보세요.", "terminal"],
        ["탑승구로 OCOP 특산품 주문하기", "기내 반입 가능한 선물을 15~25분 내로 받아보세요.", "ocop"],
        ["여유롭게 탑승구 도착하기", "지연 걱정 없이 다음 항공편에 탑승하세요.", "alert"],
      ],
      ja: [
        ["ターミナル内でドンナイ文化を楽しむ", "AIレンズで郷土料理や陶器の物語を4言語で閲覧できます。", "terminal"],
        ["OCOP名産品を搭乗ゲートへ注文", "機内対応のギフトを15〜25分でお届けします。", "ocop"],
        ["ゆとりを持って搭乗ゲートに到着", "遅延の心配なく安心して次の便へご搭乗ください。", "alert"],
      ],
    }[lang];

    return {
      mode: "IN_TERMINAL_SAFE",
      allowed_ring: 0,
      budget: {
        total_minutes: totalMin,
        immigration_minutes: tImm,
        security_return_minutes: tSec,
        safety_buffer_minutes: buffer,
        roundtrip_travel_minutes: 0,
        experience_minutes: Math.max(0, totalMin - tSec),
        arrival_time: fmtHHMM(arrMin),
        next_flight_time: fmtHHMM(nextMin),
        must_return_depart_time: fmtHHMM(nextMin - tSec),
      },
      selected_destinations: [],
      timeline: [
        { time: `${fmtHHMM(arrMin)} - ${fmtHHMM(arrMin + 25)}`, title: timelineCopy[0][0], detail: timelineCopy[0][1], type: timelineCopy[0][2] },
        { time: `${fmtHHMM(arrMin + 25)} - ${fmtHHMM(arrMin + 60)}`, title: timelineCopy[1][0], detail: timelineCopy[1][1], type: timelineCopy[1][2] },
        { time: fmtHHMM(nextMin - 45), title: timelineCopy[2][0], detail: timelineCopy[2][1], type: timelineCopy[2][2] },
      ],
    };
  }

  const maxRing = hours <= 7.5 ? 1 : hours <= 14.5 ? 2 : 3;
  const activeInts = payload.interests?.length ? payload.interests : ["eco", "culture", "food"];
  const candidates = destinations.filter((d) => d.ring <= maxRing);
  const pool = (candidates.filter((d) => activeInts.includes(d.category)).length ? candidates.filter((d) => activeInts.includes(d.category)) : candidates)
    .sort((a, b) => ((a.ring === maxRing ? 0 : 1) - (b.ring === maxRing ? 0 : 1)) || (maxRing === 1 ? a.distance_km - b.distance_km : b.visit_duration_minutes - a.visit_duration_minutes));

  const chosen = [];
  for (const s of pool) {
    if (chosen.length >= (maxRing === 1 ? 1 : 3)) break;
    const trial = [...chosen, s];
    const rt = Math.round((2 * Math.max(...trial.map((x) => x.travel_minutes_oneway)) + (trial.length - 1) * 15) * alpha);
    const vis = trial.reduce((acc, x) => acc + x.visit_duration_minutes, 0);
    if (rt + vis <= net) chosen.push(s);
  }
  if (!chosen.length) return computePlanClient({ ...payload, layover_hours: 3.5 });

  chosen.sort((a, b) => a.distance_km - b.distance_km);
  const maxOne = Math.max(...chosen.map((x) => x.travel_minutes_oneway));
  const outMin = Math.round(chosen[0].travel_minutes_oneway * alpha);
  const retMin = Math.round(chosen[chosen.length - 1].travel_minutes_oneway * alpha);
  const totalRt = Math.round((2 * maxOne + (chosen.length - 1) * 15) * alpha);
  const totalVis = chosen.reduce((acc, x) => acc + x.visit_duration_minutes, 0);

  let cur = arrMin + tImm;
  const labels = {
    vi: ["Hạ cánh và làm thủ tục", `Dự trù ${tImm} phút tại Sân bay Long Thành.`, "Di chuyển đến", "Chặng nối ngắn trong khu vực.", "Lên xe về Sân bay Long Thành", "Qua cửa an ninh và lên chuyến bay kế tiếp"],
    en: ["Land and clear airport checks", `Allows ${tImm} min at Long Thanh Airport.`, "Head to", "Short hop within Dong Nai.", "Depart back to Long Thanh Airport", "Clear security and board your flight"],
    ko: ["롱탄 공항 도착 및 수속", `수속 시간 약 ${tImm}분 반영.`, "이동:", "동나이 내 짧은 이동 구간.", "롱탄 공항으로 출발", "보안 검색 및 다음 항공편 탑승"],
    ja: ["ロンタン空港到着と手続き", `手続き時間として約${tImm}分を確保。`, "移動:", "ドンナイ内の短い移動区間。", "ロンタン空港へ出発", "保安検査と搭乗"],
  }[lang];

  const timeline = [{ time: `${fmtHHMM(arrMin)} - ${fmtHHMM(cur)}`, title: labels[0], detail: labels[1], type: "terminal" }];
  timeline.push({ time: `${fmtHHMM(cur)} - ${fmtHHMM(cur + outMin)}`, title: `${labels[2]} ${loc(chosen[0].name)}`, detail: t("dist_km", { d: chosen[0].distance_km }), type: "transit" });
  cur += outMin;
  chosen.forEach((s, i) => {
    const end = cur + s.visit_duration_minutes;
    timeline.push({ time: `${fmtHHMM(cur)} - ${fmtHHMM(end)}`, title: loc(s.name), detail: loc(s.highlights), type: "spot" });
    cur = end;
    if (i < chosen.length - 1) {
      const leg = Math.round(15 * alpha);
      timeline.push({ time: `${fmtHHMM(cur)} - ${fmtHHMM(cur + leg)}`, title: `${labels[2]} ${loc(chosen[i + 1].name)}`, detail: labels[3], type: "transit" });
      cur += leg;
    }
  });
  const mustRet = nextMin - (buffer + tSec + retMin);
  timeline.push({ time: fmtHHMM(mustRet), title: labels[4], detail: t("chip_safe"), type: "alert" });
  timeline.push({ time: `${fmtHHMM(mustRet + retMin)} - ${fmtHHMM(nextMin)}`, title: labels[5], detail: t("lbl_next") + ": " + fmtHHMM(nextMin), type: "terminal" });

  return {
    mode: "OUTSIDE_MICRO_TOUR",
    allowed_ring: Math.max(...chosen.map((s) => s.ring)),
    budget: {
      total_minutes: totalMin,
      immigration_minutes: tImm,
      security_return_minutes: tSec,
      safety_buffer_minutes: buffer,
      roundtrip_travel_minutes: totalRt,
      experience_minutes: totalVis,
      arrival_time: fmtHHMM(arrMin),
      next_flight_time: fmtHHMM(nextMin),
      must_return_depart_time: fmtHHMM(mustRet),
    },
    selected_destinations: chosen,
    timeline,
  };
}

function offlineStory(plan) {
  const b = plan.budget;
  const names = (plan.selected_destinations || []).map((s) => loc(s.name)).join(", ");
  if (plan.mode === "IN_TERMINAL_SAFE") {
    return {
      vi: `Với chuyến bay lúc ${b.next_flight_time}, nghỉ ngơi ngay trong nhà ga là lựa chọn an toàn nhất. Bạn có thể mở Ống kính AI khám phá văn hóa Đồng Nai hoặc đặt quà OCOP giao tận cổng chờ.`,
      en: `For your ${b.next_flight_time} flight, staying inside the terminal keeps things effortless and safe. Browse AI cultural stories or order OCOP gifts straight to your gate.`,
      ko: `${b.next_flight_time} 항공편을 위해 터미널 내에서 편안히 쉬시는 것이 가장 안전합니다. AI 렌즈와 탑승구 배달 선물을 즐겨보세요.`,
      ja: `${b.next_flight_time}発の便に合わせ、空港内でゆっくり過ごすのが最も安心です。AIレンズや搭乗ゲート配送のお土産をご活用ください。`,
    }[state.lang];
  }
  return {
    vi: `Bạn hoàn toàn đủ thời gian khám phá ${names}. Hành trình đã giữ trọn 60 phút dự phòng, chỉ cần khởi hành về sân bay lúc ${b.must_return_depart_time} là kịp chuyến ${b.next_flight_time}.`,
    en: `You have plenty of time to enjoy ${names}. With a 60-minute safety buffer locked in, just depart back by ${b.must_return_depart_time} for your ${b.next_flight_time} flight.`,
    ko: `${names} 코스를 여유롭게 즐기실 수 있습니다. 60분 안전 여유가 확보되어 있으니 ${b.must_return_depart_time}에만 공항으로 출발하세요.`,
    ja: `${names}を安心して満喫できます。60分の安全余裕を含め、${b.must_return_depart_time}に空港へ出発すれば間に合います。`,
  }[state.lang];
}

function offlineChat(question) {
  const q = question.toLowerCase();
  const isRide = /(xe|taxi|grab|ride|car|택시|교통|移動|車)/.test(q);
  const isFood = /(ăn|cay|chay|food|spicy|mild|음식|辛|食)/.test(q);
  const isRain = /(mưa|rain|weather|비|雨)/.test(q);
  if (isRide) {
    return {
      vi: "Từ sân bay Long Thành bạn nên đặt xe công nghệ hoặc taxi điện theo trục QL51 để minh bạch giá và đi nhanh. Đi theo nhóm 3 đến 5 người thì thuê xe khứ hồi theo giờ sẽ chủ động giờ về hơn.",
      en: "Ride-hailing apps or electric taxis along Highway 51 offer transparent fares and smooth rides. For groups, a round-trip hourly car guarantees an on-time return.",
      ko: "51번 국도를 따라 전기 택시나 호출 차량을 이용하면 편리합니다. 일행이 있다면 왕복 시간제 차량을 추천합니다.",
      ja: "国道51号線経由の配車アプリや電気タクシーが便利です。グループなら往復貸切が戻りも安心です。",
    }[state.lang];
  }
  if (isFood) {
    return {
      vi: "Bạn có thể thử gỏi bưởi Tân Triều (yêu cầu không ớt) và trái cây tươi bản địa vì vị thanh mát, rất dễ ăn. Nhớ báo trước nếu bạn dị ứng đậu phộng hoặc hải sản.",
      en: "Try Tan Trieu pomelo salad (ask for no chili) and fresh local fruit for a light, refreshing meal. Just note peanut or shellfish allergies when ordering.",
      ko: "탄찌에우 자몽 샐러드(고추 제외)와 신선한 현지 과일이 담백하고 부담 없습니다. 땅콩이나 해산물 알레르기는 미리 알려주세요.",
      ja: "タンチエウ産ポメロサラダ(唐辛子抜き)や地元フルーツはさっぱり食べやすくおすすめです。アレルギーは事前にお伝えください。",
    }[state.lang];
  }
  if (isRain) {
    return {
      vi: "Trời mưa rất hợp ghé xưởng gốm mỹ nghệ Biên Hòa có mái che, thưởng thức lẩu nóng ven sông hoặc thư giãn tại sảnh nhà ga và nhận quà OCOP tận cổng.",
      en: "On rainy days, covered Bien Hoa pottery workshops, cozy hotpot spots, or terminal relaxation with gate-delivered OCOP gifts are ideal.",
      ko: "비가 올 때는 실내 비엔호아 도자기 공방이나 따뜻한 전골, 혹은 터미널 내 휴식과 OCOP 선물 주문을 추천합니다.",
      ja: "雨の日は屋根のあるビエンホア陶器工房や温かい鍋、または空港内でのお土産受け取りが快適です。",
    }[state.lang];
  }
  return {
    vi: "Hành trình của bạn đã giữ sẵn 60 phút dự phòng an toàn. Bạn có thể hỏi thêm về xe di chuyển, món ăn hoặc chọn mục Quà cổng bay để mua đặc sản xách tay.",
    en: "Your plan already locks in a 60-minute safety cushion. Feel free to ask about transport, food tips, or browse cabin-ready gate gifts.",
    ko: "일정에 이미 60분의 안전 여유 시간이 반영되어 있습니다. 교통이나 맛집, 기내 선물에 대해 더 물어보세요.",
    ja: "すでに60分の安全余裕を含めて計画しています。移動やグルメ、お土産について気軽にご質問ください。",
  }[state.lang];
}

// ---------- Run Plan ----------
async function runPlan(scroll = false) {
  const interests = Array.from(document.querySelectorAll("#interestChips input:checked")).map((c) => c.value);
  const payload = {
    layover_hours: state.layoverHours,
    flight_type: document.getElementById("flightType").value,
    visa_eligible: state.visaEligible,
    peak_traffic: document.getElementById("peakTraffic").checked,
    arrival_time: document.getElementById("arrivalTime").value || "09:00",
    interests,
    language: state.lang,
  };

  const btn = document.getElementById("generatePlanBtn");
  btn.disabled = true;
  btn.textContent = t("btn_planning");

  try {
    let plan;
    if (state.useBackend) {
      try {
        const res = await fetch("/api/plan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("plan_err");
        plan = await res.json();
      } catch (_) {
        plan = computePlanClient(payload);
        plan.ai_story = offlineStory(plan);
      }
    } else {
      plan = computePlanClient(payload);
      plan.ai_story = offlineStory(plan);
    }
    state.lastPlan = plan;
    renderPlan(plan);
    if (scroll) document.getElementById("resultArea").scrollIntoView({ behavior: "smooth", block: "start" });
  } finally {
    btn.disabled = false;
    btn.textContent = t("btn_plan");
  }
}

function renderPlan(plan) {
  const b = plan.budget;
  const isSafe = plan.mode === "IN_TERMINAL_SAFE";
  const spots = plan.selected_destinations || [];
  const area = document.getElementById("resultArea");
  area.classList.remove("is-refreshing");
  void area.offsetWidth;
  area.classList.add("is-refreshing");

  const bp = document.getElementById("boardingPass");
  bp.classList.toggle("safe-mode", isSafe);
  document.getElementById("bpStatusPill").textContent = isSafe ? t("status_safe") : t("status_go");
  document.getElementById("bpRouteCode").textContent = isSafe ? "LTIA • TERMINAL" : "LTIA → DONG NAI → LTIA";
  document.getElementById("bpHeadline").textContent = isSafe
    ? t("head_safe")
    : (state.lang === "en" && spots.length === 1
        ? "You can safely explore 1 stop in Dong Nai!"
        : t("head_go", { n: spots.length }));
  document.getElementById("bpSubtext").textContent = isSafe ? t("sub_safe") : t("sub_go", { t: fmtDuration(b.experience_minutes) });
  document.getElementById("safeCtaWrap").classList.toggle("hidden", !isSafe);
  document.getElementById("stubLabel").textContent = isSafe ? t("stub_safe") : t("stub_go");
  document.getElementById("mustReturnClock").textContent = b.must_return_depart_time;
  document.getElementById("arrTimeEcho").textContent = b.arrival_time;
  document.getElementById("nextFlightClock").textContent = b.next_flight_time;
  document.getElementById("aiStoryText").textContent = plan.ai_story || offlineStory(plan);

  // Visual bar
  const total = Math.max(1, b.total_minutes);
  const airport = b.immigration_minutes + b.security_return_minutes;
  const segs = isSafe
    ? [
        { label: t("leg_airport"), min: b.security_return_minutes, color: "#0F172A" },
        { label: t("leg_play"), min: b.experience_minutes, color: "#FDE68A" },
      ]
    : [
        { label: t("leg_airport"), min: airport, color: "#0F172A" },
        { label: t("leg_travel"), min: b.roundtrip_travel_minutes, color: "#38BDF8" },
        { label: t("leg_buffer"), min: b.safety_buffer_minutes, color: "#FBBF24" },
        { label: t("leg_play"), min: Math.max(0, total - airport - b.roundtrip_travel_minutes - b.safety_buffer_minutes), color: "#34D399" },
      ];
  document.getElementById("budgetBar").innerHTML = segs
    .map((s) => `<div class="bp-seg" style="width:${(s.min / total) * 100}%;background:${s.color}"></div>`)
    .join("");
  document.getElementById("budgetLegend").innerHTML = segs
    .map((s) => `<span><i class="leg-dot" style="background:${s.color}"></i>${s.label}: <strong>${s.min}m</strong></span>`)
    .join("");

  // Spot cards with scenic SVG art
  const spotsSec = document.getElementById("spotsSection");
  if (!isSafe && spots.length) {
    spotsSec.classList.remove("hidden");
    document.getElementById("spotsGrid").innerHTML = spots
      .map(
        (s, idx) => `
        <div class="spot-card" style="animation-delay:${idx * 0.08}s">
          <div class="scenic-banner">
            ${getScenicSvg(s.art_theme)}
            <span class="scenic-badge">${t("dist_km", { d: s.distance_km })}</span>
          </div>
          <div class="spot-body">
            <h4>${loc(s.name)}</h4>
            <p>${loc(s.highlights)}</p>
            <div class="spot-foot">
              <span>${t("min_visit", { m: s.visit_duration_minutes })}</span>
              <span>~${formatVnd(s.estimated_cost_vnd)}</span>
            </div>
          </div>
        </div>`
      )
      .join("");
  } else {
    spotsSec.classList.add("hidden");
  }

  // Timeline stepper
  document.getElementById("timelineList").innerHTML = (plan.timeline || [])
    .map(
      (step) => `
      <div class="step-row type-${step.type}">
        <div class="step-time">${step.time}</div>
        <div class="step-rail"><span class="step-dot"></span><span class="step-line"></span></div>
        <div class="step-card">
          <strong>${step.title}</strong>
          <p>${step.detail}</p>
        </div>
      </div>`
    )
    .join("");
}

async function askChat(question) {
  const box = document.getElementById("chatReplyBox");
  box.classList.remove("hidden");
  box.textContent = "...";
  try {
    if (state.useBackend) {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          language: state.lang,
          layover_hours: state.layoverHours,
          visa_eligible: state.visaEligible,
        }),
      });
      const data = await res.json();
      box.textContent = data.reply || offlineChat(question);
    } else {
      box.textContent = offlineChat(question);
    }
  } catch (_) {
    box.textContent = offlineChat(question);
  }
}

// ---------- Vision ----------
function renderVisionSamples() {
  const grid = document.getElementById("visionSampleGrid");
  grid.innerHTML = state.catalog.culture_lens_samples
    .map(
      (s) => `
      <button type="button" class="sample-card ${s.id === state.selectedSampleId ? "active" : ""}" data-id="${s.id}">
        <div class="sample-ico">${s.icon}</div>
        <strong>${loc(s.title_short)}</strong>
        <small>${loc(s.category_label)}</small>
      </button>`
    )
    .join("");
  grid.querySelectorAll(".sample-card").forEach((btn) => {
    btn.addEventListener("click", async () => {
      state.selectedSampleId = btn.dataset.id;
      state.uploadedB64 = null;
      document.getElementById("imagePreviewWrap").classList.add("hidden");
      grid.querySelectorAll(".sample-card").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      await loadVisionSample(btn.dataset.id);
    });
  });
}

async function loadVisionSample(id) {
  const sample = state.catalog.culture_lens_samples.find((s) => s.id === id) || state.catalog.culture_lens_samples[0];
  const tr = sample.translations[state.lang] || sample.translations.vi;
  renderVisionResult({
    art_theme: sample.art_theme,
    title: tr.title,
    category_label: loc(sample.category_label),
    story: tr.story,
    eating_tip: tr.eating_tip,
    allergens: sample.allergens[state.lang] || sample.allergens.vi,
  });
}

async function analyzeUploadedImage() {
  const frame = document.getElementById("scanFrame");
  frame.classList.add("is-scanning");
  try {
    if (state.useBackend) {
      try {
        const res = await fetch("/api/vision", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            image_base64: state.uploadedB64,
            mime_type: state.uploadedMime,
            language: state.lang,
          }),
        });
        if (!res.ok) throw new Error("vision_err");
        const data = await res.json();
        renderVisionResult({ art_theme: "pottery", ...data });
      } catch (_) {
        await loadVisionSample(state.selectedSampleId);
      }
    } else {
      await new Promise((r) => setTimeout(r, 900));
      await loadVisionSample(state.selectedSampleId);
    }
  } finally {
    frame.classList.remove("is-scanning");
  }
}

function renderVisionResult(data) {
  document.getElementById("guideBanner").innerHTML = getScenicSvg(data.art_theme || "pomelo");
  document.getElementById("visionResCat").textContent = data.category_label;
  document.getElementById("visionResTitle").textContent = data.title;
  document.getElementById("visionResStory").textContent = data.story;
  document.getElementById("visionResTip").textContent = data.eating_tip;
  document.getElementById("visionAllergens").innerHTML = (data.allergens || [])
    .map((a) => `<span class="allergy-pill">${a}</span>`)
    .join("");
}

// ---------- OCOP Shop ----------
function renderOcopProducts() {
  const grid = document.getElementById("ocopGrid");
  grid.innerHTML = state.catalog.ocop_products
    .map(
      (p) => `
      <div class="ocop-card">
        <div class="ocop-art">
          ${getScenicSvg(p.art_theme)}
          <span class="ocop-art-tag">${loc(p.badge)}</span>
          <span class="ocop-art-rate">${p.rating}</span>
        </div>
        <div class="ocop-body">
          <h4>${loc(p.name)}</h4>
          <div class="ocop-origin">${loc(p.origin)} • ${t("o_deliv", { m: p.delivery_minutes })}</div>
          <p class="ocop-story">${loc(p.story)}</p>
          <div class="ocop-foot">
            <div class="ocop-price">
              <strong>${formatVnd(p.price_vnd)}</strong>
              <small>$${p.price_usd.toFixed(1)} • ${t("o_cabin")}</small>
            </div>
            <button type="button" class="add-btn" data-id="${p.id}">${t("o_add")}</button>
          </div>
        </div>
      </div>`
    )
    .join("");

  grid.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cart[btn.dataset.id] = (state.cart[btn.dataset.id] || 0) + 1;
      renderCart();
    });
  });
}

function updateMobileFab() {
  const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
  const fab = document.getElementById("mobileCartFab");
  fab.classList.toggle("hidden", !(state.activeTab === "ocop" && entries.length > 0));
}

function renderCart() {
  const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
  const count = entries.reduce((a, [, q]) => a + q, 0);
  ["cartBadgeDesk", "cartBadgeMob"].forEach((id) => {
    const el = document.getElementById(id);
    el.textContent = count;
    el.classList.toggle("hidden", count === 0);
  });

  const list = document.getElementById("cartItems");
  if (!entries.length) {
    list.innerHTML = `<div class="bag-empty">${t("o_empty")}</div>`;
    document.getElementById("cartTotalText").textContent = "0đ";
    document.getElementById("mobileCartTotal").textContent = "0đ";
    updateMobileFab();
    return;
  }

  let total = 0;
  const pMap = Object.fromEntries(state.catalog.ocop_products.map((p) => [p.id, p]));
  list.innerHTML = entries
    .map(([id, qty]) => {
      const p = pMap[id];
      const sub = p.price_vnd * qty;
      total += sub;
      return `
        <div class="bag-item">
          <div><strong>${loc(p.name)}</strong><span>${formatVnd(sub)}</span></div>
          <div class="qty-grp">
            <button type="button" class="qty-btn" data-id="${id}" data-d="-1">-</button>
            <span>${qty}</span>
            <button type="button" class="qty-btn" data-id="${id}" data-d="1">+</button>
          </div>
        </div>`;
    })
    .join("");

  const totalText = `${formatVnd(total)} ($${(total / 25000).toFixed(1)})`;
  document.getElementById("cartTotalText").textContent = totalText;
  document.getElementById("mobileCartLabel").textContent = `${t("mob_cart")} (${count})`;
  document.getElementById("mobileCartTotal").textContent = formatVnd(total);
  updateMobileFab();

  list.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      state.cart[id] = Math.max(0, (state.cart[id] || 0) + Number(btn.dataset.d));
      if (state.cart[id] === 0) delete state.cart[id];
      renderCart();
    });
  });
}

async function submitOcopOrder(e) {
  e.preventDefault();
  const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
  if (!entries.length) return;
  const gate = document.getElementById("orderGate").value;
  const flight = document.getElementById("orderFlight").value;
  const name = document.getElementById("orderName").value;
  let code = `LTIA-${Math.floor(1000 + Math.random() * 9000)}`;
  let mins = 20;

  if (state.useBackend) {
    try {
      const res = await fetch("/api/ocop-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gate,
          flight_code: flight,
          passenger_name: name,
          items: entries.map(([product_id, quantity]) => ({ product_id, quantity })),
        }),
      });
      const data = await res.json();
      code = data.order_code || code;
      mins = data.estimated_delivery_minutes || mins;
    } catch (_) {
      /* keep local code */
    }
  }

  document.getElementById("orderModalCode").textContent = code;
  document.getElementById("orderModalMsg").textContent = t("m_order_msg", { g: `Gate ${gate}`, m: mins });
  document.getElementById("orderModalMeta").textContent = `${name} • ${flight} • Gate ${gate}`;
  document.getElementById("orderModal").classList.remove("hidden");
  state.cart = {};
  renderCart();
}
