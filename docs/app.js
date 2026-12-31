/*
 * AeroTransit DongNai - Xử lý giao diện, đa ngôn ngữ, ống kính ẩm thực/văn hóa và đặt giữ đặc sản OCOP.
 */

const AERO_ICONS = {
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5 5.5-2.1Z" fill="currentColor" fill-opacity="0.18"/></svg>`,
  lens: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V6.5A2.5 2.5 0 0 1 6.5 4H9"/><path d="M15 4h2.5A2.5 2.5 0 0 1 20 6.5V9"/><path d="M20 15v2.5a2.5 2.5 0 0 1-2.5 2.5H15"/><path d="M9 20H6.5A2.5 2.5 0 0 1 4 17.5V15"/><circle cx="12" cy="12" r="3.5" fill="currentColor" fill-opacity="0.16"/></svg>`,
  gift: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2" fill="currentColor" fill-opacity="0.14"/><path d="M3 10h18M12 10v10"/><path d="M12 10c-2-3.5-5-4-5-1.5S10 10 12 10Zm0 0c2-3.5 5-4 5-1.5S14 10 12 10Z"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.8 4.8l1.4 1.4M17.8 17.8l1.4 1.4M2.5 12h2M19.5 12h2M6.2 17.8l-1.4 1.4M19.2 4.8l-1.4 1.4"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3.5a7 7 0 1 0 7.5 9.8A6 6 0 0 1 13 3.5Z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5.5c0 4.6 3 8.2 7 9.5 4-1.3 7-4.9 7-9.5V6l-7-3Z" fill="currentColor" fill-opacity="0.14"/><path d="m9.2 12 1.9 1.9 3.7-3.9"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,
  route: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18h5.3a3 3 0 0 0 0-6h-3a3 3 0 0 1 0-6h5.3"/></svg>`,
  eco: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5c-7 0-12 4.5-12 11.5 0 .8.1 1.6.3 2.5 7 0 11.7-5 11.7-14Z"/><path d="M7 19c1.5-3.5 4.5-6.5 9-9"/></svg>`,
  dining: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16a8 8 0 0 1-16 0Z"/><path d="M7 20h10M9 8c0-1.5 1-2.5 1-4M14 8c0-1.5 1-2.5 1-4"/></svg>`,
  culture: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10c4-1 7-3.2 9-5.5 2 2.3 5 4.5 9 5.5H3Z"/><path d="M6 10v8M12 10v8M18 10v8M4 18h16"/></svg>`,
  craft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6M10 4v3l-3 4.5A5.5 5.5 0 0 0 11.6 20h.8A5.5 5.5 0 0 0 17 11.5L14 7V4"/></svg>`,
  water: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M12 4.5c2 3 4 4.8 4 6.5a4 4 0 1 1-8 0c0-1.7 2-3.5 4-6.5Z"/></svg>`,
  cafe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10h11v4.5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V10Z"/><path d="M16 11h2a2.2 2.2 0 1 1 0 4.4h-2"/></svg>`,
  night: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4a7.5 7.5 0 1 0 6 12A6.5 6.5 0 0 1 14 4Z"/></svg>`,
  souvenir: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>`,
  concierge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17h16M6 17a6 6 0 0 1 12 0"/><path d="M12 8v3M9.5 8h5M3 20h18"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5A2 2 0 0 1 6 6.5h2.2l1.4-2h4.8l1.4 2H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9Z"/><circle cx="12" cy="13" r="3.4"/></svg>`,
  send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 3-9.5 9.5M21 3l-6.5 18-3-8.5L3 9.5 21 3Z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.2"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a7.5 7.5 0 0 1-11.2 6.5L4 20l1.4-4.2A7.5 7.5 0 1 1 20 12Z"/></svg>`,
  volume: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>`,
  plane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z" fill="currentColor" fill-opacity="0.16"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9Z" fill="currentColor" fill-opacity="0.14"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12"/><path d="M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7"/></svg>`,
  orchard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="6.2" fill="currentColor" fill-opacity="0.14"/><path d="M12 7.8c0-2.5 1.4-4 3.8-4.3"/><path d="M12.5 7.4C14.8 4.8 18 4.6 19.6 5.6c-1.4 2.3-4.2 3-7.1 1.8Z"/></svg>`,
  spiritual: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 18 5.2-8.2 3.3 4.8 3.2-6.2L20.5 18H3.5Z" fill="currentColor" fill-opacity="0.12"/><path d="M9.5 6.8h5M10.8 4.5h2.4M12 4.5v2.3"/></svg>`,
  streetfood: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v9M11.5 4v9M7 7h4.5M7 10.5h4.5"/><path d="M15.5 11.5a4.2 4.2 0 0 1 4.2 4.2H11.3a4.2 4.2 0 0 1 4.2-4.2Z" fill="currentColor" fill-opacity="0.14"/><path d="M4.5 19.5h15"/></svg>`,
  family: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="8.2" r="2.6" fill="currentColor" fill-opacity="0.14"/><circle cx="16.2" cy="9.6" r="2.1" fill="currentColor" fill-opacity="0.14"/><path d="M4 19.2c.4-3.6 2.2-5.7 4.5-5.7s4.1 2.1 4.5 5.7"/><path d="M13.6 19.2c.3-2.5 1.3-4.1 2.8-4.1 1.7 0 2.9 1.6 3.2 4.1"/></svg>`,
};

const iconSvg = (k) => AERO_ICONS[k] || AERO_ICONS.compass;
const escapeHtml = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const I18N = {
  vi: {
    splash_sub: "Trợ lý quá cảnh & Văn hóa Đồng Nai tại Sân bay Long Thành",
    sp_kicker: "CỬA NGÕ HÀNG KHÔNG QUỐC TẾ MỚI",
    sp_greet: "Chào mừng bạn đến với",
    sp_place: "Sân bay Long Thành & Thành phố Đồng Nai",
    sp_sub: "Biến giờ chờ nối chuyến thành hành trình khám phá thiên nhiên, ẩm thực và di sản bản địa.",
    sp_p1: "Lịch trình chuẩn giờ bay",
    sp_p2: "Ống kính ẩm thực & thực đơn",
    sp_p3: "Quà OCOP nhận nhanh T1",
    sp_ready: "Sẵn sàng khám phá",
    btn_replay_intro: "Màn hình chào mừng",
    btn_del_rem: "Xóa nhắc hẹn",
    toast_rem_deleted: "Đã xóa nhắc hẹn trên thiết bị.",
    rem_active_label: "Đang bật nhắc lúc {t} (mốc {target})",
    rj_ready: "Đã có kết quả • Chạm để xem",
    rj_plan: "Đã có lịch trình • Chạm để xem",
    rj_lens: "Đã có kết quả phân tích • Chạm để xem",
    ex_title: "Khám phá địa điểm & ẩm thực TP. Đồng Nai",
    ex_desc: "Tổng hợp đầy đủ thông tin giá vé, giờ mở cửa, địa chỉ và hình ảnh thật rõ nét.",
    ex_featured: "Nổi bật & Mới",
    ex_eco: "Thác, Hồ & Sinh thái",
    ex_food: "Ẩm thực & Đặc sản",
    ex_culture: "Di sản & Làng nghề",
    ex_all_tpl: "Tất cả ({n})",
    ex_new_badge: "Mới",
    sd_price: "Giá vé & Chi phí",
    sd_hours: "Giờ mở cửa",
    sd_travel: "Từ Sân bay Long Thành",
    sd_addr: "Địa chỉ",
    sd_ring_tpl: "Vành đai {r} • TP. Đồng Nai",
    sd_travel_tpl: "{km} km (~{m} phút đi xe)",
    hi_1: "Đồng bộ giờ thật GMT+7",
    hi_2: "Dự phòng an toàn tối thiểu 60p",
    btn_set_rem: "Đặt nhắc giờ ra cửa bay",
    btn_remind_short: "Đặt nhắc hẹn",
    btn_rem_pickup: "Đặt nhắc hẹn trước giờ nhận quà",
    btn_clear_img: "Đổi ảnh",
    irr_title: "Ảnh chưa đúng chủ đề ẩm thực & du lịch",
    irr_retry: "Chọn ảnh món ăn hoặc thực đơn khác",
    rem_title: "Đặt nhắc hẹn thông minh",
    rem_sub: "Không cần đăng nhập: nhắc thẳng trên thiết bị hoặc qua Email.",
    rem_target_lbl: "Mốc giờ chính",
    rem_fire_lbl: "Giờ báo nhắc",
    lead_15: "Trước 15 phút",
    lead_30: "Trước 30 phút",
    lead_0: "Đúng giờ",
    rem_dev_title: "Nhắc trực tiếp trên thiết bị này",
    btn_dev_alarm: "Bật chuông & thông báo trên thiết bị",
    btn_test_chime: "Nghe thử chuông sân bay",
    btn_ics: "Thêm vào Lịch máy (.ICS)",
    rem_email_title: "Gửi nhắc hẹn qua Email (Tùy chọn)",
    rem_email_ph: "Email của bạn...",
    btn_email_rem: "Đặt nhắc hẹn qua Email",
    rem_pill_tpl: "Nhắc {t}",
    rem_active_msg: "Đã bật chuông báo lúc {t} trên thiết bị này.",
    rem_fire_toast: "Đến giờ nhắc hẹn ({t}): {label}!",
    rem_gcal_link: "Mở & đồng bộ Email nhắc trên Google Calendar",
    ops_p1: "Ki-ốt Xúc tiến Du lịch T1",
    ops_p2: "Túi an ninh STEBs 5 - 8 phút",
    ops_p3: "Tự khóa < 45p • Hủy miễn phí",
    btn_more_pay: "Tùy chọn thanh toán & nhận phiếu Email",
    nav_planner: "Lịch trình",
    nav_vision: "Ống kính",
    nav_ocop: "Quầy OCOP",
    m_planner: "Lịch trình",
    m_vision: "Ống kính",
    m_ocop: "Quầy OCOP",
    pref_lang: "Ngôn ngữ",
    pref_theme: "Giao diện",
    theme_light: "Sáng",
    theme_dark: "Tối",
    pref_zoom: "Cỡ chữ",
    hero_badge: "GATE T1 • LONG THÀNH • TP. ĐỒNG NAI",
    hero_title: "Biến giờ chờ bay thành chuyến đi ngắn đáng nhớ.",
    hero_desc: "Canh chuẩn giờ thực tế GMT+7, chỉ gợi ý điểm đang mở cửa và luôn giữ tối thiểu 60 phút dự phòng.",
    q_time: "Thời gian chờ nối chuyến",
    dur_short: "Ngắn",
    dur_quick: "Gần sân bay",
    dur_half: "Nửa ngày",
    dur_full: "Trọn ngày",
    dur_long: "Nghỉ dài",
    deck_title: "Thiết lập nhanh lịch trình nối chuyến",
    deck_sub: "Chọn thời gian chờ và đúng chủ đề bạn muốn trải nghiệm",
    deck_badge: "Chuẩn giờ mở cửa thực tế",
    res_zone_badge: "KẾT QUẢ LỊCH TRÌNH CỦA BẠN",
    chat_zone_badge: "CHATBOT HỖ TRỢ",
    chat_intro_sender: "Trợ lý AeroTransit • Tóm tắt & hỗ trợ",
    preview_zone_badge: "DANH MỤC THAM KHẢO • XEM TRƯỚC 21 ĐIỂM ĐẾN",
    res_cfg_tpl: "Nối chuyến {h}h • {a} - {b}",
    leg_day_wait: "Chờ tại T1",
    map_nearby_btn: "Quán ăn gần đây",
    map_nearby_loading: "Đang tìm quán ăn gần khu vực này...",
    nearby_no_data: "Chưa có dữ liệu quán ăn nào gần đây",
    nearby_try_gmaps: "Tìm thử trên Google Maps",
    btn_find_nearby: "Tìm quán ăn gần nhất",
    btn_find_nearby_zone: "Tìm quán ăn gần khu vực này",
    area_zone_badge: "Khu vực đặc sản",
    near_area_lbl: "Khu vực thưởng thức gợi ý (chưa gắn quán cố định)",
    st_type_terminal: "Tại sân bay T1",
    st_type_transit: "Di chuyển",
    st_type_spot: "Điểm tham quan / Ăn uống",
    st_type_alert: "Mốc quay về an toàn",
    ex_toggle_sub: "Danh sách tra cứu tham khảo toàn bộ 21 điểm đến (độc lập với lịch trình của bạn)",
    ex_count_pill: "21 điểm đến",
    ex_open_btn: "Xem danh sách",
    ex_close_btn: "Thu gọn",
    btn_try_clock_tpl: "Xem thử khung giờ {t}",
    q_start_preset: "Khung giờ bắt đầu",
    qc_now: "Giờ thật",
    qc_morn: "Sáng 08:00",
    qc_noon: "Trưa 13:30",
    qc_eve: "Chiều 17:00",
    qc_custom: "Tùy chọn",
    iq_default: "Chọn mặc định",
    iq_clear: "Bỏ chọn hết",
    iq_pick_one: "Đã tự chọn gợi ý tiêu biểu vì chưa có thẻ nào được đánh dấu.",
    btn_try_daytime: "Xem thử khung giờ ban ngày (08:00)",
    q_style: "Trải nghiệm bạn thích",
    int_eco: "Thác & Hồ sinh thái",
    int_orchard: "Vườn trái cây",
    int_culture: "Di tích & Văn miếu",
    int_craft: "Làng gốm Biên Hòa",
    int_food: "Đặc sản & Lẩu ngon",
    int_streetfood: "Chả lụi & Ăn vặt",
    int_water: "Tắm suối & Công viên nước",
    int_spiritual: "Núi & Chùa cổ",
    int_cafe: "Cà phê sân vườn",
    int_souvenir: "Sữa bò & Quà đặc sản",
    btn_adv: "Tùy chỉnh chi tiết",
    lbl_arrival: "Giờ bắt đầu tính (GMT+7)",
    clk_now: "Giờ thật",
    clk_custom: "Tự chọn",
    lbl_flight: "Chặng bay",
    opt_int: "Quốc tế",
    opt_dom: "Nội địa",
    q_exit: "Ra khỏi sân bay",
    visa_yes: "Ra ngoài",
    visa_no: "Ở nhà ga",
    lbl_pace: "Nhịp độ di chuyển",
    pace_relaxed: "Thong thả (+15p dư, hợp gia đình)",
    pace_balanced: "Cân bằng",
    pace_active: "Năng động",
    lbl_peak: "Tính thêm dự phòng đường đông giờ cao điểm",
    btn_plan: "Khám phá lịch trình ngay",
    btn_planning: "Đang tính toán...",
    status_safe: "Chế độ an toàn tại nhà ga",
    status_go: "Đủ thời gian an toàn",
    head_safe: "Nghỉ ngơi tại Nhà ga T1 để bảo đảm giờ bay",
    head_go: "Gợi ý {n} điểm đang mở cửa",
    sub_safe: "Thời gian nối chuyến ngắn nên nghỉ ngơi tại Nhà ga T1, đặt trước quà đặc sản tại Ki-ốt OCOP T1 và bật nhắc giờ ra cửa bay là thoải mái nhất.",
    sub_go: "Còn {t} trải nghiệm thực tế sau khi trừ thủ tục, đi lại và dự phòng {b} phút.",
    closed_note: "Đã bỏ qua {n} điểm đã đóng cửa ở khung giờ này.",
    btn_go_lens: "Mở Ống kính Ẩm thực AI",
    btn_go_ocop: "Xem Quầy OCOP T1",
    stub_safe: "Ra cửa bay trước",
    stub_go: "Có mặt lại T1",
    map_title: "Bản đồ lộ trình đường bộ",
    map_open_btn: "Xem bản đồ",
    map_close_btn: "Thu gọn",
    map_loading_route: "Đang tính tuyến đường bộ thực tế...",
    map_road_summary_tpl: "{n} điểm dừng • ~{km} km đường bộ ({m} phút đi xe)",
    map_est_summary_tpl: "{n} điểm dừng • Mở để xem bản đồ lộ trình",
    map_fit_btn: "Căn toàn lộ trình",
    map_locate: "Định vị của tôi",
    map_locating: "Đang định vị...",
    map_layer_sat: "Vệ tinh",
    map_layer_road: "Bản đồ",
    map_open_gmaps: "Chỉ đường Google Maps",
    map_fallback: "Bản đồ trực tuyến đang tạm bận. Bấm Chỉ đường Google Maps ở trên để xem lộ trình.",
    map_user_road_tpl: "Từ vị trí của bạn: ~{b} km đường bộ (~{bm}p) tới điểm số 1 • ~{a} km tới Nhà ga T1",
    map_user_ltia_only: "Từ vị trí của bạn: ~{a} km đường bộ (~{am}p) tới Nhà ga T1",
    map_user_est_tpl: "Từ vị trí của bạn: ~{a} km tới Nhà ga T1 • ~{b} km tới điểm số 1",
    map_view_user: "Xem từ vị trí của tôi",
    map_view_route: "Chỉ xem lộ trình",
    map_clear_user: "Tắt định vị",
    map_geo_denied: "Bạn chưa cấp quyền vị trí trên trình duyệt. Hãy bật định vị để xem đường đi từ chỗ bạn.",
    map_geo_unavail: "Trình duyệt hoặc thiết bị hiện chưa hỗ trợ định vị GPS.",
    btn_remove_spot: "Bỏ điểm này",
    removed_count_tpl: "Đã bỏ {n} điểm",
    btn_restore_spots: "Khôi phục lại",
    btn_swap_spots: "Đổi gợi ý khác",
    empty_spots_msg: "Bạn đã bỏ tất cả điểm đến trong lịch trình này.",
    leg_overnight: "Nghỉ đêm T1",
    cost_venues_tpl: "Vé & ăn ~{v}",
    cost_taxi_tpl: "xe ~{t}",
    btn_directions: "Chỉ đường",
    lbl_arr: "Bắt đầu",
    lbl_next: "Cất cánh",
    leg_airport: "Thủ tục",
    leg_travel: "Đi lại",
    leg_buffer: "Dự phòng",
    leg_play: "Trải nghiệm",
    sec_spots: "Điểm đến đang mở cửa",
    btn_map: "Bản đồ",
    btn_ask_spot: "Tư vấn",
    sec_timeline: "Xem chi tiết từng mốc giờ",
    chip_safe: "Dự phòng {m}p",
    ai_title: "Trợ lý Hành trình",
    ai_sub: "Hỏi chi tiết lịch trình, chi phí, đường đi",
    btn_clear_chat: "Xóa",
    qq_1: "Giá vé & giờ mở cửa các điểm này",
    qq_2: "Đi cùng gia đình lớn tuổi cần lưu ý gì?",
    qq_3: "Gửi hành lý lớn & gọi taxi tại sân bay",
    chat_ph: "Đặt câu hỏi cụ thể về lịch trình, giá vé...",
    v_title: "Ống kính Ẩm thực, Thực đơn & Văn hóa tại Thành Phố Đồng Nai",
    v_desc: "Chạm chọn đặc sản hoặc chụp thực đơn để xem giải nghĩa, quy đổi giá và lưu ý dị ứng bằng 4 ngôn ngữ.",
    lm_dish: "Món ăn & Dị ứng",
    lm_menu: "Dịch Thực đơn & Biển giá",
    lm_heritage: "Di sản & Làng nghề",
    v_upload: "Chụp hoặc chọn ảnh món ăn, thực đơn, gốm sứ",
    v_upload_sub: "Dịch 4 ngôn ngữ, kiểm tra dị ứng và tạo thẻ gọi món",
    btn_try_menu: "Thử quét mẫu Thực đơn quán TP. Đồng Nai",
    v_analyze: "Phân tích hình ảnh",
    v_pick: "Khám phá nhanh đặc sản & di sản",
    fl_all: "Tất cả",
    fl_food: "Ẩm thực",
    fl_her: "Di sản",
    btn_voice: "Nghe phát âm",
    v_story_lbl: "Câu chuyện & Giải nghĩa",
    v_tip_lbl: "Gợi ý thưởng thức & trải nghiệm",
    v_allergy_lbl: "Lưu ý dị ứng & quy định sân bay",
    staff_lbl: "Thẻ đưa cho nhân viên quán (Tiếng Việt)",
    mod_mild: "Ít cay",
    mod_nopeanut: "Không đậu phộng",
    mod_price: "Báo giá trước",
    near_lbl: "Gợi ý nơi thưởng thức / tham quan gần nhất",
    lens_ask_ph: "Hỏi thêm về cách ăn, giá cả, nguồn gốc...",
    o_title: "Quầy OCOP Nhà ga T1 • Đặt giữ trước & Nhận nhanh",
    o_desc: "Đặt giữ trước đặc sản OCOP 4 sao lưu kho sẵn tại Nhà ga T1, nhận nhanh trong 5 đến 8 phút.",
    ops_1_t: "Đơn vị vận hành chính thức",
    ops_1_d: "Quầy liên kết Trung tâm Xúc tiến Du lịch & OCOP Đồng Nai tại Nhà ga T1.",
    ops_2_t: "Chuẩn bị 5 đến 8 phút tại chỗ",
    ops_2_d: "Hàng lưu kho sẵn sau soi chiếu, bọc túi an ninh STEBs chuẩn xách tay.",
    ops_3_t: "Khóa đơn an toàn trước giờ bay",
    ops_3_d: "Tự khóa khi còn dưới 45 phút. Miễn phí hủy hoặc hoàn 100% nếu đổi cổng bay.",
    o_bag: "Đơn giữ quà của bạn",
    o_fast: "Sẵn sàng 5 - 8p",
    lbl_dep_time: "Giờ cất cánh của bạn",
    cutoff_warn: "Còn dưới 45 phút trước giờ cất cánh. Hệ thống tự khóa đặt giữ để bạn ưu tiên ra cửa lên máy bay kịp giờ.",
    o_empty: "Chưa có sản phẩm nào. Nhấn Thêm ở bên trái.",
    o_total: "Tạm tính",
    o_pickup: "Điểm nhận nhanh tại Nhà ga T1",
    o_flight: "Mã chuyến bay",
    o_name: "Tên người nhận",
    o_submit: "Giữ hàng tại quầy (Thanh toán khi nhận)",
    o_policy: "Giữ miễn phí tới 35 phút trước giờ bay. Tự hủy không mất phí nếu lỡ không kịp ghé quầy.",
    o_add: "+ Thêm",
    o_prep: "Có sẵn {m}p",
    o_cabin: "Chuẩn xách tay",
    m_order_ok: "Đã giữ hàng tại Quầy T1!",
    m_order_code: "Mã nhận tại quầy",
    m_order_msg: "Quà đã được đặt giữ tại {p}. Nhận trước {d} (chuẩn bị {m} phút).",
    m_done: "Hoàn tất",
    footer_school: "Đại học Công nghệ Đồng Nai (DNTU)",
    mob_cart: "Đơn giữ quà",
    ask_spot_tpl: "Tư vấn chi tiết {name}: địa chỉ, giờ mở cửa, giá vé/chi phí và lưu ý cho khách quá cảnh.",
    left_label: "Còn {h}g {m}p",
    left_min: "Còn {m} phút",
    ai_busy_hint: "AI đang phản hồi, các nút gợi ý sẽ mở lại ngay sau khi trả lời xong...",
    tap_wheel: "Vuốt chọn giờ",
    wheel_title: "Chọn giờ",
    btn_cancel: "Hủy",
    btn_set_time: "Đặt giờ",
    preset_now: "Giờ hiện tại",
    v_privacy: "Quyền riêng tư: Ảnh tự động xóa định vị GPS/EXIF ngay trên trình duyệt, chỉ xử lý tạm trong RAM và tự hủy ngay sau khi dịch (không lưu máy chủ).",
    btn_clear_img: "Xóa ảnh tạm",
    privacy_meta_tpl: "Đã xóa GPS/EXIF trên máy • {kb} KB • Không lưu server",
    o_email_lbl: "Email nhận phiếu giữ hàng (tùy chọn)",
    o_email_ph: "Email nhận phiếu giữ hàng (tùy chọn)",
    o_pay_lbl: "Hình thức thanh toán",
    pay_kiosk: "Thanh toán khi nhận tại Ki-ốt",
    pay_qr: "VietQR / Thẻ quốc tế (Hoàn 100% nếu trễ)",
    pay_qr_note: "Giữ lệnh tạm ứng qua VietQR/Stripe: tự động hoàn tiền 100% về nguồn nếu bạn đổi cổng bay hoặc không kịp ghé quầy trước giờ đóng cửa.",
    saved_orders_title: "Đơn giữ gần đây của bạn",
    tracker_btn_lbl: "Đơn đã giữ ({n}) • Theo dõi",
    btn_detail: "Chi tiết",
    sp_weight: "Khối lượng / Dung tích",
    sp_pack: "Đóng gói an ninh bay",
    sp_shelf: "Bảo quản & Hạn dùng",
    sp_prod: "Đơn vị sản xuất",
    btn_add_detail: "Thêm vào đơn giữ",
    btn_dl_pass: "Tải Phiếu nhận hàng (.PNG)",
    btn_cancel_order: "Hủy đơn giữ miễn phí",
    st_1: "Đã tiếp nhận đơn giữ",
    st_2: "Đóng gói & niêm phong túi an ninh STEBs",
    st_3: "Sẵn sàng nhận tại Ki-ốt T1",
    st_4: "Nhận hàng trước giờ đóng cửa bay",
    st_cancelled: "Đã hủy miễn phí",
    order_cancelled_title: "Đơn đã hủy miễn phí",
    email_sent_note: "Đã ghi nhận gửi bản sao phiếu giữ hàng tới {email}.",
    status_active: "Đang chuẩn bị",
    status_ready: "Sẵn sàng nhận",
    status_cancelled_short: "Đã hủy",
    v_up_dish: "Chụp hoặc chọn ảnh món ăn đặc sản",
    v_up_dish_sub: "Nhận diện món ăn, giải nghĩa 4 ngôn ngữ và cảnh báo dị ứng",
    v_up_menu: "Chụp thực đơn hoặc bảng giá quán ăn",
    v_up_menu_sub: "Tách từng món, dịch Anh - Hàn - Nhật và quy đổi ngoại tệ",
    v_up_her: "Chụp di tích, gốm sứ hoặc làng nghề",
    v_up_her_sub: "Khám phá câu chuyện văn hóa và gợi ý tham quan gần sân bay",
    v_pick_dish: "Chọn nhanh món ăn đặc sản TP. Đồng Nai",
    v_pick_menu: "Thực đơn mẫu quanh Sân bay Long Thành",
    v_pick_her: "Di sản & làng nghề tiêu biểu TP. Đồng Nai",
    mt_badge: "Bản dịch thực đơn song ngữ & quy đổi giá",
    mt_translate_to: "Dịch & quy đổi sang:",
    mt_order_title: "Câu gọi món đưa hoặc đọc cho nhân viên (Tiếng Việt)",
    mt_speak_order: "Đọc câu gọi món (Giọng Việt)",
    mt_pick_btn: "+ Chọn",
    mt_picked_btn: "Đã chọn",
    mt_best: "Gợi ý",
    mt_empty_order: "Chạm + Chọn ở một hoặc nhiều món để tạo câu gọi món Tiếng Việt tự động.",
    btn_voice_playing: "Đang đọc...",
    btn_clear_cancelled: "Xóa đơn đã hủy",
    clear_cancelled_tpl: "Xóa đơn đã hủy ({n})",
    toast_cleared_cancelled: "Đã xóa toàn bộ các đơn đã hủy.",
    toast_no_vi_voice: "Thiết bị chưa cài gói giọng đọc Tiếng Việt.",
    qr_refund_badge: "Hoàn 100% nếu hủy",
    qr_scan_hint: "Quét bằng App Ngân hàng",
    qr_beneficiary: "Đơn vị nhận",
    qr_bank: "Ngân hàng",
    qr_acc: "Số tài khoản",
    qr_amount: "Số tiền tạm ứng",
    qr_memo: "Nội dung tự động",
    btn_copy: "Chép",
    toast_copied: "Đã sao chép: {v}",
    qr_confirm_demo: "Xác nhận đã quét mã tạm ứng (Demo 1 chạm)",
    qr_confirmed_demo: "Đã xác nhận tạm ứng VietQR • Ưu tiên đóng gói",
    qr_empty_amt: "0đ (Chọn món quà ở bên trái)",
    o_submit_qr_wait: "Tạo đơn & giữ mã thanh toán VietQR",
    o_submit_qr_paid: "Hoàn tất giữ hàng (Đã tạm ứng VietQR)",
  },
  en: {
    splash_sub: "Smart Layover & Cultural Guide at Long Thanh Airport",
    sp_kicker: "NEW INTERNATIONAL AVIATION GATEWAY",
    sp_greet: "Welcome to",
    sp_place: "Long Thanh Airport & Dong Nai City",
    sp_sub: "Turn your layover hours into a memorable journey through nature, cuisine, and heritage.",
    sp_p1: "Flight-safe itinerary",
    sp_p2: "AI food & menu lens",
    sp_p3: "Fast T1 OCOP pickup",
    sp_ready: "Ready to explore",
    v_privacy_short: "GPS stripped • Zero server image storage",
    ops_p1: "Official T1 Tourism Kiosk",
    ops_p2: "STEBs sealed in 5 - 8 min",
    ops_p3: "Locks < 45m • Free cancel",
    btn_more_pay: "Payment options & Email receipt",
    nav_planner: "Itinerary",
    nav_vision: "Culture Lens",
    nav_ocop: "OCOP Kiosk",
    m_planner: "Trip",
    m_vision: "Lens",
    m_ocop: "OCOP",
    pref_lang: "Language",
    pref_theme: "Appearance",
    theme_light: "Light",
    theme_dark: "Dark",
    pref_zoom: "Text Size",
    hero_badge: "Long Thanh International Airport • Dong Nai",
    hero_title: "Enjoy Dong Nai during your layover, always back on time.",
    hero_desc: "Synced to live GMT+7 airport time, checks real opening hours, and protects at least 60 minutes before security.",
    hero_lens_cta: "Try AI Food & Menu Translator Lens",
    q_time: "Layover duration",
    dur_short: "Short",
    dur_quick: "Nearby",
    dur_half: "Half day",
    dur_full: "Full day",
    dur_long: "Extended",
    deck_title: "Quick layover planner",
    deck_sub: "Pick your transit window and exact experience theme",
    deck_badge: "Live opening hours synced",
    res_zone_badge: "YOUR ITINERARY RESULTS",
    chat_zone_badge: "SUPPORT CHATBOT",
    chat_intro_sender: "AeroTransit Assistant • Summary & Support",
    preview_zone_badge: "REFERENCE CATALOG • PREVIEW ALL 21 VENUES",
    res_cfg_tpl: "{h}h layover • {a} - {b}",
    leg_day_wait: "Wait at T1",
    map_nearby_btn: "Nearby eateries",
    map_nearby_loading: "Searching nearby eateries...",
    nearby_no_data: "No nearby eatery data available for this area yet",
    nearby_try_gmaps: "Search on Google Maps",
    btn_find_nearby: "Find nearest eateries",
    btn_find_nearby_zone: "Find eateries near this area",
    area_zone_badge: "Specialty area",
    near_area_lbl: "Suggested area (no fixed eatery assigned)",
    st_type_terminal: "At Terminal 1",
    st_type_transit: "Transit",
    st_type_spot: "Stop / Dining",
    st_type_alert: "Safe return cutoff",
    ex_toggle_sub: "Browse all 21 spots, food, ticket prices & opening hours",
    ex_count_pill: "21 venues",
    ex_open_btn: "Open catalog",
    ex_close_btn: "Collapse",
    btn_try_clock_tpl: "Preview {t} window",
    q_start_preset: "Start time window",
    qc_now: "Live now",
    qc_morn: "Morning 08:00",
    qc_noon: "Midday 13:30",
    qc_eve: "Evening 17:00",
    qc_custom: "Custom",
    iq_default: "Default picks",
    iq_clear: "Clear all",
    iq_pick_one: "Restored top picks because no tags were selected.",
    btn_try_daytime: "Preview daytime window (08:00)",
    q_style: "What do you enjoy?",
    int_eco: "Waterfalls & Eco Lakes",
    int_orchard: "Fruit Orchards",
    int_culture: "Heritage & Temples",
    int_craft: "Bien Hoa Pottery",
    int_food: "Local Specialties & Hotpot",
    int_streetfood: "Cha Lui & Street Food",
    int_water: "Springs & Water Parks",
    int_spiritual: "Mountains & Pagodas",
    int_cafe: "Garden Cafes",
    int_souvenir: "Dairy & Local Gifts",
    btn_adv: "Customize details",
    lbl_arrival: "Start time (GMT+7)",
    clk_now: "Live now",
    clk_custom: "Custom",
    lbl_flight: "Flight type",
    opt_int: "International",
    opt_dom: "Domestic",
    q_exit: "Exit airport?",
    visa_yes: "Exit",
    visa_no: "Stay in T1",
    lbl_pace: "Travel pace",
    pace_relaxed: "Relaxed (+15m buffer, family)",
    pace_balanced: "Balanced",
    pace_active: "Active",
    lbl_peak: "Add extra buffer for peak traffic hours",
    btn_plan: "Build safe itinerary",
    btn_planning: "Calculating...",
    status_safe: "Safe inside Terminal 1",
    status_go: "Safe to explore",
    head_safe: "Stay inside Terminal 1 to protect your flight",
    head_go: "{n} open stops match your window",
    sub_safe: "With this short window, relaxing inside Terminal 1, pre-reserving at T1 OCOP kiosks, and setting a gate reminder is smoothest.",
    sub_go: "{t} of real exploration after checks, transit, and {b}m safety buffer.",
    closed_note: "Skipped {n} venues closed at this hour.",
    btn_go_lens: "Open AI Food Lens",
    btn_go_ocop: "Visit T1 OCOP Kiosk",
    stub_safe: "Be at gate by",
    stub_go: "Back at T1",
    map_title: "Driving Route Map",
    map_open_btn: "View map",
    map_close_btn: "Collapse",
    map_loading_route: "Calculating real road route...",
    map_road_summary_tpl: "{n} stops • ~{km} km driving ({m} min drive)",
    map_est_summary_tpl: "{n} stops • Tap to view road route map",
    map_fit_btn: "Fit full route",
    map_locate: "My location",
    map_locating: "Locating...",
    map_layer_sat: "Satellite",
    map_layer_road: "Map",
    map_open_gmaps: "Google Maps Directions",
    map_fallback: "Map tiles are temporarily unavailable. Use Google Maps Directions above.",
    map_user_road_tpl: "From you: ~{b} km drive (~{bm}m) to Stop 1 • ~{a} km to Terminal 1",
    map_user_ltia_only: "From you: ~{a} km drive (~{am}m) to Terminal 1",
    map_user_est_tpl: "From you: ~{a} km to Terminal 1 • ~{b} km to Stop 1",
    map_view_user: "Include my location",
    map_view_route: "Route only",
    map_clear_user: "Clear location",
    map_geo_denied: "Location permission was denied. Enable it in browser settings to locate yourself.",
    map_geo_unavail: "GPS geolocation is not available on this device.",
    btn_remove_spot: "Remove",
    removed_count_tpl: "Removed {n}",
    btn_restore_spots: "Restore",
    btn_swap_spots: "Try other stops",
    empty_spots_msg: "You removed all stops from this itinerary.",
    leg_overnight: "Rest at T1",
    cost_venues_tpl: "Venues ~{v}",
    cost_taxi_tpl: "taxi ~{t}",
    btn_directions: "Directions",
    lbl_arr: "Start",
    lbl_next: "Takeoff",
    leg_airport: "Checks",
    leg_travel: "Transit",
    leg_buffer: "Buffer",
    leg_play: "Explore",
    sec_spots: "Open destinations",
    btn_map: "Map",
    btn_ask_spot: "Ask AI",
    sec_timeline: "View step-by-step schedule",
    chip_safe: "{m}m buffer",
    ai_title: "AI Transit Concierge",
    ai_sub: "Prices, hours, luggage & route adjustments",
    btn_clear_chat: "Clear",
    qq_1: "Ticket prices & hours for these stops",
    qq_2: "Any tips for seniors or children?",
    qq_3: "Left-luggage lockers & taxi fares",
    chat_ph: "Ask anything specific...",
    v_title: "Culinary, Menu & Cultural Lens in Dong Nai City",
    v_desc: "Tap a local dish or snap a menu for instant 4-language translation, currency conversion, and allergen alerts.",
    btn_replay_intro: "Welcome screen",
    btn_del_rem: "Delete reminder",
    toast_rem_deleted: "Device reminder removed.",
    rem_active_label: "Active alarm at {t} (target {target})",
    rj_ready: "Results ready • Tap to view",
    rj_plan: "Itinerary ready • Tap to view",
    rj_lens: "Analysis ready • Tap to view",
    ex_title: "Explore Dong Nai City Spots & Food",
    ex_desc: "Verified ticket prices, opening hours, addresses, and crisp real photos.",
    ex_featured: "Featured & New",
    ex_eco: "Waterfalls & Lakes",
    ex_food: "Food & Specialties",
    ex_culture: "Heritage & Craft",
    ex_all_tpl: "All ({n})",
    ex_new_badge: "New",
    sd_price: "Ticket & Cost",
    sd_hours: "Opening Hours",
    sd_travel: "From LTIA Airport",
    sd_addr: "Address",
    sd_ring_tpl: "Ring {r} • Dong Nai City",
    sd_travel_tpl: "{km} km (~{m} min drive)",
    lm_dish: "Dish & Allergens",
    lm_menu: "Menu & Price Translator",
    lm_heritage: "Heritage & Craft",
    v_upload: "Snap or upload a dish, menu, or pottery photo",
    v_upload_sub: "Instant 4-language guide, allergen alerts & staff card",
    btn_try_menu: "Try sample Dong Nai menu scan",
    v_analyze: "Analyze photo",
    v_pick: "Explore dishes & heritage",
    fl_all: "All",
    fl_food: "Food",
    fl_her: "Heritage",
    btn_voice: "Pronounce",
    v_story_lbl: "Story & meaning",
    v_tip_lbl: "Tasting & visitor tip",
    v_allergy_lbl: "Allergens & airport rules",
    staff_lbl: "Show-to-staff card (Vietnamese)",
    mod_mild: "Less spicy",
    mod_nopeanut: "No peanuts",
    mod_price: "Ask price first",
    near_lbl: "Closest verified spot from LTIA",
    lens_ask_ph: "Ask AI more about this dish or site...",
    o_title: "T1 OCOP Kiosks • Click & Collect",
    o_desc: "Pre-reserve 4-star OCOP gifts stocked inside Terminal 1, ready in 5 to 8 minutes.",
    ops_1_t: "Official terminal operator",
    ops_1_d: "Dong Nai Trade & OCOP Promotion Kiosks right inside Terminal 1.",
    ops_2_t: "Ready in 5 to 8 minutes",
    ops_2_d: "Stocked airside & landside in STEBs carry-on security bags.",
    ops_3_t: "45-min boarding cut-off guard",
    ops_3_d: "Auto-locks under 45m to takeoff. Free cancel or 100% auto-refund.",
    o_bag: "Your kiosk hold",
    o_fast: "5 - 8 min ready",
    lbl_dep_time: "Your flight takeoff",
    cutoff_warn: "Under 45 minutes to takeoff. Pre-orders are locked so you can head straight to your gate.",
    o_empty: "No items yet. Tap Add on any product.",
    o_total: "Subtotal",
    o_pickup: "Terminal 1 pickup point",
    o_flight: "Flight code",
    o_name: "Recipient name",
    o_submit: "Reserve at kiosk (Pay at pickup)",
    o_policy: "Held free until 35 min before takeoff. Auto-cancels free if gate changes.",
    o_add: "+ Add",
    o_prep: "Ready {m}m",
    o_cabin: "Carry-on safe",
    m_order_ok: "Reserved at T1 Kiosk!",
    m_order_code: "Pickup code",
    m_order_msg: "Held at {p}. Pick up before {d} (ready in {m} min).",
    m_done: "Done",
    footer_school: "Dong Nai Technology University (DNTU)",
    mob_cart: "Kiosk hold",
    ask_spot_tpl: "Give full details for {name}: address, hours, cost, and transit tips.",
    left_label: "{h}h {m}m left",
    left_min: "{m} min left",
    v_up_dish: "Snap or upload a local dish photo",
    v_up_dish_sub: "AI explains flavors, 4 languages & allergen alerts",
    v_up_menu: "Snap a Vietnamese menu or price board",
    v_up_menu_sub: "AI translates every dish with live USD / KRW / JPY conversion",
    v_up_her: "Snap a temple, ceramic piece, or landmark",
    v_up_her_sub: "AI shares history, etiquette & nearby route tips",
    v_pick_dish: "Sample Dong Nai signature dishes",
    v_pick_menu: "Sample menus near Long Thanh Airport",
    v_pick_her: "Signature heritage & craft sites",
    mt_badge: "Bilingual menu translation & currency converter",
    mt_translate_to: "Translate & convert to:",
    mt_order_title: "Show or speak to restaurant staff (Vietnamese)",
    mt_speak_order: "Speak order in Vietnamese",
    mt_pick_btn: "+ Pick",
    mt_picked_btn: "Picked",
    mt_best: "Top Pick",
    mt_empty_order: "Tap + Pick on any dish to build a polite Vietnamese order.",
    btn_voice_playing: "Playing...",
    btn_clear_cancelled: "Clear cancelled",
    clear_cancelled_tpl: "Clear cancelled ({n})",
    toast_cleared_cancelled: "All cancelled orders removed.",
    toast_no_vi_voice: "Vietnamese voice pack is not available offline on this device.",
    qr_refund_badge: "100% auto-refund",
    qr_scan_hint: "Scan with Banking App",
    qr_beneficiary: "Beneficiary",
    qr_bank: "Bank",
    qr_acc: "Account number",
    qr_amount: "Deposit amount",
    qr_memo: "Auto transfer memo",
    btn_copy: "Copy",
    toast_copied: "Copied: {v}",
    qr_confirm_demo: "Confirm VietQR deposit scanned (Demo)",
    qr_confirmed_demo: "VietQR deposit confirmed • Priority packing",
    qr_empty_amt: "0đ (Add gifts on the left)",
    o_submit_qr_wait: "Create order with VietQR payment code",
    o_submit_qr_paid: "Complete hold (VietQR prepaid)",
  },
  ko: {
    splash_sub: "롱탄 공항 스마트 환승 & 문화 가이드",
    sp_kicker: "새로운 국제 항공 관문",
    sp_greet: "환영합니다",
    sp_place: "롱탄 공항 & 동나이시",
    sp_sub: "환승 대기 시간을 자연, 미식, 지역 유산 여행으로 바꿔드립니다.",
    sp_p1: "탑승 시간 맞춤 코스",
    sp_p2: "AI 음식·메뉴 렌즈",
    sp_p3: "T1 OCOP 빠른 픽업",
    sp_ready: "탐험 시작하기",
    v_privacy_short: "GPS 자동 삭제 • 서버 미저장",
    ops_p1: "T1 공식 관광 키오스크",
    ops_p2: "STEBs 보안 포장 5-8분",
    ops_p3: "45분 전 마감 • 무료 취소",
    btn_more_pay: "결제 수단 및 이메일 영수증",
    nav_planner: "여정",
    nav_vision: "AI 렌즈",
    nav_ocop: "OCOP 픽업",
    m_planner: "여정",
    m_vision: "AI 렌즈",
    m_ocop: "픽업",
    pref_lang: "언어",
    pref_theme: "테마",
    theme_light: "라이트",
    theme_dark: "다크",
    pref_zoom: "글자 크기",
    hero_badge: "롱탄 국제공항 • 동나이",
    hero_title: "동나이 환승 여행, 탑승 시간은 언제나 안전하게.",
    hero_desc: "현재 시각(GMT+7) 기준 영업 중인 명소를 자동 선별하고 최소 60분 여유를 보장합니다.",
    hero_lens_cta: "AI 미식 & 메뉴 번역 렌즈 열기",
    q_time: "환승 대기 시간",
    dur_short: "단기",
    dur_quick: "공항 인근",
    dur_half: "반나절",
    dur_full: "종일",
    dur_long: "장기",
    deck_title: "빠른 환승 일정 설정",
    deck_sub: "대기 시간과 원하는 테마를 선택하세요",
    deck_badge: "실시간 운영시간 연동",
    res_zone_badge: "내 환승 일정 결과",
    chat_zone_badge: "지원 챗봇",
    chat_intro_sender: "AeroTransit 도우미 • 요약 및 상담",
    preview_zone_badge: "참고 목록 • 전체 21곳 미리보기",
    res_cfg_tpl: "{h}시간 환승 • {a} - {b}",
    leg_day_wait: "T1 대기",
    map_nearby_btn: "주변 식당",
    map_nearby_loading: "주변 식당 검색 중...",
    nearby_no_data: "이 주변에 등록된 식당 데이터가 아직 없습니다",
    nearby_try_gmaps: "Google 지도에서 찾기",
    btn_find_nearby: "가까운 식당 찾기",
    btn_find_nearby_zone: "이 지역 주변 식당 찾기",
    area_zone_badge: "특산 구역",
    near_area_lbl: "추천 구역 (지정 식당 미등록)",
    st_type_terminal: "T1 공항 내",
    st_type_transit: "이동",
    st_type_spot: "방문 / 식사",
    st_type_alert: "안전 복귀 기준",
    ex_toggle_sub: "21개 명소·맛집·입장료·운영시간 전체 보기",
    ex_count_pill: "21곳",
    ex_open_btn: "목록 열기",
    ex_close_btn: "접기",
    btn_try_clock_tpl: "{t} 시간대 미리보기",
    q_start_preset: "시작 시간대",
    qc_now: "현재 시각",
    qc_morn: "오전 08:00",
    qc_noon: "오후 13:30",
    qc_eve: "저녁 17:00",
    qc_custom: "직접 선택",
    iq_default: "기본 선택",
    iq_clear: "전체 해제",
    iq_pick_one: "선택된 항목이 없어 추천 테마로 자동 설정했습니다.",
    btn_try_daytime: "오전 08:00 일정 미리보기",
    q_style: "선호 스타일",
    int_eco: "폭포 & 생태 호수",
    int_orchard: "과일 농장",
    int_culture: "역사 & 문묘",
    int_craft: "비엔호아 도자기",
    int_food: "향토 맛집 & 전골",
    int_streetfood: "짜루이 & 간식",
    int_water: "물놀이 & 워터파크",
    int_spiritual: "산 & 고대 사찰",
    int_cafe: "정원 카페",
    int_souvenir: "우유 & 특산 선물",
    btn_adv: "상세 설정",
    lbl_arrival: "기준 시각 (GMT+7)",
    clk_now: "현재",
    clk_custom: "직접",
    lbl_flight: "항공편",
    opt_int: "국제선",
    opt_dom: "국내선",
    q_exit: "외출 여부",
    visa_yes: "외출",
    visa_no: "공항 내",
    lbl_pace: "여행 속도",
    pace_relaxed: "여유롭게 (+15분, 가족)",
    pace_balanced: "균형",
    pace_active: "활동적",
    lbl_peak: "혼잡 시간대 교통 여유 추가",
    btn_plan: "안전 일정 만들기",
    btn_planning: "계산 중...",
    status_safe: "T1 안전 모드",
    status_go: "외출 가능",
    head_safe: "탑승 보호를 위해 T1 내부에서 쉬세요",
    head_go: "운영 중인 추천 장소 {n}곳",
    sub_safe: "AI 렌즈나 T1 OCOP 키오스크 사전 예약을 이용해 보세요.",
    sub_go: "수속·이동 및 {b}분 여유 제외 {t} 체험 가능.",
    closed_note: "마감된 장소 {n}곳 제외됨.",
    btn_go_lens: "AI 렌즈 열기",
    btn_go_ocop: "T1 OCOP 보기",
    stub_safe: "탑승구 권장",
    stub_go: "T1 복귀",
    map_title: "도로 경로 지도",
    map_open_btn: "지도 보기",
    map_close_btn: "접기",
    map_loading_route: "실제 도로 경로 계산 중...",
    map_road_summary_tpl: "{n}곳 경유 • 도로 약 {km} km ({m}분 소요)",
    map_est_summary_tpl: "{n}곳 경유 • 눌러서 도로 지도 보기",
    map_fit_btn: "전체 경로",
    map_locate: "내 위치",
    map_locating: "확인 중...",
    map_layer_sat: "위성",
    map_layer_road: "지도",
    map_open_gmaps: "Google 지도 길찾기",
    map_fallback: "지도를 불러올 수 없습니다. 위 Google 지도 길찾기 버튼을 눌러 경로를 확인하세요.",
    map_user_road_tpl: "내 위치에서: 첫 명소 도로 약 {b} km (~{bm}분) • T1 약 {a} km",
    map_user_ltia_only: "내 위치에서: T1 터미널 도로 약 {a} km (~{am}분)",
    map_user_est_tpl: "내 위치에서: T1 약 {a} km • 첫 명소 약 {b} km",
    map_view_user: "내 위치 포함",
    map_view_route: "코스만 보기",
    map_clear_user: "위치 해제",
    map_geo_denied: "위치 권한이 거부되었습니다. 브라우저 설정에서 허용해 주세요.",
    map_geo_unavail: "이 기기에서 GPS 위치 확인을 지원하지 않습니다.",
    btn_remove_spot: "제외",
    removed_count_tpl: "{n}곳 제외됨",
    btn_restore_spots: "복원",
    btn_swap_spots: "다른 코스",
    empty_spots_msg: "일정의 모든 장소를 제외했습니다.",
    leg_overnight: "T1 대기",
    cost_venues_tpl: "체험 약 {v}",
    cost_taxi_tpl: "택시 약 {t}",
    btn_directions: "길찾기",
    lbl_arr: "시작",
    lbl_next: "출발",
    leg_airport: "수속",
    leg_travel: "이동",
    leg_buffer: "여유",
    leg_play: "체험",
    sec_spots: "운영 중인 방문지",
    btn_map: "지도",
    btn_ask_spot: "AI 질문",
    sec_timeline: "상세 타임라인 보기",
    chip_safe: "{m}분 여유",
    ai_title: "AI 여행 컨시어지",
    ai_sub: "요금·영업시간·수하물·동선 상담",
    btn_clear_chat: "지우기",
    qq_1: "이 코스의 입장료와 영업시간",
    qq_2: "어르신·아이 동반 시 조정 팁",
    qq_3: "공항 수하물 보관 및 택시 요금",
    chat_ph: "궁금한 점을 입력하세요...",
    v_title: "AI 미식, 메뉴판 & 문화 렌즈",
    v_desc: "베트남 메뉴 번역, 알레르기 확인, 현지 직원 제시용 주문 카드까지 한 번에 제공합니다.",
    lm_dish: "음식 & 알레르기",
    lm_menu: "메뉴판 & 가격 번역",
    lm_heritage: "유산 & 공예",
    v_upload: "음식, 메뉴판, 도자기 사진 업로드",
    v_upload_sub: "4개 국어 해설 및 주문 카드 생성",
    btn_try_menu: "동나이 샘플 메뉴판 스캔하기",
    v_analyze: "AI로 사진 분석",
    v_pick: "대표 특산품 & 유산",
    fl_all: "전체",
    fl_food: "음식",
    fl_her: "유산",
    btn_voice: "발음 듣기",
    v_story_lbl: "스토리 & 해설",
    v_tip_lbl: "즐기는 팁",
    v_allergy_lbl: "알레르기 & 공항 규정",
    staff_lbl: "직원 제시용 주문 카드 (베트남어)",
    mod_mild: "덜 맵게",
    mod_nopeanut: "땅콩 제외",
    mod_price: "가격 먼저 확인",
    near_lbl: "가장 가까운 추천 장소",
    lens_ask_ph: "AI에게 더 물어보기...",
    o_title: "T1 OCOP 키오스크 • 사전 예약 픽업",
    o_desc: "외부 배달 대신 터미널 내 상시 재고와 STEBs 보안 포장으로 5~8분 만에 수령합니다.",
    ops_1_t: "공식 운영 주체",
    ops_1_d: "동나이 관광진흥 및 OCOP T1 제휴 키오스크.",
    ops_2_t: "5~8분 준비 완료",
    ops_2_d: "터미널 내부 보관, 기내 반입 STEBs 봉인.",
    ops_3_t: "출발 45분 전 자동 마감",
    ops_3_d: "탑승 지연 방지 및 게이트 변경 시 100% 무료 취소.",
    o_bag: "예약 상품",
    o_fast: "5~8분 준비",
    lbl_dep_time: "항공편 출발 시각",
    cutoff_warn: "출발 45분 미만입니다. 안전한 탑승을 위해 사전 예약이 자동 잠깁니다.",
    o_empty: "선택한 상품이 없습니다.",
    o_total: "합계",
    o_pickup: "T1 수령 위치",
    o_flight: "항공편명",
    o_name: "수령인",
    o_submit: "키오스크 예약 (현장 결제)",
    o_policy: "출발 35분 전까지 무료 보관, 미수령 시 자동 무료 취소.",
    o_add: "+ 추가",
    o_prep: "{m}분 준비",
    o_cabin: "기내 반입 가능",
    m_order_ok: "T1 키오스크 예약 완료!",
    m_order_code: "수령 코드",
    m_order_msg: "{p}에 보관됨. {d} 이전 수령({m}분 준비).",
    m_done: "확인",
    footer_school: "동나이 공과대학교 (DNTU)",
    mob_cart: "예약 확인",
    ask_spot_tpl: "{name}의 주소, 영업시간, 요금과 팁을 알려주세요.",
    left_label: "{h}시간 {m}분 남음",
    left_min: "{m}분 남음",
    v_up_dish: "현지 음식 사진 촬영 또는 업로드",
    v_up_dish_sub: "AI가 맛·유래와 알레르기를 분석합니다",
    v_up_menu: "베트남어 메뉴판·가격표 촬영",
    v_up_menu_sub: "메뉴별 번역, 원화 환산 및 베트남어 주문 문장 생성",
    v_up_her: "유적지·도자기 사진 촬영",
    v_up_her_sub: "문화 해설 및 공항 인근 방문 팁 안내",
    v_pick_dish: "동나이 대표 음식 샘플",
    v_pick_menu: "롱탄 공항 인근 샘플 메뉴판",
    v_pick_her: "대표 문화유산 및 공예",
    mt_badge: "이중언어 메뉴 번역 및 환율 계산",
    mt_translate_to: "번역 및 환산 언어:",
    mt_order_title: "직원에게 보여주거나 들려주는 주문 문장 (베트남어)",
    mt_speak_order: "베트남어로 주문 문장 듣기",
    mt_pick_btn: "+ 선택",
    mt_picked_btn: "선택됨",
    mt_best: "추천",
    mt_empty_order: "메뉴를 선택하면 베트남어 주문 문장이 자동 생성됩니다.",
    btn_voice_playing: "재생 중...",
    btn_clear_cancelled: "취소 내역 삭제",
    clear_cancelled_tpl: "취소 내역 삭제 ({n})",
    toast_cleared_cancelled: "취소된 주문을 모두 삭제했습니다.",
    qr_refund_badge: "취소 시 100% 환불",
    qr_scan_hint: "은행 앱으로 스캔",
    qr_beneficiary: "수취 기관",
    qr_bank: "은행",
    qr_acc: "계좌번호",
    qr_amount: "예약 금액",
    qr_memo: "자동 입금 메모",
    btn_copy: "복사",
    qr_confirm_demo: "VietQR 입금 확인 (데모)",
    qr_confirmed_demo: "VietQR 확인 완료 • 우선 포장",
    o_submit_qr_wait: "VietQR 결제 코드로 예약 생성",
    o_submit_qr_paid: "예약 완료 (VietQR 결제됨)",
  },
  ja: {
    splash_sub: "ロンタン国際空港 乗り継ぎ & 文化ガイド",
    sp_kicker: "新しい国際航空ゲートウェイ",
    sp_greet: "ようこそ",
    sp_place: "ロンタン空港 & ドンナイ市",
    sp_sub: "乗り継ぎ時間を自然・グルメ・文化遺産の小さな旅に変えましょう。",
    sp_p1: "搭乗時刻厳守ルート",
    sp_p2: "AIグルメ・メニュー翻訳",
    sp_p3: "T1 OCOP 5-8分受取",
    sp_ready: "出発の準備完了",
    v_privacy_short: "GPS自動削除 • サーバー保存なし",
    ops_p1: "T1公式観光キオスク",
    ops_p2: "STEBs保安包装 5-8分",
    ops_p3: "45分前締切 • 無料キャンセル",
    btn_more_pay: "お支払い・メール控え設定",
    nav_planner: "ルート",
    nav_vision: "AIレンズ",
    nav_ocop: "OCOP受取",
    m_planner: "ルート",
    m_vision: "AIレンズ",
    m_ocop: "受取",
    pref_lang: "言語",
    pref_theme: "テーマ",
    theme_light: "ライト",
    theme_dark: "ダーク",
    pref_zoom: "文字サイズ",
    hero_badge: "ロンタン国際空港 • ドンナイ",
    hero_title: "ドンナイでの乗り継ぎを快適に、搭乗時刻は厳守。",
    hero_desc: "現在時刻(GMT+7)と連動し、営業中の名所を選別。60分以上の安全余裕を確保します。",
    hero_lens_cta: "AIグルメ & メニュー翻訳を開く",
    q_time: "乗り継ぎ時間",
    dur_short: "短時間",
    dur_quick: "空港近郊",
    dur_half: "半日",
    dur_full: "終日",
    dur_long: "長期",
    deck_title: "乗り継ぎプランをすぐ作成",
    deck_sub: "滞在時間とご希望のテーマをお選びください",
    deck_badge: "実際の営業時間に連動",
    res_zone_badge: "あなたの乗り継ぎプラン結果",
    chat_zone_badge: "サポートチャット",
    chat_intro_sender: "AeroTransit アシスタント • 要約と案内",
    preview_zone_badge: "参考カタログ • 全21スポット事前プレビュー",
    res_cfg_tpl: "{h}時間滞在 • {a} - {b}",
    leg_day_wait: "T1待機",
    map_nearby_btn: "周辺の飲食店",
    map_nearby_loading: "周辺の飲食店を検索中...",
    nearby_no_data: "この周辺の飲食店データはまだありません",
    nearby_try_gmaps: "Googleマップで探す",
    btn_find_nearby: "近くの飲食店を探す",
    btn_find_nearby_zone: "このエリアの飲食店を探す",
    area_zone_badge: "名物エリア",
    near_area_lbl: "おすすめエリア（固定店舗未登録）",
    st_type_terminal: "T1ターミナル内",
    st_type_transit: "移動",
    st_type_spot: "観光 / 食事",
    st_type_alert: "帰着リミット",
    ex_toggle_sub: "全21スポット・料金・営業時間をまとめて見る",
    ex_count_pill: "21スポット",
    ex_open_btn: "一覧を開く",
    ex_close_btn: "閉じる",
    btn_try_clock_tpl: "{t} のプランを試す",
    q_start_preset: "開始時間帯",
    qc_now: "現在時刻",
    qc_morn: "朝 08:00",
    qc_noon: "昼 13:30",
    qc_eve: "夕方 17:00",
    qc_custom: "時間指定",
    iq_default: "初期選択に戻す",
    iq_clear: "すべて解除",
    iq_pick_one: "選択がなかったため、おすすめテーマを設定しました。",
    btn_try_daytime: "朝 08:00 のプランを見る",
    q_style: "お好みの体験",
    int_eco: "滝・自然湖",
    int_orchard: "果樹園体験",
    int_culture: "史跡・文廟",
    int_craft: "ビエンホア陶芸",
    int_food: "郷土料理・鍋",
    int_streetfood: "チャールイ・軽食",
    int_water: "湧水・ウォーターパーク",
    int_spiritual: "山・古寺",
    int_cafe: "庭園カフェ",
    int_souvenir: "牛乳・名産ギフト",
    btn_adv: "詳細設定",
    lbl_arrival: "開始時刻 (GMT+7)",
    clk_now: "現在",
    clk_custom: "指定",
    lbl_flight: "便種別",
    opt_int: "国際線",
    opt_dom: "国内線",
    q_exit: "空港外へ",
    visa_yes: "外出",
    visa_no: "T1滞在",
    lbl_pace: "ペース",
    pace_relaxed: "ゆったり (+15分・家族)",
    pace_balanced: "バランス",
    pace_active: "アクティブ",
    lbl_peak: "渋滞時間帯の余裕を追加",
    btn_plan: "安全プランを作成",
    btn_planning: "計算中...",
    status_safe: "T1安心モード",
    status_go: "外出可能",
    head_safe: "搭乗を守るためT1内でお過ごしください",
    head_go: "営業中のおすすめ{n}スポット",
    sub_safe: "AIレンズやT1 OCOPキオスクの取り置きが便利です。",
    sub_go: "手続き・移動・{b}分余裕を除き{t}楽しめます。",
    closed_note: "営業終了の{n}スポットを除外。",
    btn_go_lens: "AIレンズを開く",
    btn_go_ocop: "T1 OCOPを見る",
    stub_safe: "ゲート集合",
    stub_go: "T1帰着",
    map_title: "道路ルートマップ",
    map_open_btn: "地図を見る",
    map_close_btn: "閉じる",
    map_loading_route: "実際の道路ルートを計算中...",
    map_road_summary_tpl: "{n}スポット • 道路約{km} km（車約{m}分）",
    map_est_summary_tpl: "{n}スポット • タップして道路マップ表示",
    map_fit_btn: "全体表示",
    map_locate: "現在地",
    map_locating: "取得中...",
    map_layer_sat: "航空写真",
    map_layer_road: "地図",
    map_open_gmaps: "Googleマップ経路",
    map_fallback: "地図を読み込めません。上のGoogleマップ経路ボタンからご確認ください。",
    map_user_road_tpl: "現在地から: 最初の地点 約{b} km（約{bm}分） • T1 約{a} km",
    map_user_ltia_only: "現在地から: T1まで約{a} km（約{am}分）",
    map_user_est_tpl: "現在地から: T1まで約{a} km • 最初の地点 約{b} km",
    map_view_user: "現在地を表示",
    map_view_route: "ルートのみ",
    map_clear_user: "位置オフ",
    map_geo_denied: "位置情報の許可がオフになっています。",
    map_geo_unavail: "この端末では位置情報を利用できません。",
    btn_remove_spot: "外す",
    removed_count_tpl: "{n}件を除外",
    btn_restore_spots: "元に戻す",
    btn_swap_spots: "別の候補",
    empty_spots_msg: "すべてのスポットを除外しました。",
    leg_overnight: "T1休憩",
    cost_venues_tpl: "施設 約{v}",
    cost_taxi_tpl: "車 約{t}",
    btn_directions: "ルート",
    lbl_arr: "開始",
    lbl_next: "出発",
    leg_airport: "手続き",
    leg_travel: "移動",
    leg_buffer: "余裕",
    leg_play: "体験",
    sec_spots: "営業中のスポット",
    btn_map: "地図",
    btn_ask_spot: "AI質問",
    sec_timeline: "詳細スケジュールを見る",
    chip_safe: "余裕{m}分",
    ai_title: "AIコンシェルジュ",
    ai_sub: "料金・営業時間・荷物預かり相談",
    btn_clear_chat: "消去",
    qq_1: "この予定の料金と営業時間",
    qq_2: "シニア・子連れでの調整ポイント",
    qq_3: "荷物預かり所とタクシー代目安",
    chat_ph: "質問を入力してください...",
    v_title: "AIグルメ・メニュー・文化レンズ",
    v_desc: "ベトナム語メニュー翻訳、アレルギー確認、スタッフに見せる注文カードまで対応します。",
    lm_dish: "料理 & アレルギー",
    lm_menu: "メニュー & 価格翻訳",
    lm_heritage: "遺産 & 工芸",
    v_upload: "料理・メニュー・陶器の写真をアップ",
    v_upload_sub: "4言語解説と注文カードを作成",
    btn_try_menu: "ドンナイのサンプルメニューを試す",
    v_analyze: "AIで解析",
    v_pick: "名物 & 文化遺産",
    fl_all: "すべて",
    fl_food: "グルメ",
    fl_her: "遺産",
    btn_voice: "発音を聞く",
    v_story_lbl: "ストーリー & 解説",
    v_tip_lbl: "楽しみ方のヒント",
    v_allergy_lbl: "アレルギー & 機内規定",
    staff_lbl: "店員に見せる注文カード (ベトナム語)",
    mod_mild: "辛さ控えめ",
    mod_nopeanut: "ピーナッツ抜き",
    mod_price: "先に価格確認",
    near_lbl: "最寄りのおすすめスポット",
    lens_ask_ph: "この項目についてAIに質問...",
    o_title: "T1 OCOPキオスク • 取り置き受取",
    o_desc: "外部配送に頼らずターミナル内在庫とSTEBs保安包装で5〜8分で準備できます。",
    ops_1_t: "公式運営",
    ops_1_d: "T1内ドンナイ観光・OCOP連携キオスク。",
    ops_2_t: "5〜8分で準備",
    ops_2_d: "空港内在庫、機内持ち込みSTEBs密封対応。",
    ops_3_t: "出発45分前に自動ロック",
    ops_3_d: "搭乗遅れを防止。ゲート変更時は無料キャンセル。",
    o_bag: "取り置きリスト",
    o_fast: "5〜8分準備",
    lbl_dep_time: "出発時刻",
    cutoff_warn: "出発まで45分未満のため、搭乗優先で取り置きを自動停止しました。",
    o_empty: "商品が選択されていません。",
    o_total: "小計",
    o_pickup: "T1受取カウンター",
    o_flight: "便名",
    o_name: "お受け取り名",
    o_submit: "取り置き予約 (受取時決済)",
    o_policy: "出発35分前まで無料保管。未受取でも無料自動キャンセル。",
    o_add: "+ 追加",
    o_prep: "{m}分準備",
    o_cabin: "機内持込可",
    m_order_ok: "T1キオスクで取り置き完了!",
    m_order_code: "受取コード",
    m_order_msg: "{p}に保管。{d}までに受取 ({m}分準備)。",
    m_done: "完了",
    footer_school: "ドンナイ工科大学 (DNTU)",
    mob_cart: "取り置き",
    ask_spot_tpl: "{name}の住所、営業時間、料金、注意点を教えてください。",
    left_label: "残り {h}時間{m}分",
    left_min: "残り {m}分",
    v_up_dish: "料理の写真を撮影・アップロード",
    v_up_dish_sub: "AIが解説とアレルギー情報を案内",
    v_up_menu: "ベトナム語メニュー・価格表を撮影",
    v_up_menu_sub: "各品を翻訳し日本円換算と注文音声を生成",
    v_up_her: "遺跡・陶器の写真を撮影",
    v_up_her_sub: "歴史解説と見学マナーをご案内",
    v_pick_dish: "ドンナイ名物料理サンプル",
    v_pick_menu: "ロンタン空港周辺のメニュー見本",
    v_pick_her: "代表的な遺産・工芸",
    mt_badge: "メニュー翻訳・通貨換算",
    mt_translate_to: "翻訳・換算先:",
    mt_order_title: "店員に見せる・聞かせる注文フレーズ (ベトナム語)",
    mt_speak_order: "ベトナム語で注文を読み上げる",
    mt_pick_btn: "+ 選択",
    mt_picked_btn: "選択中",
    mt_best: "おすすめ",
    mt_empty_order: "料理を選ぶとベトナム語の注文フレーズが自動生成されます。",
    btn_voice_playing: "再生中...",
    btn_clear_cancelled: "キャンセル削除",
    clear_cancelled_tpl: "キャンセル削除 ({n})",
    toast_cleared_cancelled: "キャンセル済み注文を削除しました。",
    qr_refund_badge: "キャンセル時100%返金",
    qr_scan_hint: "銀行アプリでスキャン",
    qr_beneficiary: "受取先",
    qr_bank: "銀行",
    qr_acc: "口座番号",
    qr_amount: "お支払い額",
    qr_memo: "自動振込メモ",
    btn_copy: "コピー",
    qr_confirm_demo: "VietQR支払確認 (デモ)",
    qr_confirmed_demo: "VietQR確認済み • 優先梱包",
    o_submit_qr_wait: "VietQRコードを発行して予約",
    o_submit_qr_paid: "取り置き完了 (VietQR済)",
  },
};

const ZOOM_STEPS = [90, 95, 100, 108, 115];
const MAX_CABIN_QTY = 20;
const ORDERS_KEY = "aero_ocop_orders_v6";

function loadSavedOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveOrders() {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(state.orders.slice(0, 15)));
  } catch (_) {
    /* ignore storage quota */
  }
}

const state = {
  lang: localStorage.getItem("aero_lang") || "vi",
  theme: localStorage.getItem("aero_theme") || "light",
  zoomIdx: Number(localStorage.getItem("aero_zoom_idx") ?? 2),
  activeTab: "planner",
  lensMode: "dish",
  selectedMenuId: "menu-san-vuon",
  selectedHeritageId: "gom-bien-hoa",
  menuTargetLang: "en",
  menuPickedIds: new Set(),
  currentMenuData: null,
  activeAudio: null,
  activeAudioBtn: null,
  staffMods: new Set(),
  currentLensData: null,
  useBackend: false,
  useRealtime: true,
  pace: "balanced",
  catalog: null,
  lastPlan: null,
  layoverHours: 8,
  visaEligible: true,
  selectedSampleId: "goi-buoi",
  uploadedB64: null,
  uploadedMime: "image/jpeg",
  cart: {},
  chatHistory: [],
  chatBusy: false,
  lensBusy: false,
  paymentMethod: "pay_at_kiosk",
  qrPrepaidConfirmed: false,
  orders: loadSavedOrders(),
  activeOrder: null,
  detailProductId: null,
  detailQty: 1,
  wheelTarget: null,
  wheelHour: 22,
  wheelMin: 0,
  slideIdx: 0,
  slideTimer: null,
  reminderTargetTime: "21:00",
  reminderLeadMin: 15,
  reminderType: "return_airport",
  activeAlarm: (() => {
    try { return JSON.parse(localStorage.getItem("aero_reminder_v8") || "null"); } catch (_) { return null; }
  })(),
  destCat: "featured",
  activeSpotDetail: null,
  jumpTargetEl: null,
  originalSpotIds: [],
  activeSpotIds: [],
  removedSpotIds: new Set(),
  excludedSpotIds: [],
  map: null,
  mapTileLayer: null,
  mapRouteLayer: null,
  mapReturnLayer: null,
  mapMarkerLayer: null,
  mapUserLayer: null,
  mapEateryLayer: null,
  mapSpotMarkers: {},
  mapSatellite: false,
  mapOpen: false,
  mapUserToggled: false,
  mapFocusMode: "route",
  focusedSpotId: null,
  mapRouteReqId: 0,
  routeCache: new Map(),
  lastRoadBoundsPts: [],
  lastUserBoundsPts: [],
  userCoords: null,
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
  return h ? (m ? `${h}g ${m}p` : `${h} giờ`) : `${m} phút`;
};

function getVietnamClock() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.hour}:${map.minute}`;
}

function minutesUntilDeparture(depHHMM) {
  const nowMin = parseHHMM(getVietnamClock());
  const depMin = parseHHMM(depHHMM || "22:00");
  let diff = depMin - nowMin;
  if (diff < -180) diff += 1440;
  return diff;
}

function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = iconSvg(el.dataset.icon);
  });
}

function syncTimeDisplays() {
  const arrInp = document.getElementById("arrivalTime");
  const arrDisp = document.getElementById("arrivalTimeDisplay");
  if (arrInp && arrDisp) arrDisp.textContent = arrInp.value || "09:00";
  const depInp = document.getElementById("depTimeInput");
  const depDisp = document.getElementById("depTimeDisplay");
  if (depInp && depDisp) depDisp.textContent = depInp.value || "22:00";
  syncQuickClockPills();
}

function syncQuickClockPills() {
  const arrVal = document.getElementById("arrivalTime")?.value || "";
  const nowBtn = document.querySelector('#quickClockRow [data-clock-preset="now"]');
  const custBtn = document.querySelector('#quickClockRow [data-clock-preset="custom"]');
  const custLbl = document.getElementById("qcCustomLabel");
  if (nowBtn) nowBtn.classList.toggle("active", state.useRealtime);
  if (custBtn && custLbl) {
    if (!state.useRealtime && arrVal) {
      custBtn.classList.add("active");
      custLbl.textContent = `${t("qc_custom")} • ${arrVal}`;
    } else {
      custBtn.classList.remove("active");
      custLbl.textContent = t("qc_custom");
    }
  }
}

function applyQuickClockPreset(preset) {
  if (preset === "now") {
    state.useRealtime = true;
    document.getElementById("useNowBtn")?.classList.add("active");
    document.getElementById("useCustomBtn")?.classList.remove("active");
    const ab = document.getElementById("arrivalTimeBtn");
    if (ab) ab.disabled = true;
    document.getElementById("arrivalTime").value = getVietnamClock();
    syncTimeDisplays();
    updateAdvSummary();
  } else if (preset === "custom") {
    state.useRealtime = false;
    document.getElementById("useCustomBtn")?.classList.add("active");
    document.getElementById("useNowBtn")?.classList.remove("active");
    const ab = document.getElementById("arrivalTimeBtn");
    if (ab) ab.disabled = false;
    syncTimeDisplays();
    updateAdvSummary();
    openTimeWheel("arrivalTime");
  } else {
    state.useRealtime = false;
    document.getElementById("useCustomBtn")?.classList.add("active");
    document.getElementById("useNowBtn")?.classList.remove("active");
    const ab = document.getElementById("arrivalTimeBtn");
    if (ab) ab.disabled = false;
    document.getElementById("arrivalTime").value = preset;
    syncTimeDisplays();
    updateAdvSummary();
  }
}

function startLiveClock() {
  const tick = () => {
    const now = getVietnamClock();
    const el = document.getElementById("liveClockDisplay");
    if (el) el.textContent = now;
    const spEl = document.getElementById("splashClockDisplay");
    if (spEl) spEl.textContent = now;
    if (state.useRealtime) {
      const inp = document.getElementById("arrivalTime");
      if (inp) inp.value = now;
    }
    syncTimeDisplays();
    updateCutoffGuard();
    updateAdvSummary();
    checkActiveAlarm(now);
  };
  tick();
  setInterval(tick, 5000);
}

function updateAdvSummary() {
  const el = document.getElementById("advSummaryText");
  if (!el) return;
  const clk = state.useRealtime ? t("clk_now") : document.getElementById("arrivalTime").value;
  const ft = document.getElementById("flightType").value === "domestic" ? t("opt_dom") : t("opt_int");
  const ex = state.visaEligible ? t("visa_yes") : t("visa_no");
  const pc = document.getElementById("paceSelect").value === "relaxed" ? (state.lang === "vi" ? "Thong thả" : "Relaxed") : document.getElementById("paceSelect").value === "active" ? (state.lang === "vi" ? "Năng động" : "Active") : (state.lang === "vi" ? "Cân bằng" : "Balanced");
  el.textContent = `${clk} • ${ft} • ${ex} • ${pc}`;
}

function updateCutoffGuard() {
  const depInput = document.getElementById("depTimeInput");
  if (!depInput) return true;
  const mins = minutesUntilDeparture(depInput.value);
  const box = document.getElementById("cutoffBox");
  const cd = document.getElementById("cutoffCountdown");
  const warn = document.getElementById("cutoffWarning");
  const btn = document.getElementById("ocopSubmitBtn");
  const locked = mins < 45;

  if (mins >= 60) {
    cd.textContent = t("left_label", { h: Math.floor(mins / 60), m: mins % 60 });
  } else {
    cd.textContent = t("left_min", { m: Math.max(0, mins) });
  }
  box.classList.toggle("is-locked", locked);
  warn.classList.toggle("hidden", !locked);
  btn.disabled = locked;
  return !locked;
}

function showSplashSlide(idx) {
  const slides = document.querySelectorAll("#splashSlides .splash-slide");
  const dots = document.querySelectorAll(".slide-dot");
  const cap = document.getElementById("splashSlideCaption");
  if (!slides.length) return;
  state.slideIdx = ((idx % slides.length) + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("active", i === state.slideIdx));
  dots.forEach((d, i) => {
    d.classList.remove("active");
    if (i === state.slideIdx) {
      void d.offsetWidth;
      d.classList.add("active");
    }
  });
  const activeSlide = slides[state.slideIdx];
  if (cap && activeSlide) {
    cap.textContent = state.lang === "vi" ? activeSlide.dataset.captionVi : (activeSlide.dataset.captionEn || activeSlide.dataset.captionVi);
  }
}

function startSplashSlideshow() {
  stopSplashSlideshow();
  showSplashSlide(state.slideIdx);
  state.slideTimer = setInterval(() => showSplashSlide(state.slideIdx + 1), 5000);
}

function stopSplashSlideshow() {
  if (state.slideTimer) {
    clearInterval(state.slideTimer);
    state.slideTimer = null;
  }
}

function openWelcomePortal() {
  const splash = document.getElementById("introSplash");
  if (!splash) return;
  document.body.classList.remove("app-entering");
  splash.classList.remove("hidden", "is-taking-off");
  document.body.style.overflow = "hidden";
  startSplashSlideshow();
}

function dismissWelcomePortal() {
  const splash = document.getElementById("introSplash");
  if (!splash || splash.classList.contains("is-taking-off")) return;
  stopSplashSlideshow();
  splash.classList.add("is-taking-off");
  document.body.style.overflow = "";
  document.body.classList.add("app-entering");
  setTimeout(() => {
    splash.classList.add("hidden");
  }, 950);
}

function initSplashParallax() {
  const splash = document.getElementById("introSplash");
  const card = document.getElementById("splashParallaxCard");
  if (!splash || !card || window.matchMedia("(max-width: 768px)").matches) return;
  splash.addEventListener("mousemove", (e) => {
    if (splash.classList.contains("hidden")) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    card.style.transform = `rotateY(${x * 3.5}deg) rotateX(${-y * 2.8}deg)`;
  });
  splash.addEventListener("mouseleave", () => { card.style.transform = ""; });
}

document.addEventListener("DOMContentLoaded", async () => {
  const qs = new URLSearchParams(location.search);
  if (["vi", "en", "ko", "ja"].includes(qs.get("lang"))) state.lang = qs.get("lang");
  if (["light", "dark"].includes(qs.get("theme"))) state.theme = qs.get("theme");
  hydrateIcons();
  applyTheme(state.theme);
  applyZoom(state.zoomIdx);
  initTimeWheel();
  startLiveClock();
  updateActiveReminderPill();
  initSplashParallax();

  const splash = document.getElementById("introSplash");
  if (qs.get("nosplash") === "1") {
    splash?.classList.add("hidden");
  } else {
    document.body.style.overflow = "hidden";
    startSplashSlideshow();
  }

  document.querySelectorAll(".slide-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      showSplashSlide(Number(dot.dataset.slide));
      stopSplashSlideshow();
      state.slideTimer = setInterval(() => showSplashSlide(state.slideIdx + 1), 5000);
    });
  });

  bindEvents();
  await initDataSource();
  populatePickupCounters();
  applyStaticI18n();
  syncMenuTargetLangFromSite();
  renderExploreCatalog();
  renderVisionSamples();
  renderOcopProducts();
  renderCart();
  renderSavedOrders();
  syncOcopSubmitLabel();
  await switchLensMode("dish", true);
  if (["vision", "ocop"].includes(qs.get("tab"))) switchTab(qs.get("tab"), true);
});

async function initDataSource() {
  if (!location.hostname.endsWith("github.io")) {
    try {
      const res = await fetch("/api/catalog", { cache: "no-store" });
      if (res.ok && (res.headers.get("content-type") || "").includes("application/json")) {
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

function populatePickupCounters() {
  const sel = document.getElementById("pickupPoint");
  sel.innerHTML = (state.catalog.pickup_counters || [])
    .map((c) => `<option value="${c.id}">${loc(c.name)}</option>`)
    .join("");
}

function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", state.theme);
  localStorage.setItem("aero_theme", state.theme);
  document.querySelectorAll("[data-theme-set]").forEach((b) => b.classList.toggle("active", b.dataset.themeSet === state.theme));
}

function applyZoom(idx) {
  state.zoomIdx = Math.max(0, Math.min(ZOOM_STEPS.length - 1, idx));
  const pct = ZOOM_STEPS[state.zoomIdx];
  document.documentElement.style.fontSize = `${(16 * pct) / 100}px`;
  document.getElementById("zoomVal").textContent = `${pct}%`;
  localStorage.setItem("aero_zoom_idx", String(state.zoomIdx));
}

function syncToggleInterestsBtn() {
  const btn = document.getElementById("toggleInterestsBtn");
  if (!btn) return;
  const anyChecked = document.querySelectorAll("#interestChips input:checked").length > 0;
  btn.textContent = anyChecked ? t("iq_clear") : t("iq_default");
}

function syncExploreToggleLabel() {
  const body = document.getElementById("exploreCollapsibleBody");
  const lbl = document.getElementById("exploreToggleLabel");
  if (!body || !lbl) return;
  lbl.textContent = body.classList.contains("hidden") ? t("ex_open_btn") : t("ex_close_btn");
}

function applyStaticI18n() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll(".lang-btn, .splash-lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  document.getElementById("prefLangTag").textContent = state.lang.toUpperCase();
  syncToggleInterestsBtn();
  syncExploreToggleLabel();
  syncAeroMapToggleLabel();
  updateAdvSummary();
  updateCutoffGuard();
}

function togglePrefs(forceOpen) {
  const pop = document.getElementById("prefsPopover");
  const btn = document.getElementById("prefsToggleBtn");
  const open = typeof forceOpen === "boolean" ? forceOpen : pop.classList.contains("hidden");
  pop.classList.toggle("hidden", !open);
  btn.setAttribute("aria-expanded", String(open));
}

function bindEvents() {
  document.getElementById("splashReadyBtn")?.addEventListener("click", dismissWelcomePortal);
  document.getElementById("replayIntroBtn")?.addEventListener("click", openWelcomePortal);
  document.getElementById("mobileReplayIntroBtn")?.addEventListener("click", () => { togglePrefs(false); openWelcomePortal(); });
  document.getElementById("resultJumpFab")?.addEventListener("click", () => {
    const target = state.jumpTargetEl;
    hideResultJumpFab();
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.classList.remove("is-spotlighted");
      void target.offsetWidth;
      target.classList.add("is-spotlighted");
      setTimeout(() => target.classList.remove("is-spotlighted"), 1400);
    }
  });
  window.addEventListener("scroll", () => {
    if (!state.jumpTargetEl) return;
    const fab = document.getElementById("resultJumpFab");
    if (!fab || fab.classList.contains("hidden")) return;
    const r = state.jumpTargetEl.getBoundingClientRect();
    if (r.top <= window.innerHeight * 0.65 && r.bottom >= 80) hideResultJumpFab();
  }, { passive: true });
  document.getElementById("quickClearRemBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    clearDeviceReminder();
  });
  document.getElementById("deleteReminderBtn")?.addEventListener("click", clearDeviceReminder);
  document.querySelectorAll("#destCatPills [data-dest-cat]").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.destCat = pill.dataset.destCat;
      document.querySelectorAll("#destCatPills [data-dest-cat]").forEach((p) => p.classList.toggle("active", p === pill));
      renderExploreCatalog();
    });
  });
  const closeSpot = () => document.getElementById("spotDetailModal")?.classList.add("hidden");
  document.getElementById("closeSpotModalBtn")?.addEventListener("click", closeSpot);
  document.getElementById("spotDetailModal")?.addEventListener("click", (e) => { if (e.target.id === "spotDetailModal") closeSpot(); });
  document.getElementById("spotDetailAskBtn")?.addEventListener("click", () => {
    const s = state.activeSpotDetail;
    closeSpot();
    if (!s) return;
    const resArea = document.getElementById("resultArea");
    if (resArea.classList.contains("hidden")) {
      runPlan(false).then(() => {
        document.getElementById("conciergeCard")?.scrollIntoView({ behavior: "smooth", block: "center" });
        askChat(t("ask_spot_tpl", { name: loc(s.name) }));
      });
    } else {
      document.getElementById("conciergeCard")?.scrollIntoView({ behavior: "smooth", block: "center" });
      askChat(t("ask_spot_tpl", { name: loc(s.name) }));
    }
  });
  document.getElementById("brandHomeLink").addEventListener("click", (e) => { e.preventDefault(); switchTab("planner"); });
  document.getElementById("jumpToOcopBtn")?.addEventListener("click", () => switchTab("ocop"));
  document.getElementById("safeRemindBtn")?.addEventListener("click", () => {
    const target = state.lastPlan?.budget?.must_return_depart_time || document.getElementById("depTimeInput")?.value || "21:00";
    openReminderModal(target, "boarding_gate");
  });
  document.getElementById("openReminderBtn")?.addEventListener("click", () => {
    const target = state.lastPlan?.budget?.must_return_depart_time || "21:00";
    const rType = state.lastPlan?.mode === "IN_TERMINAL_SAFE" ? "boarding_gate" : "return_airport";
    openReminderModal(target, rType);
  });
  document.getElementById("activeReminderPill")?.addEventListener("click", () => {
    if (state.activeAlarm) openReminderModal(state.activeAlarm.target_time, state.activeAlarm.reminder_type || "return_airport");
  });
  document.getElementById("orderRemindBtn")?.addEventListener("click", () => {
    if (state.activeOrder) openReminderModal(state.activeOrder.pickup_deadline, "ocop_pickup", state.activeOrder.flight_code);
  });
  document.getElementById("closeRemModalBtn")?.addEventListener("click", () => document.getElementById("reminderModal").classList.add("hidden"));
  document.getElementById("reminderModal")?.addEventListener("click", (e) => { if (e.target.id === "reminderModal") e.target.classList.add("hidden"); });
  document.querySelectorAll("#remLeadRow .lead-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.reminderLeadMin = Number(chip.dataset.lead);
      document.querySelectorAll("#remLeadRow .lead-chip").forEach((c) => c.classList.toggle("active", c === chip));
      updateReminderTimesUI();
    });
  });
  document.getElementById("activateDeviceAlarmBtn")?.addEventListener("click", activateDeviceAlarm);
  document.getElementById("testChimeBtn")?.addEventListener("click", () => {
    playAirportChime();
    showAeroToast("Nghe thử chuông nhắc giờ sân bay AeroTransit.");
  });
  document.getElementById("downloadIcsAlarmBtn")?.addEventListener("click", downloadReminderIcs);
  document.getElementById("emailReminderForm")?.addEventListener("submit", submitEmailReminder);
  document.getElementById("aeroToastClose")?.addEventListener("click", () => document.getElementById("aeroToast").classList.add("hidden"));
  document.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));

  document.getElementById("togglePayOptsBtn")?.addEventListener("click", () => {
    const dr = document.getElementById("payOptsDrawer");
    const open = dr.classList.contains("hidden");
    dr.classList.toggle("hidden", !open);
    document.getElementById("togglePayOptsBtn").setAttribute("aria-expanded", String(open));
  });

  document.getElementById("prefsToggleBtn").addEventListener("click", (e) => { e.stopPropagation(); togglePrefs(); });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".prefs-anchor")) togglePrefs(false);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") togglePrefs(false); });

  document.querySelectorAll(".lang-btn, .splash-lang-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem("aero_lang", state.lang);
      syncMenuTargetLangFromSite();
      applyStaticI18n();
      populatePickupCounters();
      renderExploreCatalog();
      renderVisionSamples();
      renderOcopProducts();
      renderCart();
      renderSavedOrders();
      syncOcopSubmitLabel();
      togglePrefs(false);
      if (state.lastPlan) await runPlan(false);
      if (state.lensMode === "menu" && !state.uploadedB64) await loadMenuDemo(state.selectedMenuId);
      else if (state.lensMode === "heritage" && !state.uploadedB64) await loadVisionSample(state.selectedHeritageId);
      else if (!state.uploadedB64) await loadVisionSample(state.selectedSampleId);
    });
  });

  document.querySelectorAll("[data-theme-set]").forEach((b) => b.addEventListener("click", () => applyTheme(b.dataset.themeSet)));
  document.getElementById("zoomOutBtn").addEventListener("click", () => applyZoom(state.zoomIdx - 1));
  document.getElementById("zoomResetBtn").addEventListener("click", () => applyZoom(2));
  document.getElementById("zoomInBtn").addEventListener("click", () => applyZoom(state.zoomIdx + 1));

  // Progressive disclosure drawer
  document.getElementById("toggleAdvBtn").addEventListener("click", () => {
    const dr = document.getElementById("advancedDrawer");
    const open = dr.classList.contains("hidden");
    dr.classList.toggle("hidden", !open);
    document.getElementById("toggleAdvBtn").setAttribute("aria-expanded", String(open));
  });

  // Collapsible timeline (mở sẵn mặc định)
  document.getElementById("toggleTimelineBtn").addEventListener("click", () => {
    const tl = document.getElementById("timelineList");
    const open = tl.classList.contains("hidden");
    tl.classList.toggle("hidden", !open);
    document.getElementById("toggleTimelineBtn").setAttribute("aria-expanded", String(open));
    const lbl = document.getElementById("timelineToggleLabel");
    if (lbl) lbl.textContent = open ? t("map_close_btn") : t("map_open_btn");
  });

  document.getElementById("useNowBtn").addEventListener("click", () => {
    state.useRealtime = true;
    document.getElementById("useNowBtn").classList.add("active");
    document.getElementById("useCustomBtn").classList.remove("active");
    document.getElementById("arrivalTimeBtn").disabled = true;
    document.getElementById("arrivalTime").value = getVietnamClock();
    syncTimeDisplays();
    updateAdvSummary();
  });
  document.getElementById("useCustomBtn").addEventListener("click", () => {
    state.useRealtime = false;
    document.getElementById("useCustomBtn").classList.add("active");
    document.getElementById("useNowBtn").classList.remove("active");
    document.getElementById("arrivalTimeBtn").disabled = false;
    syncTimeDisplays();
    updateAdvSummary();
    openTimeWheel("arrivalTime");
  });
  document.getElementById("arrivalTimeBtn").addEventListener("click", () => {
    if (!state.useRealtime) openTimeWheel("arrivalTime");
  });
  document.getElementById("depTimeBtn").addEventListener("click", () => openTimeWheel("depTimeInput"));
  document.getElementById("flightType").addEventListener("change", updateAdvSummary);
  document.getElementById("paceSelect").addEventListener("change", (e) => { state.pace = e.target.value; updateAdvSummary(); });

  document.querySelectorAll(".dur-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".dur-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.layoverHours = Number(pill.dataset.hours);
      setVisa(pill.dataset.visa === "true");
    });
  });

  document.getElementById("visaYesBtn").addEventListener("click", () => setVisa(true));
  document.getElementById("visaNoBtn").addEventListener("click", () => setVisa(false));
  document.querySelectorAll("#interestChips input").forEach((cb) => {
    cb.addEventListener("change", () => {
      cb.parentElement.classList.toggle("active", cb.checked);
      syncToggleInterestsBtn();
    });
  });
  document.querySelectorAll("#quickClockRow [data-clock-preset]").forEach((btn) => {
    btn.addEventListener("click", () => applyQuickClockPreset(btn.dataset.clockPreset));
  });
  document.getElementById("toggleInterestsBtn")?.addEventListener("click", () => {
    const anyChecked = document.querySelectorAll("#interestChips input:checked").length > 0;
    const defaults = new Set(["eco", "food", "culture"]);
    document.querySelectorAll("#interestChips input").forEach((cb) => {
      cb.checked = anyChecked ? false : defaults.has(cb.value);
      cb.parentElement.classList.toggle("active", cb.checked);
    });
    syncToggleInterestsBtn();
  });
  document.getElementById("exploreToggleBtn")?.addEventListener("click", () => {
    const btn = document.getElementById("exploreToggleBtn");
    const body = document.getElementById("exploreCollapsibleBody");
    if (!btn || !body) return;
    const willOpen = body.classList.contains("hidden");
    body.classList.toggle("hidden", !willOpen);
    btn.setAttribute("aria-expanded", String(willOpen));
    syncExploreToggleLabel();
    if (willOpen) {
      body.classList.remove("is-expanding");
      void body.offsetWidth;
      body.classList.add("is-expanding");
      setTimeout(() => {
        document.getElementById("exploreAllSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  });

  document.getElementById("planForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    state.removedSpotIds = new Set();
    state.excludedSpotIds = [];
    state.originalSpotIds = [];
    state.activeSpotIds = [];
    await runPlan(true);
  });
  document.getElementById("restoreSpotsBtn")?.addEventListener("click", restoreOriginalPlan);
  document.getElementById("restoreEmptyBtn")?.addEventListener("click", restoreOriginalPlan);
  document.getElementById("swapSpotsBtn")?.addEventListener("click", swapSuggestedSpots);
  document.getElementById("swapEmptyBtn")?.addEventListener("click", swapSuggestedSpots);
  document.getElementById("aeroMapToggleBtn")?.addEventListener("click", () => {
    setAeroMapOpen(!state.mapOpen, true);
  });
  document.getElementById("mapLocateBtn")?.addEventListener("click", locateCustomerOnMap);
  document.getElementById("mapNearbyBtn")?.addEventListener("click", searchNearbyOnMap);
  document.getElementById("lensFindNearbyBtn")?.addEventListener("click", () => {
    if (state.currentLensData?.search_area) loadLensNearbyEateries(state.currentLensData.search_area, true);
  });
  document.getElementById("spotDetailNearbyBtn")?.addEventListener("click", async () => {
    const s = state.activeSpotDetail;
    const outBox = document.getElementById("spotDetailNearbyResult");
    const btn = document.getElementById("spotDetailNearbyBtn");
    if (!s || !outBox || !btn) return;
    btn.disabled = true;
    outBox.classList.remove("hidden");
    outBox.innerHTML = `<div class="nearby-empty-msg">${escapeHtml(t("map_nearby_loading"))}</div>`;
    const res = await fetchNearbyEateries(s.lat, s.lng, "", false, 3500);
    outBox.innerHTML = renderNearbyResultsHtml(res);
    btn.disabled = false;
  });
  document.getElementById("mapFitRouteBtn")?.addEventListener("click", () => {
    state.focusedSpotId = null;
    state.mapFocusMode = "route";
    syncUserFocusChips();
    fitAeroMapBounds();
  });
  document.getElementById("mapFocusUserBtn")?.addEventListener("click", () => {
    state.mapFocusMode = "user";
    syncUserFocusChips();
    fitAeroMapBounds();
  });
  document.getElementById("mapFocusRouteBtn")?.addEventListener("click", () => {
    state.mapFocusMode = "route";
    syncUserFocusChips();
    fitAeroMapBounds();
  });
  document.getElementById("mapClearUserBtn")?.addEventListener("click", clearCustomerLocation);
  document.getElementById("mapLayerBtn")?.addEventListener("click", () => {
    state.mapSatellite = !state.mapSatellite;
    const btn = document.getElementById("mapLayerBtn");
    if (btn) {
      btn.classList.toggle("active", state.mapSatellite);
      btn.textContent = state.mapSatellite ? t("map_layer_road") : t("map_layer_sat");
    }
    applyAeroMapTileLayer();
  });

  // Concierge chat
  document.querySelectorAll(".quick-q").forEach((btn) => btn.addEventListener("click", () => askChat(btn.textContent.trim())));
  document.getElementById("chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("chatInput").value.trim();
    if (q) { document.getElementById("chatInput").value = ""; askChat(q); }
  });
  document.getElementById("clearChatBtn").addEventListener("click", () => {
    state.chatHistory = [];
    document.getElementById("chatThread").innerHTML = "";
    document.getElementById("clearChatBtn").classList.add("hidden");
  });

  // Các điều khiển Ống kính Ẩm thực, Thực đơn & Văn hóa (tách riêng từng chế độ)
  document.querySelectorAll("[data-lens-mode]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await switchLensMode(btn.dataset.lensMode, false);
    });
  });

  document.querySelectorAll("[data-menu-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.menuTargetLang = btn.dataset.menuTarget;
      syncMenuTargetPills();
      if (state.currentMenuData) renderMenuTranslator(state.currentMenuData);
    });
  });

  document.getElementById("speakOrderBtn")?.addEventListener("click", function () {
    const phrase = document.getElementById("menuOrderSentence")?.textContent || "";
    if (phrase && state.menuPickedIds.size > 0) {
      playVietnamesePronunciation(phrase, this);
    }
  });

  document.getElementById("visionFileInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const stripped = await compressAndStripExif(file);
      state.uploadedB64 = stripped.dataUrl;
      state.uploadedMime = "image/jpeg";
      document.getElementById("imagePreview").src = stripped.dataUrl;
      document.getElementById("imagePreviewWrap").classList.remove("hidden");
    } catch (_) {
      const reader = new FileReader();
      reader.onload = () => {
        state.uploadedB64 = reader.result;
        state.uploadedMime = file.type || "image/jpeg";
        document.getElementById("imagePreview").src = reader.result;
        document.getElementById("imagePreviewWrap").classList.remove("hidden");
      };
      reader.readAsDataURL(file);
    }
  });
  document.getElementById("clearUploadBtn").addEventListener("click", () => {
    state.uploadedB64 = null;
    document.getElementById("visionFileInput").value = "";
    document.getElementById("imagePreview").src = "";
    document.getElementById("imagePreviewWrap").classList.add("hidden");
  });
  document.getElementById("analyzeUploadBtn").addEventListener("click", analyzeUploadedImage);

  document.getElementById("voicePlayBtn").addEventListener("click", function () {
    const phrase = state.currentLensData?.pronounce_text || document.getElementById("visionResTitle").textContent;
    playVietnamesePronunciation(phrase, this);
  });

  document.getElementById("lensAskForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (state.lensBusy) return;
    const inp = document.getElementById("lensAskInput");
    const q = inp.value.trim();
    if (!q) return;
    const btn = e.target.querySelector("button[type='submit']");
    const box = document.getElementById("lensAiReply");
    state.lensBusy = true;
    inp.disabled = true;
    if (btn) btn.disabled = true;
    box.classList.remove("hidden");
    box.textContent = "...";
    const title = document.getElementById("visionResTitle").textContent;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: `[Về ${title}] ${q}`,
          language: state.lang,
          layover_hours: state.layoverHours,
          current_time: getVietnamClock(),
        }),
      });
      const data = await res.json();
      box.textContent = data.reply || "";
      inp.value = "";
    } catch (_) {
      box.textContent = t("v_tip_lbl") + ": " + document.getElementById("visionResTip").textContent;
    } finally {
      await new Promise((r) => setTimeout(r, 800));
      state.lensBusy = false;
      inp.disabled = false;
      if (btn) btn.disabled = false;
    }
  });

  // Xử lý thanh toán OCOP, mã VietQR và dọn đơn đã hủy
  document.querySelectorAll("#payMethodGroup .pay-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.paymentMethod = btn.dataset.pay;
      document.querySelectorAll("#payMethodGroup .pay-opt").forEach((b) => b.classList.toggle("active", b === btn));
      const qrPanel = document.getElementById("vietQrPanel");
      if (qrPanel) qrPanel.classList.toggle("hidden", state.paymentMethod !== "prepay_qr");
      if (state.paymentMethod === "prepay_qr") updateVietQrPreview();
      syncOcopSubmitLabel();
    });
  });

  document.getElementById("orderFlight")?.addEventListener("input", updateVietQrPreview);
  document.getElementById("copyBankAccBtn")?.addEventListener("click", () => copyTextToClipboard("102868689999"));
  document.getElementById("copyQrMemoBtn")?.addEventListener("click", () => {
    copyTextToClipboard(document.getElementById("vietQrMemoText")?.textContent || "OCOP T1 VN128");
  });
  document.getElementById("confirmVietQrPaidBtn")?.addEventListener("click", () => {
    state.qrPrepaidConfirmed = !state.qrPrepaidConfirmed;
    syncVietQrConfirmBtn();
    syncOcopSubmitLabel();
  });
  document.getElementById("clearCancelledOrdersBtn")?.addEventListener("click", () => {
    const before = state.orders.length;
    state.orders = state.orders.filter((o) => o.status !== "cancelled");
    if (state.orders.length !== before) {
      saveOrders();
      renderSavedOrders();
      showAeroToast(t("toast_cleared_cancelled"));
    }
  });

  document.getElementById("openTrackerBtn").addEventListener("click", () => {
    if (state.orders.length) openOrderTracker(state.orders[0]);
  });

  document.getElementById("ocopOrderForm").addEventListener("submit", submitOcopOrder);
  document.getElementById("mobileCartFab").addEventListener("click", () => {
    document.getElementById("bagPanel").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  const closeModal = () => document.getElementById("orderModal").classList.add("hidden");
  document.getElementById("closeOrderModalBtn").addEventListener("click", closeModal);
  document.getElementById("doneOrderModalBtn").addEventListener("click", closeModal);
  document.getElementById("orderModal").addEventListener("click", (e) => { if (e.target.id === "orderModal") closeModal(); });
  document.getElementById("downloadPassBtn").addEventListener("click", () => {
    if (state.activeOrder) downloadPickupPassPng(state.activeOrder);
  });
  document.getElementById("cancelOrderBtn").addEventListener("click", cancelActiveOrder);

  // Product detail modal
  const closeDetail = () => document.getElementById("ocopDetailModal").classList.add("hidden");
  document.getElementById("closeDetailModalBtn").addEventListener("click", closeDetail);
  document.getElementById("ocopDetailModal").addEventListener("click", (e) => { if (e.target.id === "ocopDetailModal") closeDetail(); });
  document.getElementById("detailQtyMinus").addEventListener("click", () => {
    state.detailQty = Math.max(1, state.detailQty - 1);
    document.getElementById("detailQtyVal").textContent = state.detailQty;
  });
  document.getElementById("detailQtyPlus").addEventListener("click", () => {
    state.detailQty = Math.min(MAX_CABIN_QTY, state.detailQty + 1);
    document.getElementById("detailQtyVal").textContent = state.detailQty;
  });
  document.getElementById("detailAddBtn").addEventListener("click", () => {
    if (!state.detailProductId) return;
    state.cart[state.detailProductId] = Math.min(MAX_CABIN_QTY, (state.cart[state.detailProductId] || 0) + state.detailQty);
    renderCart(true);
    closeDetail();
  });

  // Time wheel modal buttons
  document.getElementById("wheelCancelBtn").addEventListener("click", closeTimeWheel);
  document.getElementById("wheelConfirmBtn").addEventListener("click", confirmTimeWheel);
  document.getElementById("timeWheelModal").addEventListener("click", (e) => { if (e.target.id === "timeWheelModal") closeTimeWheel(); });
}

function syncMenuTargetLangFromSite() {
  if (["en", "ko", "ja"].includes(state.lang)) state.menuTargetLang = state.lang;
  else if (!["en", "ko", "ja"].includes(state.menuTargetLang)) state.menuTargetLang = "en";
  syncMenuTargetPills();
}

function syncMenuTargetPills() {
  document.querySelectorAll("[data-menu-target]").forEach((b) => {
    b.classList.toggle("active", b.dataset.menuTarget === state.menuTargetLang);
  });
}

function stopActiveAudio() {
  if (state.activeAudio) {
    try { state.activeAudio.pause(); state.activeAudio.currentTime = 0; } catch (_) {}
    state.activeAudio = null;
  }
  if (state.activeAudioBtn) {
    state.activeAudioBtn.classList.remove("is-playing");
    if (state.activeAudioBtn.dataset.origLabel) {
      const span = state.activeAudioBtn.querySelector("span:last-child");
      if (span) span.textContent = state.activeAudioBtn.dataset.origLabel;
    }
    state.activeAudioBtn = null;
  }
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (_) {}
  }
}

async function playVietnamesePronunciation(phrase, btnEl = null) {
  const clean = String(phrase || "").trim();
  if (!clean) return;

  // Toggle off if clicking the currently playing button
  if (state.activeAudioBtn && state.activeAudioBtn === btnEl && state.activeAudio) {
    stopActiveAudio();
    return;
  }
  stopActiveAudio();

  const setBtnPlaying = (on) => {
    if (!btnEl) return;
    btnEl.classList.toggle("is-playing", on);
    const labelSpan = btnEl.querySelector("span:last-child");
    if (labelSpan && btnEl.id !== "") {
      if (on) {
        if (!btnEl.dataset.origLabel) btnEl.dataset.origLabel = labelSpan.textContent;
        labelSpan.textContent = t("btn_voice_playing");
      } else if (btnEl.dataset.origLabel) {
        labelSpan.textContent = btnEl.dataset.origLabel;
      }
    }
  };

  state.activeAudioBtn = btnEl;
  setBtnPlaying(true);

  // Ưu tiên phát âm thanh tiếng Việt từ endpoint /api/tts
  if (state.useBackend) {
    try {
      const audio = new Audio(`/api/tts?lang=vi&text=${encodeURIComponent(clean)}`);
      state.activeAudio = audio;
      audio.onended = () => stopActiveAudio();
      audio.onerror = () => {
        stopActiveAudio();
        fallbackNativeVietnameseSpeech(clean);
      };
      await audio.play();
      return;
    } catch (_) {
      stopActiveAudio();
    }
  }
  fallbackNativeVietnameseSpeech(clean);
}

function fallbackNativeVietnameseSpeech(phrase) {
  if (!("speechSynthesis" in window)) {
    showAeroToast(t("toast_no_vi_voice"));
    return;
  }
  const voices = window.speechSynthesis.getVoices() || [];
  const viVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("vi"));
  if (!viVoice) {
    // Tránh dùng giọng tiếng Anh đọc văn bản tiếng Việt
    showAeroToast(t("toast_no_vi_voice"));
    return;
  }
  const utt = new SpeechSynthesisUtterance(phrase);
  utt.voice = viVoice;
  utt.lang = viVoice.lang || "vi-VN";
  utt.rate = 0.92;
  window.speechSynthesis.speak(utt);
}

async function copyTextToClipboard(val) {
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(val);
    showAeroToast(t("toast_copied", { v: val }));
  } catch (_) {
    showAeroToast(val);
  }
}

function setVisa(ok) {
  state.visaEligible = ok;
  document.getElementById("visaYesBtn").classList.toggle("active", ok);
  document.getElementById("visaNoBtn").classList.toggle("active", !ok);
  updateAdvSummary();
}

function switchTab(nextTab, instant = false) {
  if (!instant && nextTab === state.activeTab) return;
  hideResultJumpFab();
  const current = document.querySelector(".tab-panel.active");
  const target = document.getElementById(`tab-${nextTab}`);
  if (!target) return;

  const activateTarget = () => {
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.remove("is-leaving");
      p.classList.toggle("active", p === target);
    });
    document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tab === nextTab));
    state.activeTab = nextTab;
    updateMobileFab();
    window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
  };

  if (instant || !current || current === target) {
    activateTarget();
    return;
  }
  current.classList.add("is-leaving");
  setTimeout(activateTarget, 140);
}

// ---------- Lập lịch trình ----------
function computePlanClient(payload) {
  const destinations = state.catalog.destinations;
  const hours = Math.max(1, Math.min(24, Number(payload.layover_hours)));
  const totalMin = Math.round(hours * 60);
  const tImm = payload.flight_type === "domestic" ? 20 : 45;
  const tSec = payload.flight_type === "domestic" ? 50 : 75;
  const alpha = payload.peak_traffic ? 1.45 : 1.15;
  const buffer = 60 + (payload.pace === "relaxed" ? 15 : 0);
  const arrMin = parseHHMM(payload.arrival_time);
  const nextMin = arrMin + totalMin;
  if (!payload.visa_eligible || hours < 4.5) {
    return {
      mode: "IN_TERMINAL_SAFE",
      filtered_closed_count: 0,
      budget: { total_minutes: totalMin, immigration_minutes: tImm, security_return_minutes: tSec, safety_buffer_minutes: buffer, roundtrip_travel_minutes: 0, experience_minutes: Math.max(0, totalMin - tSec), arrival_time: fmtHHMM(arrMin), next_flight_time: fmtHHMM(nextMin), must_return_depart_time: fmtHHMM(nextMin - tSec), estimated_total_vnd: 0 },
      selected_destinations: [],
      timeline: [{ time: fmtHHMM(nextMin - 45), title: t("stub_safe"), detail: t("sub_safe"), type: "alert" }],
    };
  }
  const airportCoords = state.catalog?.meta?.airport_coords || { lat: 10.7732, lng: 107.0395 };
  let picks;
  if (Array.isArray(payload.keep_only_ids) && payload.keep_only_ids.length) {
    const byId = new Map(destinations.map((s) => [s.id, s]));
    picks = payload.keep_only_ids.map((id) => byId.get(id)).filter(Boolean);
  } else {
    const ex = new Set(payload.excluded_ids || []);
    const cap = hours >= 15.5 ? 4 : (hours >= 10.5 ? 3 : 2);
    picks = destinations
      .filter((s) => !ex.has(s.id) && (!payload.interests?.length || (s.tags || []).some((tg) => payload.interests.includes(tg))))
      .slice(0, cap);
  }
  const chosen = picks.map((s) => ({ ...s, visit_window: `${fmtHHMM(arrMin + tImm + 20)} - ${fmtHHMM(arrMin + tImm + 20 + s.visit_duration_minutes)}`, hours_label: s.is_24h ? "24/24" : `${s.open_time} - ${s.close_time}` }));
  const venuesSum = chosen.reduce((acc, s) => acc + (s.estimated_cost_vnd || 0), 0);
  const maxKm = chosen.length ? Math.max(...chosen.map((s) => s.distance_km || 0)) : 0;
  const taxiSum = Math.round((maxKm * 2 * 14000) / 10000) * 10000;
  const maxTrv = chosen.length ? Math.max(...chosen.map((s) => s.travel_minutes_oneway || 20)) : 0;
  const rtMin = Math.round((2 * maxTrv + Math.max(0, chosen.length - 1) * 18) * alpha);
  const expSum = chosen.reduce((acc, s) => acc + (s.visit_duration_minutes || 60), 0);
  const leaveMin = arrMin + tImm + 20 + expSum;
  const backMin = leaveMin + Math.round(maxTrv * alpha);
  return {
    mode: chosen.length ? "OUTSIDE_MICRO_TOUR" : "IN_TERMINAL_SAFE",
    filtered_closed_count: 0,
    overnight_shifted: false,
    overnight_wait_minutes: 0,
    airport_coords: airportCoords,
    suggest_daytime_preview: false,
    budget: {
      total_minutes: totalMin, immigration_minutes: tImm, security_return_minutes: tSec,
      safety_buffer_minutes: buffer, overnight_wait_minutes: 0,
      roundtrip_travel_minutes: rtMin, experience_minutes: expSum,
      arrival_time: fmtHHMM(arrMin), next_flight_time: fmtHHMM(nextMin),
      leave_last_spot_time: fmtHHMM(leaveMin), arrive_airport_time: fmtHHMM(backMin),
      must_return_depart_time: fmtHHMM(leaveMin),
      estimated_venues_vnd: venuesSum, estimated_transport_vnd: taxiSum, estimated_total_vnd: venuesSum + taxiSum,
    },
    selected_destinations: chosen,
    timeline: chosen.map((s) => ({ time: s.visit_window, title: loc(s.name), detail: loc(s.highlights), type: "spot" })),
  };
}

async function runPlan(scroll = false, opts = {}) {
  let interests = Array.from(document.querySelectorAll("#interestChips input:checked")).map((c) => c.value);
  if (!interests.length) {
    const defaults = new Set(["eco", "food", "culture"]);
    document.querySelectorAll("#interestChips input").forEach((cb) => {
      cb.checked = defaults.has(cb.value);
      cb.parentElement.classList.toggle("active", cb.checked);
    });
    interests = ["eco", "food", "culture"];
    showAeroToast(t("iq_pick_one"));
  }
  const arrVal = state.useRealtime ? getVietnamClock() : (document.getElementById("arrivalTime").value || getVietnamClock());
  const payload = {
    layover_hours: state.layoverHours,
    flight_type: document.getElementById("flightType").value,
    visa_eligible: state.visaEligible,
    peak_traffic: document.getElementById("peakTraffic").checked,
    arrival_time: arrVal,
    pace: state.pace,
    interests,
    language: state.lang,
    excluded_ids: opts.excludedIds || [],
    keep_only_ids: Array.isArray(opts.keepOnlyIds) ? opts.keepOnlyIds : null,
  };
  const btn = document.getElementById("generatePlanBtn");
  const lbl = document.getElementById("generatePlanLabel");
  btn.disabled = true;
  lbl.textContent = t("btn_planning");
  try {
    let plan;
    if (state.useBackend) {
      try {
        const res = await fetch("/api/plan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error("plan_err");
        plan = await res.json();
      } catch (_) {
        plan = computePlanClient(payload);
      }
    } else {
      plan = computePlanClient(payload);
    }
    const newIds = (plan.selected_destinations || []).map((s) => s.id);
    if (!opts.preserveRemovedBar) {
      state.originalSpotIds = [...newIds];
      state.removedSpotIds = new Set();
    }
    state.activeSpotIds = [...newIds];
    state.lastPlan = plan;
    const resArea = document.getElementById("resultArea");
    resArea.classList.remove("hidden");
    renderPlan(plan);
    resArea.classList.remove("is-revealing");
    void resArea.offsetWidth;
    resArea.classList.add("is-revealing");
    // Đồng bộ giờ cất cánh sang kiểm tra khóa đơn OCOP
    document.getElementById("depTimeInput").value = plan.budget.next_flight_time;
    syncTimeDisplays();
    updateCutoffGuard();
    if (scroll) notifyResultReady(resArea, "rj_plan");
  } finally {
    btn.disabled = false;
    lbl.textContent = t("btn_plan");
  }
}

async function removeSpotFromPlan(spotId) {
  if (!spotId) return;
  if (!state.originalSpotIds.length && state.lastPlan) {
    state.originalSpotIds = (state.lastPlan.selected_destinations || []).map((s) => s.id);
  }
  state.removedSpotIds.add(spotId);
  const remaining = state.activeSpotIds.filter((id) => id !== spotId);
  state.activeSpotIds = remaining;
  if (!remaining.length) {
    if (state.lastPlan) {
      const emptyPlan = { ...state.lastPlan, selected_destinations: [] };
      renderPlan(emptyPlan);
    }
    return;
  }
  await runPlan(false, { keepOnlyIds: remaining, preserveRemovedBar: true });
}

async function restoreOriginalPlan() {
  const restoreIds = [...state.originalSpotIds];
  state.removedSpotIds = new Set();
  state.excludedSpotIds = [];
  if (restoreIds.length) {
    await runPlan(false, { keepOnlyIds: restoreIds });
  } else {
    await runPlan(false);
  }
}

async function swapSuggestedSpots() {
  const ex = new Set([...state.excludedSpotIds, ...state.removedSpotIds]);
  state.excludedSpotIds = Array.from(ex);
  state.removedSpotIds = new Set();
  await runPlan(false, { excludedIds: state.excludedSpotIds });
}

function renderPlan(plan) {
  const b = plan.budget;
  const isSafe = plan.mode === "IN_TERMINAL_SAFE";
  const spots = plan.selected_destinations || [];
  document.getElementById("boardingPass").classList.toggle("safe-mode", isSafe);
  document.getElementById("bpStatusPill").textContent = isSafe ? t("status_safe") : t("status_go");
  const costBadge = document.getElementById("estTotalBadge");
  if (!isSafe && (b.estimated_venues_vnd || b.estimated_total_vnd)) {
    const vCost = formatVnd(b.estimated_venues_vnd || b.estimated_total_vnd);
    const tCost = b.estimated_transport_vnd ? `<span class="bp-cost-note">+ ${escapeHtml(t("cost_taxi_tpl", { t: formatVnd(b.estimated_transport_vnd) }))}</span>` : "";
    costBadge.innerHTML = `${escapeHtml(t("cost_venues_tpl", { v: vCost }))}${tCost}`;
  } else {
    costBadge.textContent = "";
  }
  const isClosedSafe = isSafe && plan.safe_reason_code === "CLOSED_AT_HOUR";
  const pClock = plan.preview_clock || "08:00";
  document.getElementById("bpHeadline").textContent = isSafe
    ? (isClosedSafe && plan.closed_safe_headline ? plan.closed_safe_headline : t("head_safe"))
    : t("head_go", { n: spots.length });
  document.getElementById("bpSubtext").textContent = isSafe
    ? (isClosedSafe && plan.closed_safe_subtext ? plan.closed_safe_subtext : t("sub_safe"))
    : t("sub_go", { t: fmtDuration(b.experience_minutes), b: b.safety_buffer_minutes });
  document.getElementById("safeCtaWrap").classList.toggle("hidden", !isSafe);
  const cn = document.getElementById("closedFilterNote");
  const noteParts = [];
  if (plan.overnight_shifted && plan.overnight_note) {
    noteParts.push(`<div class="bp-note-line is-shift">${escapeHtml(plan.overnight_note)}</div>`);
  }
  if (!isClosedSafe && plan.filtered_closed_count > 0) {
    noteParts.push(`<div class="bp-note-line">${escapeHtml(t("closed_note", { n: plan.filtered_closed_count }))}</div>`);
  }
  if (plan.suggest_daytime_preview) {
    noteParts.push(
      `<button type="button" class="daytime-preview-btn" id="tryDaytimePreviewBtn">${escapeHtml(t("btn_try_clock_tpl", { t: pClock }))}</button>`
    );
  }
  if (noteParts.length) {
    cn.innerHTML = noteParts.join("");
    cn.classList.remove("hidden");
    document.getElementById("tryDaytimePreviewBtn")?.addEventListener("click", () => {
      if (state.layoverHours < 6) {
        state.layoverHours = 8;
        document.querySelectorAll(".dur-pill").forEach((p) => p.classList.toggle("active", Number(p.dataset.hours) === 8));
      }
      setVisa(true);
      applyQuickClockPreset(pClock);
      runPlan(true);
    });
  } else {
    cn.innerHTML = "";
    cn.classList.add("hidden");
  }
  document.getElementById("stubLabel").textContent = isSafe ? t("stub_safe") : t("stub_go");
  document.getElementById("mustReturnClock").textContent = isSafe
    ? b.must_return_depart_time
    : (b.arrive_airport_time || b.must_return_depart_time);
  document.getElementById("arrTimeEcho").textContent = b.arrival_time;
  document.getElementById("nextFlightClock").textContent = b.next_flight_time;
  const cfgEcho = document.getElementById("resConfigEcho");
  if (cfgEcho) cfgEcho.textContent = t("res_cfg_tpl", { h: state.layoverHours, a: b.arrival_time, b: b.next_flight_time });
  document.getElementById("aiStoryText").textContent = plan.ai_story || t("sub_safe");
  document.getElementById("timelineSafeChip").textContent = t("chip_safe", { m: b.safety_buffer_minutes });

  const total = Math.max(1, b.total_minutes);
  const airport = b.immigration_minutes + b.security_return_minutes;
  const ovWait = isSafe ? 0 : (b.overnight_wait_minutes || 0);
  const waitLbl = plan.wait_is_overnight ? t("leg_overnight") : t("leg_day_wait");
  const playMin = isSafe ? b.experience_minutes : Math.min(b.experience_minutes, Math.max(0, total - airport - ovWait - b.roundtrip_travel_minutes - b.safety_buffer_minutes));
  const bufferTotal = isSafe ? 0 : Math.max(b.safety_buffer_minutes, total - airport - ovWait - b.roundtrip_travel_minutes - playMin);
  const segs = isSafe
    ? [{ label: t("leg_airport"), min: b.security_return_minutes, color: "#0B1F38" }, { label: t("leg_play"), min: b.experience_minutes, color: "#FDE68A" }]
    : [
        { label: t("leg_airport"), min: airport, color: "#0B1F38" },
        ...(ovWait > 0 ? [{ label: waitLbl, min: ovWait, color: "#64748B" }] : []),
        { label: t("leg_travel"), min: b.roundtrip_travel_minutes, color: "#38BDF8" },
        { label: t("leg_buffer"), min: bufferTotal, color: "#FBBF24" },
        { label: t("leg_play"), min: playMin, color: "#34D399" },
      ];
  document.getElementById("budgetBar").innerHTML = segs.map((s) => `<div class="bp-seg" style="width:${(s.min / total) * 100}%;background:${s.color}"></div>`).join("");
  document.getElementById("budgetLegend").innerHTML = segs.map((s) => `<span><i class="leg-dot" style="background:${s.color}"></i>${s.label} ${s.min}p</span>`).join("");

  const sec = document.getElementById("spotsSection");
  const remBar = document.getElementById("removedSpotsBar");
  const remCnt = document.getElementById("removedSpotsCount");
  const emptyCard = document.getElementById("emptySpotsCard");
  const grid = document.getElementById("spotsGrid");
  const mapCard = document.getElementById("aeroMapCard");

  const hasRemoved = state.removedSpotIds.size > 0;
  if (remBar && remCnt) {
    remBar.classList.toggle("hidden", !hasRemoved || spots.length === 0);
    remCnt.textContent = t("removed_count_tpl", { n: state.removedSpotIds.size });
  }

  if (!isSafe && (spots.length || hasRemoved)) {
    sec.classList.remove("hidden");
    mapCard?.classList.remove("hidden");
    emptyCard?.classList.toggle("hidden", spots.length > 0);
    grid.classList.toggle("hidden", spots.length === 0);
    grid.innerHTML = spots.map((s, idx) => {
      const stopNo = String(idx + 1).padStart(2, "0");
      return `
      <article class="spot-card">
        <div class="spot-photo-wrap is-clickable" data-spot-detail="${s.id}">
          <img src="${s.image}" alt="${escapeHtml(loc(s.name))}" loading="lazy" />
          <span class="photo-pill-tl num">${stopNo} • ${s.visit_window || ""}</span>
          <button type="button" class="spot-remove-btn" data-remove-spot="${s.id}" title="${escapeHtml(t("btn_remove_spot"))}">✕ ${escapeHtml(t("btn_remove_spot"))}</button>
          <span class="photo-pill-bl num">${s.hours_label || ""}</span>
        </div>
        <div class="spot-body">
          ${s.exact_venue === false ? `<span class="area-zone-pill">${escapeHtml(t("area_zone_badge"))}</span>` : ""}
          <h4 class="is-clickable" data-spot-detail="${s.id}">${escapeHtml(loc(s.name))}</h4>
          <p>${escapeHtml(loc(s.highlights))}</p>
          <div class="spot-meta-simple num">${s.distance_km} km • ${escapeHtml(loc(s.ticket_note))}${s.phone ? ` • ${escapeHtml(s.phone)}` : ""}</div>
          <div class="spot-actions">
            <button type="button" class="spot-btn-detail" data-spot-detail="${s.id}">${t("btn_detail")}</button>
            <button type="button" class="spot-btn-ghost" data-focus-map="${s.id}">${t("btn_map")}</button>
            <button type="button" class="spot-btn-ask" data-ask-spot="${escapeHtml(loc(s.name))}" ${state.chatBusy ? "disabled" : ""}>${t("btn_ask_spot")}</button>
          </div>
        </div>
      </article>`;
    }).join("");
    grid.querySelectorAll("[data-remove-spot]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        removeSpotFromPlan(btn.dataset.removeSpot);
      });
    });
    grid.querySelectorAll("[data-spot-detail]").forEach((el) => {
      el.addEventListener("click", () => openSpotDetail(el.dataset.spotDetail));
    });
    grid.querySelectorAll("[data-focus-map]").forEach((btn) => {
      btn.addEventListener("click", () => focusSpotOnAeroMap(btn.dataset.focusMap));
    });
    grid.querySelectorAll("[data-ask-spot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("conciergeCard").scrollIntoView({ behavior: "smooth", block: "center" });
        askChat(t("ask_spot_tpl", { name: btn.dataset.askSpot }));
      });
    });
    if (!state.mapUserToggled) {
      setAeroMapOpen(window.innerWidth > 768, false);
    }
    state.focusedSpotId = null;
    document.getElementById("mapNearbyBar")?.classList.add("hidden");
    document.getElementById("mapNearbyBtn")?.classList.remove("active");
    renderAeroMap(plan);
  } else {
    sec.classList.add("hidden");
    mapCard?.classList.add("hidden");
  }

  const stLabels = {
    terminal: t("st_type_terminal"),
    transit: t("st_type_transit"),
    spot: t("st_type_spot"),
    alert: t("st_type_alert"),
  };
  document.getElementById("timelineList").innerHTML = (plan.timeline || []).map((st) => `
    <div class="step-row type-${st.type}">
      <div class="step-head-line">
        <span class="step-time num">${escapeHtml(st.time)}</span>
        <span class="step-type-tag">${escapeHtml(stLabels[st.type] || "")}</span>
      </div>
      <div class="step-card"><strong>${escapeHtml(st.title)}</strong><p>${escapeHtml(st.detail)}</p></div>
    </div>`).join("");
}

// ---------- Bản đồ lộ trình đường bộ thực tế (Google Maps + OSRM) ----------
const DEFAULT_LTIA_COORDS = { lat: 10.7732, lng: 107.0395 };

function getLtiaCoords(plan = null) {
  return plan?.airport_coords || state.lastPlan?.airport_coords || state.catalog?.meta?.airport_coords || DEFAULT_LTIA_COORDS;
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (v) => (v * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function syncAeroMapToggleLabel() {
  const btn = document.getElementById("aeroMapToggleBtn");
  const body = document.getElementById("aeroMapBody");
  const lbl = document.getElementById("aeroMapToggleLabel");
  const open = body ? !body.classList.contains("hidden") : state.mapOpen;
  if (btn) btn.setAttribute("aria-expanded", String(open));
  if (lbl) lbl.textContent = open ? t("map_close_btn") : t("map_open_btn");
}

function setAeroMapOpen(open, userInitiated = false) {
  const body = document.getElementById("aeroMapBody");
  if (!body) return;
  state.mapOpen = Boolean(open);
  if (userInitiated) state.mapUserToggled = true;
  body.classList.toggle("hidden", !state.mapOpen);
  syncAeroMapToggleLabel();
  if (state.mapOpen) {
    setTimeout(() => {
      if (state.map) {
        state.map.invalidateSize();
        fitAeroMapBounds();
      } else if (state.lastPlan) {
        renderAeroMap(state.lastPlan);
      }
    }, 180);
  }
}

function syncUserFocusChips() {
  document.getElementById("mapFocusUserBtn")?.classList.toggle("active", state.mapFocusMode === "user");
  document.getElementById("mapFocusRouteBtn")?.classList.toggle("active", state.mapFocusMode === "route");
}

function getAeroMapTileUrl() {
  const hl = state.lang === "vi" ? "vi" : (state.lang === "ko" ? "ko" : (state.lang === "ja" ? "ja" : "en"));
  const lyrs = state.mapSatellite ? "y" : "m";
  return `https://mt1.google.com/vt/lyrs=${lyrs}&x={x}&y={y}&z={z}&hl=${hl}`;
}

function applyAeroMapTileLayer() {
  if (!state.map || typeof window.L === "undefined") return;
  if (state.mapTileLayer) state.map.removeLayer(state.mapTileLayer);
  let fallbackUsed = false;
  const layer = window.L.tileLayer(getAeroMapTileUrl(), {
    maxZoom: 19,
    attribution: "&copy; Google Maps",
  });
  layer.on("tileerror", () => {
    if (!fallbackUsed) {
      fallbackUsed = true;
      state.map.removeLayer(layer);
      state.mapTileLayer = window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap",
      }).addTo(state.map);
    }
  });
  layer.addTo(state.map);
  state.mapTileLayer = layer;
}

function ensureAeroMap() {
  const el = document.getElementById("aeroMapCanvas");
  const fb = document.getElementById("mapFallbackNote");
  if (!el) return null;
  if (typeof window.L === "undefined") {
    fb?.classList.remove("hidden");
    return null;
  }
  fb?.classList.add("hidden");
  if (!state.map) {
    const ltia = getLtiaCoords();
    state.map = window.L.map(el, { zoomControl: true, scrollWheelZoom: false }).setView([ltia.lat, ltia.lng], 12);
    applyAeroMapTileLayer();
    state.mapReturnLayer = window.L.layerGroup().addTo(state.map);
    state.mapRouteLayer = window.L.layerGroup().addTo(state.map);
    state.mapUserLayer = window.L.layerGroup().addTo(state.map);
    state.mapEateryLayer = window.L.layerGroup().addTo(state.map);
    state.mapMarkerLayer = window.L.layerGroup().addTo(state.map);
  }
  return state.map;
}

function routeCacheKey(points) {
  return points.map((p) => `${Number(p[0]).toFixed(4)},${Number(p[1]).toFixed(4)}`).join("|");
}

async function fetchRoadRoute(points) {
  if (!Array.isArray(points) || points.length < 2) {
    return { ok: false, coordinates: [], distance_km: null, duration_minutes: null, legs: [] };
  }
  const key = routeCacheKey(points);
  if (state.routeCache.has(key)) return state.routeCache.get(key);

  let result = null;
  if (state.useBackend) {
    try {
      const resp = await fetch("/api/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ points }),
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.ok && Array.isArray(data.coordinates) && data.coordinates.length >= 2) {
          result = data;
        }
      }
    } catch (_) {
      result = null;
    }
  }

  // Trường hợp chạy tĩnh hoặc máy chủ tạm bận thì gọi trực tiếp OSRM công cộng
  if (!result) {
    try {
      const coordStr = points.map((p) => `${Number(p[1]).toFixed(5)},${Number(p[0]).toFixed(5)}`).join(";");
      const resp = await fetch(`https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson`);
      if (resp.ok) {
        const data = await resp.json();
        const rt = data?.routes?.[0];
        const coords = rt?.geometry?.coordinates || [];
        if (data?.code === "Ok" && coords.length >= 2) {
          result = {
            ok: true,
            coordinates: coords.map((c) => [Number(c[1].toFixed(5)), Number(c[0].toFixed(5))]),
            distance_km: Number((rt.distance / 1000).toFixed(1)),
            duration_minutes: Math.max(1, Math.round(rt.duration / 60)),
            legs: (rt.legs || []).map((lg) => ({
              distance_km: Number((lg.distance / 1000).toFixed(1)),
              duration_minutes: Math.max(1, Math.round(lg.duration / 60)),
            })),
          };
        }
      }
    } catch (_) {
      result = null;
    }
  }

  if (result && result.ok) {
    if (state.routeCache.size > 160) {
      const firstKey = state.routeCache.keys().next().value;
      state.routeCache.delete(firstKey);
    }
    state.routeCache.set(key, result);
    return result;
  }
  return { ok: false, coordinates: [], distance_km: null, duration_minutes: null, legs: [] };
}

function buildMultiStopGoogleMapsUrl(ltia, spots) {
  const origin = state.userCoords ? `${state.userCoords.lat},${state.userCoords.lng}` : `${ltia.lat},${ltia.lng}`;
  const dest = `${ltia.lat},${ltia.lng}`;
  const valid = (spots || []).filter((s) => Number.isFinite(s.lat) && Number.isFinite(s.lng));
  if (!valid.length) return `https://www.google.com/maps/search/?api=1&query=${ltia.lat},${ltia.lng}`;
  if (valid.length === 1 && !state.userCoords) {
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${valid[0].lat},${valid[0].lng}&travelmode=driving`;
  }
  const wp = valid.map((s) => `${s.lat},${s.lng}`).join("|");
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}&waypoints=${encodeURIComponent(wp)}&travelmode=driving`;
}

function buildSpotPopupHtml(s, isInRoute) {
  const name = escapeHtml(loc(s.name));
  const hrs = s.is_24h ? "24/24" : `${s.open_time} - ${s.close_time}`;
  const dirUrl = `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}&travelmode=driving`;
  return `
    <div class="aero-pop-card">
      <img class="aero-pop-img" src="${s.image}" alt="${name}" />
      <div class="aero-pop-body">
        <strong>${name}</strong>
        <div class="aero-pop-meta">${s.distance_km} km • ${escapeHtml(hrs)}<br>${escapeHtml(loc(s.ticket_note))}</div>
        <div class="aero-pop-actions">
          <a class="aero-pop-dir" href="${dirUrl}" target="_blank" rel="noopener">${escapeHtml(t("btn_directions"))}</a>
          ${isInRoute ? `<button type="button" class="aero-pop-rem" data-pop-remove="${s.id}">✕ ${escapeHtml(t("btn_remove_spot"))}</button>` : ""}
        </div>
      </div>
    </div>`;
}

function renderMapRouteStrip(ltia, spots) {
  const strip = document.getElementById("mapRouteStrip");
  if (!strip) return;
  const parts = [
    `<button type="button" class="route-stop-chip is-airport" data-strip-target="airport">${AERO_ICONS.plane}<span>T1</span></button>`,
  ];
  spots.forEach((s, idx) => {
    const shortName = loc(s.name).split("(")[0].trim();
    const label = shortName.length > 18 ? shortName.slice(0, 16) + "..." : shortName;
    parts.push(`<span class="route-strip-arrow" aria-hidden="true">&#8250;</span>`);
    parts.push(
      `<button type="button" class="route-stop-chip" data-strip-target="${s.id}"><span class="rs-num">${idx + 1}</span><span>${escapeHtml(label)}</span></button>`
    );
  });
  strip.innerHTML = parts.join("");
  strip.querySelectorAll("[data-strip-target]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const target = chip.dataset.stripTarget;
      strip.querySelectorAll(".route-stop-chip").forEach((c) => c.classList.toggle("active", c === chip));
      if (target === "airport") {
        if (state.map) state.map.setView([ltia.lat, ltia.lng], 14, { animate: true });
      } else {
        focusSpotOnAeroMap(target, false);
      }
    });
  });
}

function fitAeroMapBounds() {
  if (!state.map || !window.L) return;
  const pts = state.mapFocusMode === "user" && state.lastUserBoundsPts.length > 1
    ? state.lastUserBoundsPts
    : state.lastRoadBoundsPts;
  if (pts && pts.length > 1) {
    state.map.fitBounds(pts, { padding: [36, 36], maxZoom: 14 });
  } else {
    const ltia = getLtiaCoords();
    state.map.setView([ltia.lat, ltia.lng], 12);
  }
}

function clearCustomerLocation() {
  state.userCoords = null;
  state.mapFocusMode = "route";
  state.lastUserBoundsPts = [];
  state.mapUserLayer?.clearLayers();
  document.getElementById("mapLocateBtn")?.classList.remove("active");
  document.getElementById("mapUserDistBar")?.classList.add("hidden");
  const ltia = getLtiaCoords();
  const gmapsLink = document.getElementById("mapOpenGmapsBtn");
  if (gmapsLink) gmapsLink.href = buildMultiStopGoogleMapsUrl(ltia, state.lastPlan?.selected_destinations || []);
  fitAeroMapBounds();
}

async function updateUserRouteOnMap(reqId) {
  const bar = document.getElementById("mapUserDistBar");
  const txt = document.getElementById("mapUserDistText");
  if (!bar || !txt) return;
  if (!state.userCoords) {
    bar.classList.add("hidden");
    return;
  }
  const ltia = getLtiaCoords();
  const firstSpot = (state.lastPlan?.selected_destinations || []).find((s) => Number.isFinite(s.lat) && Number.isFinite(s.lng));

  // Đặt chấm xanh định vị khách hàng ngay
  if (state.map && window.L && state.mapUserLayer) {
    state.mapUserLayer.clearLayers();
    const { lat, lng, acc } = state.userCoords;
    const userIcon = window.L.divIcon({
      className: "",
      html: `<div class="aero-pin-user"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
      popupAnchor: [0, -12],
    });
    if (acc && acc < 8000) {
      window.L.circle([lat, lng], {
        radius: Math.min(acc, 1500),
        color: "#2563EB",
        weight: 1.5,
        fillColor: "#3B82F6",
        fillOpacity: 0.14,
      }).addTo(state.mapUserLayer);
    }
    window.L.marker([lat, lng], { icon: userIcon, zIndexOffset: 900 })
      .bindPopup(`<div class="aero-pop-card"><div class="aero-pop-body"><strong>${escapeHtml(t("map_locate"))}</strong><div class="aero-pop-meta">${lat.toFixed(5)}, ${lng.toFixed(5)}</div></div></div>`)
      .addTo(state.mapUserLayer);
  }

  bar.classList.remove("hidden");
  syncUserFocusChips();

  const uPt = [state.userCoords.lat, state.userCoords.lng];
  const [rtLtia, rtStop] = await Promise.all([
    fetchRoadRoute([uPt, [ltia.lat, ltia.lng]]),
    firstSpot ? fetchRoadRoute([uPt, [firstSpot.lat, firstSpot.lng]]) : Promise.resolve({ ok: false }),
  ]);
  if (reqId !== state.mapRouteReqId) return;

  const userBounds = [uPt, [ltia.lat, ltia.lng]];
  if (firstSpot) userBounds.push([firstSpot.lat, firstSpot.lng]);

  const connectorRoute = firstSpot && rtStop.ok ? rtStop : rtLtia;
  if (connectorRoute.ok && connectorRoute.coordinates.length >= 2) {
    connectorRoute.coordinates.forEach((c) => userBounds.push(c));
    if (state.map && window.L && state.mapUserLayer) {
      window.L.polyline(connectorRoute.coordinates, {
        color: "#FFFFFF",
        weight: 6,
        opacity: 0.85,
        lineCap: "round",
        lineJoin: "round",
      }).addTo(state.mapUserLayer);
      window.L.polyline(connectorRoute.coordinates, {
        color: "#2563EB",
        weight: 3.6,
        dashArray: "3 8",
        opacity: 0.95,
        lineCap: "round",
      }).addTo(state.mapUserLayer);
    }
  }
  state.lastUserBoundsPts = userBounds;

  if (rtLtia.ok && firstSpot && rtStop.ok) {
    txt.textContent = t("map_user_road_tpl", {
      a: rtLtia.distance_km.toFixed(1),
      b: rtStop.distance_km.toFixed(1),
      bm: rtStop.duration_minutes,
    });
  } else if (rtLtia.ok) {
    txt.textContent = t("map_user_ltia_only", {
      a: rtLtia.distance_km.toFixed(1),
      am: rtLtia.duration_minutes,
    });
  } else if (firstSpot) {
    const aEst = haversineKm(uPt[0], uPt[1], ltia.lat, ltia.lng).toFixed(1);
    const bEst = haversineKm(uPt[0], uPt[1], firstSpot.lat, firstSpot.lng).toFixed(1);
    txt.textContent = t("map_user_est_tpl", { a: aEst, b: bEst });
  } else {
    const aEst = haversineKm(uPt[0], uPt[1], ltia.lat, ltia.lng).toFixed(1);
    txt.textContent = t("map_user_ltia_only", { a: aEst, am: Math.max(5, Math.round(Number(aEst) * 1.4)) });
  }
}

async function renderAeroMap(plan) {
  const ltia = getLtiaCoords(plan);
  const spots = (plan?.selected_destinations || []).filter((s) => Number.isFinite(s.lat) && Number.isFinite(s.lng));
  const metaEl = document.getElementById("mapSummaryMeta");
  const reqId = ++state.mapRouteReqId;

  const gmapsLink = document.getElementById("mapOpenGmapsBtn");
  if (gmapsLink) gmapsLink.href = buildMultiStopGoogleMapsUrl(ltia, spots);
  renderMapRouteStrip(ltia, spots);

  if (metaEl) metaEl.textContent = t("map_loading_route");

  const map = state.mapOpen ? ensureAeroMap() : null;
  const markerBounds = [[ltia.lat, ltia.lng]];
  spots.forEach((s) => markerBounds.push([s.lat, s.lng]));
  state.lastRoadBoundsPts = markerBounds;

  if (map && window.L) {
    const L = window.L;
    state.mapRouteLayer.clearLayers();
    state.mapReturnLayer.clearLayers();
    state.mapMarkerLayer.clearLayers();
    state.mapSpotMarkers = {};

    const airportIcon = L.divIcon({
      className: "",
      html: `<div class="aero-pin-airport" title="LTIA T1">${AERO_ICONS.plane}</div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
      popupAnchor: [0, -18],
    });
    const airportName = loc(state.catalog?.meta?.airport_name) || "Cảng HKQT Long Thành (Nhà ga T1)";
    L.marker([ltia.lat, ltia.lng], { icon: airportIcon, zIndexOffset: 500 })
      .bindPopup(`<div class="aero-pop-card"><div class="aero-pop-body"><strong>${escapeHtml(airportName)}</strong><div class="aero-pop-meta">LTIA • Terminal 1</div></div></div>`)
      .addTo(state.mapMarkerLayer);

    spots.forEach((s, idx) => {
      const no = String(idx + 1);
      const shortName = loc(s.name).split("(")[0].trim();
      const stopIcon = L.divIcon({
        className: "",
        html: `<div class="aero-pin-num">${no}</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
      });
      const mk = L.marker([s.lat, s.lng], { icon: stopIcon, zIndexOffset: 600 + idx })
        .bindTooltip(`${no}. ${escapeHtml(shortName)}`, { direction: "top", offset: [0, -16], className: "aero-pin-tip" })
        .bindPopup(buildSpotPopupHtml(s, true), {
          autoPan: true,
          keepInView: true,
          autoPanPaddingTopLeft: [24, 56],
          autoPanPaddingBottomRight: [24, 24],
        })
        .addTo(state.mapMarkerLayer);
      mk.on("popupopen", () => {
        state.focusedSpotId = s.id;
        setTimeout(() => {
          const rm = document.querySelector(`[data-pop-remove="${s.id}"]`);
          if (rm) rm.addEventListener("click", () => { map.closePopup(); removeSpotFromPlan(s.id); });
        }, 20);
      });
      mk.on("popupclose", () => {
        if (state.focusedSpotId === s.id) state.focusedSpotId = null;
      });
      state.mapSpotMarkers[s.id] = mk;
    });

    if (state.mapOpen) {
      map.invalidateSize();
      fitAeroMapBounds();
    }
  }

  // Lấy đường bộ thực tế từ OSRM (tuyệt đối không nối thẳng đường chim bay)
  if (spots.length >= 1) {
    const outboundPts = [[ltia.lat, ltia.lng], ...spots.map((s) => [s.lat, s.lng])];
    const lastSpot = spots[spots.length - 1];
    const [outRt, retRt] = await Promise.all([
      fetchRoadRoute(outboundPts),
      spots.length >= 2 ? fetchRoadRoute([[lastSpot.lat, lastSpot.lng], [ltia.lat, ltia.lng]]) : Promise.resolve({ ok: false }),
    ]);
    if (reqId !== state.mapRouteReqId) return;

    if (outRt.ok && outRt.coordinates.length >= 2) {
      const totalKm = spots.length >= 2 && retRt.ok
        ? (outRt.distance_km + retRt.distance_km).toFixed(1)
        : (outRt.distance_km * 2).toFixed(1);
      const totalMin = spots.length >= 2 && retRt.ok
        ? outRt.duration_minutes + retRt.duration_minutes
        : outRt.duration_minutes * 2;
      if (metaEl) metaEl.textContent = t("map_road_summary_tpl", { n: spots.length, km: totalKm, m: totalMin });

      if (state.map && window.L && state.mapRouteLayer && state.mapReturnLayer) {
        const L = window.L;
        if (retRt.ok && retRt.coordinates.length >= 2) {
          L.polyline(retRt.coordinates, {
            color: "#FFFFFF",
            weight: 6.5,
            opacity: 0.78,
            lineCap: "round",
            lineJoin: "round",
          }).addTo(state.mapReturnLayer);
          L.polyline(retRt.coordinates, {
            color: "#0D9488",
            weight: 3.5,
            dashArray: "6 8",
            opacity: 0.88,
            lineCap: "round",
          }).addTo(state.mapReturnLayer);
        }
        L.polyline(outRt.coordinates, {
          color: "#FFFFFF",
          weight: 8.5,
          opacity: 0.94,
          lineCap: "round",
          lineJoin: "round",
        }).addTo(state.mapRouteLayer);
        L.polyline(outRt.coordinates, {
          color: "#1A73E8",
          weight: 5,
          opacity: 0.96,
          lineCap: "round",
          lineJoin: "round",
        }).addTo(state.mapRouteLayer);

        state.lastRoadBoundsPts = [...markerBounds, ...outRt.coordinates];
        if (retRt.ok && retRt.coordinates.length >= 2) {
          state.lastRoadBoundsPts.push(...retRt.coordinates);
        }
      }
    } else if (metaEl) {
      metaEl.textContent = t("map_est_summary_tpl", { n: spots.length });
    }
  } else if (metaEl) {
    metaEl.textContent = t("map_est_summary_tpl", { n: 0 });
  }

  if (state.userCoords) {
    await updateUserRouteOnMap(reqId);
  }
  if (reqId === state.mapRouteReqId && state.map && state.mapOpen && !state.focusedSpotId) {
    setTimeout(() => {
      if (state.focusedSpotId) return;
      state.map.invalidateSize();
      fitAeroMapBounds();
    }, 120);
  }
}

function focusSpotOnAeroMap(spotId, shouldScroll = true) {
  const card = document.getElementById("aeroMapCard");
  if (!card) return;
  state.focusedSpotId = spotId;
  if (!state.mapOpen) setAeroMapOpen(true, true);
  if (shouldScroll) card.scrollIntoView({ behavior: "smooth", block: "center" });

  document.querySelectorAll("#mapRouteStrip .route-stop-chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.stripTarget === spotId);
  });

  setTimeout(() => {
    if (!state.map) return;
    state.map.invalidateSize();
    const mk = state.mapSpotMarkers[spotId];
    if (mk) {
      const target = mk.getLatLng();
      state.map.setView([target.lat + 0.008, target.lng], 14, { animate: false });
      mk.openPopup();
    }
  }, 340);
}

async function fetchNearbyEateries(lat, lng, dishKeyword = "", strictDish = false, radiusM = 3200) {
  if (!state.useBackend) {
    return {
      ok: true,
      found: false,
      items: [],
      message: t("nearby_no_data"),
      gmaps_search_url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dishKeyword || "quán ăn ngon")}/@${lat},${lng},14z`,
    };
  }
  try {
    const resp = await fetch("/api/nearby-eateries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lat: Number(lat),
        lng: Number(lng),
        radius_m: radiusM,
        dish_keyword: dishKeyword || "",
        strict_dish: Boolean(strictDish),
        language: state.lang,
      }),
    });
    if (!resp.ok) throw new Error("nearby_err");
    return await resp.json();
  } catch (_) {
    return {
      ok: true,
      found: false,
      items: [],
      message: t("nearby_no_data"),
      gmaps_search_url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dishKeyword || "quán ăn ngon")}/@${lat},${lng},14z`,
    };
  }
}

function renderNearbyResultsHtml(res) {
  if (!res || !res.found || !res.items?.length) {
    const gmLink = res?.gmaps_search_url
      ? `<a class="nearby-gmaps-fallback" href="${escapeHtml(res.gmaps_search_url)}" target="_blank" rel="noopener">${escapeHtml(t("nearby_try_gmaps"))} &rarr;</a>`
      : "";
    return `<div class="nearby-empty-msg"><span>${escapeHtml(res?.message || t("nearby_no_data"))}</span>${gmLink}</div>`;
  }
  return `<div class="nearby-list">${res.items.map((it) => `
    <div class="nearby-row">
      <div class="nearby-row-info">
        <strong>${escapeHtml(it.name)}</strong>
        <small class="num">${it.distance_km} km${it.address ? ` • ${escapeHtml(it.address)}` : ""}${it.hours ? ` • ${escapeHtml(it.hours)}` : ""}</small>
      </div>
      <a class="nearby-row-link" href="${escapeHtml(it.gmaps_url)}" target="_blank" rel="noopener">${escapeHtml(t("btn_directions"))}</a>
    </div>`).join("")}</div>`;
}

async function searchNearbyOnMap() {
  const btn = document.getElementById("mapNearbyBtn");
  const bar = document.getElementById("mapNearbyBar");
  if (!bar) return;
  const spots = state.lastPlan?.selected_destinations || [];
  const targetSpot = spots.find((s) => s.id === state.focusedSpotId) || spots[0];
  const anchor = targetSpot ? { lat: targetSpot.lat, lng: targetSpot.lng } : getLtiaCoords();

  if (!state.mapOpen) setAeroMapOpen(true, true);
  ensureAeroMap();
  if (btn) btn.disabled = true;
  bar.classList.remove("hidden");
  bar.textContent = t("map_nearby_loading");
  state.mapEateryLayer?.clearLayers();

  const res = await fetchNearbyEateries(anchor.lat, anchor.lng, "", false, 3500);
  if (btn) {
    btn.disabled = false;
    btn.classList.toggle("active", Boolean(res.found));
  }
  if (!res.found || !res.items?.length) {
    bar.innerHTML = `<div class="nearby-empty-msg"><span>${escapeHtml(res.message || t("nearby_no_data"))}</span><a class="nearby-gmaps-fallback" href="${escapeHtml(res.gmaps_search_url || "https://www.google.com/maps")}" target="_blank" rel="noopener">${escapeHtml(t("nearby_try_gmaps"))} &rarr;</a></div>`;
    return;
  }

  bar.innerHTML = `<div>${escapeHtml(res.message)}</div><div class="map-nearby-chips">${res.items.map((it, i) => `<button type="button" class="map-nearby-chip" data-eatery-idx="${i}">${escapeHtml(it.name)} (${it.distance_km} km)</button>`).join("")}</div>`;
  const markers = [];
  if (state.map && window.L && state.mapEateryLayer) {
    res.items.forEach((it) => {
      const icon = window.L.divIcon({
        className: "",
        html: `<div class="aero-pin-eatery">${AERO_ICONS.dining}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14],
      });
      const mk = window.L.marker([it.lat, it.lng], { icon, zIndexOffset: 750 })
        .bindPopup(`<div class="aero-pop-card"><div class="aero-pop-body"><strong>${escapeHtml(it.name)}</strong><div class="aero-pop-meta">${it.distance_km} km • ${escapeHtml(it.address || "")}</div><div class="aero-pop-actions"><a class="aero-pop-dir" href="${escapeHtml(it.gmaps_url)}" target="_blank" rel="noopener">${escapeHtml(t("btn_directions"))}</a></div></div></div>`, { autoPan: true, keepInView: true, autoPanPaddingTopLeft: [24, 52] })
        .addTo(state.mapEateryLayer);
      markers.push(mk);
    });
  }
  bar.querySelectorAll("[data-eatery-idx]").forEach((ch) => {
    ch.addEventListener("click", () => {
      const mk = markers[Number(ch.dataset.eateryIdx)];
      if (state.map && mk) {
        state.map.setView(mk.getLatLng(), 15, { animate: true });
        mk.openPopup();
      }
    });
  });
}

async function loadLensNearbyEateries(area, showToastIfEmpty = false) {
  const box = document.getElementById("lensNearbyResult");
  const btn = document.getElementById("lensFindNearbyBtn");
  if (!box || !area) return;
  if (btn) btn.disabled = true;
  box.classList.remove("hidden");
  box.innerHTML = `<div class="nearby-empty-msg">${escapeHtml(t("map_nearby_loading"))}</div>`;
  const res = await fetchNearbyEateries(area.lat, area.lng, area.dish_keyword || "", true, 4500);
  box.innerHTML = renderNearbyResultsHtml(res);
  if (btn) btn.disabled = false;
  if (showToastIfEmpty && !res.found) showAeroToast(res.message || t("nearby_no_data"));
}

function locateCustomerOnMap() {
  if (!navigator.geolocation) {
    showAeroToast(t("map_geo_unavail"));
    return;
  }
  const btn = document.getElementById("mapLocateBtn");
  const lbl = btn?.querySelector("[data-i18n]");
  if (lbl) lbl.textContent = t("map_locating");
  if (btn) btn.disabled = true;

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      state.userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude, acc: pos.coords.accuracy || 0 };
      state.mapFocusMode = "user";
      if (btn) { btn.disabled = false; btn.classList.add("active"); }
      if (lbl) lbl.textContent = t("map_locate");
      if (!state.mapOpen) setAeroMapOpen(true, true);
      ensureAeroMap();
      const ltia = getLtiaCoords();
      const gmapsLink = document.getElementById("mapOpenGmapsBtn");
      if (gmapsLink) gmapsLink.href = buildMultiStopGoogleMapsUrl(ltia, state.lastPlan?.selected_destinations || []);
      const reqId = ++state.mapRouteReqId;
      await updateUserRouteOnMap(reqId);
      if (state.map && reqId === state.mapRouteReqId) {
        state.map.invalidateSize();
        fitAeroMapBounds();
      }
    },
    () => {
      if (btn) btn.disabled = false;
      if (lbl) lbl.textContent = t("map_locate");
      showAeroToast(t("map_geo_denied"));
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
  );
}

// ---------- Hỏi đáp hành trình ----------
function appendBubble(role, text, typing = false) {
  const th = document.getElementById("chatThread");
  const row = document.createElement("div");
  row.className = `chat-msg ${role}`;
  const b = document.createElement("div");
  b.className = "chat-bubble";
  if (typing) b.innerHTML = `<span class="typing-dots"><i></i><i></i><i></i></span>`;
  else b.textContent = text;
  row.appendChild(b);
  th.appendChild(row);
  th.scrollTop = th.scrollHeight;
  document.getElementById("clearChatBtn").classList.remove("hidden");
  return row;
}

function setChatBusy(busy) {
  state.chatBusy = busy;
  const inp = document.getElementById("chatInput");
  const send = document.getElementById("chatSendBtn");
  if (inp) inp.disabled = busy;
  if (send) send.disabled = busy;
  document.querySelectorAll(".quick-q, [data-ask-spot]").forEach((b) => { b.disabled = busy; });
}

async function askChat(question) {
  if (state.chatBusy || !question) return;
  setChatBusy(true);
  appendBubble("user", question);
  const tr = appendBubble("ai", "", true);
  let reply = "";
  try {
    if (state.useBackend) {
      const ctx = state.lastPlan ? { mode: state.lastPlan.mode, arrival_time: state.lastPlan.budget.arrival_time, must_return: state.lastPlan.budget.must_return_depart_time, stops: (state.lastPlan.selected_destinations || []).map((s) => loc(s.name)) } : null;
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, language: state.lang, layover_hours: state.layoverHours, visa_eligible: state.visaEligible, current_time: getVietnamClock(), pace: state.pace, plan_context: ctx, history: state.chatHistory.slice(-6) }),
      });
      if (res.ok) reply = (await res.json()).reply || "";
    }
  } catch (_) {
    reply = "";
  } finally {
    if (!reply) reply = t("ai_sub");
    tr.querySelector(".chat-bubble").textContent = reply;
    state.chatHistory.push({ role: "user", text: question }, { role: "assistant", text: reply });
    await new Promise((r) => setTimeout(r, 900));
    setChatBusy(false);
  }
}

// ---------- Ống kính Ẩm thực, Thực đơn & Văn hóa ----------
const FX_RATES = {
  en: { fn: (v) => `$${(v / 25000).toFixed(2)}` },
  ko: { fn: (v) => `${Math.round(v * 0.055).toLocaleString("en-US")}₩` },
  ja: { fn: (v) => `${Math.round(v * 0.006).toLocaleString("en-US")}¥` },
};

function formatFxPrice(vnd, targetLang) {
  if (!vnd || vnd <= 0) return "";
  const cfg = FX_RATES[targetLang] || FX_RATES.en;
  return cfg.fn(vnd);
}

async function switchLensMode(mode, instant = false) {
  stopActiveAudio();
  state.lensMode = mode;
  document.querySelectorAll("[data-lens-mode]").forEach((b) => b.classList.toggle("active", b.dataset.lensMode === mode));

  // Xóa ảnh xem trước cũ khi chuyển chế độ
  state.uploadedB64 = null;
  const fileInp = document.getElementById("visionFileInput");
  if (fileInp) fileInp.value = "";
  document.getElementById("imagePreviewWrap")?.classList.add("hidden");

  // Cập nhật nội dung khung tải ảnh theo chế độ hiện tại
  const titleEl = document.getElementById("camZoneTitle");
  const subEl = document.getElementById("camZoneSub");
  const headEl = document.getElementById("lensSampleHeading");
  if (mode === "menu") {
    if (titleEl) titleEl.textContent = t("v_up_menu");
    if (subEl) subEl.textContent = t("v_up_menu_sub");
    if (headEl) headEl.textContent = t("v_pick_menu");
    renderVisionSamples();
    await loadMenuDemo(state.selectedMenuId);
  } else if (mode === "heritage") {
    if (titleEl) titleEl.textContent = t("v_up_her");
    if (subEl) subEl.textContent = t("v_up_her_sub");
    if (headEl) headEl.textContent = t("v_pick_her");
    renderVisionSamples();
    await loadVisionSample(state.selectedHeritageId);
  } else {
    if (titleEl) titleEl.textContent = t("v_up_dish");
    if (subEl) subEl.textContent = t("v_up_dish_sub");
    if (headEl) headEl.textContent = t("v_pick_dish");
    renderVisionSamples();
    await loadVisionSample(state.selectedSampleId);
  }
}

function renderVisionSamples() {
  const grid = document.getElementById("visionSampleGrid");
  if (!grid || !state.catalog) return;

  if (state.lensMode === "menu") {
    const menus = state.catalog.sample_menus || [];
    grid.innerHTML = menus.map((m) => `
      <button type="button" class="sample-card ${m.id === state.selectedMenuId ? "active" : ""}" data-menu-id="${m.id}">
        <img class="sample-thumb" src="${m.image}" alt="${loc(m.title_short)}" loading="lazy" />
        <div><strong>${loc(m.title_short)}</strong><small>${loc(m.subtitle)}</small></div>
      </button>`).join("");
    grid.querySelectorAll(".sample-card").forEach((btn) => {
      btn.addEventListener("click", async () => {
        state.selectedMenuId = btn.dataset.menuId;
        state.uploadedB64 = null;
        document.getElementById("imagePreviewWrap")?.classList.add("hidden");
        grid.querySelectorAll(".sample-card").forEach((x) => x.classList.remove("active"));
        btn.classList.add("active");
        await loadMenuDemo(btn.dataset.menuId);
        notifyResultReady(document.getElementById("visionResultCard"), "rj_lens");
      });
    });
    return;
  }

  const groupTarget = state.lensMode === "heritage" ? "heritage" : "food";
  const activeId = state.lensMode === "heritage" ? state.selectedHeritageId : state.selectedSampleId;
  const items = state.catalog.culture_lens_samples.filter((s) => s.group === groupTarget);
  grid.innerHTML = items.map((s) => `
    <button type="button" class="sample-card ${s.id === activeId ? "active" : ""}" data-id="${s.id}">
      <img class="sample-thumb" src="${s.image}" alt="${loc(s.title_short)}" loading="lazy" />
      <div><strong>${loc(s.title_short)}</strong><small>${loc(s.category_label)}</small></div>
    </button>`).join("");
  grid.querySelectorAll(".sample-card").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (state.lensMode === "heritage") state.selectedHeritageId = btn.dataset.id;
      else state.selectedSampleId = btn.dataset.id;
      state.uploadedB64 = null;
      document.getElementById("imagePreviewWrap")?.classList.add("hidden");
      grid.querySelectorAll(".sample-card").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      await loadVisionSample(btn.dataset.id);
      notifyResultReady(document.getElementById("visionResultCard"), "rj_lens");
    });
  });
}

async function loadMenuDemo(menuId = null) {
  const menus = state.catalog?.sample_menus || [];
  const m = menus.find((x) => x.id === (menuId || state.selectedMenuId)) || menus[0];
  if (!m) return;
  state.selectedMenuId = m.id;
  state.uploadedB64 = null;
  const payload = {
    image: m.image,
    title: loc(m.title),
    price_badge: loc(m.price_badge),
    dining_note: loc(m.dining_note),
    menu_items: m.items || [],
    near_spot_id: m.near_spot_id || "",
    mode: "menu",
    is_relevant: true,
  };
  // Chọn sẵn món gợi ý đầu tiên để minh họa câu gọi món
  state.menuPickedIds = new Set();
  const firstRec = (m.items || []).find((x) => x.recommended) || (m.items || [])[0];
  if (firstRec) state.menuPickedIds.add(firstRec.id);
  renderMenuTranslator(payload);
}

function renderMenuTranslator(data) {
  state.currentMenuData = data;
  state.currentLensData = data;
  document.getElementById("visionIrrelevantBox")?.classList.add("hidden");
  document.getElementById("visionRelevantBody")?.classList.add("hidden");
  document.getElementById("visionMenuBody")?.classList.remove("hidden");

  if (data.image) {
    document.getElementById("guideBanner").innerHTML = `<img src="${data.image}" alt="${data.title || ""}" />`;
  }
  document.getElementById("menuResTitle").textContent = data.title || "";
  document.getElementById("menuPriceBadge").textContent = data.price_badge || "";
  document.getElementById("menuDiningNote").textContent = data.dining_note || "";
  syncMenuTargetPills();

  const tg = state.menuTargetLang || "en";
  const items = data.menu_items || [];
  const listEl = document.getElementById("menuTranslatedList");
  listEl.innerHTML = items.map((it) => {
    const trName = tg === "ko" ? (it.ko_name || it.en_name) : tg === "ja" ? (it.ja_name || it.en_name) : (it.en_name || it.vi_name);
    const tagTxt = it.tag && typeof it.tag === "object" ? (it.tag[tg] || it.tag.vi || "") : (it.tag || "");
    const fxTxt = formatFxPrice(it.price_vnd, tg);
    const vndTxt = it.price_vnd > 0 ? formatVnd(it.price_vnd) : "";
    const picked = state.menuPickedIds.has(it.id);
    return `
      <div class="menu-row ${picked ? "is-picked" : ""}" data-mid="${it.id}">
        <div class="mr-info">
          <div class="mr-title-line">
            <strong>${trName}</strong>
            ${it.recommended ? `<span class="mr-best">${t("mt_best")}</span>` : ""}
          </div>
          <div class="mr-vi-line">
            <span>${it.vi_name}</span>
            <button type="button" class="mr-spk-btn" data-say="${it.vi_name.replace(/"/g, "&quot;")}" aria-label="Nghe tiếng Việt">${iconSvg("volume")}</button>
          </div>
          ${tagTxt ? `<span class="mr-tag">${tagTxt}</span>` : ""}
        </div>
        <div class="mr-right">
          ${fxTxt ? `<strong class="mr-fx num">${fxTxt}</strong>` : ""}
          ${vndTxt ? `<span class="mr-vnd num">${vndTxt}</span>` : ""}
          <button type="button" class="mr-pick-btn" data-pick-id="${it.id}">${picked ? t("mt_picked_btn") : t("mt_pick_btn")}</button>
        </div>
      </div>`;
  }).join("");

  listEl.querySelectorAll(".mr-spk-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      playVietnamesePronunciation(btn.dataset.say, btn);
    });
  });

  listEl.querySelectorAll(".mr-pick-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.pickId;
      if (state.menuPickedIds.has(id)) state.menuPickedIds.delete(id);
      else state.menuPickedIds.add(id);
      renderMenuTranslator(data);
    });
  });

  updateMenuOrderBuilder(data);

  const bar = document.getElementById("menuNearSpotBar");
  const spot = state.catalog?.destinations.find((d) => d.id === data.near_spot_id);
  if (spot && bar) {
    bar.classList.remove("hidden");
    document.getElementById("menuNearSpotName").textContent = loc(spot.name);
    document.getElementById("menuNearSpotMeta").textContent = `${spot.distance_km} km • ${spot.is_24h ? "24/24" : `${spot.open_time} - ${spot.close_time}`}`;
    document.getElementById("menuNearSpotMapLink").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${loc(spot.name)} ${loc(spot.address)}`)}`;
  } else if (bar) {
    bar.classList.add("hidden");
  }
}

function updateMenuOrderBuilder(data) {
  const tg = state.menuTargetLang || "en";
  const pickedItems = (data.menu_items || []).filter((it) => state.menuPickedIds.has(it.id));
  const totalEl = document.getElementById("menuOrderTotal");
  const sentEl = document.getElementById("menuOrderSentence");
  const spkBtn = document.getElementById("speakOrderBtn");

  if (!pickedItems.length) {
    totalEl.textContent = "0đ";
    sentEl.textContent = t("mt_empty_order");
    if (spkBtn) spkBtn.disabled = true;
    return;
  }
  const sumVnd = pickedItems.reduce((a, b) => a + (b.price_vnd || 0), 0);
  const fxSum = sumVnd > 0 ? ` (~${formatFxPrice(sumVnd, tg)})` : "";
  totalEl.textContent = sumVnd > 0 ? `${formatVnd(sumVnd)}${fxSum}` : `${pickedItems.length}`;
  const listNames = pickedItems.map((it) => `1 ${it.vi_name}`).join(", ");
  sentEl.textContent = `Cho tôi gọi: ${listNames}. Làm ít cay giúp tôi nhé. Cảm ơn!`;
  if (spkBtn) spkBtn.disabled = false;
}

async function loadVisionSample(id) {
  const s = state.catalog.culture_lens_samples.find((x) => x.id === id) || state.catalog.culture_lens_samples[0];
  const tr = s.translations[state.lang] || s.translations.vi;
  renderVisionResult({
    image: s.image,
    title: tr.title,
    category_label: loc(s.category_label),
    story: tr.story,
    eating_tip: tr.eating_tip,
    allergens: s.allergens[state.lang] || s.allergens.vi,
    suitability: (s.suitability && (s.suitability[state.lang] || s.suitability.vi)) || [],
    staff_card_vi: s.staff_card_vi || "",
    pronounce_text: s.pronounce_text || tr.title,
    near_spot_id: s.near_spot_id || "",
    search_area: s.search_area || null,
    mode: s.group === "heritage" ? "heritage" : "dish",
  });
}

async function compressAndStripExif(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = url;
    });
    const maxDim = 1024;
    let w = img.naturalWidth || img.width;
    let h = img.naturalHeight || img.height;
    if (w > maxDim || h > maxDim) {
      const ratio = Math.min(maxDim / w, maxDim / h);
      w = Math.max(1, Math.round(w * ratio));
      h = Math.max(1, Math.round(h * ratio));
    }
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, w, h);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
    const kb = Math.max(1, Math.round((dataUrl.length * 0.75) / 1024));
    return { dataUrl, kb, width: w, height: h };
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function analyzeUploadedImage() {
  if (state.lensBusy || !state.uploadedB64) return;
  state.lensBusy = true;
  const frame = document.getElementById("scanFrame");
  const btn = document.getElementById("analyzeUploadBtn");
  frame.classList.add("is-scanning");
  if (btn) btn.disabled = true;
  try {
    if (state.useBackend) {
      const res = await fetch("/api/vision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image_base64: state.uploadedB64, mime_type: state.uploadedMime, language: state.lang, mode: state.lensMode }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.is_relevant === false) {
          renderVisionResult({ image: state.uploadedB64, ...data });
        } else if (state.lensMode === "menu" && Array.isArray(data.menu_items) && data.menu_items.length) {
          state.menuPickedIds = new Set();
          const firstRec = data.menu_items.find((x) => x.recommended) || data.menu_items[0];
          if (firstRec) state.menuPickedIds.add(firstRec.id);
          renderMenuTranslator({ image: state.uploadedB64, ...data });
        } else {
          renderVisionResult({ image: state.uploadedB64, ...data });
        }
        notifyResultReady(document.getElementById("visionResultCard"), "rj_lens");
        return;
      }
    }
    if (state.lensMode === "menu") await loadMenuDemo(state.selectedMenuId);
    else if (state.lensMode === "heritage") await loadVisionSample(state.selectedHeritageId);
    else await loadVisionSample(state.selectedSampleId);
  } finally {
    frame.classList.remove("is-scanning");
    await new Promise((r) => setTimeout(r, 800));
    state.lensBusy = false;
    if (btn) btn.disabled = false;
  }
}

function renderVisionResult(data) {
  state.currentLensData = data;
  document.getElementById("lensAiReply").classList.add("hidden");
  document.getElementById("visionMenuBody")?.classList.add("hidden");
  if (data.image) document.getElementById("guideBanner").innerHTML = `<img src="${data.image}" alt="${data.title || ""}" />`;

  const irrBox = document.getElementById("visionIrrelevantBox");
  const relBody = document.getElementById("visionRelevantBody");
  if (data.is_relevant === false) {
    relBody.classList.add("hidden");
    irrBox.classList.remove("hidden");
    document.getElementById("visionIrrelevantText").textContent = data.notice || "Ảnh này không phải món ăn, thực đơn hay điểm tham quan du lịch.";
    return;
  }

  irrBox.classList.add("hidden");
  relBody.classList.remove("hidden");
  document.getElementById("visionResCat").textContent = data.category_label;
  document.getElementById("visionResTitle").textContent = data.title;
  document.getElementById("visionResStory").textContent = data.story;
  document.getElementById("visionResTip").textContent = data.eating_tip;
  document.getElementById("visionSuitability").innerHTML = (data.suitability || []).map((x) => `<span class="suit-pill">${x}</span>`).join("");
  document.getElementById("visionAllergens").innerHTML = (data.allergens || []).map((a) => `<span class="allergy-pill">${a}</span>`).join("");

  const bar = document.getElementById("nearSpotBar");
  const lbl = document.getElementById("nearSpotLabel");
  const mapLink = document.getElementById("nearSpotMapLink");
  const findBtn = document.getElementById("lensFindNearbyBtn");
  const resBox = document.getElementById("lensNearbyResult");
  resBox?.classList.add("hidden");
  if (resBox) resBox.innerHTML = "";

  const spot = data.near_spot_id ? state.catalog.destinations.find((d) => d.id === data.near_spot_id) : null;
  if (spot) {
    bar.classList.remove("hidden");
    if (lbl) lbl.textContent = t("near_lbl");
    document.getElementById("nearSpotName").textContent = loc(spot.name);
    document.getElementById("nearSpotMeta").textContent = `${spot.distance_km} km • ${spot.is_24h ? "24/24" : `${spot.open_time} - ${spot.close_time}`}`;
    mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${loc(spot.name)} ${loc(spot.address)}`)}`;
    mapLink.classList.remove("hidden");
    findBtn?.classList.add("hidden");
  } else if (data.search_area) {
    bar.classList.remove("hidden");
    if (lbl) lbl.textContent = t("near_area_lbl");
    document.getElementById("nearSpotName").textContent = loc(data.search_area.area_label) || t("area_zone_badge");
    document.getElementById("nearSpotMeta").textContent = data.search_area.dish_keyword ? `#${data.search_area.dish_keyword}` : "";
    mapLink.classList.add("hidden");
    findBtn?.classList.remove("hidden");
    loadLensNearbyEateries(data.search_area, false);
  } else {
    bar.classList.add("hidden");
  }
}

// ---------- Bộ chọn giờ cuộn dọc ----------
const WHEEL_ROW_H = 40;
let wheelScrollTimers = { h: null, m: null };

function initTimeWheel() {
  const hCol = document.getElementById("wheelHourCol");
  const mCol = document.getElementById("wheelMinCol");
  if (!hCol || !mCol) return;
  hCol.innerHTML = Array.from({ length: 24 }, (_, i) => `<div class="wheel-item" data-val="${i}">${pad2(i)}</div>`).join("");
  mCol.innerHTML = Array.from({ length: 60 }, (_, i) => `<div class="wheel-item" data-val="${i}">${pad2(i)}</div>`).join("");

  const bindCol = (col, type) => {
    col.querySelectorAll(".wheel-item").forEach((item) => {
      item.addEventListener("click", () => {
        const v = Number(item.dataset.val);
        col.scrollTo({ top: v * WHEEL_ROW_H, behavior: "smooth" });
        if (type === "h") state.wheelHour = v;
        else state.wheelMin = v;
        updateWheelVisuals();
      });
    });
    col.addEventListener("scroll", () => {
      const maxVal = type === "h" ? 23 : 59;
      const idx = Math.max(0, Math.min(maxVal, Math.round(col.scrollTop / WHEEL_ROW_H)));
      if (type === "h") state.wheelHour = idx;
      else state.wheelMin = idx;
      updateWheelVisuals();
      clearTimeout(wheelScrollTimers[type]);
      wheelScrollTimers[type] = setTimeout(() => {
        col.scrollTo({ top: idx * WHEEL_ROW_H, behavior: "smooth" });
      }, 120);
    }, { passive: true });
  };
  bindCol(hCol, "h");
  bindCol(mCol, "m");
}

function updateWheelVisuals() {
  const hCol = document.getElementById("wheelHourCol");
  const mCol = document.getElementById("wheelMinCol");
  hCol?.querySelectorAll(".wheel-item").forEach((el) => el.classList.toggle("is-selected", Number(el.dataset.val) === state.wheelHour));
  mCol?.querySelectorAll(".wheel-item").forEach((el) => el.classList.toggle("is-selected", Number(el.dataset.val) === state.wheelMin));
  const out = document.getElementById("wheelLiveReadout");
  if (out) out.textContent = `${pad2(state.wheelHour)} : ${pad2(state.wheelMin)}`;
}

function openTimeWheel(targetId) {
  state.wheelTarget = targetId;
  const inp = document.getElementById(targetId);
  const cur = inp ? inp.value : "22:00";
  const [h, m] = (cur || "22:00").split(":").map(Number);
  state.wheelHour = Number.isFinite(h) ? h : 22;
  state.wheelMin = Number.isFinite(m) ? m : 0;

  document.getElementById("timeWheelTitle").textContent = targetId === "depTimeInput" ? t("lbl_dep_time") : t("lbl_arrival");
  const presetsWrap = document.getElementById("wheelPresets");
  const nowMin = parseHHMM(getVietnamClock());
  const presets = targetId === "depTimeInput"
    ? [
        { label: "+2g", val: fmtHHMM(nowMin + 120) },
        { label: "+4g", val: fmtHHMM(nowMin + 240) },
        { label: "+6g", val: fmtHHMM(nowMin + 360) },
        { label: "+8g", val: fmtHHMM(nowMin + 480) },
      ]
    : [
        { label: t("preset_now"), val: getVietnamClock() },
        { label: "08:00", val: "08:00" },
        { label: "13:00", val: "13:00" },
        { label: "18:00", val: "18:00" },
      ];
  presetsWrap.innerHTML = presets.map((p) => `<button type="button" class="wheel-preset-btn num" data-pv="${p.val}">${p.label}</button>`).join("");
  presetsWrap.querySelectorAll(".wheel-preset-btn").forEach((b) => {
    b.addEventListener("click", () => {
      const [ph, pm] = b.dataset.pv.split(":").map(Number);
      state.wheelHour = ph;
      state.wheelMin = pm;
      document.getElementById("wheelHourCol").scrollTo({ top: ph * WHEEL_ROW_H, behavior: "smooth" });
      document.getElementById("wheelMinCol").scrollTo({ top: pm * WHEEL_ROW_H, behavior: "smooth" });
      updateWheelVisuals();
    });
  });

  document.getElementById("timeWheelModal").classList.remove("hidden");
  requestAnimationFrame(() => {
    document.getElementById("wheelHourCol").scrollTop = state.wheelHour * WHEEL_ROW_H;
    document.getElementById("wheelMinCol").scrollTop = state.wheelMin * WHEEL_ROW_H;
    updateWheelVisuals();
  });
}

function closeTimeWheel() {
  document.getElementById("timeWheelModal").classList.add("hidden");
}

function confirmTimeWheel() {
  const val = `${pad2(state.wheelHour)}:${pad2(state.wheelMin)}`;
  if (state.wheelTarget) {
    const inp = document.getElementById(state.wheelTarget);
    if (inp) inp.value = val;
  }
  syncTimeDisplays();
  updateAdvSummary();
  updateCutoffGuard();
  closeTimeWheel();
}

// ---------- Quầy OCOP Nhà ga T1 & theo dõi đơn ----------
function renderOcopProducts() {
  const grid = document.getElementById("ocopGrid");
  grid.innerHTML = state.catalog.ocop_products.map((p) => `
    <article class="ocop-card">
      <div class="ocop-art" data-detail-id="${p.id}">
        <img src="${p.image}" alt="${loc(p.name)}" loading="lazy" />
        <span class="ocop-art-tag">${loc(p.badge)}</span>
        <span class="ocop-art-rate">${p.rating}</span>
      </div>
      <div class="ocop-body">
        <h4 data-detail-id="${p.id}">${loc(p.name)}</h4>
        <div class="ocop-origin num">${loc(p.origin)} • ${t("o_prep", { m: p.prep_minutes })}</div>
        <p class="ocop-story">${loc(p.story)}</p>
        <div class="ocop-foot">
          <div class="ocop-price num"><strong>${formatVnd(p.price_vnd)}</strong><small>$${p.price_usd.toFixed(1)} • ${t("o_cabin")}</small></div>
          <div class="ocop-foot-btns">
            <button type="button" class="detail-link-btn" data-detail-id="${p.id}">${t("btn_detail")}</button>
            <button type="button" class="add-btn" data-id="${p.id}">${t("o_add")}</button>
          </div>
        </div>
      </div>
    </article>`).join("");
  grid.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cart[btn.dataset.id] = Math.min(MAX_CABIN_QTY, (state.cart[btn.dataset.id] || 0) + 1);
      renderCart(true);
    });
  });
  grid.querySelectorAll("[data-detail-id]").forEach((el) => {
    el.addEventListener("click", () => openOcopDetail(el.dataset.detailId));
  });
}

function openOcopDetail(productId) {
  const p = state.catalog.ocop_products.find((x) => x.id === productId);
  if (!p) return;
  state.detailProductId = p.id;
  state.detailQty = 1;
  const sp = p.specs || {};
  document.getElementById("detailImg").src = p.image;
  document.getElementById("detailImg").alt = loc(p.name);
  document.getElementById("detailBadge").textContent = loc(p.badge);
  document.getElementById("detailRate").textContent = p.rating;
  document.getElementById("detailOrigin").textContent = `${loc(p.origin)} • ${t("o_prep", { m: p.prep_minutes })}`;
  document.getElementById("detailTitle").textContent = loc(p.name);
  document.getElementById("detailStory").textContent = sp.detail ? loc(sp.detail) : loc(p.story);
  document.getElementById("specWeight").textContent = sp.net_weight ? loc(sp.net_weight) : t("o_cabin");
  document.getElementById("specPack").textContent = sp.security_pack ? loc(sp.security_pack) : "STEBs T1";
  document.getElementById("specShelf").textContent = sp.shelf_life ? loc(sp.shelf_life) : "12 tháng";
  document.getElementById("specProd").textContent = sp.producer ? loc(sp.producer) : loc(p.origin);
  document.getElementById("detailPriceVnd").textContent = formatVnd(p.price_vnd);
  document.getElementById("detailPriceUsd").textContent = `$${p.price_usd.toFixed(1)} • ${t("o_cabin")}`;
  document.getElementById("detailQtyVal").textContent = "1";
  document.getElementById("ocopDetailModal").classList.remove("hidden");
}

function updateMobileFab() {
  const count = Object.values(state.cart).reduce((a, b) => a + b, 0);
  document.getElementById("mobileCartFab").classList.toggle("hidden", !(state.activeTab === "ocop" && count > 0));
}

function updateCartTotalsInPlace() {
  const map = Object.fromEntries(state.catalog.ocop_products.map((p) => [p.id, p]));
  const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
  const count = entries.reduce((a, [, q]) => a + q, 0);
  let total = 0;
  for (const [id, qty] of entries) {
    total += (map[id]?.price_vnd || 0) * qty;
  }
  ["cartBadgeDesk", "cartBadgeMob"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = count;
    el.classList.toggle("hidden", count === 0);
  });
  document.getElementById("cartTotalText").textContent = count ? `${formatVnd(total)} ($${(total / 25000).toFixed(1)})` : "0đ";
  document.getElementById("mobileCartLabel").textContent = `${t("mob_cart")} (${count})`;
  document.getElementById("mobileCartTotal").textContent = formatVnd(total);
  updateMobileFab();
  updateVietQrPreview();
}

function getCartTotalVnd() {
  if (!state.catalog) return 0;
  const map = Object.fromEntries(state.catalog.ocop_products.map((p) => [p.id, p]));
  return Object.entries(state.cart).reduce((sum, [id, q]) => sum + (map[id]?.price_vnd || 0) * Math.max(0, q), 0);
}

function getTransferMemo() {
  const raw = (document.getElementById("orderFlight")?.value || "VN128").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12) || "VN128";
  return `OCOP T1 ${raw}`;
}

function updateVietQrPreview() {
  const qrBox = document.getElementById("liveVietQrSvg");
  const amtEl = document.getElementById("vietQrAmountText");
  const memoEl = document.getElementById("vietQrMemoText");
  if (!qrBox || !amtEl || !memoEl) return;
  const total = getCartTotalVnd();
  const memo = getTransferMemo();
  memoEl.textContent = memo;
  amtEl.textContent = total > 0 ? `${formatVnd(total)} ($${(total / 25000).toFixed(2)})` : t("qr_empty_amt");
  qrBox.innerHTML = generateQrSvg(`VIETQR|VCB|102868689999|${total}|${memo}`);
  syncVietQrConfirmBtn();
}

function syncVietQrConfirmBtn() {
  const btn = document.getElementById("confirmVietQrPaidBtn");
  if (!btn) return;
  btn.classList.toggle("is-paid", state.qrPrepaidConfirmed);
  btn.textContent = state.qrPrepaidConfirmed ? t("qr_confirmed_demo") : t("qr_confirm_demo");
}

function syncOcopSubmitLabel() {
  const btn = document.getElementById("ocopSubmitBtn");
  if (!btn) return;
  if (state.paymentMethod === "prepay_qr") {
    btn.textContent = state.qrPrepaidConfirmed ? t("o_submit_qr_paid") : t("o_submit_qr_wait");
  } else {
    btn.textContent = t("o_submit");
  }
}

function renderCart(forceRebuild = true) {
  const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
  const list = document.getElementById("cartItems");
  const prevScroll = list.scrollTop;
  if (!entries.length) {
    list.innerHTML = `<div class="bag-empty">${t("o_empty")}</div>`;
    updateCartTotalsInPlace();
    return;
  }
  const map = Object.fromEntries(state.catalog.ocop_products.map((p) => [p.id, p]));
  if (forceRebuild) {
    list.innerHTML = entries.map(([id, qty]) => {
      const p = map[id];
      const sub = p.price_vnd * qty;
      return `<div class="bag-item" data-row-id="${id}"><div class="bag-info"><strong>${loc(p.name)}</strong><span class="bag-sub num">${formatVnd(sub)}</span></div><div class="qty-grp"><button type="button" class="qty-btn" data-id="${id}" data-d="-1">-</button><span class="qty-val num">${qty}</span><button type="button" class="qty-btn" data-id="${id}" data-d="1">+</button></div></div>`;
    }).join("");
    list.scrollTop = prevScroll;
    list.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const nextQty = Math.min(MAX_CABIN_QTY, Math.max(0, (state.cart[id] || 0) + Number(btn.dataset.d)));
        if (nextQty === 0) {
          delete state.cart[id];
          renderCart(true);
          return;
        }
        state.cart[id] = nextQty;
        const row = list.querySelector(`.bag-item[data-row-id="${id}"]`);
        if (row && map[id]) {
          row.querySelector(".qty-val").textContent = String(nextQty);
          row.querySelector(".bag-sub").textContent = formatVnd(map[id].price_vnd * nextQty);
        }
        updateCartTotalsInPlace();
      });
    });
  }
  updateCartTotalsInPlace();
}

function generateQrSvg(codeStr) {
  let seed = 0;
  for (let i = 0; i < codeStr.length; i++) seed = (seed * 31 + codeStr.charCodeAt(i)) >>> 0;
  const size = 21;
  const rects = [];
  const drawFinder = (ox, oy) => {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        const border = x === 0 || x === 6 || y === 0 || y === 6;
        const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        if (border || core) rects.push(`<rect x="${ox + x}" y="${oy + y}" width="1" height="1" fill="#0B1F38"/>`);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(14, 0);
  drawFinder(0, 14);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      if ((seed & 7) < 4) rects.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="#0B1F38"/>`);
    }
  }
  return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" fill="#fff"/>${rects.join("")}</svg>`;
}

function computeOrderStage(order) {
  if (order.status === "cancelled") return -1;
  const minsSince = Math.max(0, Math.floor((Date.now() - (order.created_ts || Date.now())) / 60000));
  if (minsSince >= (order.prep_minutes || 8)) return 2;
  if (minsSince >= 1) return 1;
  return 0;
}

function renderSavedOrders() {
  const btn = document.getElementById("openTrackerBtn");
  const lbl = document.getElementById("openTrackerLabel");
  const box = document.getElementById("savedOrdersBox");
  const list = document.getElementById("savedOrdersList");
  const clearBtn = document.getElementById("clearCancelledOrdersBtn");
  const clearLbl = document.getElementById("clearCancelledLabel");
  const n = state.orders.length;
  btn.classList.toggle("hidden", n === 0);
  box.classList.toggle("hidden", n === 0);
  if (!n) return;

  const cancelledCount = state.orders.filter((o) => o.status === "cancelled").length;
  if (clearBtn) {
    clearBtn.classList.toggle("hidden", cancelledCount === 0);
    if (clearLbl) clearLbl.textContent = t("clear_cancelled_tpl", { n: cancelledCount });
  }

  lbl.textContent = t("tracker_btn_lbl", { n });
  list.innerHTML = state.orders.slice(0, 6).map((o, idx) => {
    const cancelled = o.status === "cancelled";
    const stage = computeOrderStage(o);
    const stText = cancelled ? t("status_cancelled_short") : (stage >= 2 ? t("status_ready") : t("status_active"));
    return `
      <div class="saved-order-wrap">
        <button type="button" class="saved-order-row" data-order-idx="${idx}">
          <div><strong class="num">${o.order_code} • ${formatVnd(o.total_vnd)}</strong><small>${o.flight_code} • ${o.pickup_deadline}</small></div>
          <span class="so-status ${cancelled ? "is-cancelled" : ""}">${stText}</span>
        </button>
        ${cancelled ? `<button type="button" class="saved-order-del" data-del-code="${o.order_code}" aria-label="Xóa đơn">&times;</button>` : ""}
      </div>`;
  }).join("");
  list.querySelectorAll(".saved-order-row").forEach((b) => {
    b.addEventListener("click", () => openOrderTracker(state.orders[Number(b.dataset.orderIdx)]));
  });
  list.querySelectorAll(".saved-order-del").forEach((d) => {
    d.addEventListener("click", (e) => {
      e.stopPropagation();
      const code = d.dataset.delCode;
      state.orders = state.orders.filter((o) => o.order_code !== code);
      saveOrders();
      renderSavedOrders();
    });
  });
}

function openOrderTracker(order) {
  state.activeOrder = order;
  const cancelled = order.status === "cancelled";
  const stage = computeOrderStage(order);

  document.getElementById("orderModalIcon").classList.toggle("is-cancelled", cancelled);
  document.getElementById("orderModalTitle").textContent = cancelled ? t("order_cancelled_title") : t("m_order_ok");
  document.getElementById("orderModalMsg").textContent = cancelled
    ? `${order.order_code} • ${t("st_cancelled")}`
    : t("m_order_msg", { p: order.pickup_point, d: order.pickup_deadline, m: order.prep_minutes });

  const steps = cancelled
    ? [{ label: t("st_1"), time: order.created_at || "", cls: "is-done" }, { label: t("st_cancelled"), time: order.cancelled_at || getVietnamClock(), cls: "is-cancelled" }]
    : [
        { label: t("st_1"), time: order.created_at || "", cls: stage >= 0 ? "is-done" : "" },
        { label: t("st_2"), time: `${order.prep_minutes}p`, cls: stage >= 2 ? "is-done" : (stage >= 0 ? "is-active" : "") },
        { label: t("st_3"), time: order.ready_at || "", cls: stage >= 2 ? "is-active" : "" },
        { label: t("st_4"), time: order.pickup_deadline || "", cls: "" },
      ];
  document.getElementById("orderTrackerSteps").innerHTML = steps.map((s) => `<div class="t-step ${s.cls}"><span class="t-dot"></span><span>${s.label}</span><time class="num">${s.time}</time></div>`).join("");

  document.getElementById("orderQrSvg").innerHTML = generateQrSvg(order.order_code);
  document.getElementById("orderModalCode").textContent = order.order_code;
  document.getElementById("orderModalMeta").textContent = `${order.passenger_name} • ${order.flight_code}`;
  document.getElementById("orderModalPayBadge").textContent = order.payment_label || t("pay_kiosk");

  const itemsWrap = document.getElementById("orderModalItems");
  const rows = (order.items || []).map((it) => `<div class="oi-row"><span>${it.name} x${it.quantity}</span><span class="num">${formatVnd(it.subtotal_vnd)}</span></div>`);
  rows.push(`<div class="oi-row oi-total"><span>${t("o_total")}</span><span class="num">${formatVnd(order.total_vnd)} ($${Number(order.total_usd || 0).toFixed(1)})</span></div>`);
  itemsWrap.innerHTML = rows.join("");

  const emailNote = document.getElementById("orderModalEmailNote");
  if (order.email) {
    emailNote.textContent = t("email_sent_note", { email: order.email });
    emailNote.classList.remove("hidden");
  } else {
    emailNote.classList.add("hidden");
  }
  document.getElementById("orderModalPolicy").textContent = order.policy_note || t("o_policy");
  document.getElementById("cancelOrderBtn").disabled = cancelled;
  document.getElementById("orderModal").classList.remove("hidden");
}

function cancelActiveOrder() {
  if (!state.activeOrder || state.activeOrder.status === "cancelled") return;
  const target = state.orders.find((o) => o.order_code === state.activeOrder.order_code);
  if (target) {
    target.status = "cancelled";
    target.cancelled_at = getVietnamClock();
    saveOrders();
    renderSavedOrders();
    openOrderTracker(target);
  }
}

function downloadPickupPassPng(order) {
  const c = document.createElement("canvas");
  c.width = 760;
  c.height = 500;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#F6F8FB";
  ctx.fillRect(0, 0, c.width, c.height);

  // Header band
  ctx.fillStyle = "#0B1F38";
  ctx.fillRect(28, 28, 704, 96);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 28px 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText("AEROTRANSIT DONGNAI AI", 56, 70);
  ctx.fillStyle = "#7DD3FC";
  ctx.font = "16px 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText("PHIEU GIU QUA OCOP NHA GA T1 (CLICK & COLLECT)", 56, 100);

  // Card body
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(28, 124, 704, 348);
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 124, 704, 348);

  // Order code
  ctx.fillStyle = "#5B6B80";
  ctx.font = "15px 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText("MA NHAN HANG TAI QUAY", 56, 168);
  ctx.fillStyle = "#0369A1";
  ctx.font = "bold 40px 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText(order.order_code, 56, 214);

  // Details
  ctx.fillStyle = "#0F172A";
  ctx.font = "bold 18px 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText(`Hanh khach: ${order.passenger_name}  |  Chuyen bay: ${order.flight_code}`, 56, 260);
  ctx.font = "16px 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillStyle = "#334155";
  ctx.fillText(`Diem nhan: ${order.pickup_point}`.slice(0, 56), 56, 294);
  ctx.fillText(`Han nhan truoc: ${order.pickup_deadline}  |  San sang: ~${order.prep_minutes} phut`, 56, 324);
  ctx.fillText(`Tong tien: ${formatVnd(order.total_vnd)}  |  ${order.payment_method === "prepay_qr" ? (order.prepaid_confirmed ? "DA TAM UNG VIETQR" : "CHO QUET VIETQR") : "Thanh toan tai Ki-ot"}`, 56, 354);
  ctx.fillStyle = "#0F766E";
  ctx.font = "bold 15px 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText("Mien phi huy hoac hoan 100% neu doi cong bay hoac len may bay som.", 56, 405);
  ctx.fillStyle = "#5B6B80";
  ctx.font = "13px 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText("Don vi: Quay lien ket Trung tam Xuc tien Du lich & OCOP Dong Nai (T1 LTIA)", 56, 438);

  // Simple deterministic QR matrix on right
  let seed = 0;
  for (let i = 0; i < order.order_code.length; i++) seed = (seed * 31 + order.order_code.charCodeAt(i)) >>> 0;
  const qx = 560, qy = 160, cell = 6;
  ctx.fillStyle = "#0B1F38";
  const fbox = (ox, oy) => {
    for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
      if (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4)) ctx.fillRect(qx + (ox + x) * cell, qy + (oy + y) * cell, cell, cell);
    }
  };
  fbox(0, 0); fbox(14, 0); fbox(0, 14);
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
    seed = (seed * 1664525 + 1013904223) >>> 0;
    if ((seed & 7) < 4) ctx.fillRect(qx + x * cell, qy + y * cell, cell, cell);
  }

  const link = document.createElement("a");
  link.download = `AeroTransit-${order.order_code}.png`;
  link.href = c.toDataURL("image/png");
  link.click();
}

async function submitOcopOrder(e) {
  e.preventDefault();
  if (!updateCutoffGuard()) return;
  const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
  if (!entries.length) return;
  const pickup_point = document.getElementById("pickupPoint").value;
  const departure_time = document.getElementById("depTimeInput").value;
  const flight_code = document.getElementById("orderFlight").value;
  const passenger_name = document.getElementById("orderName").value;
  const email = (document.getElementById("orderEmail").value || "").trim();
  const payment_method = state.paymentMethod;
  const prepaid_confirmed = Boolean(payment_method === "prepay_qr" && state.qrPrepaidConfirmed);
  const transfer_memo = getTransferMemo();
  const nowStr = getVietnamClock();

  const map = Object.fromEntries(state.catalog.ocop_products.map((p) => [p.id, p]));
  let total_vnd = 0;
  const localItems = entries.map(([id, quantity]) => {
    const p = map[id];
    const sub = (p?.price_vnd || 0) * quantity;
    total_vnd += sub;
    return { name: loc(p?.name), quantity, subtotal_vnd: sub };
  });

  let orderObj = {
    order_code: `T1-OCOP-${Math.floor(1000 + Math.random() * 9000)}`,
    pickup_point: document.getElementById("pickupPoint").selectedOptions[0]?.textContent || "Ki-ốt T1",
    flight_code,
    passenger_name,
    departure_time,
    prep_minutes: 8,
    created_at: nowStr,
    ready_at: fmtHHMM(parseHHMM(nowStr) + 8),
    pickup_deadline: fmtHHMM(parseHHMM(departure_time) - 35),
    payment_method,
    prepaid_confirmed,
    transfer_memo,
    payment_label: payment_method === "prepay_qr" ? (prepaid_confirmed ? t("qr_confirmed_demo") : t("pay_qr")) : t("pay_kiosk"),
    email,
    total_vnd,
    total_usd: roundUsd(total_vnd),
    policy_note: t("o_policy"),
    items: localItems,
    status: "active",
    created_ts: Date.now(),
  };

  if (state.useBackend) {
    try {
      const res = await fetch("/api/ocop-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pickup_point,
          departure_time,
          current_time: nowStr,
          flight_code,
          passenger_name,
          email,
          payment_method,
          prepaid_confirmed,
          items: entries.map(([product_id, quantity]) => ({ product_id, quantity })),
        }),
      });
      if (!res.ok) {
        updateCutoffGuard();
        return;
      }
      const data = await res.json();
      orderObj = { ...orderObj, ...data, status: "active", created_ts: Date.now() };
    } catch (_) {
      /* keep local confirmation */
    }
  }

  state.orders.unshift(orderObj);
  saveOrders();
  renderSavedOrders();
  openOrderTracker(orderObj);
  state.cart = {};
  state.qrPrepaidConfirmed = false;
  syncVietQrConfirmBtn();
  syncOcopSubmitLabel();
  renderCart(true);
}

const roundUsd = (vnd) => Math.round((vnd / 25000) * 100) / 100;

// ---------- Nhắc hẹn chuyến bay & giờ quay lại sân bay ----------
function showAeroToast(text) {
  const el = document.getElementById("aeroToast");
  const txt = document.getElementById("aeroToastText");
  if (!el || !txt) return;
  txt.textContent = text;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 6500);
}

function playAirportChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5 pleasant airport PA chime
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + idx * 0.24;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.18, t0 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.7);
    });
  } catch (_) {
    /* ignore audio policy errors */
  }
}

function openReminderModal(targetHHMM, type = "return_airport", flightCode = "") {
  state.reminderTargetTime = targetHHMM || "21:00";
  state.reminderType = type;
  const fInp = document.getElementById("remFlightInput");
  if (fInp && flightCode) fInp.value = flightCode;
  document.getElementById("remDeviceStatus").classList.add("hidden");
  document.getElementById("remEmailResult").classList.add("hidden");
  updateReminderTimesUI();
  syncReminderManageBox();
  document.getElementById("reminderModal").classList.remove("hidden");
}

function syncReminderManageBox() {
  const box = document.getElementById("remActiveManageBox");
  const txt = document.getElementById("remCurrentActiveText");
  if (!box || !txt) return;
  if (state.activeAlarm && !state.activeAlarm.fired) {
    txt.textContent = t("rem_active_label", { t: state.activeAlarm.remind_time, target: state.activeAlarm.target_time || "" });
    box.classList.remove("hidden");
  } else {
    box.classList.add("hidden");
  }
}

function clearDeviceReminder() {
  state.activeAlarm = null;
  localStorage.removeItem("aero_reminder_v8");
  updateActiveReminderPill();
  syncReminderManageBox();
  document.getElementById("remDeviceStatus")?.classList.add("hidden");
  showAeroToast(t("toast_rem_deleted"));
}

function notifyResultReady(targetEl, labelKey = "rj_ready") {
  if (!targetEl) return;
  const fab = document.getElementById("resultJumpFab");
  const txt = document.getElementById("resultJumpText");
  if (!fab || !txt) return;
  state.jumpTargetEl = targetEl;
  requestAnimationFrame(() => {
    const r = targetEl.getBoundingClientRect();
    const outOfView = r.top > window.innerHeight * 0.62 || r.bottom < 80;
    if (outOfView) {
      txt.textContent = t(labelKey);
      fab.classList.remove("hidden");
    } else {
      fab.classList.add("hidden");
    }
  });
}

function hideResultJumpFab() {
  document.getElementById("resultJumpFab")?.classList.add("hidden");
}

function renderExploreCatalog() {
  const grid = document.getElementById("exploreCatalogGrid");
  const allPill = document.getElementById("destAllPill");
  if (!grid || !state.catalog) return;
  const all = state.catalog.destinations || [];
  if (allPill) allPill.textContent = t("ex_all_tpl", { n: all.length });

  let list = all;
  if (state.destCat === "featured") {
    list = all.filter((s) => s.featured_new);
    if (list.length < 6) list = all.slice(0, 8);
  } else if (state.destCat === "eco") {
    list = all.filter((s) => (s.tags || []).some((x) => x === "eco" || x === "water"));
  } else if (state.destCat === "food") {
    list = all.filter((s) => (s.tags || []).some((x) => x === "food" || x === "cafe" || x === "night"));
  } else if (state.destCat === "culture") {
    list = all.filter((s) => (s.tags || []).some((x) => x === "culture" || x === "craft"));
  }

  grid.innerHTML = list.map((s) => {
    const q = encodeURIComponent(`${loc(s.name)} ${loc(s.address)}`);
    const hrs = s.is_24h ? "24/24" : `${s.open_time} - ${s.close_time}`;
    return `
      <article class="spot-card">
        <div class="spot-photo-wrap is-clickable" data-ex-detail="${s.id}">
          <img src="${s.image}" alt="${loc(s.name)}" loading="lazy" />
          <span class="photo-pill-tl num">${s.distance_km} km</span>
          <span class="photo-pill-bl num">${hrs}</span>
          ${s.featured_new ? `<span class="spot-badge-new">${t("ex_new_badge")}</span>` : ""}
        </div>
        <div class="spot-body">
          <h4 class="is-clickable" data-ex-detail="${s.id}">${loc(s.name)}</h4>
          <p>${loc(s.highlights)}</p>
          <div class="spot-meta-simple num">${loc(s.ticket_note)}</div>
          <div class="spot-actions">
            <button type="button" class="spot-btn-detail" data-ex-detail="${s.id}">${t("btn_detail")}</button>
            <a class="spot-btn-ghost" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">${t("btn_map")}</a>
            <button type="button" class="spot-btn-ask" data-ex-ask="${s.id}">${t("btn_ask_spot")}</button>
          </div>
        </div>
      </article>`;
  }).join("");

  grid.querySelectorAll("[data-ex-detail]").forEach((el) => {
    el.addEventListener("click", () => openSpotDetail(el.dataset.exDetail));
  });
  grid.querySelectorAll("[data-ex-ask]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const s = all.find((x) => x.id === btn.dataset.exAsk);
      if (!s) return;
      state.activeSpotDetail = s;
      document.getElementById("spotDetailAskBtn")?.click();
    });
  });
}

function openSpotDetail(spotId) {
  const s = (state.catalog?.destinations || []).find((x) => x.id === spotId);
  if (!s) return;
  state.activeSpotDetail = s;
  const hrs = s.is_24h ? "24/24" : `${s.open_time} - ${s.close_time}`;
  document.getElementById("spotDetailImg").src = s.image;
  document.getElementById("spotDetailImg").alt = loc(s.name);
  document.getElementById("spotDetailDist").textContent = `${s.distance_km} km`;
  document.getElementById("spotDetailHoursPill").textContent = hrs;
  document.getElementById("spotDetailRingChip").textContent = t("sd_ring_tpl", { r: s.ring || 1 });
  document.getElementById("spotDetailTitle").textContent = loc(s.name);
  document.getElementById("spotDetailDesc").textContent = s.detail_desc ? loc(s.detail_desc) : loc(s.highlights);
  document.getElementById("spotSpecPrice").textContent = loc(s.ticket_note);
  document.getElementById("spotSpecHours").textContent = s.hours_detail ? loc(s.hours_detail) : hrs;
  document.getElementById("spotSpecTravel").textContent = t("sd_travel_tpl", { km: s.distance_km, m: s.travel_minutes_oneway });
  document.getElementById("spotSpecAddr").textContent = loc(s.address);
  document.getElementById("spotDetailMapBtn").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${loc(s.name)} ${loc(s.address)}`)}`;
  const nbBox = document.getElementById("spotDetailNearbyBox");
  const nbRes = document.getElementById("spotDetailNearbyResult");
  if (nbBox && nbRes) {
    nbRes.classList.add("hidden");
    nbRes.innerHTML = "";
    nbBox.classList.toggle("hidden", s.exact_venue !== false);
  }
  document.getElementById("spotDetailModal").classList.remove("hidden");
}

function updateReminderTimesUI() {
  const targetM = parseHHMM(state.reminderTargetTime);
  const fireHHMM = fmtHHMM(targetM - state.reminderLeadMin);
  document.getElementById("remTargetDisplay").textContent = state.reminderTargetTime;
  document.getElementById("remFireDisplay").textContent = fireHHMM;
}

function updateActiveReminderPill() {
  const pill = document.getElementById("activeReminderPill");
  const txt = document.getElementById("activeRemPillText");
  if (!pill || !txt) return;
  if (state.activeAlarm && !state.activeAlarm.fired) {
    pill.classList.remove("hidden");
    txt.textContent = t("rem_pill_tpl", { t: state.activeAlarm.remind_time });
  } else {
    pill.classList.add("hidden");
  }
}

function checkActiveAlarm(nowHHMM) {
  if (!state.activeAlarm || state.activeAlarm.fired) return;
  if (nowHHMM === state.activeAlarm.remind_time) {
    state.activeAlarm.fired = true;
    localStorage.setItem("aero_reminder_v8", JSON.stringify(state.activeAlarm));
    updateActiveReminderPill();
    playAirportChime();
    const labelMap = {
      return_airport: "Chuẩn bị quay về Sân bay Long Thành",
      boarding_gate: "Chuẩn bị ra cửa lên máy bay",
      ocop_pickup: "Ghé Ki-ốt OCOP T1 nhận quà đã giữ",
    };
    const msg = t("rem_fire_toast", { t: nowHHMM, label: labelMap[state.activeAlarm.reminder_type] || "Kiểm tra giờ bay" });
    showAeroToast(msg);
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification("AeroTransit DongNai AI", { body: msg });
      } catch (_) { /* ignore */ }
    }
  }
}

async function activateDeviceAlarm() {
  const fireHHMM = fmtHHMM(parseHHMM(state.reminderTargetTime) - state.reminderLeadMin);
  if ("Notification" in window && Notification.permission === "default") {
    try { await Notification.requestPermission(); } catch (_) { /* ignore */ }
  }
  state.activeAlarm = {
    remind_time: fireHHMM,
    target_time: state.reminderTargetTime,
    lead_minutes: state.reminderLeadMin,
    reminder_type: state.reminderType,
    fired: false,
  };
  localStorage.setItem("aero_reminder_v8", JSON.stringify(state.activeAlarm));
  updateActiveReminderPill();
  syncReminderManageBox();
  playAirportChime();
  const st = document.getElementById("remDeviceStatus");
  st.textContent = t("rem_active_msg", { t: fireHHMM });
  st.classList.remove("hidden");
}

function downloadReminderIcs() {
  const fireHHMM = fmtHHMM(parseHHMM(state.reminderTargetTime) - state.reminderLeadMin);
  const [h, m] = fireHHMM.split(":").map(Number);
  const now = new Date();
  const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
  if (dt < now) dt.setDate(dt.getDate() + 1);
  const dtEnd = new Date(dt.getTime() + 15 * 60000);
  const pad = (x) => String(x).padStart(2, "0");
  const fmtIcs = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
  const flight = (document.getElementById("remFlightInput").value || "VN128").trim();
  const summary = `AeroTransit: Nhac gio bay ${flight}`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AeroTransit DongNai AI//VN",
    "BEGIN:VEVENT",
    `UID:aerotransit-${Date.now()}@dntu.edu.vn`,
    `DTSTAMP:${fmtIcs(now)}`,
    `DTSTART:${fmtIcs(dt)}`,
    `DTEND:${fmtIcs(dtEnd)}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:Moc gio chinh ${state.reminderTargetTime} (nhac truoc ${state.reminderLeadMin} phut).`,
    "LOCATION:Long Thanh International Airport (LTIA), TP. Dong Nai",
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${summary}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `AeroTransit-Nhac-${flight}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

async function submitEmailReminder(e) {
  e.preventDefault();
  const email = (document.getElementById("remEmailInput").value || "").trim();
  const flight_code = (document.getElementById("remFlightInput").value || "VN128").trim();
  const fireHHMM = fmtHHMM(parseHHMM(state.reminderTargetTime) - state.reminderLeadMin);
  const resBox = document.getElementById("remEmailResult");
  const btn = document.getElementById("submitEmailRemBtn");
  btn.disabled = true;
  try {
    const res = await fetch("/api/reminder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        remind_time: fireHHMM,
        target_time: state.reminderTargetTime,
        lead_minutes: state.reminderLeadMin,
        reminder_type: state.reminderType,
        flight_code,
        language: state.lang,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      resBox.textContent = data.detail || "Không thể tạo nhắc hẹn.";
    } else {
      resBox.innerHTML = `${data.message} (Mã ${data.reminder_id})<br/><a href="${data.gcal_url}" target="_blank" rel="noopener">${t("rem_gcal_link")}</a>`;
    }
    resBox.classList.remove("hidden");
  } catch (_) {
    resBox.textContent = "Chưa kết nối được máy chủ nhắc hẹn.";
    resBox.classList.remove("hidden");
  } finally {
    btn.disabled = false;
  }
}
