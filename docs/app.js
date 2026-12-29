/*
 * AeroTransit DongNai AI v4.0
 * Bespoke Vector Icon Suite + Realtime GMT+7 Clock + Opening-Hours AI Engine
 * + Multi-Turn AI Concierge + Compact Preferences Popover + 4-Language Live i18n
 * Zero Unicode emojis. Zero em-dash characters.
 */

const AERO_ICONS = {
  plane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18.5c3.5-7 9-11 17-12.5"/><path d="M13 9.2 21 6l-3.2 7.2-2.2-2-2.6-2Z" fill="currentColor" fill-opacity="0.22"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5 5.5-2.1Z" fill="currentColor" fill-opacity="0.18"/></svg>`,
  lens: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V6.5A2.5 2.5 0 0 1 6.5 4H9"/><path d="M15 4h2.5A2.5 2.5 0 0 1 20 6.5V9"/><path d="M20 15v2.5a2.5 2.5 0 0 1-2.5 2.5H15"/><path d="M9 20H6.5A2.5 2.5 0 0 1 4 17.5V15"/><circle cx="12" cy="12" r="3.6" fill="currentColor" fill-opacity="0.18"/></svg>`,
  gift: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2" fill="currentColor" fill-opacity="0.14"/><path d="M3 10h18M12 10v10"/><path d="M12 10c-2-3.5-5-4-5-1.5S10 10 12 10Zm0 0c2-3.5 5-4 5-1.5S14 10 12 10Z"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity="0.2"/><path d="M12 2.5v2M12 19.5v2M4.8 4.8l1.4 1.4M17.8 17.8l1.4 1.4M2.5 12h2M19.5 12h2M6.2 17.8l-1.4 1.4M19.2 4.8l-1.4 1.4"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3.5a7 7 0 1 0 7.5 9.8A6 6 0 0 1 13 3.5Z" fill="currentColor" fill-opacity="0.2"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5.5c0 4.6 3 8.2 7 9.5 4-1.3 7-4.9 7-9.5V6l-7-3Z" fill="currentColor" fill-opacity="0.16"/><path d="m9.2 12 1.9 1.9 3.7-3.9"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,
  route: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2.2" fill="currentColor" fill-opacity="0.25"/><circle cx="18" cy="6" r="2.2" fill="currentColor" fill-opacity="0.25"/><path d="M8.2 18h5.3a3 3 0 0 0 0-6h-3a3 3 0 0 1 0-6h5.3"/></svg>`,
  eco: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5c-7 0-12 4.5-12 11.5 0 .8.1 1.6.3 2.5 7 0 11.7-5 11.7-14Z" fill="currentColor" fill-opacity="0.16"/><path d="M7 19c1.5-3.5 4.5-6.5 9-9"/></svg>`,
  dining: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16a8 8 0 0 1-16 0Z" fill="currentColor" fill-opacity="0.16"/><path d="M7 20h10M9 8c0-1.5 1-2.5 1-4M14 8c0-1.5 1-2.5 1-4"/></svg>`,
  culture: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10c4-1 7-3.2 9-5.5 2 2.3 5 4.5 9 5.5H3Z" fill="currentColor" fill-opacity="0.18"/><path d="M6 10v8M12 10v8M18 10v8M4 18h16"/></svg>`,
  craft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6M10 4v3l-3 4.5A5.5 5.5 0 0 0 11.6 20h.8A5.5 5.5 0 0 0 17 11.5L14 7V4" fill="currentColor" fill-opacity="0.16"/></svg>`,
  water: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M12 4.5c2 3 4 4.8 4 6.5a4 4 0 1 1-8 0c0-1.7 2-3.5 4-6.5Z" fill="currentColor" fill-opacity="0.16"/></svg>`,
  cafe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10h11v4.5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V10Z" fill="currentColor" fill-opacity="0.16"/><path d="M16 11h2a2.2 2.2 0 1 1 0 4.4h-2M8.5 6.5c0-1 1-1.6 1-2.5M12.5 6.5c0-1 1-1.6 1-2.5"/></svg>`,
  night: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4a7.5 7.5 0 1 0 6 12A6.5 6.5 0 0 1 14 4Z" fill="currentColor" fill-opacity="0.16"/><circle cx="17.5" cy="7.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  souvenir: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1 12H5L6 8Z" fill="currentColor" fill-opacity="0.15"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>`,
  concierge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17h16M6 17a6 6 0 0 1 12 0" fill="currentColor" fill-opacity="0.2"/><path d="M12 8v3M9.5 8h5M3 20h18"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5A2 2 0 0 1 6 6.5h2.2l1.4-2h4.8l1.4 2H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9Z" fill="currentColor" fill-opacity="0.12"/><circle cx="12" cy="13" r="3.4"/></svg>`,
  send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 3-9.5 9.5M21 3l-6.5 18-3-8.5L3 9.5 21 3Z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.2"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a7.5 7.5 0 0 1-11.2 6.5L4 20l1.4-4.2A7.5 7.5 0 1 1 20 12Z"/></svg>`,
};

const iconSvg = (key) => AERO_ICONS[key] || AERO_ICONS.compass;

const I18N = {
  vi: {
    splash_sub: "Trợ lý hành trình quá cảnh tại Sân bay Long Thành",
    fids_live: "Giờ sân bay (GMT+7):",
    fids_guard: "Tự lọc điểm mở cửa & giữ tối thiểu 60p an toàn",
    nav_planner: "Hành trình",
    nav_vision: "Ống kính AI",
    nav_ocop: "Quà cổng bay",
    m_planner: "Hành trình",
    m_vision: "Ống kính AI",
    m_ocop: "Quà cổng bay",
    pref_lang: "Ngôn ngữ",
    pref_theme: "Giao diện",
    theme_light: "Sáng",
    theme_dark: "Tối",
    pref_zoom: "Cỡ chữ dễ đọc",
    zoom_small: "Nhỏ",
    zoom_big: "Lớn",
    hero_badge: "Cảng HKQT Long Thành • Đồng Nai",
    hero_title: "Dạo chơi Đồng Nai thảnh thơi. Luôn đúng giờ lên máy bay.",
    hero_desc: "Đồng bộ trực tiếp giờ sân bay GMT+7, tự động lọc các điểm đang mở cửa, tính sẵn thời gian thủ tục và gợi ý cung đường phù hợp mọi lứa tuổi.",
    feat_1: "Dự phòng an toàn 60p+",
    feat_2: "Tính theo giờ thực tế",
    feat_3: "Quà OCOP giao tận cổng",
    board_title: "BẢNG ĐIỀU PHỐI QUÁ CẢNH",
    board_live: "TRỰC TIẾP",
    bm_venues: "Điểm & Quán",
    bm_ocop: "Quà OCOP",
    bm_lang: "Ngôn ngữ",
    q_step1_t: "Thời gian chờ nối chuyến của bạn",
    q_step1_d: "Chọn nhanh số giờ chờ hoặc tự đặt giờ hạ cánh dự kiến.",
    clk_now: "Lấy giờ thật",
    clk_custom: "Đặt giờ khác",
    dur_short: "Ngắn",
    dur_quick: "Gần sân bay",
    dur_half: "Nửa ngày",
    dur_full: "Trọn ngày",
    dur_long: "Nghỉ dài",
    lbl_arrival: "Giờ bắt đầu tính (GMT+7)",
    live_synced: "Đang đồng bộ",
    manual_mode: "Tự chọn",
    lbl_flight: "Chặng bay",
    opt_int: "Quốc tế (trừ 45p + 75p)",
    opt_dom: "Nội địa (trừ 20p + 50p)",
    q_exit: "Quyền ra khỏi sân bay",
    visa_yes: "Ra ngoài được",
    visa_no: "Ở trong nhà ga",
    q_step2_t: "Trải nghiệm bạn thích & Nhịp độ di chuyển",
    q_step2_d: "Chọn nhiều mục để AI ghép cặp tham quan, ẩm thực và nghỉ ngơi hợp lý nhất.",
    lbl_peak: "Đường đông giờ cao điểm",
    int_eco: "Sinh thái & Hồ thác",
    int_food: "Ẩm thực đặc sản",
    int_culture: "Di sản & Tâm linh",
    int_craft: "Làng nghề Gốm",
    int_water: "Vui chơi nước & SUP",
    int_cafe: "Cà phê vườn & Nghỉ",
    int_night: "Quán ngon chiều tối",
    int_souvenir: "Mua đặc sản làm quà",
    lbl_pace: "Nhịp độ chuyến đi:",
    pace_relaxed: "Thong thả",
    pace_relaxed_d: "Gia đình / Lớn tuổi (+15p dư)",
    pace_balanced: "Cân bằng",
    pace_balanced_d: "Kết hợp tham quan & ăn ngon",
    pace_active: "Năng động",
    pace_active_d: "Khám phá tối đa điểm đẹp",
    btn_plan: "Tạo hành trình an toàn theo giờ thực tế",
    btn_planning: "Đang phân tích giờ mở cửa...",
    status_safe: "Chế độ an toàn trong nhà ga",
    status_go: "Đủ thời gian an toàn",
    head_safe: "Hãy nghỉ ngơi ngay trong nhà ga để bảo đảm giờ bay!",
    head_go: "Gợi ý {n} điểm đang mở cửa phù hợp nhất với bạn!",
    sub_safe: "Theo khung giờ và quỹ thời gian hiện tại, ở lại sảnh nhà ga là lựa chọn thảnh thơi và an toàn nhất.",
    sub_go: "Bạn có {t} trải nghiệm thực tế sau khi đã trừ thủ tục sân bay, đường đi và giữ dư {b} phút dự phòng.",
    closed_note: "Đã tự động bỏ qua {n} điểm đã đóng cửa ở khung giờ này.",
    cost_est: "Chi phí dự kiến:",
    cost_break: "Xe khứ hồi ~{tr} + Vé/Ăn ~{v}",
    btn_go_ocop: "Chọn quà đặc sản giao tận cổng",
    stub_safe: "Có mặt tại cổng bay",
    stub_go: "Khởi hành về LTIA",
    lbl_arr: "Bắt đầu",
    lbl_next: "Chuyến kế tiếp",
    leg_airport: "Thủ tục",
    leg_travel: "Di chuyển",
    leg_buffer: "Dự phòng",
    leg_play: "Trải nghiệm",
    sec_spots: "Điểm dừng đang mở cửa phù hợp nhất",
    badge_open_now: "Đã kiểm tra giờ mở cửa",
    lbl_hours: "Giờ mở cửa",
    lbl_price: "Chi phí tham khảo",
    lbl_addr: "Địa chỉ",
    lbl_tel: "Liên hệ",
    btn_map: "Xem bản đồ",
    btn_ask_spot: "Hỏi AI điểm này",
    ai_title: "Trợ lý Hành trình AeroTransit AI",
    ai_live_tag: "Sẵn sàng",
    ai_sub: "Giải đáp chi tiết giá vé, giờ mở cửa, gửi hành lý, đường đi và điều chỉnh cho gia đình",
    btn_clear_chat: "Xóa hội thoại",
    ai_brief_lbl: "Nhận định nhanh cho lịch trình hiện tại",
    qq_1: "Báo giá vé & giờ mở cửa chi tiết lịch trình này",
    qq_2: "Đi cùng người lớn tuổi hoặc trẻ nhỏ nên chỉnh gì?",
    qq_3: "Gửi hành lý lớn ở đâu tại sân bay Long Thành?",
    qq_4: "Giá xe taxi đi các điểm này khoảng bao nhiêu?",
    qq_5: "Quán ăn nào gần sân bay đang mở cửa lúc này?",
    qq_6: "Nếu trời mưa thì nên đổi sang điểm nào?",
    chat_ph: "Nhập câu hỏi cụ thể về lịch trình, ăn uống, chi phí, dị ứng...",
    btn_send: "Gửi",
    sec_timeline: "Lịch trình từng chặng",
    chip_safe: "Đã dự phòng {m} phút",
    dist_km: "{d} km",
    v_eyebrow: "Cẩm nang ẩm thực & di sản",
    v_title: "Ống kính Ẩm thực & Văn hóa AI",
    v_desc: "Chạm xem món đặc sản có ảnh minh họa thực tế hoặc chụp ảnh trực tiếp để AI giới thiệu nguồn gốc và nhắc dị ứng bằng 4 ngôn ngữ.",
    v_pick: "Chọn nhanh đặc sản Đồng Nai",
    v_or: "hoặc chụp từ điện thoại",
    v_upload: "Chụp hoặc chọn ảnh món ăn, gốm, biển hiệu",
    v_upload_sub: "AI tự động nhận diện và cảnh báo thành phần dị ứng",
    v_analyze: "Phân tích ảnh bằng AI",
    v_story_lbl: "Câu chuyện văn hóa",
    v_tip_lbl: "Gợi ý thưởng thức",
    v_allergy_lbl: "Lưu ý thành phần dị ứng",
    o_eyebrow: "Giao nhanh tại cổng chờ bay",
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
    eta_prefix: "Bay",
    ask_spot_tpl: "Hãy tư vấn chi tiết về {name} (địa chỉ, giờ mở cửa, giá vé/chi phí ăn uống, đi từ sân bay Long Thành mất bao lâu và lưu ý cho khách quá cảnh).",
  },
  en: {
    splash_sub: "Smart Layover Companion at Long Thanh Airport",
    fids_live: "Airport Time (GMT+7):",
    fids_guard: "Live opening-hours filter & 60m+ safety cushion",
    nav_planner: "Itinerary",
    nav_vision: "AI Lens",
    nav_ocop: "Gate Gifts",
    m_planner: "Trip",
    m_vision: "AI Lens",
    m_ocop: "Gifts",
    pref_lang: "Language",
    pref_theme: "Appearance",
    theme_light: "Light",
    theme_dark: "Dark",
    pref_zoom: "Readable Text Size",
    zoom_small: "Small",
    zoom_big: "Large",
    hero_badge: "Long Thanh Airport • Dong Nai",
    hero_title: "Explore Dong Nai effortlessly. Always back on time.",
    hero_desc: "Synced live to airport time (GMT+7). Automatically checks venue opening hours, airport procedures, and tailors stops for every age group.",
    feat_1: "60m+ safety buffer",
    feat_2: "Real-time clock AI",
    feat_3: "OCOP gifts to gate",
    board_title: "TRANSIT DISPATCH BOARD",
    board_live: "LIVE",
    bm_venues: "Spots",
    bm_ocop: "OCOP Gifts",
    bm_lang: "Languages",
    q_step1_t: "Your layover window",
    q_step1_d: "Tap a duration or set your scheduled arrival time.",
    clk_now: "Use live clock",
    clk_custom: "Custom time",
    dur_short: "Short",
    dur_quick: "Near airport",
    dur_half: "Half day",
    dur_full: "Full day",
    dur_long: "Extended",
    lbl_arrival: "Start time (GMT+7)",
    live_synced: "Live sync",
    manual_mode: "Custom",
    lbl_flight: "Flight type",
    opt_int: "International (45m + 75m)",
    opt_dom: "Domestic (20m + 50m)",
    q_exit: "Can you exit the airport?",
    visa_yes: "Exit airport",
    visa_no: "Stay inside",
    q_step2_t: "Preferences & Travel Pace",
    q_step2_d: "Select multiple interests so AI pairs sightseeing, local dining, and comfort smoothly.",
    lbl_peak: "Peak traffic hours",
    int_eco: "Nature & Lakes",
    int_food: "Local Dining",
    int_culture: "Heritage & Temples",
    int_craft: "Pottery Craft",
    int_water: "Water & SUP",
    int_cafe: "Garden Cafes",
    int_night: "Evening Eats",
    int_souvenir: "Local Gifts",
    lbl_pace: "Travel pace:",
    pace_relaxed: "Relaxed",
    pace_relaxed_d: "Family / Seniors (+15m extra)",
    pace_balanced: "Balanced",
    pace_balanced_d: "Mix of sights & dining",
    pace_active: "Active",
    pace_active_d: "Maximize experiences",
    btn_plan: "Build safe live-clock itinerary",
    btn_planning: "Checking open venues...",
    status_safe: "Safe in-terminal mode",
    status_go: "Safe to explore",
    head_safe: "Relax inside the terminal to protect your flight!",
    head_go: "{n} currently open stops match your layover!",
    sub_safe: "For your current time window, unwinding inside the terminal keeps things effortless and safe.",
    sub_go: "You have {t} of real exploration after airport checks, transit, and a {b}-minute safety buffer.",
    closed_note: "Automatically skipped {n} venues that are closed during this time window.",
    cost_est: "Estimated cost:",
    cost_break: "Round-trip ride ~{tr} + Venues/Food ~{v}",
    btn_go_ocop: "Browse gate-delivered OCOP gifts",
    stub_safe: "Be at boarding gate",
    stub_go: "Depart back to LTIA",
    lbl_arr: "Start",
    lbl_next: "Next flight",
    leg_airport: "Checks",
    leg_travel: "Transit",
    leg_buffer: "Buffer",
    leg_play: "Explore",
    sec_spots: "Best open stops for right now",
    badge_open_now: "Opening hours verified",
    lbl_hours: "Hours",
    lbl_price: "Est. cost",
    lbl_addr: "Address",
    lbl_tel: "Phone",
    btn_map: "Open map",
    btn_ask_spot: "Ask AI about this",
    ai_title: "AeroTransit AI Concierge",
    ai_live_tag: "Online",
    ai_sub: "Ask about exact ticket prices, opening hours, luggage storage, rides, or family adjustments",
    btn_clear_chat: "Clear chat",
    ai_brief_lbl: "Live briefing for your itinerary",
    qq_1: "Break down ticket prices & hours for this plan",
    qq_2: "How should I adjust for seniors or kids?",
    qq_3: "Where can I store large bags at LTIA?",
    qq_4: "How much is a taxi to these stops?",
    qq_5: "Which restaurants near the airport are open now?",
    qq_6: "What are the best indoor rainy-day swaps?",
    chat_ph: "Ask anything about your stops, food, prices, or allergies...",
    btn_send: "Send",
    sec_timeline: "Step-by-step schedule",
    chip_safe: "{m}-min buffer included",
    dist_km: "{d} km",
    v_eyebrow: "Food & heritage guide",
    v_title: "AI Culinary & Culture Lens",
    v_desc: "Browse illustrated local signatures or snap a photo for instant stories and allergen alerts in 4 languages.",
    v_pick: "Pick a Dong Nai signature",
    v_or: "or take a photo",
    v_upload: "Snap or choose food, pottery, or signage",
    v_upload_sub: "Instant recognition and allergen notes",
    v_analyze: "Analyze with AI",
    v_story_lbl: "Cultural story",
    v_tip_lbl: "Tasting tip",
    v_allergy_lbl: "Allergen notes",
    o_eyebrow: "Gate delivery express",
    o_title: "Cabin-ready Dong Nai OCOP Gifts",
    o_desc: "All items are OCOP 4-star certified, security compliant, and delivered straight to your gate in 15 to 25 minutes.",
    o_bag: "Your gift bag",
    o_fast: "15 to 25 min",
    o_empty: "Your bag is empty. Tap Add on any item.",
    o_total: "Subtotal",
    o_gate: "Gate",
    o_flight: "Flight code",
    o_name: "Recipient name",
    o_submit: "Confirm gate delivery",
    o_add: "+ Add",
    o_deliv: "~{m}m delivery",
    o_cabin: "Carry-on safe",
    m_order_ok: "Gift order confirmed!",
    m_order_code: "Gate pickup code",
    m_order_msg: "Your OCOP gifts will arrive at {g} in about {m} minutes.",
    m_done: "Done",
    footer_school: "Dong Nai Technology University (DNTU)",
    mob_cart: "View gift bag",
    eta_prefix: "Dep",
    ask_spot_tpl: "Give me practical details about {name} (address, opening hours, ticket/meal cost, drive time from Long Thanh Airport, and tips for transit guests).",
  },
  ko: {
    splash_sub: "롱탄 국제공항 실시간 환승 여행 도우미",
    fids_live: "공항 시각 (GMT+7):",
    fids_guard: "영업시간 자동 확인 및 60분+ 안전 여유",
    nav_planner: "여정 설계",
    nav_vision: "AI 렌즈",
    nav_ocop: "게이트 선물",
    m_planner: "여정",
    m_vision: "AI 렌즈",
    m_ocop: "선물",
    pref_lang: "언어",
    pref_theme: "화면 테마",
    theme_light: "라이트",
    theme_dark: "다크",
    pref_zoom: "글자 크기",
    zoom_small: "작게",
    zoom_big: "크게",
    hero_badge: "롱탄 국제공항 • 동나이",
    hero_title: "동나이를 여유롭게. 탑승 시각은 완벽하게.",
    hero_desc: "현재 공항 시각(GMT+7)을 연동해 지금 운영 중인 명소만 자동 선별하고 모든 세대가 편한 코스를 설계합니다.",
    feat_1: "60분+ 안전 여유",
    feat_2: "실시간 시계 연동",
    feat_3: "탑승구 OCOP 배달",
    board_title: "환승 안내 보드",
    board_live: "실시간",
    bm_venues: "명소·맛집",
    bm_ocop: "OCOP 선물",
    bm_lang: "지원 언어",
    q_step1_t: "환승 대기 시간",
    q_step1_d: "대기 시간을 선택하거나 도착 예정 시각을 직접 입력하세요.",
    clk_now: "현재 시각",
    clk_custom: "직접 입력",
    dur_short: "단기",
    dur_quick: "공항 인근",
    dur_half: "반나절",
    dur_full: "종일",
    dur_long: "장기",
    lbl_arrival: "기준 시각 (GMT+7)",
    live_synced: "실시간 연동",
    manual_mode: "수동 설정",
    lbl_flight: "항공편 유형",
    opt_int: "국제선 (45분+75분)",
    opt_dom: "국내선 (20분+50분)",
    q_exit: "공항 외부 이동 여부",
    visa_yes: "외출 가능",
    visa_no: "터미널 체류",
    q_step2_t: "선호 스타일 & 여행 속도",
    q_step2_d: "여러 항목을 고르면 AI가 관광과 식사를 균형 있게 조합합니다.",
    lbl_peak: "혼잡 시간대",
    int_eco: "자연·호수·폭포",
    int_food: "로컬 맛집",
    int_culture: "역사·사원",
    int_craft: "도자기 공방",
    int_water: "수상 레저·SUP",
    int_cafe: "정원 카페",
    int_night: "저녁·야간 맛집",
    int_souvenir: "특산품 쇼핑",
    lbl_pace: "여행 속도:",
    pace_relaxed: "여유롭게",
    pace_relaxed_d: "가족·어르신 (+15분)",
    pace_balanced: "균형",
    pace_balanced_d: "관광과 미식 조화",
    pace_active: "활동적",
    pace_active_d: "최대한 많은 코스",
    btn_plan: "실시간 안전 여정 만들기",
    btn_planning: "영업시간 확인 중...",
    status_safe: "터미널 안전 모드",
    status_go: "외출 여행 가능",
    head_safe: "항공편 보호를 위해 터미널 내에서 쉬어보세요!",
    head_go: "현재 운영 중인 맞춤 장소 {n}곳을 추천합니다!",
    sub_safe: "현재 시각 기준 공항 내부 휴식이 가장 편안하고 안전합니다.",
    sub_go: "수속, 이동, {b}분 안전 여유를 제외하고 {t} 동안 즐길 수 있습니다.",
    closed_note: "현재 시각에 마감된 장소 {n}곳을 자동으로 제외했습니다.",
    cost_est: "예상 비용:",
    cost_break: "왕복 택시 ~{tr} + 입장·식사 ~{v}",
    btn_go_ocop: "탑승구 배달 선물 보기",
    stub_safe: "탑승구 도착 권장",
    stub_go: "공항 복귀 출발",
    lbl_arr: "출발",
    lbl_next: "다음 항공편",
    leg_airport: "수속",
    leg_travel: "이동",
    leg_buffer: "여유",
    leg_play: "체험",
    sec_spots: "현재 운영 중인 추천 방문지",
    badge_open_now: "영업시간 확인됨",
    lbl_hours: "영업시간",
    lbl_price: "예상 비용",
    lbl_addr: "주소",
    lbl_tel: "연락처",
    btn_map: "지도 보기",
    btn_ask_spot: "AI에게 질문",
    ai_title: "AeroTransit AI 컨시어지",
    ai_live_tag: "상담 가능",
    ai_sub: "요금, 영업시간, 수하물 보관, 택시비, 가족 맞춤 변경 등을 물어보세요",
    btn_clear_chat: "대화 지우기",
    ai_brief_lbl: "현재 일정 핵심 브리핑",
    qq_1: "이 일정의 입장료와 영업시간 자세히 알려줘",
    qq_2: "어르신이나 아이와 갈 때 조정 팁은?",
    qq_3: "롱탄 공항 큰 수하물 보관 장소는?",
    qq_4: "택시 왕복 비용은 대략 얼마인가요?",
    qq_5: "지금 문 연 공항 근처 맛집은 어디인가요?",
    qq_6: "비가 오면 어떤 실내 장소로 바꿀까요?",
    chat_ph: "일정, 음식, 비용, 알레르기에 대해 질문하세요...",
    btn_send: "전송",
    sec_timeline: "시간대별 상세 일정",
    chip_safe: "{m}분 안전 여유",
    dist_km: "{d} km",
    v_eyebrow: "미식 & 문화 가이드",
    v_title: "AI 미식 & 문화 렌즈",
    v_desc: "실제 사진으로 동나이 특산품을 살펴보거나 사진을 올려 4개 국어 해설과 알레르기 정보를 확인하세요.",
    v_pick: "동나이 대표 특산품 선택",
    v_or: "또는 사진 촬영하기",
    v_upload: "음식, 도자기, 안내판 사진 선택",
    v_upload_sub: "자동 인식 및 알레르기 성분 안내",
    v_analyze: "AI로 사진 분석",
    v_story_lbl: "문화 스토리",
    v_tip_lbl: "즐기는 팁",
    v_allergy_lbl: "알레르기 주의 성분",
    o_eyebrow: "탑승구 빠른 배송",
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
    o_deliv: "약 {m}분",
    o_cabin: "기내 반입 가능",
    m_order_ok: "선물 주문 완료!",
    m_order_code: "게이트 수령 코드",
    m_order_msg: "OCOP 선물이 약 {m}분 후 {g}로 도착합니다.",
    m_done: "확인",
    footer_school: "동나이 공과대학교 (DNTU)",
    mob_cart: "장바구니 보기",
    eta_prefix: "출발",
    ask_spot_tpl: "{name}에 대해 주소, 영업시간, 요금, 공항에서의 이동 시간과 팁을 자세히 알려주세요.",
  },
  ja: {
    splash_sub: "ロンタン国際空港 リアルタイム乗り継ぎ案内",
    fids_live: "空港時刻 (GMT+7):",
    fids_guard: "営業中スポット自動選別＆60分+安全余裕",
    nav_planner: "ルート作成",
    nav_vision: "AIレンズ",
    nav_ocop: "ゲート土産",
    m_planner: "ルート",
    m_vision: "AIレンズ",
    m_ocop: "お土産",
    pref_lang: "言語",
    pref_theme: "テーマ",
    theme_light: "ライト",
    theme_dark: "ダーク",
    pref_zoom: "文字サイズ",
    zoom_small: "小",
    zoom_big: "大",
    hero_badge: "ロンタン国際空港 • ドンナイ",
    hero_title: "ドンナイを快適に満喫。搭乗時刻は厳守。",
    hero_desc: "空港の現在時刻(GMT+7)と連動し、営業中の名所を自動選別。あらゆる世代に分かりやすい安全プランを作ります。",
    feat_1: "60分+の安全余裕",
    feat_2: "現在時刻と連動",
    feat_3: "ゲートへOCOP配送",
    board_title: "乗り継ぎ案内ボード",
    board_live: "リアルタイム",
    bm_venues: "観光・食",
    bm_ocop: "OCOP土産",
    bm_lang: "対応言語",
    q_step1_t: "乗り継ぎ待ち時間",
    q_step1_d: "時間を選ぶか、到着予定時刻を設定してください。",
    clk_now: "現在時刻",
    clk_custom: "時刻指定",
    dur_short: "短時間",
    dur_quick: "空港近郊",
    dur_half: "半日",
    dur_full: "終日",
    dur_long: "長期",
    lbl_arrival: "開始時刻 (GMT+7)",
    live_synced: "同期中",
    manual_mode: "手動",
    lbl_flight: "便の種類",
    opt_int: "国際線 (45分+75分)",
    opt_dom: "国内線 (20分+50分)",
    q_exit: "空港外への外出",
    visa_yes: "外出可能",
    visa_no: "ターミナル滞在",
    q_step2_t: "お好みの体験 & ペース",
    q_step2_d: "複数選択するとAIが観光・食事・休憩をバランス良く組み合わせます。",
    lbl_peak: "渋滞時間帯",
    int_eco: "自然・湖・滝",
    int_food: "郷土グルメ",
    int_culture: "歴史・寺院",
    int_craft: "伝統陶芸村",
    int_water: "水遊び・SUP",
    int_cafe: "庭園カフェ",
    int_night: "夜グルメ",
    int_souvenir: "特産品・土産",
    lbl_pace: "移動ペース:",
    pace_relaxed: "ゆったり",
    pace_relaxed_d: "家族・シニア (+15分)",
    pace_balanced: "バランス",
    pace_balanced_d: "観光と食事の両立",
    pace_active: "アクティブ",
    pace_active_d: "できるだけ多く巡る",
    btn_plan: "現在時刻で安全プランを作成",
    btn_planning: "営業状況を確認中...",
    status_safe: "ターミナル安心モード",
    status_go: "外出観光が可能",
    head_safe: "フライトを守るため空港内でお過ごしください",
    head_go: "現在営業中の{n}スポットをご案内します",
    sub_safe: "現在の時間帯はターミナル内での滞在が最も安心です。",
    sub_go: "手続き・移動・{b}分の余裕を除き、実際に{t}楽しめます。",
    closed_note: "現在時刻に営業終了している{n}スポットを除外しました。",
    cost_est: "概算費用:",
    cost_break: "往復タクシー ~{tr} + 施設・食事 ~{v}",
    btn_go_ocop: "ゲートお届け土産を見る",
    stub_safe: "ゲート集合目安",
    stub_go: "空港へ出発",
    lbl_arr: "開始",
    lbl_next: "次の便",
    leg_airport: "手続き",
    leg_travel: "移動",
    leg_buffer: "余裕",
    leg_play: "体験",
    sec_spots: "現在営業中のおすすめスポット",
    badge_open_now: "営業時間確認済み",
    lbl_hours: "営業時間",
    lbl_price: "費用目安",
    lbl_addr: "住所",
    lbl_tel: "電話",
    btn_map: "地図を見る",
    btn_ask_spot: "AIに質問",
    ai_title: "AeroTransit AI コンシェルジュ",
    ai_live_tag: "対応可能",
    ai_sub: "料金、営業時間、荷物預かり、タクシー代、ご家族向け調整をご案内します",
    btn_clear_chat: "履歴クリア",
    ai_brief_lbl: "現在のプラン要点",
    qq_1: "この予定の料金と営業時間を詳しく教えて",
    qq_2: "シニアや子供連れの場合の調整点は？",
    qq_3: "ロンタン空港の大きな荷物預かり場所は？",
    qq_4: "往復タクシー代の目安はいくらですか？",
    qq_5: "今開いている空港近くの食堂は？",
    qq_6: "雨の日はどこへ変更すべきですか？",
    chat_ph: "予定・食事・料金・アレルギーなどお気軽に...",
    btn_send: "送信",
    sec_timeline: "タイムスケジュール",
    chip_safe: "{m}分の安全余裕込み",
    dist_km: "{d} km",
    v_eyebrow: "グルメ & 文化ガイド",
    v_title: "AIグルメ & 文化レンズ",
    v_desc: "実物写真でドンナイ名物を知るか、写真をアップして4言語の解説とアレルゲンを確認できます。",
    v_pick: "代表的な名物を選択",
    v_or: "または写真を撮影",
    v_upload: "料理・陶器・看板の写真を選択",
    v_upload_sub: "自動認識とアレルゲン表示",
    v_analyze: "AIで写真を解析",
    v_story_lbl: "文化ストーリー",
    v_tip_lbl: "楽しみ方のヒント",
    v_allergy_lbl: "アレルギー注意",
    o_eyebrow: "搭乗ゲートお届け便",
    o_title: "機内持ち込み対応のOCOPお土産",
    o_desc: "すべてOCOP 4つ星認証済み。15〜25分以内に搭乗ゲートへお届けします。",
    o_bag: "ギフトバッグ",
    o_fast: "15〜25分",
    o_empty: "まだ商品が選ばれていません。左から追加してください。",
    o_total: "小計",
    o_gate: "搭乗ゲート",
    o_flight: "便名",
    o_name: "お受け取り名",
    o_submit: "ゲート受け取りを確定",
    o_add: "+ 追加",
    o_deliv: "約{m}分",
    o_cabin: "機内持ち込み可",
    m_order_ok: "ご注文完了",
    m_order_code: "ゲート受取コード",
    m_order_msg: "OCOPギフトは約{m}分で{g}へお届けします。",
    m_done: "完了",
    footer_school: "ドンナイ工科大学 (DNTU)",
    mob_cart: "バッグを見る",
    eta_prefix: "発",
    ask_spot_tpl: "{name}の住所、営業時間、料金、空港からの移動時間、乗り継ぎ客向けの注意点を詳しく教えてください。",
  },
};

const ZOOM_STEPS = [88, 94, 100, 108, 116];

const state = {
  lang: localStorage.getItem("aero_lang") || "vi",
  theme: localStorage.getItem("aero_theme") || "light",
  zoomIdx: Number(localStorage.getItem("aero_zoom_idx") ?? 2),
  activeTab: "planner",
  useBackend: false,
  useRealtime: true,
  pace: "balanced",
  catalog: null,
  lastPlan: null,
  layoverHours: 8,
  visaEligible: true,
  selectedSampleId: "goi-ca-bien-hoa",
  uploadedB64: null,
  uploadedMime: "image/jpeg",
  cart: {},
  chatHistory: [],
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

function getVietnamClock() {
  const now = new Date();
  const timeParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const dateParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(now);
  const map = Object.fromEntries(timeParts.map((p) => [p.type, p.value]));
  return {
    hhmm: `${map.hour}:${map.minute}`,
    hhmmss: `${map.hour}:${map.minute}:${map.second}`,
    date: dateParts,
  };
}

function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = iconSvg(el.dataset.icon);
  });
}

function startLiveClock() {
  const tick = () => {
    const clk = getVietnamClock();
    const el = document.getElementById("liveClockDisplay");
    const dEl = document.getElementById("liveDateDisplay");
    if (el) el.textContent = clk.hhmmss;
    if (dEl) dEl.textContent = clk.date;
    if (state.useRealtime) {
      const inp = document.getElementById("arrivalTime");
      if (inp) inp.value = clk.hhmm;
    }
    updateDurationEtas();
  };
  tick();
  setInterval(tick, 1000);
}

function updateDurationEtas() {
  const baseHHMM = state.useRealtime ? getVietnamClock().hhmm : (document.getElementById("arrivalTime")?.value || getVietnamClock().hhmm);
  const baseMin = parseHHMM(baseHHMM);
  document.querySelectorAll("[data-eta-hours]").forEach((el) => {
    const h = Number(el.dataset.etaHours);
    el.textContent = `${t("eta_prefix")} ${fmtHHMM(baseMin + Math.round(h * 60))}`;
  });
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", async () => {
  const qs = new URLSearchParams(location.search);
  if (["vi", "en", "ko", "ja"].includes(qs.get("lang"))) state.lang = qs.get("lang");
  if (["light", "dark"].includes(qs.get("theme"))) state.theme = qs.get("theme");
  hydrateIcons();
  applyTheme(state.theme);
  applyZoom(state.zoomIdx);
  startLiveClock();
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
  const wantTab = qs.get("tab");
  if (["vision", "ocop"].includes(wantTab)) switchTab(wantTab);
});

function initIntroSplash() {
  const splash = document.getElementById("introSplash");
  if (!splash) return;
  const dismiss = () => {
    splash.classList.add("is-leaving");
    setTimeout(() => splash.classList.add("hidden"), 480);
  };
  splash.addEventListener("click", dismiss);
  setTimeout(dismiss, 920);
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
  document.querySelectorAll("[data-theme-set]").forEach((b) => {
    b.classList.toggle("active", b.dataset.themeSet === state.theme);
  });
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
  const tag = document.getElementById("prefLangTag");
  if (tag) tag.textContent = state.lang.toUpperCase();
  const badge = document.getElementById("liveSyncBadge");
  if (badge) badge.textContent = state.useRealtime ? t("live_synced") : t("manual_mode");
  updateDurationEtas();
}

function togglePrefs(forceOpen) {
  const pop = document.getElementById("prefsPopover");
  const btn = document.getElementById("prefsToggleBtn");
  const willOpen = typeof forceOpen === "boolean" ? forceOpen : pop.classList.contains("hidden");
  pop.classList.toggle("hidden", !willOpen);
  btn.setAttribute("aria-expanded", String(willOpen));
}

function bindEvents() {
  document.getElementById("brandHomeLink").addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("planner");
  });

  // Compact Preferences Popover
  document.getElementById("prefsToggleBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    togglePrefs();
  });
  document.addEventListener("click", (e) => {
    const pop = document.getElementById("prefsPopover");
    const anchor = e.target.closest(".prefs-anchor");
    if (!anchor && !pop.classList.contains("hidden")) togglePrefs(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") togglePrefs(false);
  });

  // Nav tabs
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  document.getElementById("jumpToOcopBtn").addEventListener("click", () => switchTab("ocop"));

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (btn.dataset.lang === state.lang) {
        togglePrefs(false);
        return;
      }
      state.lang = btn.dataset.lang;
      localStorage.setItem("aero_lang", state.lang);
      applyStaticI18n();
      renderVisionSamples();
      renderOcopProducts();
      renderCart();
      togglePrefs(false);
      await runPlan();
      if (!state.uploadedB64) await loadVisionSample(state.selectedSampleId);
    });
  });

  // Theme & Zoom inside popover
  document.querySelectorAll("[data-theme-set]").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themeSet));
  });
  document.getElementById("zoomOutBtn").addEventListener("click", () => applyZoom(state.zoomIdx - 1));
  document.getElementById("zoomResetBtn").addEventListener("click", () => applyZoom(2));
  document.getElementById("zoomInBtn").addEventListener("click", () => applyZoom(state.zoomIdx + 1));

  // Clock mode toggle (Realtime vs Custom)
  document.getElementById("useNowBtn").addEventListener("click", () => {
    state.useRealtime = true;
    document.getElementById("useNowBtn").classList.add("active");
    document.getElementById("useCustomBtn").classList.remove("active");
    const inp = document.getElementById("arrivalTime");
    inp.disabled = true;
    inp.value = getVietnamClock().hhmm;
    document.getElementById("liveSyncBadge").textContent = t("live_synced");
    updateDurationEtas();
  });
  document.getElementById("useCustomBtn").addEventListener("click", () => {
    state.useRealtime = false;
    document.getElementById("useCustomBtn").classList.add("active");
    document.getElementById("useNowBtn").classList.remove("active");
    const inp = document.getElementById("arrivalTime");
    inp.disabled = false;
    inp.focus();
    document.getElementById("liveSyncBadge").textContent = t("manual_mode");
    updateDurationEtas();
  });
  document.getElementById("arrivalTime").addEventListener("input", updateDurationEtas);

  // Duration pills
  document.querySelectorAll(".dur-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".dur-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.layoverHours = Number(pill.dataset.hours);
      setVisa(pill.dataset.visa === "true");
    });
  });

  // Visa toggle
  document.getElementById("visaYesBtn").addEventListener("click", () => setVisa(true));
  document.getElementById("visaNoBtn").addEventListener("click", () => setVisa(false));

  // 8 Experience chips
  document.querySelectorAll("#interestChips input").forEach((cb) => {
    cb.addEventListener("change", () => cb.parentElement.classList.toggle("active", cb.checked));
  });

  // Pace buttons
  document.querySelectorAll(".pace-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pace-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.pace = btn.dataset.pace;
    });
  });

  // Plan submit
  document.getElementById("planForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    await runPlan(true);
  });

  // Concierge quick prompts & form
  document.querySelectorAll(".quick-q").forEach((btn) => {
    btn.addEventListener("click", () => askChat(btn.textContent.trim()));
  });
  document.getElementById("chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("chatInput").value.trim();
    if (q) {
      document.getElementById("chatInput").value = "";
      askChat(q);
    }
  });
  document.getElementById("clearChatBtn").addEventListener("click", () => {
    state.chatHistory = [];
    document.getElementById("chatThread").innerHTML = "";
    document.getElementById("clearChatBtn").classList.add("hidden");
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

  // Modal close
  const closeModal = () => {
    const modal = document.getElementById("orderModal");
    modal.classList.add("is-leaving");
    setTimeout(() => {
      modal.classList.add("hidden");
      modal.classList.remove("is-leaving");
    }, 180);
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
  }, 140);
}

// ---------- Client-Side Engine Parity (for GitHub Pages / Fallback) ----------
function isSpotOpenClient(spot, startMin, endMin) {
  if (spot.is_24h) return true;
  let openM = parseHHMM(spot.open_time || "00:00");
  let closeM = parseHHMM(spot.close_time || "23:59");
  if (spot.closes_next_day || closeM <= openM) closeM += 1440;
  const dur = Math.max(1, endMin - startMin);
  const s = ((startMin % 1440) + 1440) % 1440;
  const e = s + dur;
  return (openM <= s && e <= closeM) || (openM <= s + 1440 && e + 1440 <= closeM);
}

function computePlanClient(payload) {
  const destinations = state.catalog.destinations;
  const hours = Math.max(1, Math.min(24, Number(payload.layover_hours)));
  const totalMin = Math.round(hours * 60);
  const tImm = payload.flight_type === "domestic" ? 20 : 45;
  const tSec = payload.flight_type === "domestic" ? 50 : 75;
  const alpha = payload.peak_traffic ? 1.45 : 1.15;
  const pace = payload.pace || "balanced";
  const buffer = 60 + (pace === "relaxed" ? 15 : 0);
  const arrStr = payload.arrival_time === "now" ? getVietnamClock().hhmm : payload.arrival_time;
  const arrMin = parseHHMM(arrStr);
  const nextMin = arrMin + totalMin;
  const net = totalMin - (tImm + tSec) - buffer;

  const makeSafe = (closedCount = 0) => ({
    mode: "IN_TERMINAL_SAFE",
    pace,
    filtered_closed_count: closedCount,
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
      estimated_transport_vnd: 0,
      estimated_venues_vnd: 0,
      estimated_total_vnd: 0,
    },
    selected_destinations: [],
    timeline: [
      { time: `${fmtHHMM(arrMin)} - ${fmtHHMM(arrMin + 25)}`, title: t("v_title"), detail: t("v_desc"), type: "terminal" },
      { time: `${fmtHHMM(arrMin + 25)} - ${fmtHHMM(arrMin + 60)}`, title: t("o_title"), detail: t("o_desc"), type: "ocop" },
      { time: fmtHHMM(nextMin - 45), title: t("stub_safe"), detail: t("sub_safe"), type: "alert" },
    ],
  });

  if (!payload.visa_eligible || hours < 4.5 || net < 110) return makeSafe(0);

  const maxRing = hours <= 7.0 ? 1 : hours <= 11.5 ? 2 : 3;
  const maxStops = pace === "relaxed" ? (hours < 8.5 ? 1 : 2) : pace === "active" ? (hours < 5.5 ? 1 : hours < 8.5 ? 2 : 3) : (hours < 6.0 ? 1 : hours < 11.0 ? 2 : 3);
  const ints = payload.interests?.length ? payload.interests : ["eco", "food", "culture"];
  const inRange = destinations.filter((d) => d.ring <= maxRing);

  const chosen = [];
  let cursorSim = arrMin + tImm;
  let closedFiltered = 0;

  for (let step = 0; step < maxStops; step++) {
    let best = null;
    let bestScore = -9999;
    for (const s of inRange) {
      if (chosen.some((x) => x.id === s.id)) continue;
      const trial = [...chosen, s];
      const rt = Math.round((2 * Math.max(...trial.map((x) => x.travel_minutes_oneway)) + (trial.length - 1) * 18) * alpha);
      const vis = trial.reduce((acc, x) => acc + x.visit_duration_minutes, 0);
      if (rt + vis > net) continue;
      const leg = Math.round((chosen.length ? 18 : s.travel_minutes_oneway) * alpha);
      const vs = cursorSim + leg;
      const ve = vs + s.visit_duration_minutes;
      if (!isSpotOpenClient(s, vs, ve)) {
        if (!chosen.length) closedFiltered++;
        continue;
      }
      const tags = s.tags || [];
      let sc = ints.filter((x) => tags.includes(x)).length * 35;
      if (pace === "relaxed") {
        if (tags.includes("family")) sc += 24;
        sc -= s.distance_km * 0.45;
      } else if (pace === "active" && s.ring === maxRing) {
        sc += 14;
      }
      const hr = (vs % 1440) / 60;
      if ((tags.includes("food") || tags.includes("night")) && ((hr >= 11 && hr <= 13.75) || (hr >= 17 && hr <= 22.5))) sc += 22;
      if (chosen.length) {
        const hasFood = chosen.some((x) => (x.tags || []).includes("food"));
        if (!hasFood && (tags.includes("food") || tags.includes("night")) && s.ring === 1) sc += 28;
        if (chosen.some((x) => x.image === s.image)) sc -= 10;
      }
      if (sc > bestScore) {
        bestScore = sc;
        best = s;
      }
    }
    if (!best) break;
    cursorSim += Math.round((chosen.length ? 18 : best.travel_minutes_oneway) * alpha) + best.visit_duration_minutes;
    chosen.push(best);
  }

  if (!chosen.length) return makeSafe(closedFiltered);

  const maxOne = Math.max(...chosen.map((x) => x.travel_minutes_oneway));
  const maxDist = Math.max(...chosen.map((x) => x.distance_km));
  const outMin = Math.round(chosen[0].travel_minutes_oneway * alpha);
  const retMin = Math.round(chosen[chosen.length - 1].travel_minutes_oneway * alpha);
  const totalRt = Math.round((2 * maxOne + (chosen.length - 1) * 18) * alpha);
  const totalVis = chosen.reduce((acc, x) => acc + x.visit_duration_minutes, 0);
  const estTr = Math.round((maxDist * 2 * 14000) / 10000) * 10000;
  const estV = chosen.reduce((acc, x) => acc + (x.estimated_cost_vnd || 0), 0);

  let cur = arrMin + tImm;
  const timeline = [{ time: `${fmtHHMM(arrMin)} - ${fmtHHMM(cur)}`, title: "LTIA", detail: `${tImm}m`, type: "terminal" }];
  timeline.push({ time: `${fmtHHMM(cur)} - ${fmtHHMM(cur + outMin)}`, title: loc(chosen[0].name), detail: `${chosen[0].distance_km} km (${outMin}m)`, type: "transit" });
  cur += outMin;

  const enriched = chosen.map((s, i) => {
    const end = cur + s.visit_duration_minutes;
    const copy = { ...s, visit_window: `${fmtHHMM(cur)} - ${fmtHHMM(end)}`, hours_label: s.is_24h ? "24/7" : `${s.open_time} - ${s.close_time}` };
    timeline.push({ time: copy.visit_window, title: loc(s.name), detail: `${loc(s.highlights)} (${loc(s.ticket_note)})`, type: "spot" });
    cur = end;
    if (i < chosen.length - 1) {
      const leg = Math.round(18 * alpha);
      timeline.push({ time: `${fmtHHMM(cur)} - ${fmtHHMM(cur + leg)}`, title: loc(chosen[i + 1].name), detail: `${leg}m`, type: "transit" });
      cur += leg;
    }
    return copy;
  });

  const mustRet = nextMin - (buffer + tSec + retMin);
  timeline.push({ time: fmtHHMM(mustRet), title: t("stub_go"), detail: t("chip_safe", { m: buffer }), type: "alert" });
  timeline.push({ time: `${fmtHHMM(mustRet + retMin)} - ${fmtHHMM(nextMin)}`, title: t("lbl_next"), detail: fmtHHMM(nextMin), type: "terminal" });

  return {
    mode: "OUTSIDE_MICRO_TOUR",
    pace,
    filtered_closed_count: closedFiltered,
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
      estimated_transport_vnd: estTr,
      estimated_venues_vnd: estV,
      estimated_total_vnd: estTr + estV,
    },
    selected_destinations: enriched,
    timeline,
  };
}

function offlineStory(plan) {
  const b = plan.budget;
  if (plan.mode === "IN_TERMINAL_SAFE") return t("sub_safe");
  const names = (plan.selected_destinations || []).map((s) => loc(s.name)).join(", ");
  return state.lang === "vi"
    ? `Theo mốc giờ ${b.arrival_time}, gợi ý đang mở cửa gồm ${names} (tổng dự kiến khoảng ${formatVnd(b.estimated_total_vnd)}). Bạn cần khởi hành về sân bay trước ${b.must_return_depart_time} để kịp chuyến ${b.next_flight_time}.`
    : `${names} (${formatVnd(b.estimated_total_vnd)}). ${t("stub_go")}: ${b.must_return_depart_time}.`;
}

// ---------- Run Plan ----------
async function runPlan(scroll = false) {
  const interests = Array.from(document.querySelectorAll("#interestChips input:checked")).map((c) => c.value);
  const arrVal = state.useRealtime ? getVietnamClock().hhmm : (document.getElementById("arrivalTime").value || getVietnamClock().hhmm);
  const payload = {
    layover_hours: state.layoverHours,
    flight_type: document.getElementById("flightType").value,
    visa_eligible: state.visaEligible,
    peak_traffic: document.getElementById("peakTraffic").checked,
    arrival_time: arrVal,
    pace: state.pace,
    interests,
    language: state.lang,
  };

  const btn = document.getElementById("generatePlanBtn");
  const lbl = document.getElementById("generatePlanLabel");
  btn.disabled = true;
  lbl.textContent = t("btn_planning");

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
    lbl.textContent = t("btn_plan");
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
  document.getElementById("bpRouteCode").textContent = isSafe ? "LTIA • TERMINAL" : "LTIA - DONG NAI - LTIA";
  document.getElementById("bpHeadline").textContent = isSafe ? t("head_safe") : t("head_go", { n: spots.length });
  document.getElementById("bpSubtext").textContent = isSafe
    ? t("sub_safe")
    : t("sub_go", { t: fmtDuration(b.experience_minutes), b: b.safety_buffer_minutes });

  const closedEl = document.getElementById("closedFilterNote");
  if (plan.filtered_closed_count > 0) {
    closedEl.textContent = t("closed_note", { n: plan.filtered_closed_count });
    closedEl.classList.remove("hidden");
  } else {
    closedEl.classList.add("hidden");
  }

  const costRow = document.getElementById("bpCostRow");
  if (!isSafe && b.estimated_total_vnd > 0) {
    costRow.classList.remove("hidden");
    document.getElementById("estTotalText").textContent = formatVnd(b.estimated_total_vnd);
    document.getElementById("estBreakdownText").textContent = t("cost_break", {
      tr: formatVnd(b.estimated_transport_vnd),
      v: formatVnd(b.estimated_venues_vnd),
    });
  } else {
    costRow.classList.add("hidden");
  }

  document.getElementById("safeCtaWrap").classList.toggle("hidden", !isSafe);
  document.getElementById("stubLabel").textContent = isSafe ? t("stub_safe") : t("stub_go");
  document.getElementById("mustReturnClock").textContent = b.must_return_depart_time;
  document.getElementById("arrTimeEcho").textContent = b.arrival_time;
  document.getElementById("nextFlightClock").textContent = b.next_flight_time;
  document.getElementById("aiStoryText").textContent = plan.ai_story || offlineStory(plan);
  document.getElementById("timelineSafeChip").textContent = t("chip_safe", { m: b.safety_buffer_minutes });

  // Time bar
  const total = Math.max(1, b.total_minutes);
  const airport = b.immigration_minutes + b.security_return_minutes;
  const segs = isSafe
    ? [
        { label: t("leg_airport"), min: b.security_return_minutes, color: "#08182B" },
        { label: t("leg_play"), min: b.experience_minutes, color: "#FDE68A" },
      ]
    : [
        { label: t("leg_airport"), min: airport, color: "#08182B" },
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

  // Photo destination cards
  const spotsSec = document.getElementById("spotsSection");
  if (!isSafe && spots.length) {
    spotsSec.classList.remove("hidden");
    const grid = document.getElementById("spotsGrid");
    grid.innerHTML = spots
      .map((s, idx) => {
        const mapsQ = encodeURIComponent(`${loc(s.name)} ${loc(s.address)}`);
        return `
        <article class="spot-card" style="animation-delay:${idx * 0.06}s">
          <div class="spot-photo-wrap">
            <img src="${s.image}" alt="${loc(s.name)}" loading="lazy" />
            <span class="photo-pill-tl">${s.visit_window || ""}</span>
            <span class="photo-pill-tr">${t("dist_km", { d: s.distance_km })}</span>
            <span class="photo-pill-bl">${s.hours_label || ""}</span>
          </div>
          <div class="spot-body">
            <h4>${loc(s.name)}</h4>
            <p>${loc(s.highlights)}</p>
            <div class="spot-meta-list">
              <div><span>${t("lbl_price")}</span><strong>${loc(s.ticket_note)}</strong></div>
              <div><span>${t("lbl_addr")}</span><strong>${loc(s.address)}</strong></div>
              ${s.phone ? `<div><span>${t("lbl_tel")}</span><strong>${s.phone}</strong></div>` : ""}
            </div>
            <div class="spot-actions">
              <a class="spot-btn-ghost" href="https://www.google.com/maps/search/?api=1&query=${mapsQ}" target="_blank" rel="noopener">
                <span class="mini-svg">${iconSvg("pin")}</span><span>${t("btn_map")}</span>
              </a>
              <button type="button" class="spot-btn-ask" data-ask-spot="${loc(s.name)}">
                <span class="mini-svg">${iconSvg("chat")}</span><span>${t("btn_ask_spot")}</span>
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");
    grid.querySelectorAll("[data-ask-spot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = t("ask_spot_tpl", { name: btn.dataset.askSpot });
        document.getElementById("conciergeCard").scrollIntoView({ behavior: "smooth", block: "center" });
        askChat(q);
      });
    });
  } else {
    spotsSec.classList.add("hidden");
  }

  // Timeline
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

// ---------- Multi-Turn AI Concierge ----------
function appendChatBubble(role, text, isTyping = false) {
  const thread = document.getElementById("chatThread");
  const row = document.createElement("div");
  row.className = `chat-msg ${role}`;
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  if (isTyping) {
    bubble.innerHTML = `<span class="typing-dots"><i></i><i></i><i></i></span>`;
  } else {
    bubble.textContent = text;
  }
  row.appendChild(bubble);
  thread.appendChild(row);
  thread.scrollTop = thread.scrollHeight;
  document.getElementById("clearChatBtn").classList.remove("hidden");
  return row;
}

async function askChat(question) {
  appendChatBubble("user", question);
  const typingRow = appendChatBubble("ai", "", true);
  const interests = Array.from(document.querySelectorAll("#interestChips input:checked")).map((c) => c.value);

  const planCtx = state.lastPlan
    ? {
        mode: state.lastPlan.mode,
        arrival_time: state.lastPlan.budget.arrival_time,
        next_flight_time: state.lastPlan.budget.next_flight_time,
        must_return_depart_time: state.lastPlan.budget.must_return_depart_time,
        estimated_total_vnd: state.lastPlan.budget.estimated_total_vnd,
        stops: (state.lastPlan.selected_destinations || []).map((s) => ({
          name: loc(s.name),
          window: s.visit_window,
          hours: s.hours_label,
          cost_vnd: s.estimated_cost_vnd,
        })),
      }
    : null;

  let reply = "";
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
          current_time: getVietnamClock().hhmm,
          pace: state.pace,
          interests,
          plan_context: planCtx,
          history: state.chatHistory.slice(-6),
        }),
      });
      if (!res.ok) throw new Error("chat_err");
      const data = await res.json();
      reply = data.reply || "";
    }
  } catch (_) {
    reply = "";
  }

  if (!reply) {
    reply =
      state.lang === "vi"
        ? "Lịch trình đã đồng bộ giờ thực tế và giữ tối thiểu 60 phút dự phòng. Bạn có thể hỏi thêm về giá vé, quán đang mở cửa hoặc đường đi."
        : "Your plan syncs with live airport time and keeps at least a 60-minute buffer. Ask about prices, open dining spots, or rides anytime.";
  }

  typingRow.querySelector(".chat-bubble").textContent = reply;
  document.getElementById("chatThread").scrollTop = document.getElementById("chatThread").scrollHeight;
  state.chatHistory.push({ role: "user", text: question }, { role: "assistant", text: reply });
}

// ---------- Vision with Real Photos ----------
function renderVisionSamples() {
  const grid = document.getElementById("visionSampleGrid");
  grid.innerHTML = state.catalog.culture_lens_samples
    .map(
      (s) => `
      <button type="button" class="sample-card ${s.id === state.selectedSampleId ? "active" : ""}" data-id="${s.id}">
        <img class="sample-thumb" src="${s.image}" alt="${loc(s.title_short)}" loading="lazy" />
        <div>
          <strong>${loc(s.title_short)}</strong>
          <small>${loc(s.category_label)}</small>
        </div>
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
    image: sample.image,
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
        renderVisionResult({ image: state.uploadedB64, ...data });
      } catch (_) {
        await loadVisionSample(state.selectedSampleId);
      }
    } else {
      await new Promise((r) => setTimeout(r, 850));
      await loadVisionSample(state.selectedSampleId);
    }
  } finally {
    frame.classList.remove("is-scanning");
  }
}

function renderVisionResult(data) {
  const banner = document.getElementById("guideBanner");
  if (data.image) {
    banner.innerHTML = `<img src="${data.image}" alt="${data.title || ""}" />`;
  }
  document.getElementById("visionResCat").textContent = data.category_label;
  document.getElementById("visionResTitle").textContent = data.title;
  document.getElementById("visionResStory").textContent = data.story;
  document.getElementById("visionResTip").textContent = data.eating_tip;
  document.getElementById("visionAllergens").innerHTML = (data.allergens || [])
    .map((a) => `<span class="allergy-pill">${a}</span>`)
    .join("");
}

// ---------- OCOP Shop with Real Photos ----------
function renderOcopProducts() {
  const grid = document.getElementById("ocopGrid");
  grid.innerHTML = state.catalog.ocop_products
    .map(
      (p) => `
      <article class="ocop-card">
        <div class="ocop-art">
          <img src="${p.image}" alt="${loc(p.name)}" loading="lazy" />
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
      </article>`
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

  document.getElementById("cartTotalText").textContent = `${formatVnd(total)} ($${(total / 25000).toFixed(1)})`;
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
      /* fallback code */
    }
  }

  document.getElementById("orderModalCode").textContent = code;
  document.getElementById("orderModalMsg").textContent = t("m_order_msg", { g: `Gate ${gate}`, m: mins });
  document.getElementById("orderModalMeta").textContent = `${name} • ${flight} • Gate ${gate}`;
  document.getElementById("orderModal").classList.remove("hidden");
  state.cart = {};
  renderCart();
}
