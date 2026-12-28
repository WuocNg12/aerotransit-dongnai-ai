/*
 * AeroTransit DongNai AI — Dual-Mode Web App (Đội AEROTRANSIT - DNTU)
 * - Khi chạy qua CHAY_WEB_DEMO.bat (localhost): gọi Backend Python FastAPI (/api/...).
 * - Khi chạy trên GitHub Pages (github.io): tự động tính toán & gọi Gemini API ngay trên trình duyệt!
 */

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

const ANALYTICS_DATA = {
  kpis: [
    { label: "Lượt quét QR dự kiến / tháng", value: "18.400", delta: "+24%" },
    { label: "Tỷ lệ mở khóa chuyến đi an toàn", value: "46%", delta: "+8%" },
    { label: "Đơn quà OCOP tại nhà ga", value: "2.950", delta: "+31%" },
    { label: "Tỷ lệ trễ chuyến ghi nhận", value: "0%", delta: "An toàn" },
  ],
  ring_split: [
    { label: "Nội khu nhà ga (OCOP Express)", pct: 54 },
    { label: "Vành đai 1 (15–22 km)", pct: 24 },
    { label: "Vành đai 2 (25–42 km)", pct: 16 },
    { label: "Vành đai 3 (45–55 km)", pct: 6 },
  ],
  top_destinations: [
    { name: "KDL sinh thái Sơn Tiên (Vành đai 1)", interest_pct: 31 },
    { name: "Làng bưởi Tân Triều (Vành đai 2)", interest_pct: 24 },
    { name: "Văn miếu Trấn Biên & Gốm Biên Hòa", interest_pct: 21 },
    { name: "Thác Giang Điền (Trảng Bom)", interest_pct: 14 },
    { name: "Hồ Trị An (Vành đai 3)", interest_pct: 10 },
  ],
};

const state = {
  lang: "vi",
  apiKey: localStorage.getItem("aerotransit_gemini_key") || "",
  useBackend: false,
  catalog: null,
  lastPlan: null,
  selectedSampleId: "goi-buoi",
  uploadedImageBase64: null,
  uploadedMimeType: "image/jpeg",
  cart: {},
};

const formatVnd = (n) => `${Number(n || 0).toLocaleString("vi-VN")}đ`;
const pad2 = (n) => String(n).padStart(2, "0");

function parseHHMM(str) {
  const [h, m] = (str || "09:00").split(":").map(Number);
  return (Number.isFinite(h) ? h : 9) * 60 + (Number.isFinite(m) ? m : 0);
}
function formatHHMM(totalMins) {
  const norm = ((totalMins % 1440) + 1440) % 1440;
  return `${pad2(Math.floor(norm / 60))}:${pad2(norm % 60)}`;
}
function formatDurationVi(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h <= 0) return `${m} phút`;
  if (m === 0) return `${h} giờ`;
  return `${h} giờ ${m} phút`;
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", async () => {
  updateApiBadge();
  bindEvents();
  await initDataSource();
  renderVisionSamples();
  renderOcopProducts();
  renderAnalytics();
  await runPlan();
  await loadVisionSample(state.selectedSampleId);
});

async function initDataSource() {
  const isLocalhost = ["127.0.0.1", "localhost"].includes(location.hostname);
  if (isLocalhost) {
    try {
      const res = await fetch("/api/catalog", { cache: "no-store" });
      if (res.ok) {
        state.catalog = await res.json();
        state.useBackend = true;
        document.getElementById("runtimeModeTag").textContent = "Đang dùng Backend FastAPI";
        return;
      }
    } catch (_) {
      /* rơi về đọc JSON trực tiếp */
    }
  }
  const res = await fetch("./data/dongnai_data.json");
  state.catalog = await res.json();
  state.useBackend = false;
  document.getElementById("runtimeModeTag").textContent = "Chạy trực tiếp trên Web (GitHub Pages)";
}

function updateApiBadge() {
  const dot = document.getElementById("apiStatusDot");
  dot.classList.toggle("live", Boolean(state.apiKey && state.apiKey.length >= 15));
}

function bindEvents() {
  // Navigation tabs
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  document.getElementById("jumpToOcopBtn").addEventListener("click", () => switchTab("ocop"));
  document.getElementById("brandHomeLink").addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("planner");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.lang = btn.dataset.lang;
      if (state.lastPlan) await runPlan();
      if (!state.uploadedImageBase64) await loadVisionSample(state.selectedSampleId);
    });
  });

  // Quick time pills
  const slider = document.getElementById("layoverHours");
  document.querySelectorAll(".time-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".time-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      slider.value = pill.dataset.hours;
      document.getElementById("layoverDisplay").textContent = `${pill.dataset.hours} giờ`;
      document.getElementById("arrivalTime").value = pill.dataset.arrival;
      const visaOk = pill.dataset.visa === "true";
      setVisaUI(visaOk);
    });
  });

  slider.addEventListener("input", () => {
    document.getElementById("layoverDisplay").textContent = `${slider.value} giờ`;
    document.querySelectorAll(".time-pill").forEach((p) => {
      p.classList.toggle("active", Number(p.dataset.hours) === Number(slider.value));
    });
  });

  // Visa choice cards
  document.getElementById("visaYesCard").addEventListener("click", () => setVisaUI(true));
  document.getElementById("visaNoCard").addEventListener("click", () => setVisaUI(false));

  // Interest chips
  document.querySelectorAll("#interestChips .interest-chip input").forEach((cb) => {
    cb.addEventListener("change", () => cb.parentElement.classList.toggle("active", cb.checked));
  });

  // Plan submit
  document.getElementById("planForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    await runPlan();
    document.getElementById("resultSection").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Vision upload
  document.getElementById("visionFileInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.uploadedImageBase64 = reader.result;
      state.uploadedMimeType = file.type || "image/jpeg";
      document.getElementById("imagePreview").src = reader.result;
      document.getElementById("imagePreviewWrap").classList.remove("hidden");
    };
    reader.readAsDataURL(file);
  });
  document.getElementById("analyzeUploadBtn").addEventListener("click", analyzeUploadedImage);

  // OCOP order
  document.getElementById("ocopOrderForm").addEventListener("submit", submitOcopOrder);

  // API Modal
  const modal = document.getElementById("apiModal");
  document.getElementById("openApiModalBtn").addEventListener("click", () => {
    document.getElementById("geminiKeyInput").value = state.apiKey;
    modal.classList.remove("hidden");
  });
  document.getElementById("closeApiModalBtn").addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });
  document.getElementById("saveApiKeyBtn").addEventListener("click", async () => {
    state.apiKey = document.getElementById("geminiKeyInput").value.trim();
    if (state.apiKey) localStorage.setItem("aerotransit_gemini_key", state.apiKey);
    else localStorage.removeItem("aerotransit_gemini_key");
    updateApiBadge();
    modal.classList.add("hidden");
    await runPlan();
  });
  document.getElementById("clearApiKeyBtn").addEventListener("click", async () => {
    state.apiKey = "";
    localStorage.removeItem("aerotransit_gemini_key");
    document.getElementById("geminiKeyInput").value = "";
    updateApiBadge();
    modal.classList.add("hidden");
    await runPlan();
  });
}

function setVisaUI(eligible) {
  document.getElementById("visaEligible").checked = eligible;
  document.getElementById("visaYesCard").classList.toggle("active", eligible);
  document.getElementById("visaNoCard").classList.toggle("active", !eligible);
}

function switchTab(tabName) {
  document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Client-side Engine (giống 100% backend/engine.py cho GitHub Pages) ----------
function calculateTimeBudgetClient(payload) {
  const destinations = state.catalog.destinations;
  const ocopProducts = state.catalog.ocop_products;
  const layoverHours = Math.max(1, Math.min(24, Number(payload.layover_hours)));
  const totalMinutes = Math.round(layoverHours * 60);
  const flightType = payload.flight_type || "international";
  const tImm = flightType === "domestic" ? 20 : 45;
  const tSec = flightType === "domestic" ? 50 : 75;
  const alpha = payload.peak_traffic ? 1.45 : 1.15;
  const buffer = 60;

  const arrivalMin = parseHHMM(payload.arrival_time);
  const nextFlightMin = arrivalMin + totalMinutes;
  const netBeforeTravel = totalMinutes - (tImm + tSec) - buffer;

  const lockReasons = [];
  if (!payload.visa_eligible) lockReasons.push("Bạn chọn chưa có Visa nhập cảnh hoặc muốn thư giãn ngay trong nhà ga");
  if (layoverHours < 4.5) lockReasons.push("Thời gian chờ dưới 4,5 giờ chưa đủ thoải mái để ra ngoài sân bay");
  if (netBeforeTravel < 130 && !lockReasons.length) lockReasons.push("Sau khi trừ thủ tục sân bay và dự phòng kẹt xe, thời gian còn lại quá ngắn");

  const interests = (payload.interests || []).filter((i) => ["eco", "culture", "food"].includes(i));
  const activeInterests = interests.length ? interests : ["eco", "culture", "food"];

  if (lockReasons.length) {
    const gateDepart = formatHHMM(nextFlightMin - tSec);
    return {
      mode: "IN_TERMINAL_SAFE",
      allowed_ring: 0,
      lock_reasons: lockReasons,
      budget: {
        total_minutes: totalMinutes,
        immigration_minutes: tImm,
        security_return_minutes: tSec,
        safety_buffer_minutes: buffer,
        roundtrip_travel_minutes: 0,
        experience_minutes: Math.max(0, totalMinutes - tSec),
        alpha_traffic: alpha,
        arrival_time: formatHHMM(arrivalMin),
        next_flight_time: formatHHMM(nextFlightMin),
        must_return_depart_time: gateDepart,
      },
      selected_destinations: [],
      timeline: [
        {
          time: `${formatHHMM(arrivalMin)} – ${formatHHMM(arrivalMin + 25)}`,
          title: "Thư giãn & Khám phá văn hóa Đồng Nai ngay tại sảnh",
          detail: "Mở mục Dịch món ăn & Văn hóa để đọc câu chuyện ẩm thực, làng nghề bằng 4 ngôn ngữ.",
          type: "terminal",
        },
        {
          time: `${formatHHMM(arrivalMin + 25)} – ${formatHHMM(arrivalMin + 60)}`,
          title: "Đặt đặc sản OCOP giao tận cổng chờ bay",
          detail: "Bưởi Tân Triều, gốm mini Biên Hòa, trái cây sấy đóng gói chuẩn hành lý xách tay (15–25 phút).",
          type: "ocop",
        },
        {
          time: formatHHMM(nextFlightMin - 45),
          title: "Có mặt tại cửa ra máy bay",
          detail: "Thoải mái lên chuyến bay kế tiếp mà không lo vội vàng hay trễ chuyến.",
          type: "alert",
        },
      ],
      recommended_ocop: ocopProducts.slice(0, 4),
      formula_trace: `T_khả_dụng = ${totalMinutes}p − (${tImm}p + ${tSec}p + ${buffer}p dự phòng) = ${Math.max(0, netBeforeTravel)}p`,
    };
  }

  const maxRing = layoverHours <= 7.5 ? 1 : layoverHours <= 14.5 ? 2 : 3;
  const candidates = destinations.filter((d) => d.ring <= maxRing);
  const preferred = candidates.filter((d) => activeInterests.includes(d.category));
  const pool = (preferred.length ? preferred : candidates).sort((a, b) => {
    const ar = a.ring === maxRing ? 0 : 1;
    const br = b.ring === maxRing ? 0 : 1;
    if (ar !== br) return ar - br;
    return maxRing === 1 ? a.distance_km - b.distance_km : b.visit_duration_minutes - a.visit_duration_minutes;
  });

  const chosen = [];
  const maxStops = maxRing === 1 ? 1 : 3;
  for (const spot of pool) {
    if (chosen.length >= maxStops) break;
    const trial = [...chosen, spot];
    const maxOneWay = Math.max(...trial.map((s) => s.travel_minutes_oneway));
    const intra = (trial.length - 1) * 15;
    const rt = Math.round((2 * maxOneWay + intra) * alpha);
    const visit = trial.reduce((acc, s) => acc + s.visit_duration_minutes, 0);
    if (rt + visit <= netBeforeTravel) chosen.push(spot);
  }

  if (!chosen.length) {
    return calculateTimeBudgetClient({ ...payload, layover_hours: 3.5 });
  }

  chosen.sort((a, b) => a.distance_km - b.distance_km);
  const maxOneWay = Math.max(...chosen.map((s) => s.travel_minutes_oneway));
  const intra = (chosen.length - 1) * 15;
  const outbound = Math.round(chosen[0].travel_minutes_oneway * alpha);
  const returnTrv = Math.round(chosen[chosen.length - 1].travel_minutes_oneway * alpha);
  const totalRt = Math.round((2 * maxOneWay + intra) * alpha);
  const totalVisit = chosen.reduce((acc, s) => acc + s.visit_duration_minutes, 0);
  const expFree = Math.max(0, netBeforeTravel - totalRt);

  let cursor = arrivalMin + tImm;
  const timeline = [
    {
      time: `${formatHHMM(arrivalMin)} – ${formatHHMM(cursor)}`,
      title: "Hạ cánh & Làm thủ tục tại Sân bay Long Thành",
      detail: `Dự trù ${tImm} phút cho thủ tục ${flightType === "domestic" ? "nội địa" : "nhập cảnh quốc tế"}.`,
      type: "terminal",
    },
  ];
  timeline.push({
    time: `${formatHHMM(cursor)} – ${formatHHMM(cursor + outbound)}`,
    title: `Di chuyển đến ${chosen[0].name_vi}`,
    detail: `Khoảng ${chosen[0].distance_km} km (${outbound} phút đi xe, đã tính dự phòng giao thông).`,
    type: "transit",
  });
  cursor += outbound;

  chosen.forEach((spot, i) => {
    const end = cursor + spot.visit_duration_minutes;
    timeline.push({
      time: `${formatHHMM(cursor)} – ${formatHHMM(end)}`,
      title: `Khám phá: ${spot.name_vi}`,
      detail: spot.highlights_vi,
      type: "spot",
    });
    cursor = end;
    if (i < chosen.length - 1) {
      const leg = Math.round(15 * alpha);
      timeline.push({
        time: `${formatHHMM(cursor)} – ${formatHHMM(cursor + leg)}`,
        title: `Di chuyển sang ${chosen[i + 1].name_vi}`,
        detail: "Chặng nối ngắn giữa hai điểm cùng khu vực Đồng Nai.",
        type: "transit",
      });
      cursor += leg;
    }
  });

  const mustReturn = nextFlightMin - (buffer + tSec + returnTrv);
  const backAtAirport = mustReturn + returnTrv;
  timeline.push({
    time: `${formatHHMM(mustReturn)} (Quan trọng)`,
    title: "Lên xe quay về Sân bay Long Thành",
    detail: `Về tới sân bay khoảng ${formatHHMM(backAtAirport)} — còn nguyên thời gian làm thủ tục.`,
    type: "alert",
  });
  timeline.push({
    time: `${formatHHMM(backAtAirport)} – ${formatHHMM(nextFlightMin)}`,
    title: "Qua cửa an ninh & Lên chuyến bay kế tiếp",
    detail: `Đã giữ sẵn ${tSec} phút an ninh + ${buffer} phút dự phòng an toàn.`,
    type: "terminal",
  });

  return {
    mode: "OUTSIDE_MICRO_TOUR",
    allowed_ring: Math.max(...chosen.map((s) => s.ring)),
    lock_reasons: [],
    budget: {
      total_minutes: totalMinutes,
      immigration_minutes: tImm,
      security_return_minutes: tSec,
      safety_buffer_minutes: buffer,
      roundtrip_travel_minutes: totalRt,
      experience_minutes: totalVisit,
      alpha_traffic: alpha,
      arrival_time: formatHHMM(arrivalMin),
      next_flight_time: formatHHMM(nextFlightMin),
      must_return_depart_time: formatHHMM(mustReturn),
    },
    selected_destinations: chosen,
    timeline,
    recommended_ocop: ocopProducts.slice(0, 3),
    formula_trace: `T_khả_dụng = ${totalMinutes}p − (${tImm}p + ${tSec}p + ${totalRt}p [α=${alpha}] + ${buffer}p) = ${expFree}p`,
  };
}

function buildStoryClient(plan, lang) {
  const b = plan.budget;
  const names = (plan.selected_destinations || []).map((s) => (lang === "vi" ? s.name_vi : s.name_en)).join(", ");
  if (plan.mode === "IN_TERMINAL_SAFE") {
    const map = {
      vi: `Với chuyến bay lúc ${b.next_flight_time}, lựa chọn thoải mái và an toàn nhất là thư giãn ngay trong nhà ga. Bạn có thể đọc câu chuyện văn hóa Đồng Nai hoặc đặt trước hộp bưởi Tân Triều, gốm mini Biên Hòa giao tận cổng chờ chỉ trong 15–25 phút.`,
      en: `For your ${b.next_flight_time} flight, relaxing inside the terminal is the safest and smoothest choice. Explore Dong Nai cultural stories or have carry-on OCOP gifts delivered to your gate in 15–25 minutes.`,
      ko: `${b.next_flight_time} 항공편을 위해 터미널 내에서 여유롭게 쉬시는 것을 추천합니다. 동나이 문화 가이드와 기내 반입 가능한 OCOP 선물을 탑승구에서 편하게 받아보세요.`,
      ja: `${b.next_flight_time}発のフライトを守るため、ターミナル内でのリラックスをおすすめします。ドンナイ文化ガイドやOCOP名産品を搭乗ゲートでお受け取りいただけます。`,
    };
    return map[lang] || map.vi;
  }
  const map = {
    vi: `Bạn hoàn toàn đủ thời gian để tận hưởng ${names}. Cả hành trình đã tính dư ${b.safety_buffer_minutes} phút dự phòng an toàn — chỉ cần nhớ lên xe quay về sân bay đúng ${b.must_return_depart_time} nhé!`,
    en: `You have plenty of safe time to enjoy ${names}. A full ${b.safety_buffer_minutes}-minute safety buffer is reserved — simply head back to Long Thanh Airport by ${b.must_return_depart_time}.`,
    ko: `${names} 일정을 여유롭게 즐기실 수 있습니다. ${b.safety_buffer_minutes}분 안전 여유 시간이 확보되어 있으니 ${b.must_return_depart_time}에만 공항으로 출발하세요.`,
    ja: `${names}を安心して満喫できるスケジュールです。${b.safety_buffer_minutes}分の余裕を確保していますので、${b.must_return_depart_time}に空港へお戻りください。`,
  };
  return map[lang] || map.vi;
}

async function maybeCallGeminiStory(plan, lang) {
  if (!state.apiKey || state.apiKey.length < 15) return buildStoryClient(plan, lang);
  const langNames = { vi: "tiếng Việt", en: "English", ko: "Korean", ja: "Japanese" };
  const spots = (plan.selected_destinations || []).map((s) => `${s.name_vi} (${s.distance_km}km)`).join(", ");
  const prompt =
    `Viết 2 câu tư vấn du lịch ấm áp, tự nhiên bằng ${langNames[lang] || "tiếng Việt"} cho khách quá cảnh sân bay Long Thành. ` +
    `Chỉ nhắc đúng các địa điểm: ${spots || "thư giãn tại nhà ga & đặc sản OCOP"}. ` +
    `Giờ bay kế tiếp: ${plan.budget.next_flight_time}, giờ phải lên xe quay về sân bay: ${plan.budget.must_return_depart_time}.`;
  try {
    const res = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(state.apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });
    if (!res.ok) throw new Error("Gemini call failed");
    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || buildStoryClient(plan, lang);
  } catch (_) {
    return buildStoryClient(plan, lang);
  }
}

// ---------- Tab 1: Run Plan ----------
async function runPlan() {
  const interests = Array.from(document.querySelectorAll("#interestChips input:checked")).map((c) => c.value);
  const payload = {
    layover_hours: parseFloat(document.getElementById("layoverHours").value),
    flight_type: document.getElementById("flightType").value,
    visa_eligible: document.getElementById("visaEligible").checked,
    peak_traffic: document.getElementById("peakTraffic").checked,
    arrival_time: document.getElementById("arrivalTime").value || "09:00",
    interests,
    language: state.lang,
    api_key: state.apiKey || null,
  };

  const btn = document.getElementById("generatePlanBtn");
  btn.disabled = true;
  btn.textContent = "Đang chuẩn bị gợi ý...";

  try {
    let plan;
    if (state.useBackend) {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      plan = await res.json();
    } else {
      plan = calculateTimeBudgetClient(payload);
      plan.ai_story = await maybeCallGeminiStory(plan, state.lang);
    }
    state.lastPlan = plan;
    renderPlan(plan);
  } finally {
    btn.disabled = false;
    btn.textContent = "✨ Xem gợi ý hành trình phù hợp cho tôi";
  }
}

function renderPlan(plan) {
  const b = plan.budget;
  const isSafe = plan.mode === "IN_TERMINAL_SAFE";
  const spots = plan.selected_destinations || [];

  const hero = document.getElementById("resultHero");
  hero.classList.toggle("safe-mode", isSafe);

  document.getElementById("resultPill").textContent = isSafe
    ? "🛡️ Gợi ý an toàn tại nhà ga"
    : `🌿 Đủ giờ khám phá • Vành đai ${plan.allowed_ring}`;

  document.getElementById("resultHeadline").textContent = isSafe
    ? "Để an toàn 100% cho chuyến bay, bạn nên thư giãn ngay trong nhà ga!"
    : `Bạn có thể đi chơi thoải mái và khám phá ${spots.length} điểm đến tại Đồng Nai!`;

  document.getElementById("resultSubtext").textContent = isSafe
    ? (plan.lock_reasons?.[0] || "Quỹ thời gian hiện không đủ để ra ngoài sân bay thong thả.") +
      " Hãy khám phá văn hóa số hoặc đặt quà đặc sản OCOP giao tận cổng chờ chỉ trong 15–25 phút."
    : `Bạn có ${formatDurationVi(b.experience_minutes)} trải nghiệm thực tế sau khi đã trừ sẵn thủ tục sân bay, thời gian đi đường và dư 60 phút dự phòng.`;

  document.getElementById("safeModeActionRow").classList.toggle("hidden", !isSafe);
  document.getElementById("returnBadgeLabel").textContent = isSafe ? "Có mặt tại cổng bay" : "Lên xe về sân bay lúc";
  document.getElementById("mustReturnClock").textContent = b.must_return_depart_time;
  document.getElementById("nextFlightSub").textContent = `Chuyến bay kế tiếp: ${b.next_flight_time}`;
  document.getElementById("aiStoryText").textContent = plan.ai_story || buildStoryClient(plan, state.lang);

  // Destination cards
  const spotsBlock = document.getElementById("spotsBlock");
  const spotsGrid = document.getElementById("spotsGrid");
  if (!isSafe && spots.length) {
    spotsBlock.classList.remove("hidden");
    const icons = { eco: "🌿", culture: "🏺", food: "🍜" };
    spotsGrid.innerHTML = spots
      .map(
        (s) => `
        <div class="spot-card">
          <div class="spot-cover ${s.category}">
            <span class="spot-emoji">${icons[s.category] || "📍"}</span>
            <span class="spot-dist">Cách sân bay ${s.distance_km} km</span>
          </div>
          <div class="spot-body">
            <h4>${state.lang === "vi" ? s.name_vi : s.name_en}</h4>
            <p>${state.lang === "vi" ? s.highlights_vi : s.highlights_en}</p>
            <div class="spot-foot">
              <span>⏱ Tham quan ~${s.visit_duration_minutes} phút</span>
              <span>~${formatVnd(s.estimated_cost_vnd)}</span>
            </div>
          </div>
        </div>`
      )
      .join("");
  } else {
    spotsBlock.classList.add("hidden");
  }

  // Clean Stepper Timeline
  document.getElementById("timelineList").innerHTML = (plan.timeline || [])
    .map(
      (t) => `
      <div class="step-row type-${t.type}">
        <div class="step-time">${t.time}</div>
        <div class="step-rail"><span class="step-dot"></span><span class="step-line"></span></div>
        <div class="step-content">
          <strong>${t.title}</strong>
          <p>${t.detail}</p>
        </div>
      </div>`
    )
    .join("");

  // Technical Drawer
  document.getElementById("formulaTrace").textContent = plan.formula_trace || "";
  const total = Math.max(1, b.total_minutes);
  const airportMin = b.immigration_minutes + b.security_return_minutes;
  const segments = isSafe
    ? [
        { label: "An ninh bay", min: b.security_return_minutes, color: "#0F172A" },
        { label: "Thư giãn & OCOP", min: b.experience_minutes, color: "#D97706" },
      ]
    : [
        { label: "Thủ tục", min: airportMin, color: "#0F172A" },
        { label: "Di chuyển", min: b.roundtrip_travel_minutes, color: "#0284C7" },
        { label: "Dự phòng", min: b.safety_buffer_minutes, color: "#DC2626" },
        { label: "Trải nghiệm", min: Math.max(0, total - airportMin - b.roundtrip_travel_minutes - b.safety_buffer_minutes), color: "#0D9488" },
      ];

  document.getElementById("budgetBar").innerHTML = segments
    .map((s) => {
      const pct = Math.max(0, (s.min / total) * 100);
      return `<div class="budget-seg" style="width:${pct}%;background:${s.color}">${pct >= 14 ? `${s.min}p` : ""}</div>`;
    })
    .join("");
  document.getElementById("budgetLegend").innerHTML = segments
    .map((s) => `<div class="legend-item"><span class="legend-dot" style="background:${s.color}"></span><span>${s.label}: <strong>${s.min}p</strong></span></div>`)
    .join("");

  renderRadar(plan.allowed_ring, spots);
}

function renderRadar(allowedRing, spots) {
  const r1 = document.getElementById("svgRing1");
  const r2 = document.getElementById("svgRing2");
  const r3 = document.getElementById("svgRing3");
  r1.setAttribute("fill", allowedRing >= 1 ? "#BAE6FD" : "#F8FAFC");
  r2.setAttribute("fill", allowedRing >= 2 ? "#CCFBF1" : "#F8FAFC");
  r3.setAttribute("fill", allowedRing >= 3 ? "#FEF3C7" : "#F8FAFC");

  const markers = document.getElementById("radarMarkers");
  if (!spots.length) {
    markers.innerHTML = `<text x="140" y="148" text-anchor="middle" fill="#B45309" font-size="8" font-weight="700">Chỉ phục vụ trong nhà ga</text>`;
    return;
  }
  const angles = [-35, 145, 35, 210];
  markers.innerHTML = spots
    .map((s, idx) => {
      const distR = s.ring === 1 ? 33 : s.ring === 2 ? 60 : 88;
      const ang = (angles[idx % angles.length] * Math.PI) / 180;
      const x = 140 + distR * Math.cos(ang);
      const y = 108 + distR * Math.sin(ang);
      const label = s.name_vi.split("(")[0].trim().slice(0, 16);
      return `
        <line x1="140" y1="108" x2="${x}" y2="${y}" stroke="#0F172A" stroke-width="1" stroke-dasharray="3 2" opacity="0.4"/>
        <circle cx="${x}" cy="${y}" r="5" fill="#0D9488" stroke="#fff" stroke-width="1.5"/>
        <text x="${x}" y="${y + 12}" text-anchor="middle" fill="#0F172A" font-size="6.8" font-weight="700">${label}</text>
      `;
    })
    .join("");
}

// ---------- Tab 2: Vision ----------
function renderVisionSamples() {
  const grid = document.getElementById("visionSampleGrid");
  grid.innerHTML = state.catalog.culture_lens_samples
    .map(
      (s) => `
      <button type="button" class="sample-card ${s.id === state.selectedSampleId ? "active" : ""}" data-id="${s.id}">
        <div class="sample-icon">${s.icon}</div>
        <div class="sample-title">${s.title_vi}</div>
        <div class="sample-cat">${s.category_label}</div>
      </button>`
    )
    .join("");

  grid.querySelectorAll(".sample-card").forEach((btn) => {
    btn.addEventListener("click", async () => {
      state.selectedSampleId = btn.dataset.id;
      state.uploadedImageBase64 = null;
      document.getElementById("imagePreviewWrap").classList.add("hidden");
      grid.querySelectorAll(".sample-card").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      await loadVisionSample(btn.dataset.id);
    });
  });
}

async function loadVisionSample(sampleId) {
  const sample = state.catalog.culture_lens_samples.find((s) => s.id === sampleId) || state.catalog.culture_lens_samples[0];
  const tr = sample.translations[state.lang] || sample.translations.vi;
  renderVisionResult({
    icon: sample.icon,
    title: tr.title,
    category_label: sample.category_label,
    story: tr.story,
    eating_tip: tr.eating_tip,
    allergens: sample.allergens,
  });
}

async function analyzeUploadedImage() {
  const btn = document.getElementById("analyzeUploadBtn");
  btn.disabled = true;
  btn.textContent = "Đang phân tích hình ảnh...";
  try {
    if (state.useBackend) {
      const res = await fetch("/api/vision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image_base64: state.uploadedImageBase64,
          mime_type: state.uploadedMimeType,
          language: state.lang,
          api_key: state.apiKey || null,
        }),
      });
      renderVisionResult(await res.json());
      return;
    }

    if (state.apiKey && state.apiKey.length >= 15) {
      const langNames = { vi: "Vietnamese", en: "English", ko: "Korean", ja: "Japanese" };
      const cleanB64 = state.uploadedImageBase64.split(",")[1] || state.uploadedImageBase64;
      const prompt =
        `Identify this image for a traveler at Long Thanh Airport, Dong Nai, Vietnam. ` +
        `Reply strictly in JSON (no markdown) in ${langNames[state.lang] || "Vietnamese"} with keys: ` +
        `"title", "category_label", "story", "eating_tip", "allergens" (string array).`;
      const res = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(state.apiKey)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: state.uploadedMimeType, data: cleanB64 } }] }],
        }),
      });
      const data = await res.json();
      const raw = (data.candidates?.[0]?.content?.parts?.[0]?.text || "")
        .replace(/```json|```/g, "")
        .trim();
      const parsed = JSON.parse(raw);
      renderVisionResult({ icon: "📷", ...parsed });
      return;
    }

    await loadVisionSample(state.selectedSampleId);
  } catch (_) {
    await loadVisionSample(state.selectedSampleId);
  } finally {
    btn.disabled = false;
    btn.textContent = "✨ Khám phá ảnh này bằng AI";
  }
}

function renderVisionResult(data) {
  document.getElementById("visionResIcon").textContent = data.icon || "📷";
  document.getElementById("visionResTitle").textContent = data.title || "";
  document.getElementById("visionResCat").textContent = data.category_label || "";
  document.getElementById("visionResStory").textContent = data.story || "";
  document.getElementById("visionResTip").textContent = data.eating_tip || "—";
  document.getElementById("visionAllergens").innerHTML = (data.allergens || [])
    .map((a) => `<span class="allergen-tag">⚠ ${a}</span>`)
    .join("");
}

// ---------- Tab 3: OCOP Shop ----------
function renderOcopProducts() {
  const grid = document.getElementById("ocopGrid");
  grid.innerHTML = state.catalog.ocop_products
    .map(
      (p) => `
      <div class="ocop-card">
        <div>
          <div class="ocop-badges">
            <span class="badge-teal">${p.rating}</span>
            <span class="badge-amber">${p.badge}</span>
          </div>
          <h4>${p.name}</h4>
          <div class="ocop-origin">${p.origin} • Giao ~${p.delivery_minutes} phút</div>
          <p class="ocop-story">${p.story}</p>
        </div>
        <div class="ocop-foot">
          <div class="ocop-price">${formatVnd(p.price_vnd)}<small>≈ $${p.price_usd.toFixed(1)} • Chuẩn xách tay</small></div>
          <button type="button" class="add-btn" data-id="${p.id}">+ Thêm</button>
        </div>
      </div>`
    )
    .join("");

  grid.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      state.cart[id] = (state.cart[id] || 0) + 1;
      renderCart();
    });
  });
}

function renderCart() {
  const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
  const totalQty = entries.reduce((sum, [, q]) => sum + q, 0);
  const badge = document.getElementById("cartBadge");
  badge.textContent = totalQty;
  badge.classList.toggle("hidden", totalQty === 0);

  const box = document.getElementById("cartItems");
  if (!entries.length) {
    box.innerHTML = `<div class="bag-empty">Bạn chưa chọn món quà nào. Hãy nhấn “+ Thêm” ở bên trái nhé.</div>`;
    document.getElementById("cartTotalText").textContent = "0đ";
    return;
  }

  let total = 0;
  const pMap = Object.fromEntries(state.catalog.ocop_products.map((p) => [p.id, p]));
  box.innerHTML = entries
    .map(([id, qty]) => {
      const p = pMap[id];
      const sub = p.price_vnd * qty;
      total += sub;
      return `
        <div class="bag-item">
          <div><strong>${p.name.slice(0, 26)}…</strong><span>${formatVnd(sub)}</span></div>
          <div class="qty-wrap">
            <button type="button" class="qty-btn" data-id="${id}" data-d="-1">−</button>
            <span>${qty}</span>
            <button type="button" class="qty-btn" data-id="${id}" data-d="1">+</button>
          </div>
        </div>`;
    })
    .join("");

  document.getElementById("cartTotalText").textContent = `${formatVnd(total)} ($${(total / 25000).toFixed(2)})`;
  box.querySelectorAll(".qty-btn").forEach((btn) => {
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
  const items = Object.entries(state.cart)
    .filter(([, q]) => q > 0)
    .map(([product_id, quantity]) => ({ product_id, quantity }));
  const confirmBox = document.getElementById("orderConfirmBox");
  if (!items.length) {
    confirmBox.classList.remove("hidden");
    confirmBox.textContent = "Bạn hãy chọn ít nhất 1 món quà ở bên trái trước nhé.";
    return;
  }

  const gate = document.getElementById("orderGate").value;
  let data;
  if (state.useBackend) {
    const res = await fetch("/api/ocop-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        gate,
        flight_code: document.getElementById("orderFlight").value,
        passenger_name: document.getElementById("orderName").value,
        items,
      }),
    });
    data = await res.json();
  } else {
    const pMap = Object.fromEntries(state.catalog.ocop_products.map((p) => [p.id, p]));
    const totalVnd = items.reduce((s, it) => s + pMap[it.product_id].price_vnd * it.quantity, 0);
    const code = Math.floor(1000 + Math.random() * 9000);
    data = {
      order_code: `LTIA-OCOP-${code}`,
      total_vnd: totalVnd,
      message: `Đơn dùng thử đã ghi nhận! Quà OCOP sẽ giao tại Cổng ${gate} trong ~20 phút.`,
    };
  }

  confirmBox.classList.remove("hidden");
  confirmBox.innerHTML = `<strong>✓ Đã đặt thành công (${data.order_code})</strong><br/>${data.message}<br/>Tổng cộng: <strong>${formatVnd(data.total_vnd)}</strong>`;
  state.cart = {};
  renderCart();
}

// ---------- Judge Analytics ----------
function renderAnalytics() {
  document.getElementById("kpiGrid").innerHTML = ANALYTICS_DATA.kpis
    .map((k) => `<div class="kpi-mini"><span>${k.label}</span><strong>${k.value}</strong><small>${k.delta}</small></div>`)
    .join("");
  const drawProg = (id, list, lk, pk) => {
    document.getElementById(id).innerHTML = list
      .map((x) => `<div><div class="prog-head"><span>${x[lk]}</span><strong>${x[pk]}%</strong></div><div class="prog-track"><div class="prog-fill" style="width:${x[pk]}%"></div></div></div>`)
      .join("");
  };
  drawProg("ringSplitChart", ANALYTICS_DATA.ring_split, "label", "pct");
  drawProg("destChart", ANALYTICS_DATA.top_destinations, "name", "interest_pct");
}
