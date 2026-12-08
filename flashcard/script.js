// Từ vựng theo thứ tự trong kanji.txt. Mỗi thẻ ghi âm Hán-Việt và nghĩa từng chữ Kanji.
const vocabulary = [
  { kanji: "包みます", hiragana: "つつみます", hanViet: "BAO", kanjiMeaning: "包 (bao): gói, bọc", meaning: "Gói, bọc" },
  { kanji: "得意", hiragana: "とくい", hanViet: "ĐẮC Ý", kanjiMeaning: "得 (đắc): được, đạt được · 意 (ý): ý nghĩ, ý muốn", meaning: "Giỏi, sở trường" },
  { kanji: "表す", hiragana: "あらわす", hanViet: "BIỂU", kanjiMeaning: "表 (biểu): bề ngoài, biểu thị", meaning: "Thể hiện, biểu thị" },
  { kanji: "発見", hiragana: "はっけん", hanViet: "PHÁT KIẾN", kanjiMeaning: "発 (phát): phát ra, khởi phát · 見 (kiến): thấy, nhìn", meaning: "Sự phát hiện" },
  { kanji: "件", hiragana: "けん", hanViet: "KIỆN", kanjiMeaning: "件 (kiện): sự việc, vụ việc", meaning: "Việc, vấn đề. ～の件で nghĩa là “về việc…”" },
  { kanji: "通勤", hiragana: "つうきん", hanViet: "THÔNG CẦN", kanjiMeaning: "通 (thông): qua lại, đi lại · 勤 (cần): làm việc, siêng năng", meaning: "Đi làm, đi làm hằng ngày" },
  { kanji: "岩", hiragana: "いわ", hanViet: "NHAM", kanjiMeaning: "岩 (nham): đá lớn, vách đá", meaning: "Đá, tảng đá" },
  { kanji: "地球", hiragana: "ちきゅう", hanViet: "ĐỊA CẦU", kanjiMeaning: "地 (địa): đất, mặt đất · 球 (cầu): vật hình cầu, quả bóng", meaning: "Trái Đất" },
  { kanji: "首都", hiragana: "しゅと", hanViet: "THỦ ĐÔ", kanjiMeaning: "首 (thủ): đầu, đứng đầu · 都 (đô): thành phố, kinh đô", meaning: "Thủ đô" },
  { kanji: "協力", hiragana: "きょうりょく", hanViet: "HIỆP LỰC", kanjiMeaning: "協 (hiệp): cùng nhau, hợp sức · 力 (lực): sức, sức mạnh", meaning: "Hợp tác, phối hợp." },
  { kanji: "応募する", hiragana: "おうぼする", hanViet: "ỨNG MỘ", kanjiMeaning: "応 (ứng): đáp lại, hưởng ứng · 募 (mộ): chiêu mộ, tuyển", meaning: "Ứng tuyển, đăng ký tham gia." },
  { kanji: "疑問", hiragana: "ぎもん", hanViet: "NGHI VẤN", kanjiMeaning: "疑 (nghi): nghi ngờ · 問 (vấn): hỏi, câu hỏi", meaning: "Thắc mắc" },
  { kanji: "発表", hiragana: "はっぴょう", hanViet: "PHÁT BIỂU", kanjiMeaning: "発 (phát): phát ra, khởi phát · 表 (biểu): bề ngoài, biểu thị", meaning: "Thông báo" },
  { kanji: "単語", hiragana: "たんご", hanViet: "ĐƠN NGỮ", kanjiMeaning: "単 (đơn): một, riêng lẻ · 語 (ngữ): lời nói, từ ngữ", meaning: "Từ vựng" },
  { kanji: "過去", hiragana: "かこ", hanViet: "QUÁ KHỨ", kanjiMeaning: "過 (quá): qua, vượt qua · 去 (khứ): đi, rời đi", meaning: "Quá khứ" },
  { kanji: "到着", hiragana: "とうちゃく", hanViet: "ĐÁO TRƯỚC", kanjiMeaning: "到 (đáo): đến, tới · 着 (trước): đến nơi, bám vào", meaning: "Đến nơi" },
  { kanji: "折る", hiragana: "おる", hanViet: "CHIẾT", kanjiMeaning: "折 (chiết): bẻ, gấp", meaning: "Bẻ, gấp" },
  { kanji: "情報", hiragana: "じょうほう", hanViet: "TÌNH BÁO", kanjiMeaning: "情 (tình): tình cảm, tình hình · 報 (báo): báo tin, thông báo", meaning: "Thông tin" },
  { kanji: "値段", hiragana: "ねだん", hanViet: "TRỊ ĐOẠN", kanjiMeaning: "値 (trị): giá trị, giá tiền · 段 (đoạn): bậc, mức", meaning: "Giá tiền" },
  { kanji: "深い", hiragana: "ふかい", hanViet: "THÂM", kanjiMeaning: "深 (thâm): sâu", meaning: "Sâu, sâu sắc." },
  { kanji: "汗", hiragana: "あせ", hanViet: "HÃN", kanjiMeaning: "汗 (hãn): mồ hôi", meaning: "Mồ hôi." },
  { kanji: "表面", hiragana: "ひょうめん", hanViet: "BIỂU DIỆN", kanjiMeaning: "表 (biểu): bề ngoài, biểu thị · 面 (diện): mặt, bề mặt", meaning: "Bề mặt." },
  { kanji: "返す", hiragana: "かえす", hanViet: "PHẢN", kanjiMeaning: "返 (phản): quay lại, trả lại", meaning: "Trả lại." },
  { kanji: "配ります", hiragana: "くばります", hanViet: "PHỐI", kanjiMeaning: "配 (phối): phân phát, phân phối", meaning: "Phân phát." },
  { kanji: "完成", hiragana: "かんせい", hanViet: "HOÀN THÀNH", kanjiMeaning: "完 (hoàn): trọn vẹn, hoàn tất · 成 (thành): thành công, hoàn thành", meaning: "Hoàn thành." },
  { kanji: "島", hiragana: "しま", hanViet: "ĐẢO", kanjiMeaning: "島 (đảo): hòn đảo", meaning: "Đảo." },
  { kanji: "平日", hiragana: "へいじつ", hanViet: "BÌNH NHẬT", kanjiMeaning: "平 (bình): bằng, bình thường · 日 (nhật): ngày, mặt trời", meaning: "Ngày thường." },
  { kanji: "正常", hiragana: "せいじょう", hanViet: "CHÍNH THƯỜNG", kanjiMeaning: "正 (chính): đúng, ngay thẳng · 常 (thường): thường lệ, bình thường", meaning: "Bình thường" },
  { kanji: "血液", hiragana: "けつえき", hanViet: "HUYẾT DỊCH", kanjiMeaning: "血 (huyết): máu · 液 (dịch): chất lỏng", meaning: "Máu" },
  { kanji: "降りる", hiragana: "おりる", hanViet: "GIÁNG", kanjiMeaning: "降 (giáng): xuống, hạ xuống", meaning: "Xuống xe, xuống tàu" },
  { kanji: "身長", hiragana: "しんちょう", hanViet: "THÂN TRƯỜNG", kanjiMeaning: "身 (thân): thân thể, bản thân · 長 (trường): dài", meaning: "Chiều cao" },
  { kanji: "案内", hiragana: "あんない", hanViet: "ÁN NỘI", kanjiMeaning: "案 (án): xem xét, phương án · 内 (nội): bên trong", meaning: "Hướng dẫn" },
  { kanji: "健康", hiragana: "けんこう", hanViet: "KIỆN KHANG", kanjiMeaning: "健 (kiện): khỏe, mạnh · 康 (khang): khỏe mạnh, yên ổn", meaning: "Sức khỏe." },
  { kanji: "気温", hiragana: "きおん", hanViet: "KHÍ ÔN", kanjiMeaning: "気 (khí): khí, hơi · 温 (ôn): ấm, độ ấm", meaning: "Nhiệt độ không khí" },
  { kanji: "痛い", hiragana: "いたい", hanViet: "THỐNG", kanjiMeaning: "痛 (thống): đau, đau đớn", meaning: "Đau" },
  { kanji: "大量", hiragana: "たいりょう", hanViet: "ĐẠI LƯỢNG", kanjiMeaning: "大 (đại): lớn · 量 (lượng): số lượng, đo lường", meaning: "Số lượng lớn." },
  { kanji: "現在", hiragana: "げんざい", hanViet: "HIỆN TẠI", kanjiMeaning: "現 (hiện): hiện ra, đang có · 在 (tại): ở, tồn tại", meaning: "Hiện tại." },
  { kanji: "法律", hiragana: "ほうりつ", hanViet: "PHÁP LUẬT", kanjiMeaning: "法 (pháp): luật, phép tắc · 律 (luật): quy tắc, luật lệ", meaning: "Pháp luật." },
  { kanji: "自由", hiragana: "じゆう", hanViet: "TỰ DO", kanjiMeaning: "自 (tự): tự mình · 由 (do): do, nguyên do", meaning: "Tự do." },
  { kanji: "観光", hiragana: "かんこう", hanViet: "QUAN QUANG", kanjiMeaning: "観 (quan): nhìn, quan sát · 光 (quang): ánh sáng, vẻ đẹp", meaning: "Tham quan, du lịch." }
];

const WORDS_PER_PART = 40;
const STORAGE_KEY = "kotoba-kanji-v1";
const parts = [];
for (let start = 0; start < vocabulary.length; start += WORDS_PER_PART) {
  parts.push(vocabulary.slice(start, start + WORDS_PER_PART));
}

// Dùng nội dung từ làm mã định danh: xáo trộn không làm mất kết quả đã nhớ.
function wordKey(word) { return word.kanji + "|" + word.hiragana; }
const wordsByKey = new Map(vocabulary.map(word => [wordKey(word), word]));
const $ = id => document.getElementById(id);
let storageAvailable = true;
let recoveredStorage = false;
let isFlipped = false;

function createSession(part) {
  const order = part.map(wordKey);
  return { order, cursor: 0, currentKey: order[0], history: [], filter: "missed" };
}

// Chỉ chấp nhận dữ liệu hợp lệ; vẫn chạy được nếu localStorage bị hỏng hoặc bị chặn.
function loadState() {
  const fresh = { version: 1, activePart: 0, statuses: {}, sessions: parts.map(createSession) };
  let saved;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    saved = JSON.parse(raw);
    if (!saved || saved.version !== 1 || typeof saved.statuses !== "object" || !saved.statuses || !Array.isArray(saved.sessions)) {
      throw new Error("Dữ liệu lưu không hợp lệ");
    }
  } catch (error) {
    if (error instanceof SyntaxError || error.message === "Dữ liệu lưu không hợp lệ") recoveredStorage = true;
    else storageAvailable = false;
    return fresh;
  }
  for (const key of wordsByKey.keys()) {
    if (["known", "missed"].includes(saved.statuses[key])) fresh.statuses[key] = saved.statuses[key];
  }
  if (Number.isInteger(saved.activePart) && saved.activePart >= 0 && saved.activePart < parts.length) fresh.activePart = saved.activePart;
  fresh.sessions = parts.map((part, index) => {
    const session = createSession(part);
    const old = saved.sessions[index];
    if (!old || typeof old !== "object") return session;
    // Bổ sung các từ mới, bỏ từ đã xóa, không giữ bản sao trùng lặp.
    const keys = new Set(session.order);
    const order = Array.isArray(old.order) ? [...new Set(old.order.filter(key => keys.has(key)))] : [];
    session.order = order.concat(session.order.filter(key => !order.includes(key)));
    session.cursor = Number.isInteger(old.cursor) && old.cursor >= 0 && old.cursor < session.order.length ? old.cursor : 0;
    session.currentKey = keys.has(old.currentKey) ? old.currentKey : session.order[session.cursor];
    session.filter = old.filter === "known" ? "known" : "missed";
    if (Array.isArray(old.history)) {
      session.history = old.history.filter(item => item && keys.has(item.currentKey) && Number.isInteger(item.cursor) && item.cursor >= 0 && item.cursor < session.order.length).slice(-100).map(item => ({
        cursor: item.cursor,
        currentKey: item.currentKey
      }));
    }
    return session;
  });
  return fresh;
}

const state = loadState();
let expandedPart = state.activePart;
function currentSession() { return state.sessions[state.activePart]; }
function countKnown(part) { return part.filter(word => state.statuses[wordKey(word)] === "known").length; }
function groupLabel(filter) { return filter === "known" ? "Đã thuộc" : "Chưa thuộc"; }
function filteredOrder(session = currentSession()) {
  return session.order.filter(key => session.filter === "known"
    ? state.statuses[key] === "known"
    : state.statuses[key] !== "known");
}

// Giữ thẻ hiện tại nếu còn trong nhóm; nhóm trống không có thẻ để đánh giá.
function normalizeSession(session) {
  const order = filteredOrder(session);
  if (!order.includes(session.currentKey)) session.currentKey = order[0] || null;
  session.cursor = session.currentKey ? session.order.indexOf(session.currentKey) : 0;
  session.history = session.history.filter(item => order.includes(item.currentKey));
  return order;
}
state.sessions.forEach(normalizeSession);

function selectGroup(partIndex, filter) {
  state.activePart = partIndex;
  expandedPart = partIndex;
  const session = currentSession();
  if (session.filter !== filter) {
    session.filter = filter;
    session.history = [];
  }
  render();
  saveState();
  $("feedback").textContent = `Phần ${partIndex + 1} · ${groupLabel(filter)}: ${filteredOrder().length} từ để ôn tập.`;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  updateStorageMessage();
}

function updateStorageMessage() {
  $("storage-status").textContent = storageAvailable
    ? "Tiến trình lưu trên trình duyệt này"
    : "Không thể lưu tiến trình. Hãy cho phép lưu trữ trên trình duyệt.";
  document.body.classList.toggle("storage-unavailable", !storageAvailable);
}

// Tạo nút chọn phần từ dữ liệu, không cần sửa HTML khi thêm từ.
parts.forEach((part, index) => {
  const section = document.createElement("div");
  section.className = "part-section";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "part-button";
  button.setAttribute("aria-controls", `part-groups-${index}`);
  button.innerHTML = `<span class="part-number">${String(index + 1).padStart(2, "0")}</span><span class="part-copy"><span class="part-title">Phần ${index + 1}</span><span class="part-detail"></span></span><span class="part-indicator" aria-hidden="true">›</span>`;
  button.addEventListener("click", () => {
    if (state.activePart !== index) {
      selectGroup(index, state.sessions[index].filter);
    } else {
      expandedPart = expandedPart === index ? null : index;
      renderSidebar();
    }
  });
  section.appendChild(button);
  const groups = document.createElement("div");
  groups.id = `part-groups-${index}`;
  groups.className = "part-groups";
  ["missed", "known"].forEach(filter => {
    const group = document.createElement("button");
    group.type = "button";
    group.className = "part-group";
    group.dataset.filter = filter;
    group.innerHTML = `<span>${groupLabel(filter)}</span><span class="group-count"></span>`;
    group.addEventListener("click", () => selectGroup(index, filter));
    groups.appendChild(group);
  });
  section.appendChild(groups);
  $("part-list").appendChild(section);
});

function setFlipped(value) {
  const word = wordsByKey.get(currentSession().currentKey);
  if (!word) value = false;
  const card = $("flashcard");
  if (value !== isFlipped) {
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && selection.containsNode(card, true)) selection.removeAllRanges();
  }
  isFlipped = value;
  card.classList.toggle("is-flipped", value);
  card.setAttribute("aria-pressed", String(value));
  $("card-front").setAttribute("aria-hidden", String(value));
  $("card-back").setAttribute("aria-hidden", String(!value));
  if (!word) return;
  card.setAttribute("aria-label", value
    ? `Hán-Việt: ${word.hanViet || "Chưa bổ sung"}. ${word.kanjiMeaning || ""}. ${word.hiragana}. ${word.meaning}. Lật thẻ để xem lại Kanji.`
    : `${word.kanji}. Lật thẻ để xem Hán-Việt, nghĩa từng chữ Kanji, Hiragana và nghĩa của từ.`);
  $("flip-hint").textContent = value
    ? "↻ Chạm vào thẻ hoặc nhấn Space để quay lại Kanji"
    : "↻ Chạm vào thẻ hoặc nhấn Space để xem đáp án";
}

function render() {
  const session = currentSession();
  const part = parts[state.activePart];
  const order = normalizeSession(session);
  const word = wordsByKey.get(session.currentKey);
  const empty = order.length === 0;
  $("study-cards").hidden = empty;
  $("empty-group").hidden = !empty;
  $("empty-title").textContent = session.filter === "known" ? "Chưa có từ đã thuộc" : "Bạn đã thuộc hết phần này!";
  $("empty-description").textContent = session.filter === "known"
    ? "Ôn nhóm Chưa thuộc và đánh dấu Đã thuộc để thêm từ vào đây."
    : "Chuyển sang Đã thuộc để ôn lại."
      + (state.activePart + 1 < parts.length ? " Chọn phần tiếp theo để học thêm." : "");
  $("switch-group").textContent = session.filter === "known" ? "Ôn từ chưa thuộc →" : "Ôn từ đã thuộc →";
  $("shuffle").disabled = order.length <= 1;
  $("known").disabled = empty;
  $("not-known").disabled = empty;
  // Tắt hiệu ứng khi đổi từ, tránh hiện đáp án trong lúc mặt sau đang xoay.
  $("flashcard").classList.add("no-animation");
  setFlipped(false);
  if (word) {
    $("kanji").textContent = word.kanji;
    $("kanji").classList.toggle("long-word", [...word.kanji].length >= 4);
    $("hiragana").textContent = word.hiragana;
    $("han-viet").textContent = word.hanViet || "Chưa bổ sung Hán-Việt";
    $("kanji-meaning").textContent = word.kanjiMeaning || "Chưa bổ sung nghĩa từng chữ Kanji.";
    $("meaning").textContent = word.meaning;
  }
  void $("flashcard").offsetWidth; // Yêu cầu trình duyệt áp dụng trạng thái mặt trước.
  $("flashcard").classList.remove("no-animation");

  const known = countKnown(part);
  const percent = Math.round(known / part.length * 100);
  $("counter").textContent = `${empty ? 0 : order.indexOf(session.currentKey) + 1} / ${order.length}`;
  $("known-count").textContent = `${known} / ${part.length} từ đã thuộc`;
  $("missed-count").textContent = part.length - known;
  $("review-known-count").textContent = known;
  ["missed", "known"].forEach(filter => {
    const button = $("review-" + filter);
    button.classList.toggle("active", session.filter === filter);
    button.setAttribute("aria-pressed", String(session.filter === filter));
  });
  $("progress-percent").textContent = `${percent}%`;
  $("part-progress").max = part.length;
  $("part-progress").value = known;
  $("part-label").textContent = `PHẦN ${String(state.activePart + 1).padStart(2, "0")}`;
  const start = state.activePart * WORDS_PER_PART + 1;
  $("part-range").textContent = `Từ ${String(start).padStart(2, "0")}–${start + part.length - 1}`;
  const status = state.statuses[session.currentKey];
  $("word-status").dataset.status = status || "new";
  $("word-status").textContent = status === "known" ? "✓ Đã thuộc" : status === "missed" ? "↺ Chưa thuộc" : "Từ mới · Chưa thuộc";
  $("known").setAttribute("aria-pressed", String(status === "known"));
  $("not-known").setAttribute("aria-pressed", String(status === "missed"));
  $("previous").disabled = order.length <= 1;
  $("next").disabled = order.length <= 1;

  const totalKnown = countKnown(vocabulary);
  $("unit-known").textContent = totalKnown;
  $("unit-total").textContent = ` / ${vocabulary.length} từ đã thuộc`;
  $("course-description").textContent = `${vocabulary.length} từ · ${parts.length} phần học`;
  $("unit-progress").max = vocabulary.length;
  $("unit-progress").value = totalKnown;
  renderSidebar();
  updateStorageMessage();
}

function renderSidebar() {
  const session = currentSession();
  [...$("part-list").children].forEach((section, index) => {
    const active = index === state.activePart;
    const button = section.querySelector(".part-button");
    section.classList.toggle("active", active);
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "true" : "false");
    const expanded = index === expandedPart;
    button.setAttribute("aria-expanded", String(expanded));
    section.querySelector(".part-groups").hidden = !expanded;
    button.querySelector(".part-detail").textContent = `${parts[index].length} từ vựng`;
    const partKnown = countKnown(parts[index]);
    section.querySelectorAll(".part-group").forEach(group => {
      const selected = active && group.dataset.filter === session.filter;
      const count = group.dataset.filter === "known" ? partKnown : parts[index].length - partKnown;
      group.classList.toggle("active", selected);
      group.setAttribute("aria-pressed", String(selected));
      group.setAttribute("aria-label", `Phần ${index + 1} · ${groupLabel(group.dataset.filter)}: ${count} từ`);
      group.querySelector(".group-count").textContent = count;
    });
  });
}

function snapshot(session) {
  return { cursor: session.cursor, currentKey: session.currentKey };
}

// Chỉ chuyển giữa các từ thuộc nhóm đang chọn.
function nextWord() {
  const session = currentSession();
  const order = filteredOrder(session);
  if (order.length <= 1) return;
  session.history.push(snapshot(session));
  if (session.history.length > 100) session.history.shift();
  session.currentKey = order[(order.indexOf(session.currentKey) + 1) % order.length];
  render();
  saveState();
  $("feedback").textContent = `Đã chuyển sang từ tiếp theo trong nhóm ${groupLabel(session.filter)}.`;
}

function previousWord() {
  const session = currentSession();
  const order = filteredOrder(session);
  if (order.length <= 1) return;
  if (session.history.length) {
    Object.assign(session, session.history.pop());
  } else {
    session.currentKey = order[(order.indexOf(session.currentKey) - 1 + order.length) % order.length];
  }
  render();
  saveState();
  $("feedback").textContent = "Đã quay lại thẻ trước. Kết quả đánh dấu được giữ nguyên.";
}

function rateWord(status) {
  const session = currentSession();
  const word = wordsByKey.get(session.currentKey);
  if (!word) return;
  const order = filteredOrder(session);
  const currentIndex = order.indexOf(session.currentKey);
  const oldKey = session.currentKey;
  state.statuses[oldKey] = status;
  const remaining = filteredOrder(session);
  // Tìm thẻ liền sau trong nhóm cũ, kể cả khi thẻ vừa đánh giá đã chuyển nhóm.
  session.currentKey = order.slice(currentIndex + 1).concat(order.slice(0, currentIndex + 1))
    .find(key => remaining.includes(key)) || null;
  if (remaining.includes(oldKey)) session.history.push({ cursor: session.order.indexOf(oldKey), currentKey: oldKey });
  session.history = session.history.slice(-100);
  render();
  saveState();
  $("feedback").textContent = `“${word.kanji}” ${status === "known" ? "đã thuộc" : "chưa thuộc"}. `
    + (remaining.length ? `Tiếp tục ôn nhóm ${groupLabel(session.filter)}.` : `Nhóm ${groupLabel(session.filter)} hiện không còn từ nào.`);
}

// Fisher–Yates chỉ xáo trộn nhóm đang ôn, giữ nguyên thứ tự nhóm còn lại.
function shuffleWords() {
  const session = currentSession();
  const order = filteredOrder(session);
  if (order.length <= 1) return;
  const keys = new Set(order);
  for (let index = order.length - 1; index > 0; index--) {
    const random = Math.floor(Math.random() * (index + 1));
    [order[index], order[random]] = [order[random], order[index]];
  }
  let cursor = 0;
  session.order = session.order.map(key => keys.has(key) ? order[cursor++] : key);
  session.currentKey = order[0];
  session.history = [];
  render();
  saveState();
  $("feedback").textContent = `Đã xáo trộn nhóm ${groupLabel(session.filter)} của phần đang học.`;
}

function resetPart() {
  // Chỉ xóa dữ liệu của phần đang chọn, không dùng localStorage.clear().
  if (!window.confirm(`Học lại phần ${state.activePart + 1} từ đầu? Kết quả của phần này sẽ được đặt lại; các phần khác được giữ nguyên.`)) return;
  parts[state.activePart].forEach(word => delete state.statuses[wordKey(word)]);
  state.sessions[state.activePart] = createSession(parts[state.activePart]);
  render();
  saveState();
  $("feedback").textContent = "Bắt đầu lại phần này từ thẻ đầu tiên. Chúc bạn học vui!";
}

const flashcard = $("flashcard");
let selectionAtPress = null;
flashcard.addEventListener("pointerdown", () => {
  const selection = window.getSelection();
  selectionAtPress = selection && !selection.isCollapsed ? selection.getRangeAt(0) : null;
});
flashcard.addEventListener("click", event => {
  const selection = window.getSelection();
  // Nếu thao tác vừa tạo vùng chọn trên thẻ, giữ nguyên mặt đang đọc.
  if (event.detail > 0 && selection && !selection.isCollapsed &&
      selection.getRangeAt(0) !== selectionAtPress && selection.containsNode(flashcard, true)) return;
  setFlipped(!isFlipped);
});
$("previous").addEventListener("click", previousWord);
$("next").addEventListener("click", () => nextWord());
$("shuffle").addEventListener("click", shuffleWords);
$("known").addEventListener("click", () => rateWord("known"));
$("not-known").addEventListener("click", () => rateWord("missed"));
$("reset").addEventListener("click", resetPart);
$("review-missed").addEventListener("click", () => selectGroup(state.activePart, "missed"));
$("review-known").addEventListener("click", () => selectGroup(state.activePart, "known"));
$("switch-group").addEventListener("click", () => selectGroup(state.activePart, currentSession().filter === "known" ? "missed" : "known"));

document.addEventListener("keydown", event => {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  // Không cản nhập liệu nếu sau này bổ sung ô tìm kiếm hay form.
  if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable='true']")) return;
  if (event.code === "Space" || event.key === " " || (event.key === "Enter" && event.target === flashcard)) {
    // Để Space kích hoạt nút đang được focus.
    if (event.target instanceof Element && event.target.closest("button")) return;
    event.preventDefault();
    setFlipped(!isFlipped);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault(); previousWord();
  } else if (event.key === "ArrowRight") {
    event.preventDefault(); nextWord();
  }
});

render();
$("feedback").textContent = `Phần ${state.activePart + 1} · ${groupLabel(currentSession().filter)}: ${filteredOrder().length} từ để ôn tập.`;
if (recoveredStorage) $("feedback").textContent = "Dữ liệu lưu trước đó bị hỏng. Website đã khởi tạo lại tiến trình để bạn tiếp tục học.";
