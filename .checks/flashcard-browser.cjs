const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const net = require('node:net');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'flashcard/script.js'), 'utf8');
const actual = vm.runInNewContext(source.split('const WORDS_PER_PART')[0] + '\nvocabulary');
const sourceLines = fs.readFileSync(path.join(root, 'kanji.txt'), 'utf8').trim().split(/\r?\n/).filter(line => line.trim());
assert.equal(new Set(actual.map(word => word.id || word.kanji + '|' + word.hiragana)).size, actual.length, 'Flashcards have unique keys');
assert.ok(actual.every(word => word.hanViet && word.kanjiMeaning && /^\p{Script=Hiragana}+$/u.test(word.hiragana)), 'Every card has Han-Viet, per-character meanings and a Hiragana reading');
const completedReadings = { 表す: 'あらわす', 岩: 'いわ' };
sourceLines.forEach((line, index) => {
  const word = actual[index];
  const [term, second, third] = line.split('\t');
  const vietnamese = text => text.trim().toLocaleLowerCase('vi');
  if (third) {
    assert.equal(word.kanji, term);
    assert.equal(word.hiragana, second);
    assert.equal(vietnamese(word.meaning), vietnamese(third));
  } else if (/^\p{Script=Hiragana}+$/u.test(term)) {
    const [kanji, meaning] = second.split(' – ');
    assert.equal(word.kanji, kanji);
    assert.equal(word.hiragana, term);
    assert.equal(vietnamese(word.meaning), vietnamese(meaning));
  } else {
    const [, kanji, reading, meaning] = line.match(/^([^（\t:=–]+)(?:（([^）]+)）)?[\t:=–]\s*(.+)$/u);
    assert.equal(word.kanji, kanji);
    assert.equal(word.hiragana, reading || completedReadings[kanji]);
    assert.equal(vietnamese(word.meaning), vietnamese(meaning));
  }
});
const seen = new Set(actual.slice(0, sourceLines.length).map(word => word.kanji + '|' + word.hiragana));
let nextIndex = sourceLines.length;
for (const number of [2, 3, 4]) {
  const lines = fs.readFileSync(path.join(root, `kanji${number}.txt`), 'utf8').split(/\r?\n/).filter(line => line.trim());
  for (const line of lines) {
    const parsed = line.trim().match(/^(.+?)（([^）)]+)[）)]\s*[:=–]?\s*(.+)$/u)
      || line.trim().match(/^(\S+)\s+(\p{Script=Hiragana}+)\s+(.+)$/u);
    assert.ok(parsed, 'Parse vocabulary line: ' + line);
    const [, kanji, hiragana, meaning] = parsed;
    const key = kanji + '|' + hiragana;
    const repeated = seen.has(key);
    if (repeated && number !== 4) continue;
    seen.add(key);
    const word = actual[nextIndex++];
    assert.equal(word.kanji, kanji);
    assert.equal(word.hiragana, hiragana);
    if (repeated) assert.equal(word.id, key + '|kanji4', 'Repeated card has its own ID');
    const normalizeMeaning = text => text.trim().replace(/^[.]{3}Lần$/u, 'Gấp ... lần').replace(/[\\,]$/u, '').toLocaleLowerCase('vi');
    assert.equal(normalizeMeaning(word.meaning), normalizeMeaning(meaning));
  }
}
assert.equal(actual.length, nextIndex, 'All unique entries and intentional repeats in kanji4.txt have flashcards');
actual.forEach(word => [...word.kanji].filter(c => /\p{Script=Han}/u.test(c)).forEach(c => assert.ok(word.kanjiMeaning.includes(c + ' ('), 'Every Kanji explained: ' + c)));

const profile = path.join(__dirname, 'chrome-profile-' + Date.now());
fs.mkdirSync(profile, { recursive: true });
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-port=0', '--remote-allow-origins=*', `--user-data-dir=${profile}`, 'about:blank'
], { windowsHide: true, stdio: 'ignore' });
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
let socket;
let failures = [];
let checks = 0;
const keepAlive = setInterval(() => {}, 1000);
async function main() {
  const portFile = path.join(profile, 'DevToolsActivePort');
  let port;
  for (let i = 0; i < 60; i++) {
    if (fs.existsSync(portFile)) { port = Number(fs.readFileSync(portFile, 'utf8').split('\n')[0]); break; }
    await delay(150);
  }
  assert.ok(port, 'Chrome started');
  console.log('Chrome started on port ' + port);
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  console.log('Connecting to browser');
  const url = new URL(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  socket = net.createConnection({ host: url.hostname, port: Number(url.port) });
  let incoming = Buffer.alloc(0);
  let messageHandler;
  let handshakeDone = false;
  await new Promise((resolve, reject) => {
    socket.on('error', reject);
    socket.on('connect', () => socket.write(`GET ${url.pathname} HTTP/1.1\r\nHost: ${url.host}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ${crypto.randomBytes(16).toString('base64')}\r\nSec-WebSocket-Version: 13\r\n\r\n`));
    socket.on('data', chunk => {
      incoming = Buffer.concat([incoming, chunk]);
      if (!handshakeDone) {
        const end = incoming.indexOf('\r\n\r\n');
        if (end < 0) return;
        assert.ok(/^HTTP\/1.1 101 /.test(incoming.subarray(0, end).toString()), incoming.subarray(0, end).toString());
        incoming = incoming.subarray(end + 4);
        handshakeDone = true;
        resolve();
      }
      while (incoming.length >= 2) {
        const opcode = incoming[0] & 15;
        let size = incoming[1] & 127;
        let start = 2;
        if (size === 126) { if (incoming.length < 4) return; size = incoming.readUInt16BE(2); start = 4; }
        if (size === 127) { if (incoming.length < 10) return; size = Number(incoming.readBigUInt64BE(2)); start = 10; }
        if (incoming.length < start + size) return;
        const payload = incoming.subarray(start, start + size);
        incoming = incoming.subarray(start + size);
        if (opcode === 1) messageHandler?.(JSON.parse(payload.toString()));
      }
    });
  });
  console.log('Browser connection ready');
  let nextId = 0;
  const pending = new Map();
  messageHandler = message => {
    if (message.method === 'Runtime.exceptionThrown') failures.push(message.params.exceptionDetails.text);
    if (pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      message.error ? reject(new Error(JSON.stringify(message.error))) : resolve(message.result);
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    const payload = Buffer.from(JSON.stringify({ id, method, params }));
    const mask = crypto.randomBytes(4);
    const header = Buffer.alloc(payload.length < 126 ? 2 : 4);
    header[0] = 129;
    if (payload.length < 126) header[1] = 128 | payload.length;
    else { header[1] = 254; header.writeUInt16BE(payload.length, 2); }
    const masked = Buffer.from(payload);
    for (let i = 0; i < masked.length; i++) masked[i] ^= mask[i % 4];
    socket.write(Buffer.concat([header, mask, masked]));
    const timeout = setTimeout(() => { if (pending.has(id)) { pending.delete(id); reject(new Error('Timed out: ' + method)); } }, 10000);
    timeout.unref();
  });
  const evaluate = async expression => {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  const check = async (expression, label) => {
    assert.equal(await evaluate(expression), true, label);
    checks++;
    console.log('PASS ' + label);
  };
  const reload = async () => {
    await send('Page.reload');
    await delay(200);
    for (let i = 0; i < 30; i++) {
      if (await evaluate('document.readyState === "complete" && typeof state !== "undefined"')) return;
      await delay(100);
    }
    throw new Error('Page did not reload');
  };
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.navigate', { url: 'file:///' + path.join(root, 'index.html').replaceAll('\\', '/') + '?mode=study#unit' });
  await delay(300);
  await check('location.pathname.endsWith("/flashcard/index.html") && typeof state !== "undefined"', 'Root index redirects to working flashcard page');
  await check('new URLSearchParams(location.search).get("v") === "kanji-158-v1" && new URLSearchParams(location.search).get("mode") === "study" && location.hash === "#unit"', 'Redirect uses the current deck URL and preserves the original query and fragment');
  await check('[...document.scripts].some(script => script.src.endsWith("/script.js?v=kanji-158-v1")) && [...document.styleSheets].some(sheet => sheet.href?.endsWith("/style.css?v=kanji-158-v1"))', 'The deck script and stylesheet use versioned URLs');
  await evaluate('localStorage.clear(); localStorage.setItem("kotoba-unit01-v1", JSON.stringify({ version: 1, activePart: 0, statuses: { "身長|しんちょう": "known" }, sessions: [] }))');
  await reload();
  await check('vocabulary.length === 158 && parts.map(part => part.length).join(",") === "40,40,38,40" && $("course-description").textContent === "158 từ · 4 phần học" && $("unit-progress").max === 158', '158 flashcards in four parts');
  await check('countKnown(vocabulary) === 0 && filteredOrder().length === 40', 'Old deck progress does not carry over to shared words');
  await check('$("kanji").textContent === "包みます" && $("counter").textContent === "1 / 40" && !isFlipped', 'First card has Kanji only');
  await check('[...$("part-list").children].every((section, index) => section.querySelector(".part-groups").hidden === (index !== 0) && section.querySelector(".part-button").getAttribute("aria-expanded") === String(index === 0))', 'Only selected part initially expands its sidebar groups');
  await evaluate('$("flashcard").click(); $("part-list").children[0].querySelector(".part-button").click()');
  await check('$("part-list").children[0].querySelector(".part-groups").hidden && isFlipped && $("kanji").textContent === "包みます"', 'Clicking selected part collapses menu while preserving visible card');
  await evaluate('$("part-list").children[0].querySelector(".part-button").click()');
  await check('!$("part-list").children[0].querySelector(".part-groups").hidden && isFlipped', 'Clicking collapsed part reopens both groups');
  await evaluate('$("part-list").children[0].querySelector(".part-group[data-filter=known]").click()');
  await check('currentSession().filter === "known" && $("study-cards").hidden && !$("part-list").children[0].querySelector(".part-groups").hidden', 'Expanded sidebar group selects matching vocabulary');
  await evaluate('$("part-list").children[0].querySelector(".part-group[data-filter=missed]").click()');
  await evaluate('$("flashcard").click()');
  await check('isFlipped && $("han-viet").textContent === "BAO" && $("kanji-meaning").textContent === "包 (bao): gói, bọc" && $("hiragana").textContent === "つつみます" && $("meaning").textContent === "Gói, bọc" && $("card-back").getAttribute("aria-hidden") === "false" && $("flashcard").getAttribute("aria-label").includes("BAO")', 'Click reveals Han-Viet, each Kanji meaning, Hiragana and whole-word meaning');
  await evaluate('document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", code: "ArrowRight", bubbles: true }))');
  await check('$("kanji").textContent === "得意" && !isFlipped', 'Right arrow advances and resets front face');
  await evaluate('document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true })); document.dispatchEvent(new KeyboardEvent("keydown", { key: " ", code: "Space", bubbles: true }))');
  await check('$("kanji").textContent === "包みます" && isFlipped', 'Left arrow returns and Space flips');
  await check('document.querySelectorAll(".part-group").length === 8 && $("missed-count").textContent === "40" && $("review-known-count").textContent === "0"', 'All four parts have separate unknown and known groups with counts');
  await evaluate('$("review-known").click()');
  await check('$("study-cards").hidden && !$("empty-group").hidden && $("known").disabled && $("not-known").disabled && currentSession().currentKey === null', 'Empty known group hides cards and disables ratings');
  await evaluate('document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" })); document.dispatchEvent(new KeyboardEvent("keydown", { key: " ", code: "Space" })); $("known").click()');
  await check('countKnown(vocabulary) === 0 && !isFlipped && currentSession().currentKey === null', 'Empty group safely ignores navigation, flip and rating');
  await evaluate('$("switch-group").click(); $("known").click()');
  await check('$("kanji").textContent === "得意" && $("counter").textContent === "1 / 39" && $("known-count").textContent === "1 / 40 từ đã thuộc" && $("missed-count").textContent === "39" && $("review-known-count").textContent === "1"', 'Known rating moves word out of unknown group and updates all counts');
  await check('document.querySelector(".part-group[data-filter=known] .group-count").textContent === "1" && document.querySelector(".part-group[data-filter=missed] .group-count").textContent === "39"', 'Sidebar counts update immediately');
  await evaluate('$("not-known").click(); $("previous").click()');
  await check('$("kanji").textContent === "得意" && $("word-status").textContent.includes("Chưa thuộc") && filteredOrder().length === 39', 'Unknown rating stays in group and Previous returns to rated card');
  await evaluate('$("known").click(); $("review-known").click()');
  await check('filteredOrder().length === 2 && $("kanji").textContent === "包みます" && $("counter").textContent === "1 / 2"', 'Known group contains only known cards');
  await check('Array.from({ length: 6 }, () => { $("next").click(); return state.statuses[currentSession().currentKey] === "known" && !isFlipped; }).every(Boolean)', 'Navigation wraps within selected known group');
  await evaluate('$("not-known").click()');
  await check('filteredOrder().length === 1 && $("kanji").textContent === "得意" && $("counter").textContent === "1 / 1" && $("previous").disabled && $("next").disabled', 'Forgotten word moves to unknown and single-card group is navigable safely');
  await evaluate('$("not-known").click()');
  await check('filteredOrder().length === 0 && $("study-cards").hidden && countKnown(vocabulary) === 0', 'Moving last known card produces empty state');
  await evaluate('$("switch-group").click()');
  await check('filteredOrder().length === 40 && state.statuses[wordKey(vocabulary[0])] === "missed" && state.statuses[wordKey(vocabulary[1])] === "missed"', 'Forgotten words return to unknown group');
  await evaluate('$("known").click(); $("known").click(); $("review-known").click()');
  const otherOrder = await evaluate('JSON.stringify(currentSession().order.filter(key => state.statuses[key] !== "known"))');
  await evaluate('$("shuffle").click()');
  assert.equal(await evaluate('JSON.stringify(currentSession().order.filter(key => state.statuses[key] !== "known"))'), otherOrder, 'Shuffling known preserves unknown order');
  await check('new Set(currentSession().order).size === 40 && filteredOrder().length === 2 && $("counter").textContent === "1 / 2" && countKnown(vocabulary) === 2', 'Shuffle preserves all unique words and progress');
  const shuffleState = await evaluate('JSON.stringify(state)');
  await reload();
  assert.equal(await evaluate('JSON.stringify(state)'), shuffleState, 'Group, card, history and shuffled order survive refresh'); checks++;
  await evaluate('window.confirm = () => false; $("reset").click()');
  await check('countKnown(vocabulary) === 2', 'Cancelling reset keeps progress');
  await evaluate('window.confirm = () => true; $("reset").click()');
  await check('$("kanji").textContent === "包みます" && currentSession().filter === "missed" && countKnown(parts[0]) === 0', 'Reset clears progress and starts at the first card');
  await evaluate('for (let i = 0; i < 40; i++) $("known").click()');
  await check('countKnown(parts[0]) === 40 && filteredOrder().length === 0 && $("study-cards").hidden && $("empty-title").textContent.includes("thuộc hết")', 'Completing unknown group shows completion with no stale card');
  await reload();
  await check('currentSession().filter === "missed" && currentSession().currentKey === null && $("study-cards").hidden && countKnown(parts[0]) === 40', 'Empty completed group survives refresh');
  await evaluate('$("switch-group").click()');
  await check('filteredOrder().length === 40 && !$("study-cards").hidden && $("counter").textContent === "1 / 40"', 'Completed part can be reviewed in known group');
  await evaluate('const legacy = { version: 1, activePart: 0, statuses: { [wordKey(vocabulary[0])]: "known", [wordKey(vocabulary[1])]: "missed" }, sessions: [ { order: parts[0].map(wordKey).reverse(), cursor: 0, currentKey: wordKey(parts[0][0]), history: [], normalSinceReview: 2, lastReviewKey: null } ] }; localStorage.setItem(STORAGE_KEY, JSON.stringify(legacy))');
  await reload();
  await check('countKnown(parts[0]) === 1 && currentSession().filter === "missed" && filteredOrder().length === 39 && currentSession().order[0] === wordKey(vocabulary[39]) && currentSession().currentKey !== wordKey(vocabulary[0])', 'Old saved progress and shuffle migrate into groups without losing results');
  await evaluate('$("part-list").children[3].querySelector(".part-button").click()');
  await check('state.activePart === 3 && $("part-range").textContent === "Từ 119–158" && $("kanji").textContent === "転びます" && filteredOrder().length === 40 && countKnown(vocabulary) === 1', 'Part four contains all 40 cards from kanji4.txt in source order');
  await evaluate('$("known").click()');
  await reload();
  await check('state.activePart === 3 && countKnown(parts[3]) === 1 && countKnown(parts[0]) === 1 && filteredOrder().length === 39', 'New part progress and selected part survive refresh');
  await evaluate('window.confirm = () => true; $("reset").click(); $("part-list").children[0].querySelector(".part-button").click()');
  await check('countKnown(parts[3]) === 0 && countKnown(parts[0]) === 1', 'Resetting a new part preserves old part progress');
  await evaluate('const priorParts = [parts[0], parts[1], parts[2].concat(parts[3][0], parts[3][2]), parts[3].filter(word => !word.id && !["転びます", "技術"].includes(word.kanji))]; localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, activePart: 3, statuses: { "包みます|つつみます": "known", "情報|じょうほう": "known", "転びます|ころびます": "known" }, sessions: priorParts.map(createSession) }));');
  await reload();
  await check('state.activePart === 3 && countKnown(parts[3]) === 1 && countKnown(parts[0]) === 2 && filteredOrder().includes("情報|じょうほう|kanji4") && filteredOrder().length === 39 && currentSession().order.join(",") === parts[3].map(wordKey).join(",")', 'Existing 153-card progress migrates, preserving source order and starting the repeated card fresh');
  await evaluate('currentSession().currentKey = "情報|じょうほう|kanji4"; render(); $("known").click()');
  await check('state.statuses["情報|じょうほう|kanji4"] === "known" && state.statuses["情報|じょうほう"] === "known" && countKnown(parts[3]) === 2 && countKnown(parts[0]) === 2', 'Intentional repeat has independent progress and counts');
  await evaluate('window.confirm = () => true; $("reset").click(); $("part-list").children[0].querySelector(".part-button").click()');
  await check('countKnown(parts[3]) === 0 && state.statuses["情報|じょうほう"] === "known" && countKnown(parts[0]) === 2', 'Resetting part four preserves progress on its original cards');
  await evaluate('window.confirm = () => true; $("reset").click()');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1050, deviceScaleFactor: 1, mobile: false });
  await delay(200);
  await check('document.documentElement.scrollWidth <= innerWidth', 'Desktop has no horizontal overflow');
  let screenshot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(path.join(__dirname, 'desktop.png'), Buffer.from(screenshot.data, 'base64'));
  const mouse = (type, x, y, buttons = 0) => send('Input.dispatchMouseEvent', {
    type, x, y, buttons, button: 'left',
    clickCount: type === 'mouseMoved' ? 0 : 1
  });
  const selectCardText = async id => {
    const { left, right, y } = await evaluate(`(() => {
      const range = document.createRange();
      range.selectNodeContents($(${JSON.stringify(id)}));
      const rect = range.getBoundingClientRect();
      return { left: rect.left + 1, right: rect.right - 1, y: rect.top + rect.height / 2 };
    })()`);
    await mouse('mousePressed', left, y, 1);
    await mouse('mouseMoved', right, y, 1);
    await mouse('mouseReleased', right, y);
  };
  await selectCardText('kanji');
  await check('getSelection().toString() === $("kanji").textContent && !isFlipped', 'Dragging selects the front text without flipping');
  const { x, y } = await evaluate('(() => { const rect = $("flashcard").getBoundingClientRect(); return { x: rect.left + 20, y: rect.top + 20 }; })()');
  await mouse('mousePressed', x, y, 1);
  await mouse('mouseReleased', x, y);
  await delay(650);
  await check('isFlipped', 'Clicking the card still flips after selecting text');
  await selectCardText('hiragana');
  await check('getSelection().toString() === $("hiragana").textContent && isFlipped', 'Dragging selects the back text without flipping');
  await evaluate('document.addEventListener("copy", event => { window.copiedCardText = getSelection().toString(); event.preventDefault(); }, { once: true });');
  await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'c', code: 'KeyC', modifiers: 2, windowsVirtualKeyCode: 67 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'c', code: 'KeyC', modifiers: 2, windowsVirtualKeyCode: 67 });
  await check('window.copiedCardText === $("hiragana").textContent && isFlipped', 'Ctrl+C receives the selected text and keeps the answer visible');
  await evaluate('$("flashcard").focus()');
  await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await check('!isFlipped && getSelection().isCollapsed', 'Enter flips the focused card and clears the hidden selection');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await delay(200);
  await check('document.documentElement.scrollWidth <= innerWidth && $("flashcard").getBoundingClientRect().width <= innerWidth', '390px mobile has no horizontal overflow');
  await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  await evaluate('$("flashcard").scrollIntoView({ block: "center" })');
  const tapPoint = await evaluate('(() => { const rect = $("kanji").getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()');
  await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [tapPoint] });
  await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await delay(700);
  await check('isFlipped && $("han-viet").textContent === "BAO" && $("han-viet").getBoundingClientRect().top >= $("flashcard").getBoundingClientRect().top && $("meaning").getBoundingClientRect().bottom <= $("flashcard").getBoundingClientRect().bottom', 'Tapping flips the mobile card and the full answer fits');
  screenshot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  fs.writeFileSync(path.join(__dirname, 'mobile.png'), Buffer.from(screenshot.data, 'base64'));
  await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 740, deviceScaleFactor: 1, mobile: true });
  await evaluate('state.activePart = 0; currentSession().currentKey = wordKey(vocabulary[10]); render()');
  await check('document.documentElement.scrollWidth <= innerWidth && $("kanji").getBoundingClientRect().width < $("flashcard").getBoundingClientRect().width', 'Long Kanji fits at 320px');
  await check('vocabulary.every(word => { const partIndex = parts.findIndex(part => part.includes(word)); state.activePart = partIndex; currentSession().currentKey = wordKey(word); render(); setFlipped(true); const card = $("flashcard").getBoundingClientRect(); return $("han-viet").getBoundingClientRect().top >= card.top && $("meaning").getBoundingClientRect().bottom <= card.bottom && $("card-back").scrollHeight <= $("card-back").clientHeight; })', 'All 158 full answers fit at 320px');
  await check('$("study-title").textContent === "Mỗi ngày, một chút tiếng Nhật." && $("study-title").textContent === $("study-title").textContent.normalize("NFC") && !getComputedStyle($("study-title")).fontFamily.includes("Georgia") && getComputedStyle($("study-title")).letterSpacing === "normal"', 'Vietnamese title uses correct Unicode and system font without negative spacing');
  for (const [width, height] of [[320,568], [360,640], [375,667], [390,844], [430,932], [600,800], [768,1024], [820,1180], [980,700], [981,700], [1024,768], [1280,720], [1440,900], [1920,1080], [2560,1440], [844,390]]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
    await evaluate('state.activePart = 0; currentSession().currentKey = wordKey(vocabulary[10]); render(); setFlipped(true)');
    await delay(50);
    await check('document.documentElement.scrollWidth <= innerWidth && $("study-title").scrollWidth <= $("study-title").clientWidth && $("card-back").scrollHeight <= $("card-back").clientHeight && $("kanji").scrollWidth <= $("kanji").clientWidth && $("flashcard").getBoundingClientRect().width <= innerWidth && $("known").getBoundingClientRect().height >= 44 && $("not-known").getBoundingClientRect().right <= $("known").getBoundingClientRect().left && (innerWidth <= 980 || document.querySelector(".main").getBoundingClientRect().left >= document.querySelector(".sidebar").getBoundingClientRect().right)', `Responsive layout fits ${width}x${height}, including long answers and touch controls`);
    if (width === 768) {
      await delay(600);
      const tabletImage = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
      fs.writeFileSync(path.join(__dirname, 'tablet.png'), Buffer.from(tabletImage.data, 'base64'));
    }
  }
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await check('getComputedStyle(document.querySelector(".card-inner")).transitionDuration === "0s"', 'Reduced motion preference disables flip animation');
  await evaluate('localStorage.setItem(STORAGE_KEY, "broken json")');
  await reload();
  await check('recoveredStorage && $("kanji").textContent === "包みます"', 'Corrupted storage recovers without crash');
  await evaluate('Storage.prototype.setItem = () => { throw new DOMException("Blocked", "SecurityError"); }; $("known").click()');
  await check('!storageAvailable && document.body.classList.contains("storage-unavailable") && $("kanji").textContent === "得意"', 'Blocked storage shows notice and learning continues');
  assert.deepEqual(failures, [], 'No browser exceptions');
  console.log(`Verified ${checks} browser checks plus vocabulary integrity.`);
  await send('Browser.close');
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => {
  clearInterval(keepAlive);
  socket?.destroy();
  chrome.kill();
});
