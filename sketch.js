// ============================================================
// 《奧運探索島 Olympic Adventure》p5.js 整合版
// 1. 移除一開始「奧運探索島」文字畫面
// 2. 兩個留一個，會動的角色直接重疊在原定點位置
// 3. 桌球館=熊.png、羽球館=企鵝.png、游泳館=水獺.png、柔道館=狗.png、擊劍館=貓咪.png
// 4. 完整配合螢幕大小
// 5. START 後先命名＋選角色（四隻），主畫面用方向鍵走路，除了場館建築其他地方都可以走
// 設定三項目：點進設定先選 1.音量 2.遊戲紀錄 3.操作方式，每項點進去改、都有返回設定。
// 手機/電腦雙模式：設定「操作方式」可切換手機版/電腦版（保存選擇，預設依觸控自動判斷）；手機版左下圓形虛擬搖桿控制方向，手機電腦都可點擊畫面；進主畫面先跳操作說明按「我了解了」才開始；答對上揚音效、答錯低沉音效。
// 手機直拿提醒：手機版且畫面高>寬時跳「請把手機橫過來玩喔」並暫停遊戲計時/音樂/開場影片/輸入，橫過來自動從原本進度繼續、不重開；電腦版不跳。
// 【需要的檔案，全部與 sketch.js 放同一資料夾，檔名逐字不可改，含空格】
// 原有：開場動畫.MP4、遊戲主畫面 .PNG、標題畫面.jpg、桌球館背景橫向.png（新橫向桌球背景，桌子左右橫放）、
// 柔道場館.PNG、擊劍場館.PNG、羽球場館.PNG（擊劍/羽球背景用她自己找的圖）、熊.png、企鵝.png、水獺.png、狗.png、貓咪.png
// 小背包已重做為程式繪製的動森風頁面，不再需要背包點開／收藏卡／奧運知識圖片。
// 選角角色對應「角色.png」中的四人，畫面與行走使用角色走路/內的透明精靈圖。
// 本次緊急修正：命名框選角後釋放鍵盤焦點（柔道方向鍵不再被攔截卡住）、等比響應式縮放、題目框縮小、文字與框中心對齊、柔道可點榻榻米走近保底。
// 柔道精靈：角色柔道/ 內每角色「柔道服推倒別人」「柔道服被過肩摔」各一橫排4格＋柔道館走動四方向，答對玩家摔電腦、答錯電腦摔玩家。
// 桌球精靈：角色桌球/ 內 8 張（每角色「打桌球」殺球與「桌球打臉」各一橫排4格），進桌球館拿紅色球拍對打，答對殺球、答錯球打臉。
// 擊劍精靈：角色擊劍/ 內 8 張（每角色紅衣與藍衣各一橫排4格：準備/前進/刺擊/被刺），玩家紅衣、電腦藍衣，左右鍵前進後退、背景視差捲動、走近才出題。
// 羽球：用她自己找的背景「羽球場館.PNG」（與 sketch.js 同資料夾）＋角色羽球/ 內 8 張精靈；進館先說明，左右鍵跑進落點圈內接到才出題，沒進圈羽球落地算這題失敗不能答題。答對跳殺讓球在對方場地落地得分，答錯羽球直接落地（沒接到），兩邊都不打臉、不插頭、不跌倒。偶爾有風吹飄移。缺背景圖時程式畫完整羽球場。
// 全螢幕：第一次點擊畫面、START、右下全螢幕鈕或 F 都 requestFullscreen；畫布 100vw/100vh、無 body 邊距與捲軸。主畫面地圖單張填滿整個螢幕（無上下左右邊條/漸層條），背包/設定只用原圖一組，UI 錨定實際可見邊緣。
// 游泳：背景用她自己做的「游泳場館.PNG」（zip已附她給的圖，放 sketch.js 同資料夾），人物對齊水道中央、浮標在水道上，背景鏡像平移捲動延伸不重疊。左右方向鍵交替按划水前進（連按同鍵效果小），游到浮標停下出題，答對加速衝刺讓電腦選手落後你、答錯溺水下沉讓電腦選手超前贏過你，畫面顯示領先名次，5題至少3題到終點贏獎牌。游泳精靈：角色游泳/ 8張（每角色游泳/溺水各一橫排4格，泳帽泳鏡划水水花／下沉冒泡暈暈）。
// 擊劍：用她找的背景「擊劍場館.PNG」（zip已附這張），裁掉右邊裁判狗後只取墊子上緣以上的
// 觀眾旗幟層鏡像慢捲；下層劍道墊子改程式畫連續灰色墊面（白邊線、橫線平行平移），
// 不再鏡像拼接墊子斜邊造成藍色 V 形尖角；人物站在墊子中央深度，答對前進刺中、答錯被刺後退重傷倒地。
// 音樂：WebAudio 程式合成，不需外部音樂檔。主畫面與五館各一首；第一次點畫面/START 後開始，左下喇叭或按 M 開關。
// 小背包：運動圖鑑／我的獎牌／奧運小知識全部即時讀取遊玩紀錄（過關、最佳答對、知識卡、獎牌）。
// 奧運小知識頁照她給的參考圖：木質公告牌＋頂部木牌兩側五環小旗＋五列圓角卡（場館膠囊／運動工具／小百科／解鎖狀態）＋左下她給的黃色柔道狗「小知識狗狗.png」（已去白底，zip已附，缺圖保底）。
// 存檔續玩：未玩完退出自動存 localStorage（角色/名字/五館紀錄/獎牌知識/奧運館進度/地圖位置）；下次開啟跳對話問重新開始或從上次開始。五館全完成且進過奧運館後，下次重新整理一定重新開始。設定裡可放棄紀錄重開或從上次開始（需確認）。
// 每次進入場館題目都不一樣：隨機抽題＋打亂順序與選項順序，避免與上次同一館抽到同一組。
// 中央奧運館：門口守護獅引導員；五館未全完成泡泡「？」鎖定，全部完成泡泡「！」進跳水最終挑戰（高台跳水池、守護獅裁判、每跳先答題共5題跳水+五館混合，答對才左右鍵助跑、空白起跳、空中翻轉、近水面空白壓水花，答錯就是跳水失敗、水花超大整個螢幕都是水，至少3跳漂亮頒奧運之星獎盃）。跳水過關才算全部集齊，下次重新整理一定重開。
// 進館方式：不能用滑鼠點擊場館／引導員／守護獅觸發對話；必須人物走到引導員或守護獅旁邊靠近，才跳規則對話問是／否。點地圖地面走路保留，走到引導員前方靠近時才觸發。
// 引導員／守護獅講話時，點一下、空白鍵或鍵盤右鍵都可以繼續；到是／否選擇時右鍵不誤觸，仍要點是／否。
// 去羽球館三條路線都可以走：柔道上方紅線、中央道路往上接紅線、西側道路往上接中間橫路；羽球往下直達擊劍仍封住。
// 五館進場不再播 VS 畫面，直接進場館比賽；電腦選手每次進館隨機產生可愛名字，館內標籤同步。
// 本版：內嵌圖全部改回中文資料夾，程式只讀圖檔路徑，遊戲內容完全不變；覆蓋時 sketch.js 與資料夾要一起放。
// 跳水精靈照圖版放在「角色跳水」資料夾（女生連身泳裝、男生泳褲版，髮型保留不戴泳帽蛙鏡）。
// 擊劍精靈放在「角色擊劍」資料夾（每格一個人一個頭盔一把劍）。
// 柔道精靈放在「角色柔道」資料夾（四角色柔道服被過肩摔四格＋推倒別人＋柔道館走動）；羽球走路用四方向走路精靈；柔道程式照她傳的版本，只換柔道服，答錯原地被過肩摔不換位置。
// 裁判提示：桌球/羽球/柔道走去找中上方裁判；游泳/跳水題目右上角「裁判提示」按鈕跳出；擊劍融入題目框右上角小裁判圖示，不另外加大按鍵。柔道館玩家與電腦都穿白道服黑帶（角色柔道/）。游泳只能左右鍵固定水道，擊劍左右鍵走近出題，羽球落點圈隨機換位走進圈答題。
// 柔道背景用她給的新圖「柔道場館.PNG」：人物站在黃色墊子上，裁判站在中上方欄杆前中央（她圈起的地方）。奧運館跳水過關是頒獎典禮：
// 照她參考圖的感覺：木拱門「奧運之星」牌＋五環＋彩旗＋圓形 1 號頒獎台（奧運之星頒獎背景.PNG），
// 玩家左側面朝右、守護獅右側面朝左，兩人伸手一起扶中間金色星星獎盃、彩帶飄下；不要獎牌、不出現各館裁判。
// ============================================================

const W = 1280;
const H = 720;

let viewScaleX = 1;
let viewScaleY = 1;
let viewOX = 0;
let viewOY = 0;
let viewVisible = { x: 0, y: 0, w: W, h: H }; // cover 滿版後實際看得到的邏輯範圍，UI 依此放安全區

// 場景狀態：intro / start / fade / map / game / result / collection / sports-guide / medals / olympic-facts
let scene = "intro";
let prevScene = "map";

// 圖片與影音資源
let openingVideo;
let mainScreenImg;
let titleImg;
let tableTennisImg;
let judoVenueImg;
let fencingVenueImg;
let badmintonVenueImg;
let olympicGuideImg;
let triviaDogImg; // 小知識狗狗.png（她給的黃色柔道狗，已去白底）
let diveVenueImg; // 跳水場館.PNG（她給的跳水背景：左跳台橘板、下泳池、右看台五環）
let awardVenueImg; // 奧運之星頒獎背景.PNG（木拱門＋五環＋彩旗＋圓形1號台，無人物版）
let awardTrophyImg; // 奧運之星獎盃.png（她給的金色星星獎盃，已去白底透明）
let awardLionSideImg; // 守護獅側面頒獎.png（朝左伸手扶獎盃）

let avatarImgs = {}; // 存放 熊.png / 企鵝.png / 水獺.png / 狗.png / 貓咪.png
let coachImgs = {}; // 裁判精靈（透明去背全身圖）：教練桌球熊.png 等六張

let fadeAt = 0;
let frameCountLogic = 0;

const OPENING_START_AT = 7;
const OPENING_START_BUTTON = {
  x: 320,
  y: 435,
  w: 640,
  h: 200
};

// 小背包（重做）：程式繪製動森風選單與三個紀錄頁，幾何集中定義，繪製與點擊共用同一組座標。
const BACKPACK_PANEL = { x: 170, y: 48, w: 940, h: 624 };
const BACKPACK_CLOSE = { x: 1028, y: 76, w: 58, h: 58 };
const BACKPACK_MENU_BUTTONS = [
  { scene: "sports-guide", label: "運動圖鑑", sub: "五館知識卡與最佳成績", color: "#F2A7C3", icon: "book", x: 265, y: 242, w: 750, h: 98 },
  { scene: "medals", label: "我的獎牌", sub: "看看已經收集幾面獎牌", color: "#F7C948", icon: "medal", x: 265, y: 362, w: 750, h: 98 },
  { scene: "olympic-facts", label: "奧運小知識", sub: "過關場館的小知識在這裡", color: "#8FCB7A", icon: "bulb", x: 265, y: 482, w: 750, h: 98 }
];
const BACKPACK_PAGE_PANEL = { x: 64, y: 54, w: 1152, h: 612 };
const BACKPACK_PAGE_BACK = { x: 92, y: 82, w: 158, h: 48 };
const BACKPACK_PAGE_CLOSE = { x: 1124, y: 80, w: 54, h: 54 };

// 碰撞框只包建築本體（屋頂/招牌/上半牆面），門口前庭與兩側草地通道不擋，角色能走近引導員。
const VENUE_BLOCKERS = [
  { left: 65, right: 390, top: 75, bottom: 240, doorLeft: 190, doorRight: 270, doorStopY: 220 },
  { left: 915, right: 1245, top: 75, bottom: 240, doorLeft: 1010, doorRight: 1090, doorStopY: 220 },
  { left: 20, right: 325, top: 320, bottom: 460, doorLeft: 120, doorRight: 205, doorStopY: 435 },
  { left: 645, right: 965, top: 345, bottom: 480, doorLeft: 805, doorRight: 900, doorStopY: 455 },
  { left: 995, right: 1275, top: 335, bottom: 480, doorLeft: 1060, doorRight: 1145, doorStopY: 455 }
];

let volumeLevel = 0.6;
let volumeOpen = false;
let backpackOpen = false;
// ===== 手機版／電腦版雙模式 =====
// 設定裡可切換，選擇存 localStorage 下次打開記得；沒存過就依裝置觸控自動判斷。
const CONTROL_MODE_KEY = "olympic-control-mode-v1";
let controlMode = "desktop"; // "mobile" / "desktop"
let controlGuideOpen = false; // 進遊戲主畫面先跳操作說明，按「我了解了」才開始
let controlGuideShown = false; // 本次開啟只跳一次
let joy = { active: false, dx: 0, dy: 0, knobX: 0, knobY: 0 }; // 圓形虛擬搖桿
// ===== 手機直拿提醒（手機版＋高>寬才跳，電腦版不跳）=====
// 直拿時只畫提醒、暫停遊戲時鐘/音樂/開場影片/輸入；橫過來自動接回原本進度，不重開遊戲。
let portraitReminderOpen = false;
let portraitPausedAt = 0;
let portraitPausedTotal = 0;
let portraitPausedMusic = false;
let portraitPausedVideo = false;
let portraitResumeAtFrame = -1;
function gameMillis() {
  // 遊戲專用時鐘：扣除直拿暫停的時間，羽球發球、跳水、動畫、打字出題都不會在提醒時偷跑。
  if (portraitReminderOpen) return portraitPausedAt - portraitPausedTotal;
  return millis() - portraitPausedTotal;
}
function portraitReminderActive() {
  let vw = window.innerWidth || (typeof width === "number" ? width : 0);
  let vh = window.innerHeight || (typeof height === "number" ? height : 0);
  return isMobileMode() && vh > vw;
}
function resetJoystickInput() {
  joy.active = false; joy.dx = 0; joy.dy = 0; joy.knobX = 0; joy.knobY = 0; joy.lastSide = "";
}
function syncPortraitReminder() {
  let active = portraitReminderActive();
  if (active && !portraitReminderOpen) {
    portraitReminderOpen = true;
    portraitPausedAt = millis();
    portraitPausedMusic = false;
    portraitPausedVideo = false;
    resetJoystickInput();
    if (typeof held !== "undefined" && held) held.clear();
    if (typeof nameInput !== "undefined" && nameInput) {
      if (nameInput.elt) nameInput.elt.blur();
      nameInput.hide();
      if (typeof nameInputSyncKey !== "undefined") nameInputSyncKey = "hidden";
    }
    if (typeof openingVideo !== "undefined" && openingVideo && openingVideo.elt &&
        !openingVideo.elt.paused && !openingVideo.elt.ended) {
      openingVideo.elt.pause();
      portraitPausedVideo = true;
    }
    if (typeof musicCtx !== "undefined" && musicCtx && musicCtx.state === "running") {
      portraitPausedMusic = true;
      let p = musicCtx.suspend();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  } else if (!active && portraitReminderOpen) {
    portraitPausedTotal += millis() - portraitPausedAt;
    portraitReminderOpen = false;
    portraitResumeAtFrame = frameCountLogic + 1; // 恢復第一幀不吃直拿期間的 deltaTime
    resetJoystickInput();
    if (typeof held !== "undefined" && held) held.clear();
    if (typeof nameInputSyncKey !== "undefined") nameInputSyncKey = ""; // 選角命名框依橫拿尺寸重新出現
    if (portraitPausedVideo && typeof openingVideo !== "undefined" && openingVideo && openingVideo.elt &&
        (scene === "intro" || scene === "start") && !openingVideo.elt.ended) {
      let p = openingVideo.elt.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
    portraitPausedVideo = false;
    if (portraitPausedMusic && typeof musicCtx !== "undefined" && musicCtx && musicEnabled) {
      let p = musicCtx.resume();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
    portraitPausedMusic = false;
  }
  return portraitReminderOpen;
}
function drawPortraitReminder() {
  // 用實際螢幕像素畫，不套 1280x720 邏輯縮放，直拿時字也夠大清楚。
  let vw = max(1, width), vh = max(1, height);
  push();
  rectMode(CORNER); imageMode(CORNER); textAlign(CENTER, CENTER); textFont("sans-serif");
  background("#FFF3D6");
  if (mainScreenImg && mainScreenImg.width > 0) {
    let ratio = max(vw / mainScreenImg.width, vh / mainScreenImg.height);
    let dw = mainScreenImg.width * ratio + 48, dh = mainScreenImg.height * ratio + 48;
    if (drawingContext) drawingContext.filter = "blur(10px) brightness(1.06)";
    image(mainScreenImg, (vw - dw) / 2, (vh - dh) / 2, dw, dh);
    if (drawingContext) drawingContext.filter = "none";
    noStroke(); fill(255, 243, 214, 150); rect(0, 0, vw, vh);
  }
  noStroke();
  fill(242, 167, 195, 120); circle(vw * 0.10, vh * 0.10, min(vw, vh) * 0.16);
  fill(143, 203, 122, 120); circle(vw * 0.92, vh * 0.16, min(vw, vh) * 0.13);
  fill(169, 211, 245, 120); circle(vw * 0.12, vh * 0.90, min(vw, vh) * 0.14);

  let panelW = min(vw * 0.86, 520);
  let panelH = min(vh * 0.64, panelW * 1.38);
  panelH = max(panelH, min(vh * 0.78, panelW * 1.08));
  let px = (vw - panelW) / 2, py = (vh - panelH) / 2;
  let u = min(panelW / 360, panelH / 500);
  noStroke(); fill(120, 90, 55, 55); rect(px, py + 8 * u, panelW, panelH, 30 * u);
  fill("#FFFBEC"); stroke("#D9B878"); strokeWeight(max(2, 3 * u));
  rect(px, py, panelW, panelH, 30 * u);

  // 手機旋轉圖示：綠色橫手機＋藍色直手機＋橘色旋轉箭頭
  let cx = vw / 2, cy = py + panelH * 0.30;
  noFill(); strokeCap(ROUND); strokeJoin(ROUND);
  stroke("#8FCB7A"); strokeWeight(max(4, 7 * u));
  rect(cx - 82 * u, cy - 45 * u, 164 * u, 90 * u, 18 * u);
  stroke("#2B7FD4");
  rect(cx - 45 * u, cy - 82 * u, 90 * u, 164 * u, 18 * u);
  stroke("#F2994A"); strokeWeight(max(5, 9 * u));
  arc(cx + 16 * u, cy, 218 * u, 218 * u, -1.18, 0.72);
  let ax = cx + 16 * u + cos(-1.18) * 109 * u;
  let ay = cy + sin(-1.18) * 109 * u;
  noStroke(); fill("#F2994A");
  triangle(ax + 24 * u, ay - 4 * u, ax - 12 * u, ay - 18 * u, ax - 4 * u, ay + 18 * u);

  noStroke(); fill("#5B4636"); textStyle(BOLD);
  textSize(max(30, 46 * u));
  text("請把手機", cx, py + panelH * 0.61);
  text("橫過來玩喔", cx, py + panelH * 0.61 + 58 * u);
  fill("#8A6A45"); textStyle(NORMAL);
  textSize(max(17, 23 * u));
  text("橫過來就會自動繼續", cx, py + panelH * 0.61 + 112 * u);
  textSize(max(15, 20 * u)); fill("#9A7B55");
  text("原本進度不會不見", cx, py + panelH * 0.61 + 146 * u);
  pop();
}
function detectControlMode() {
  try {
    let saved = localStorage.getItem(CONTROL_MODE_KEY);
    if (saved === "mobile" || saved === "desktop") return saved;
  } catch (e) {}
  let coarse = false;
  try { coarse = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches); } catch (e) {}
  let uaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test((navigator && navigator.userAgent) || "");
  return (coarse || uaMobile) ? "mobile" : "desktop";
}
function setControlMode(mode) {
  controlMode = mode === "mobile" ? "mobile" : "desktop";
  joy.active = false; joy.dx = 0; joy.dy = 0;
  try { localStorage.setItem(CONTROL_MODE_KEY, controlMode); } catch (e) {}
}
function isMobileMode() { return controlMode === "mobile"; }
// 引導員講的規則依模式換操作說法（手機版講搖桿、電腦版講方向鍵）
function controlText(str) {
  if (!isMobileMode()) return str;
  return String(str)
    .replace(/用電腦左右方向鍵交替按划水/g, "把圓形搖桿左右左右來回推划水")
    .replace(/左右鍵交替助跑/g, "把圓形搖桿左右左右來回推助跑")
    .replace(/空中左右鍵翻轉/g, "空中把搖桿往左右推翻轉")
    .replace(/接近水面按空白鍵壓水花/g, "接近水面點「壓水花」按鈕")
    .replace(/空白鍵起跳/g, "點「起跳」按鈕")
    .replace(/按電腦空白鍵/g, "點出題按鈕")
    .replace(/或按空白鍵出題/g, "或點出題按鈕")
    .replace(/左右鍵助跑、空白起跳翻轉壓水花/g, "搖桿左右推助跑、點起跳翻轉壓水花")
    .replace(/左右交替划水/g, "搖桿左右來回推划水")
    .replace(/用電腦方向鍵/g, "用圓形搖桿")
    .replace(/用電腦左右方向鍵/g, "用圓形搖桿左右推")
    .replace(/先用方向鍵/g, "先用圓形搖桿")
    .replace(/用方向鍵/g, "用圓形搖桿")
    .replace(/方向鍵上下左右/g, "圓形搖桿往上下左右推")
    .replace(/方向鍵/g, "圓形搖桿");
}
// ===== 存檔續玩 =====
const SAVE_KEY = "olympic-adventure-save-v1";
let olympicHallVisited = false;
let pendingSave = null; // 下次開啟時讀到的未完成存檔
let savePromptOpen = false;
let settingsConfirm = ""; // "" / "restart" / "continue"（設定裡二次確認，避免誤觸）
let settingsPage = ""; // ""=設定主選單 / "volume"=音量 / "record"=遊戲紀錄 / "control"=操作方式
let lastAutoSaveAt = 0;


// 鏡頭聚焦狀態（1280x720 邏輯座標）
let camPhase = "full"; // full / zoomIn / dialogue / zoomOut
let pendingVenueIdx = -1;
let focusVenueIdx = -1;
let cam = {
  x: W / 2,
  y: H / 2,
  zoom: 1,
  tx: W / 2,
  ty: H / 2,
  tzoom: 1,
  zoomStart: 0
};

let hero = {
  x: 520,
  y: 650,
  tx: 520,
  ty: 650,
  path: [],
  dir: "back",
  walk: false
};

// ===== 選角色＋命名（新增，原有玩法不變）=====
// 四個角色依序對應圖二：卡片不顯示角色名稱，下方保持空白。
const CHARACTERS = [
  { shirt: "#9BBDDD", shadow: "#A9D3F5", accent: "#6FA8D8", files: { right: "角色走路/女1走路右邊.png", left: "角色走路/女1走路左邊.png", front: "角色走路/女1走路正面.png", back: "角色走路/女1走路背面.png" }, judo: { throw: "角色柔道/女1柔道服推倒別人.png", thrown: "角色柔道/女1柔道服被過肩摔.png" }, judoWalk: { right: "角色柔道/女1柔道右邊.png", left: "角色柔道/女1柔道左邊.png", front: "角色柔道/女1柔道正面.png", back: "角色柔道/女1柔道背面.png" }, tt: { smash: "角色桌球/女1打桌球.png", face: "角色桌球/女1桌球打臉.png" }, fence: { red: "角色擊劍/女1擊劍紅.png", blue: "角色擊劍/女1擊劍藍.png" }, bad: { smash: "角色羽球/女1打羽球.png", hit: "角色羽球/女1羽球插頭.png" }, swim: { swim: "角色游泳/女1游泳.png", drown: "角色游泳/女1溺水.png" }, dive: "角色跳水/女1跳水泳裝.png" },
  { shirt: "#F2A7C3", shadow: "#F6C6DA", accent: "#E58FB4", files: { right: "角色走路/女2走路右邊.png", left: "角色走路/女2走路左邊.png", front: "角色走路/女2走路正面.png", back: "角色走路/女2走路背面.png" }, judo: { throw: "角色柔道/女2柔道服推倒別人.png", thrown: "角色柔道/女2柔道服被過肩摔.png" }, judoWalk: { right: "角色柔道/女2柔道右邊.png", left: "角色柔道/女2柔道左邊.png", front: "角色柔道/女2柔道正面.png", back: "角色柔道/女2柔道背面.png" }, tt: { smash: "角色桌球/女2打桌球.png", face: "角色桌球/女2桌球打臉.png" }, fence: { red: "角色擊劍/女2擊劍紅.png", blue: "角色擊劍/女2擊劍藍.png" }, bad: { smash: "角色羽球/女2打羽球.png", hit: "角色羽球/女2羽球插頭.png" }, swim: { swim: "角色游泳/女2游泳.png", drown: "角色游泳/女2溺水.png" }, dive: "角色跳水/女2跳水泳裝.png" },
  { shirt: "#8DB5DA", shadow: "#A9D3F5", accent: "#6FA8D8", files: { right: "角色走路/男1走路右邊 .png", left: "角色走路/男１走路左邊 .png", front: "角色走路/男１走路正面.png", back: "角色走路/男１走路背面.png" }, judo: { throw: "角色柔道/男1柔道服推倒別人.png", thrown: "角色柔道/男1柔道服被過肩摔.png" }, judoWalk: { right: "角色柔道/男1柔道右邊.png", left: "角色柔道/男1柔道左邊.png", front: "角色柔道/男1柔道正面.png", back: "角色柔道/男1柔道背面.png" }, tt: { smash: "角色桌球/男1打桌球.png", face: "角色桌球/男1桌球打臉.png" }, fence: { red: "角色擊劍/男1擊劍紅.png", blue: "角色擊劍/男1擊劍藍.png" }, bad: { smash: "角色羽球/男1打羽球.png", hit: "角色羽球/男1羽球插頭.png" }, swim: { swim: "角色游泳/男1游泳.png", drown: "角色游泳/男1溺水.png" }, dive: "角色跳水/男1跳水泳裝.png" },
  { shirt: "#9BCB8E", shadow: "#B7E3B0", accent: "#78B96F", files: { right: null, left: "角色走路/男2走路左邊 .png", front: "角色走路/男2走路正面 .png", back: "角色走路/男2走路背面 .png" }, judo: { throw: "角色柔道/男2柔道服推倒別人.png", thrown: "角色柔道/男2柔道服被過肩摔.png" }, judoWalk: { right: "角色柔道/男2柔道右邊.png", left: "角色柔道/男2柔道左邊.png", front: "角色柔道/男2柔道正面.png", back: "角色柔道/男2柔道背面.png" }, tt: { smash: "角色桌球/男2打桌球.png", face: "角色桌球/男2桌球打臉.png" }, fence: { red: "角色擊劍/男2擊劍紅.png", blue: "角色擊劍/男2擊劍藍.png" }, bad: { smash: "角色羽球/男2打羽球.png", hit: "角色羽球/男2羽球插頭.png" }, swim: { swim: "角色游泳/男2游泳.png", drown: "角色游泳/男2溺水.png" }, dive: "角色跳水/男2跳水泳裝.png" }
];
let walkImgs = CHARACTERS.map(() => ({ front: null, back: null, left: null, right: null }));
// 精靈圖全部放在中文資料夾，程式只讀檔案路徑（路徑寫在上方 CHARACTERS）：
// 角色走路／角色柔道／角色桌球／角色擊劍／角色羽球／角色游泳／角色跳水。
// 圖檔本身就是原本內嵌的同一批圖，遊戲內容不變；資料夾要與 sketch.js 放同一層。
let judoImgs = CHARACTERS.map(() => ({ throw: null, thrown: null })); // 柔道過肩摔／被過肩摔精靈（白道服黑帶）
let judoWalkImgs = CHARACTERS.map(() => ({ front: null, back: null, left: null, right: null })); // 柔道館走動精靈（白道服黑帶）
let ttImgs = CHARACTERS.map(() => ({ smash: null, face: null })); // 桌球殺球／桌球打臉精靈
let fenceImgs = CHARACTERS.map(() => ({ red: null, blue: null })); // 擊劍紅衣／藍衣精靈
let badImgs = CHARACTERS.map(() => ({ smash: null, hit: null })); // 羽球跳殺／羽球插頭精靈
let swimImgs = CHARACTERS.map(() => ({ swim: null, drown: null })); // 游泳划水／溺水精靈
let diveImgs = CHARACTERS.map(() => null); // 跳水精靈（8格：正面站台/側面站板/助跑x4/抱膝/直身壓水花）
let swimmingVenueImg = null;
let fullscreenAttempted = false;
let selectedChar = -1;
let playerName = "";
let nameInput = null;
let gameCanvas = null;
let nameError = "";
let nameErrorAt = 0;
// 主畫面走路：除了五個場館建築（VENUE_BLOCKERS）與中央奧運館／樹（CENTRAL_BLOCKERS）
// 不能穿越之外，道路、草地、廣場、池塘邊等其他地方都可以走，不再限制只能走道路。
const CENTRAL_BLOCKERS = [
  { x: 455, y: 28, w: 370, h: 222 }, // 中央奧運館建築本體不可穿越，門口前庭可走近守護獅
  { x: 575, y: 310, w: 140, h: 105 }
];
const OLYMPIC_GUIDE = { x: 705, y: 282, name: "守護獅", c: "#D98A2B" };
let olympicDialogue = null; // { idx, start, full, unlocked, segments }
let olympicIgnored = false;
// 上方兩館入口的窄通道，避免相鄰場館矩形互相封住道路。
// 五館入口前庭通道：放寬到方向鍵/點擊都走得過去靠近引導員，
// 羽球館原本只剩約 8px 高的窄縫（上下兩館矩形重疊），角色幾乎走不過去。
// 通道只開入口前庭，建築本體上方仍不可穿越。
const TOP_VENUE_PASSAGES = [
  { left: 120, right: 340, top: 235, bottom: 400 },
  { left: 820, right: 1160, top: 235, bottom: 318 }, // 羽球館左邊草地通道＋門口前庭可走，可往右走到企鵝面前；只到前庭為止，不往下延伸到擊劍館
  { left: 60, right: 290, top: 450, bottom: 610 },
  { left: 720, right: 970, top: 470, bottom: 630 },
  { left: 1000, right: 1210, top: 470, bottom: 630 }
];

// 羽球館往下直達擊劍館的捷徑封住：羽球前庭與擊劍館屋頂之間加一道阻擋帶，
// 西端接柔道館、東端到地圖邊緣，方向鍵與點地圖路徑都不能直下穿越，
// 去擊劍館必須走回原本的路（往西回中央廣場、往南走中間道路、再沿下方道路往東到擊劍館門口）。
const SHORTCUT_BLOCKERS = [
  { left: 940, right: 1280, top: 318, bottom: 348 } // 羽球前庭南緣～擊劍/柔道屋頂之間
];
// 羽球紅線路線：柔道館上方道路直走到羽球企鵝（她畫的紅線），通道下緣只到 y334，
// 再往下仍被捷徑阻擋帶／擊劍屋頂擋住，不能往下直達擊劍館。
const BADMINTON_RED_ROUTE = { left: 400, right: 1085, top: 298, bottom: 334 };
// 去羽球館三條路線都可以走（方向鍵與點地面路徑都通）：
// 1) 柔道館上方紅線／中間橫路直走到企鵝；
// 2) 中央道路往上（中央樹木西側）接到紅線；
// 3) 西側道路往上（桌球館與中央奧運館之間）接到中間橫路，再往東到企鵝。
// 三條都只到羽球前庭為止，羽球往下直達擊劍的捷徑仍由 SHORTCUT_BLOCKERS 封住，建築本體不可穿越。
const BADMINTON_ROUTES = [
  BADMINTON_RED_ROUTE,
  { left: 400, right: 1085, top: 262, bottom: 334 }, // 中間橫路（紅線同層，含守護獅下方）
  { left: 505, right: 568, top: 262, bottom: 650 },  // 中央道路往上接紅線
  { left: 398, right: 450, top: 240, bottom: 650 }   // 西側道路往上接中間橫路
];

let dialogue = null; // { venueIdx, idx, start, full }
let walkGuideTarget = -2; // 點地面走去的引導員：-2 無目標、-1 守護獅、0~4 五館引導員；途中不被其他引導員攔截觸發
let near = -1;
let ignored = -1;
let medals = new Set();
let unlockedCards = new Set();
// 遊玩紀錄（小背包即時同步來源）：每館過關、挑戰/完成次數、最佳與最近答對、知識卡、獎牌。
let playRecords = {};
let lastQuestionSets = {}; // 每館上一次抽到的題目組（存 localStorage，重新整理也記得上次抽過什麼）
const QUESTION_HISTORY_KEY = "olympic-question-history-v1";
function loadQuestionHistory() {
  try {
    let data = JSON.parse(localStorage.getItem(QUESTION_HISTORY_KEY) || "{}");
    return (data && typeof data === "object") ? data : {};
  } catch (e) { return {}; }
}
function persistQuestionHistory() {
  try { localStorage.setItem(QUESTION_HISTORY_KEY, JSON.stringify(lastQuestionSets)); } catch (e) {}
}
let held = new Set();
let g = null;
let result = null;

// ==============================
// 五個場館資料（順序：桌球、羽球、游泳、柔道、擊劍）
// ==============================

const sports = [
  {
    id: "tt",
    name: "桌球館",
    short: "桌球",
    avatarFile: "熊.png",
    animalName: "小熊",
    c: "#DD9485",
    x: 230,
    y: 275,
    bx: 230,
    by: 190,
    rules: [
      "歡迎來到桌球館！我是小熊，我們要隔著球桌對打喔！",
      "你站在球桌側邊的端外，電腦選手站在另一端。按電腦空白鍵，就會跳出桌球知識問題，有選擇題也有是非題，點選你的答案。",
      "答對你就可以殺球得分，答錯球會打到你臉上，臉會受傷扁掉！",
      "總共 5 題，答對至少 3 題才算過關。",
      "裁判像精靈一樣站在球桌中上方、頭上有驚嘆號。題目跳出來之前，你要自己走過去找他，點裁判不會自己走過去喔！靠近他，他就會開心地給你下一題的提示，每題可以問一次。準備好了嗎？"
    ],
    card: {
      title: "桌球快攻小百科",
      fact: "一局採11分制；10比10要領先2分獲勝。"
    }
  },
  {
    id: "bad",
    name: "羽球館",
    short: "羽球",
    avatarFile: "企鵝.png",
    animalName: "企鵝",
    c: "#99BC8E",
    x: 1050,
    y: 275,
    bx: 1050,
    by: 190,
    rules: [
      "你好呀！我是企鵝，我們要隔著網子打羽球喔！",
      "用電腦方向鍵在自己半場跑動，黃色落點圈每一球都會隨機換位置，你要走到圈圈裡接到，才能回答羽球知識問題。",
      "沒跑進圈圈，羽球落地就算這題失敗，不能回答問題喔！偶爾有風，羽球會被吹得飄移，要看風向喔！",
      "答對你跳起來大力殺球，羽球落在電腦選手那邊的地上得分；答錯羽球就直接落地，代表沒接到，你會轉身背對電腦選手。球不會打到臉，也不會插頭跌倒。總共 5 題，答對至少 3 題才算過關。",
      "裁判像精靈一樣站在球網中上方、頭上有驚嘆號。題目跳出來之前，你要自己走過去找他，點裁判不會自己走過去喔！靠近他，他就會開心地給你下一題的提示，每題可以問一次。"
    ],
    card: {
      title: "羽球飛行小百科",
      fact: "每球得分制，單局通常先到21分。"
    }
  },
  {
    id: "swim",
    name: "游泳館",
    short: "游泳",
    avatarFile: "水獺.png",
    animalName: "水獺",
    c: "#83BED8",
    x: 155,
    y: 485,
    bx: 185,
    by: 410,
    rules: [
      "噗通！我是水獺，我們來像游泳比賽一樣往前游吧！",
      "你和電腦選手在不同水道競速，只能用電腦左右方向鍵交替按划水往前游，上下鍵不能用，也不能游到其他水道喔！左右交替按才會快，一直按同一邊效果很小。",
      "游到浮標處就會停下來出題，答游泳知識問題，有選擇題也有是非題。",
      "答對就加速衝刺往前游，電腦選手會落後你；答錯就會溺水下沉冒泡泡，電腦選手會超前贏過你，畫面上方會顯示誰領先。總共 5 題，答對至少 3 題才不會溺水，游到終點就贏得獎牌！",
      "游泳館的裁判不在池邊喔！題目跳出來之後，右上角有一個「裁判提示」按鈕，點下去裁判就會跳出來給你這一題的提示，每題可以問一次。"
    ],
    card: {
      title: "泳池探索小百科",
      fact: "泳道線分隔選手減少水波；仰式仰躺出發。"
    }
  },
  {
    id: "judo",
    name: "柔道館",
    short: "柔道",
    avatarFile: "狗.png",
    animalName: "小狗",
    c: "#E89B1C",
    x: 850,
    y: 525,
    bx: 820,
    by: 430,
    rules: [
      "汪！我是小狗，穿好柔道服了。我們在榻榻米上對峙吧！",
      "用電腦方向鍵在榻榻米上走動，走近電腦選手才會跳出柔道知識問題，題目會一句一句打字出現，有選擇題也有是非題。",
      "答對你把對方過肩摔摔在榻榻米上得一分，對方飛起來翻轉、躺在地面冒星星；答錯換對方把你過肩摔，你會飛過他的肩膀躺在地面上！",
      "總共 5 題，答對至少 3 題，也就是過肩摔對方 3 次，才算過關。",
      "裁判像精靈一樣站在中上方欄杆前面、頭上有驚嘆號。題目跳出來之前，你要自己走過去找他，點裁判不會自己走過去喔！靠近他，他就會開心地給你下一題的提示，每題可以問一次。"
    ],
    card: {
      title: "柔道禮儀小百科",
      fact: "柔道重視尊重禮節；榻榻米是比賽地墊。"
    }
  },
  {
    id: "fence",
    name: "擊劍館",
    short: "擊劍",
    avatarFile: "貓咪.png",
    animalName: "小貓",
    c: "#B4A1D5",
    x: 1120,
    y: 525,
    bx: 1090,
    by: 430,
    rules: [
      "喵～我是小貓，來擊劍對決吧！你穿紅色擊劍服，電腦選手穿藍色，雙方一開始都是 0 分，總共 5 題。",
      "用電腦左右方向鍵在劍道上往前、往後走，背景會跟著移動。走近電腦選手才會出題，沒遇到就不出題。",
      "答對一題你得 20 分，才能前進刺中對方、對方被刺後退倒地；答錯電腦選手得 20 分，你會被刺中後退、重傷倒在墊子上。5 題後分數高的人獲勝，答對至少 3 題才算過關！",
      "擊劍館裡不站裁判喔！題目跳出來之後，點題目框右上角的小裁判圖示，裁判就會在藍桌前面跳出來給你這一題的提示，每題可以問一次。"
    ],
    card: {
      title: "擊劍裝備小百科",
      fact: "分花劍、銳劍、軍刀，選手穿面罩防護服。"
    }
  }
];

// ==============================
// 五館完整知識題庫
// ==============================

const BANKS = {
  tt: [
    { q: "桌球比賽一局通常先得幾分？", opts: ["11 分", "21 分", "15 分", "9 分"], ans: 0 },
    { q: "是非題：桌球發球時，球要先落在自己的半邊球桌。", opts: ["是", "否"], ans: 0 },
    { q: "桌球球網的高度大約是多少？", opts: ["15.25 公分", "12.5 公分", "18 公分", "20.25 公分"], ans: 0 },
    { q: "是非題：桌球擦到球桌邊緣上表面，算有效得分。", opts: ["是", "否"], ans: 0 },
    { q: "桌球拍兩面膠皮的顏色規定是？", opts: ["一面黑色、另一面鮮明顏色", "兩面都黑色", "一面黑色、另一面白色", "兩面都是鮮明顏色、不用黑色"], ans: 0 },
    { q: "是非題：桌球是空心的塑膠小球。", opts: ["是", "否"], ans: 0 },
    { q: "比分 10 比 10 時，要領先幾分才能贏下這一局？", opts: ["2 分", "1 分", "3 分", "4 分"], ans: 0 },
    { q: "是非題：一般桌球比賽每人連續發 2 顆球後換對方發球。", opts: ["是", "否"], ans: 0 },
    { q: "發球時把球往上拋，至少要拋多高？", opts: ["16 公分", "10 公分", "12 公分", "20 公分"], ans: 0 },
    { q: "是非題：桌球運動起源於英國。", opts: ["是", "否"], ans: 0 },
    { q: "大力把球扣向對方桌面的攻擊叫什麼？", opts: ["殺球", "切球", "搓球", "拉球"], ans: 0 },
    { q: "是非題：奧運桌球單打通常是七局四勝制。", opts: ["是", "否"], ans: 0 }
  ],
  bad: [
    { q: "羽球比賽一局通常先得幾分？", opts: ["21 分", "11 分", "15 分", "25 分"], ans: 0 },
    { q: "是非題：羽球採每球得分制，贏下這一球就得 1 分。", opts: ["是", "否"], ans: 0 },
    { q: "傳統羽球大約由幾根羽毛組成？", opts: ["16 根", "12 根", "14 根", "18 根"], ans: 0 },
    { q: "是非題：比賽中球拍碰到球網算犯規失分。", opts: ["是", "否"], ans: 0 },
    { q: "羽球比賽通常先贏幾局獲勝？", opts: ["2 局", "3 局", "4 局", "5 局"], ans: 0 },
    { q: "是非題：比分 20 比 20 時，要領先 2 分才能贏。", opts: ["是", "否"], ans: 0 },
    { q: "跳起來大力把羽球往下打的攻擊叫什麼？", opts: ["殺球", "切球", "挑球", "放小球"], ans: 0 },
    { q: "是非題：羽球打到天花板還算有效。", opts: ["是", "否"], ans: 1 },
    { q: "羽球網中央的高度大約是多少？", opts: ["1.55 公尺", "1.45 公尺", "1.65 公尺", "1.75 公尺"], ans: 0 },
    { q: "是非題：奧運羽球有男子、女子和混合雙打項目。", opts: ["是", "否"], ans: 0 },
    { q: "發球時，擊球點高度不能超過多少？", opts: ["1.15 公尺", "1.05 公尺", "1.25 公尺", "1.35 公尺"], ans: 0 },
    { q: "是非題：羽球落地前都還可以把球打回去。", opts: ["是", "否"], ans: 0 }
  ],
  swim: [
    { q: "奧運標準游泳池長度是多少？", opts: ["50 公尺", "25 公尺", "40 公尺", "60 公尺"], ans: 0 },
    { q: "是非題：仰式游泳時臉是朝上的。", opts: ["是", "否"], ans: 0 },
    { q: "下列哪一個不是游泳比賽的四種泳式？", opts: ["自由式", "仰式", "蛙式", "混合式"], ans: 3 },
    { q: "是非題：蝶式要雙手同時往前划。", opts: ["是", "否"], ans: 0 },
    { q: "個人混合式比賽的泳式順序是？", opts: ["蝶、仰、蛙、自", "自、蛙、仰、蝶", "蛙、自、蝶、仰", "仰、蝶、自、蛙"], ans: 0 },
    { q: "是非題：比賽時可以拉著水道繩加速前進。", opts: ["是", "否"], ans: 1 },
    { q: "自由式比賽中選手通常用哪種泳姿最快？", opts: ["爬泳（捷泳）", "蛙式", "仰式", "蝶式"], ans: 0 },
    { q: "是非題：仰式出發是在水裡抓著出發台，不從台上跳。", opts: ["是", "否"], ans: 0 },
    { q: "蛙式的腿部動作像哪種動物？", opts: ["青蛙", "海豚", "水獺", "企鵝"], ans: 0 },
    { q: "是非題：游泳比賽轉身時要碰到池壁。", opts: ["是", "否"], ans: 0 },
    { q: "泳鏡的主要作用是？", opts: ["保護眼睛、看清水下", "幫助身體浮在水面", "記錄游泳速度", "保持身體溫暖"], ans: 0 },
    { q: "是非題：游泳比賽游錯水道還可以繼續比。", opts: ["是", "否"], ans: 1 },
    { q: "自由式（捷泳）划水時，兩隻手臂是怎麼動的？", opts: ["左右手輪流往前划", "雙手同時往前划", "雙手在胸前畫圓", "一隻手划、另一隻手扶浮板"], ans: 0 },
    { q: "是非題：自由式（捷泳）打水時，雙腳上下交替踢水。", opts: ["是", "否"], ans: 0 },
    { q: "蛙式游泳時，頭和手臂的動作是？", opts: ["雙手在胸前畫圓往前伸、頭抬起來換氣", "仰躺臉朝上、左右手輪流划", "左右手輪流往前划、側頭換氣", "雙手同時從水面上往前撲"], ans: 0 },
    { q: "是非題：蛙式比賽時，身體要保持俯臥（臉朝下）的姿勢。", opts: ["是", "否"], ans: 0 },
    { q: "蝶式的腿部打水動作叫什麼？", opts: ["海豚式打水", "蛙式蹬腿", "自由式交替踢水", "仰式交替踢水"], ans: 0 },
    { q: "是非題：蝶式是四種泳式裡面最輕鬆、最不費力的。", opts: ["是", "否"], ans: 1 },
    { q: "仰式游泳時，選手的身體姿勢是？", opts: ["仰躺在水面、臉朝上", "俯臥在水面、臉朝下", "側身在水面、單手划水", "半仰半俯、邊游邊轉身"], ans: 0 },
    { q: "是非題：仰式比賽中途可以翻成俯臥游完剩下的路。", opts: ["是", "否"], ans: 1 }
  ],
  judo: [
    { q: "柔道把對手漂亮摔倒的最高得分叫什麼？", opts: ["一本", "和技", "指導", "壓制"], ans: 0 },
    { q: "是非題：柔道比賽在榻榻米墊子上進行。", opts: ["是", "否"], ans: 0 },
    { q: "柔道起源於哪一個國家？", opts: ["日本", "韓國", "中國", "巴西"], ans: 0 },
    { q: "是非題：柔道比賽可以抓對手的頭髮。", opts: ["是", "否"], ans: 1 },
    { q: "柔道的創始人是誰？", opts: ["嘉納治五郎", "三船久藏", "前田光世", "山下泰裕"], ans: 0 },
    { q: "是非題：比賽前後選手會鞠躬行禮表示尊敬。", opts: ["是", "否"], ans: 0 },
    { q: "柔道選手穿的服裝叫什麼？", opts: ["柔道服", "空手道服", "跆拳道服", "劍道服"], ans: 0 },
    { q: "是非題：柔道只比力氣，技巧不重要。", opts: ["是", "否"], ans: 1 },
    { q: "兩個「和技」加起來等於什麼？", opts: ["一本", "和技", "指導", "平手"], ans: 0 },
    { q: "是非題：奧運柔道依照體重分不同量級比賽。", opts: ["是", "否"], ans: 0 },
    { q: "柔道腰帶顏色通常代表什麼？", opts: ["段位或級別", "比賽量級", "出場順序", "紅白分組"], ans: 0 },
    { q: "是非題：把對手壓制在地上也能得分。", opts: ["是", "否"], ans: 0 }
  ],
  fence: [
    { q: "擊劍比賽用的三種劍，下列哪一個不是？", opts: ["鈍劍", "銳劍", "軍刀", "短劍"], ans: 3 },
    { q: "是非題：擊劍選手比賽時要戴面罩保護臉部。", opts: ["是", "否"], ans: 0 },
    { q: "擊劍時擊中對手，計分器會亮起什麼來表示得分？", opts: ["紅燈或綠燈", "白燈", "黃燈", "藍燈"], ans: 0 },
    { q: "是非題：銳劍可以刺中對手的全身來得分。", opts: ["是", "否"], ans: 0 },
    { q: "鈍劍的有效擊中部位主要是哪裡？", opts: ["全身", "腰部以上（含頭和手）", "軀幹", "腰部以下"], ans: 2 },
    { q: "是非題：軍刀只能用刺的，不能用砍的。", opts: ["是", "否"], ans: 1 },
    { q: "擊劍比賽的長條場地叫做什麼？", opts: ["劍道", "擊劍台", "比賽線", "警戒區"], ans: 0 },
    { q: "是非題：奧運擊劍個人賽通常先得 15 分的人獲勝。", opts: ["是", "否"], ans: 0 },
    { q: "裁判喊哪一句口令後，選手才可以開始進攻？", opts: ["預備……開始（Allez）！", "各就位（En garde）！", "準備（Prêt）！", "停止（Halte）！"], ans: 0 },
    { q: "是非題：擊劍選手的比賽服通常是白色的。", opts: ["是", "否"], ans: 0 },
    { q: "哪一種劍沒有「優先權」規則，誰先擊中誰得分？", opts: ["鈍劍", "軍刀", "銳劍", "三種劍都有優先權"], ans: 2 },
    { q: "是非題：銳劍比賽雙方同時擊中，兩個人都可以得分。", opts: ["是", "否"], ans: 0 },
    { q: "擊劍選手握劍的手要戴什麼保護？", opts: ["手套", "護胸", "面罩", "擊劍襪"], ans: 0 },
    { q: "是非題：比賽進行中可以把面罩拿下來繼續打。", opts: ["是", "否"], ans: 1 }
  ]
};


// ==============================
// 提示角色：每題一句提示（不直接講答案，幫助判斷）
// 裁判站在比賽畫面中上方／旁邊，題目框跳出來之前玩家先走過去找他，才給下一題提示，每題一次。
// ==============================

const QUESTION_HINTS = {
  "下列哪一個不是游泳比賽的四種泳式？": "四種泳式是自由、仰、蛙、蝶，有一個是把它們混在一起的比賽名稱喔！",
  "下列哪一個是跳水空中動作的名稱？": "跳水在空中會把身體抱成一團翻轉喔！",
  "仰式游泳時，選手的身體姿勢是？": "仰式就是躺在水面上，臉看著天花板喔！",
  "個人混合式比賽的泳式順序是？": "順序是先最累的蝶式，最後用最快的自由式衝刺喔！",
  "傳統羽球大約由幾根羽毛組成？": "數數看一圈羽毛，是十幾根，個位數是 6 喔！",
  "入水前把身體伸直、雙手先入水的姿勢有助於什麼？": "身體伸直像一支箭，是為了讓水花變小喔！",
  "兩個「和技」加起來等於什麼？": "兩個第二高分加起來，就變成最高分喔！",
  "哪一種劍沒有「優先權」規則，誰先擊中誰得分？": "這種劍有效部位最大，規則也最簡單，先刺中就得分喔！",
  "大力把球扣向對方桌面的攻擊叫什麼？": "用力往下扣的那一下，名字跟羽球的大力攻擊一樣喔！",
  "奧運標準游泳池長度是多少？": "奧運泳池很長，是幾十公尺，尾數是 0，想想 25 的兩倍喔！",
  "奧運跳水比賽常用的跳台高度，下列哪一個正確？": "奧運跳台很高很高，是兩層樓以上的高度喔！",
  "彈簧跳板比賽常用的高度是多少？": "彈簧板比跳台低很多，是幾公尺而已喔！",
  "擊劍時擊中對手，計分器會亮起什麼來表示得分？": "計分器會亮燈，一邊紅色一邊綠色喔！",
  "擊劍比賽用的三種劍，下列哪一個不是？": "三種劍是鈍劍、銳劍和軍刀，有一個名字不在裡面喔！",
  "擊劍比賽的長條場地叫做什麼？": "想想我們擊劍館站的那條長長的墊子，名字有「劍」喔！",
  "擊劍選手握劍的手要戴什麼保護？": "握劍的那隻手要戴東西保護，想想冬天手上戴的喔！",
  "是非題：一般桌球比賽每人連續發 2 顆球後換對方發球。": "想想發球是輪流的，發幾顆就換人，不是只發一顆喔！",
  "是非題：仰式出發是在水裡抓著出發台，不從台上跳。": "仰式臉朝上沒辦法跳水，所以是在水裡出發喔！",
  "是非題：仰式比賽中途可以翻成俯臥游完剩下的路。": "仰式從頭到尾都要躺著，不能翻過來喔！",
  "是非題：仰式游泳時臉是朝上的。": "仰式就是躺著游，臉當然朝著天花板喔！",
  "是非題：奧運擊劍個人賽通常先得 15 分的人獲勝。": "擊劍個人賽分數打得滿高的，是十幾分喔！",
  "是非題：奧運柔道依照體重分不同量級比賽。": "為了公平，體重差不多的人才會分在同一組喔！",
  "是非題：奧運桌球單打通常是七局四勝制。": "奧運單打打得比較長，先贏四局的人獲勝喔！",
  "是非題：奧運羽球有男子、女子和混合雙打項目。": "奧運羽球單打雙打都有，還有男女一起搭檔的喔！",
  "是非題：把對手壓制在地上也能得分。": "柔道不只摔倒，把對手壓住不讓他起來也算喔！",
  "是非題：擊劍選手比賽時要戴面罩保護臉部。": "劍尖朝臉刺過來，一定要戴東西保護喔！",
  "是非題：擊劍選手的比賽服通常是白色的。": "想想電視上擊劍選手穿的衣服，幾乎都是同一個顏色喔！",
  "是非題：柔道只比力氣，技巧不重要。": "柔道是「以柔克剛」，技巧比蠻力重要喔！",
  "是非題：柔道比賽可以抓對手的頭髮。": "柔道講禮貌，抓頭髮這種事當然不行喔！",
  "是非題：柔道比賽在榻榻米墊子上進行。": "想想我們柔道館的地板，就是軟軟的墊子喔！",
  "是非題：桌球擦到球桌邊緣上表面，算有效得分。": "擦到桌邊「上面」跟擦到側面不一樣，上面算進喔！",
  "是非題：桌球是空心的塑膠小球。": "捏捏看桌球的感覺，它是輕輕的、裡面沒有東西喔！",
  "是非題：桌球發球時，球要先落在自己的半邊球桌。": "發球要先彈在自己這邊，再越過網到對方那邊喔！",
  "是非題：桌球運動起源於英國。": "桌球最早是英國人吃完飯在桌上玩出來的喔！",
  "是非題：比分 20 比 20 時，要領先 2 分才能贏。": "跟桌球一樣，平手到最後要拉開兩分的差距喔！",
  "是非題：比賽中球拍碰到球網算犯規失分。": "球網不能碰，碰到就要被判失分喔！",
  "是非題：比賽前後選手會鞠躬行禮表示尊敬。": "柔道最重視禮節，開始和結束都要行禮喔！",
  "是非題：比賽時可以拉著水道繩加速前進。": "水道繩是分隔用的，拉它可是犯規喔！",
  "是非題：比賽進行中可以把面罩拿下來繼續打。": "面罩是保護臉的，比賽中拿下來太危險了喔！",
  "是非題：游泳比賽游錯水道還可以繼續比。": "每個人有自己的水道，跑到別人的水道就犯規了喔！",
  "是非題：游泳比賽轉身時要碰到池壁。": "游到盡頭要碰牆才能轉身，不然不算喔！",
  "是非題：羽球打到天花板還算有效。": "球碰到天花板就出界了，不能繼續打喔！",
  "是非題：羽球採每球得分制，贏下這一球就得 1 分。": "現在的羽球每一球都有人得分，不用等發球權喔！",
  "是非題：羽球落地前都還可以把球打回去。": "只要球還沒碰到地板，就還有機會救回來喔！",
  "是非題：肚子先拍到水面是漂亮的入水姿勢。": "肚子拍水超痛的，那是我們遊戲裡時機沒抓好的樣子喔！",
  "是非題：自由式（捷泳）打水時，雙腳上下交替踢水。": "自由式的腳像打鼓一樣，一上一下輪流踢喔！",
  "是非題：蛙式比賽時，身體要保持俯臥（臉朝下）的姿勢。": "蛙式是趴著游的，跟仰式剛好相反喔！",
  "是非題：蝶式是四種泳式裡面最輕鬆、最不費力的。": "蝶式要全身一起用力，其實是最累的喔！",
  "是非題：蝶式要雙手同時往前划。": "蝶式像蝴蝶展翅，兩隻手要一起動喔！",
  "是非題：跳水比賽可以穿著鞋子跳下水。": "跳水是光腳站在跳台上的，不穿鞋喔！",
  "是非題：跳水比賽的裁判會舉分數牌給分。": "想想守護獅裁判，他手上舉的就是分數牌喔！",
  "是非題：跳水選手入水時水花越小，通常分數越高。": "想想我們跳水遊戲，水花小才是漂亮喔！",
  "是非題：跳水選手起跳前會先在跳台邊站穩準備。": "起跳前要先側身站穩，準備好才起跳喔！",
  "是非題：軍刀只能用刺的，不能用砍的。": "軍刀跟其他兩種不一樣，它是可以用砍的喔！",
  "是非題：銳劍可以刺中對手的全身來得分。": "銳劍是三種劍裡有效部位最大的，從頭到腳都算喔！",
  "是非題：銳劍比賽雙方同時擊中，兩個人都可以得分。": "銳劍沒有優先權，同時刺中就兩邊都算喔！",
  "是非題：雙人同步跳水要兩個人動作整齊一致。": "「同步」就是兩個人要像照鏡子一樣整齊喔！",
  "柔道把對手漂亮摔倒的最高得分叫什麼？": "最高分的名字是兩個字，第一個字是「一」喔！",
  "柔道的創始人是誰？": "創始人的名字裡有「治五郎」三個字喔！",
  "柔道腰帶顏色通常代表什麼？": "腰帶顏色越深代表練得越久，跟實力等級有關喔！",
  "柔道起源於哪一個國家？": "柔道服、榻榻米都是這個國家的傳統喔！",
  "柔道選手穿的服裝叫什麼？": "想想我們柔道館穿的白色衣服，名字就是運動名加「服」喔！",
  "桌球拍兩面膠皮的顏色規定是？": "規定有一面一定要是黑色，另一面可以是鮮明的顏色喔！",
  "桌球比賽一局通常先得幾分？": "想想看，桌球一局比羽球的 21 分短很多，是十幾分喔！",
  "桌球球網的高度大約是多少？": "球網不高，大約是 15 公分多一點點，記得小數點後面是 25！",
  "比分 10 比 10 時，要領先幾分才能贏下這一局？": "平手到最後不能只贏一點點，要拉開一個小差距喔！",
  "泳鏡的主要作用是？": "泳鏡是戴在眼睛上的，想想它保護什麼、讓你看清什麼喔！",
  "發球時把球往上拋，至少要拋多高？": "拋球高度比球網高一點點，是十幾公分，尾數是 6 喔！",
  "發球時，擊球點高度不能超過多少？": "發球不能打太高，大約在一公尺多一點，尾數是 15 喔！",
  "羽球比賽一局通常先得幾分？": "羽球一局比桌球長，是二十幾分，個位數是 1 喔！",
  "羽球比賽通常先贏幾局獲勝？": "羽球通常打三局，先拿下過半的局數就贏喔！",
  "羽球網中央的高度大約是多少？": "球網大約到大人的胸口，是一點五幾公尺喔！",
  "自由式比賽中選手通常用哪種泳姿最快？": "自由式幾乎大家都用左右手輪流划的那種，也就是我們遊戲裡划的喔！",
  "自由式（捷泳）划水時，兩隻手臂是怎麼動的？": "想想我們遊戲裡左右鍵交替划水，手臂也是輪流的喔！",
  "蛙式游泳時，頭和手臂的動作是？": "蛙式手在胸前畫圓，頭會抬起來換氣喔！",
  "蛙式的腿部動作像哪種動物？": "蛙式的名字就告訴你答案了，想想池塘裡跳的動物喔！",
  "蝶式的腿部打水動作叫什麼？": "蝶式的腳一起上下擺，像海裡最會跳的動物喔！",
  "裁判喊哪一句口令後，選手才可以開始進攻？": "口令有三段，最後喊「開始」才能動喔！",
  "跳水動作中，身體在空中向後翻轉一圈叫什麼？": "往後翻的空翻，名字就把方向寫出來了喔！",
  "跳水評分主要看下列哪一項？": "裁判看的是起跳、空中動作和入水那一下喔！",
  "跳起來大力把羽球往下打的攻擊叫什麼？": "跳起來往下扣的那一下，名字跟桌球的大力攻擊一樣喔！",
  "鈍劍的有效擊中部位主要是哪裡？": "鈍劍只算身體中間那一塊，手腳頭都不算喔！"
};

function hintForQuestion(q) {
  let key = q ? q.q.replace(/^【[^】]+】/, "") : "";
  if (key && QUESTION_HINTS[key]) return QUESTION_HINTS[key];
  return "慢慢想想看，這題跟這個運動的規則有關喔！";
}

// ==============================
// 程式合成音樂（WebAudio，不需外部音樂檔）
// 主畫面（標題/選角/地圖/背包/結算）一首，五館各一首。
// 瀏覽器自動播放限制：第一次點畫面、點 START 或按鍵後才建立/喚醒 AudioContext。
// ==============================

const MUSIC_BUTTON = { x: 18, y: 646, w: 54, h: 54 };
const FULLSCREEN_BUTTON = { x: 1208, y: 646, w: 54, h: 54 }; // 右下角全螢幕按鈕，點中間有效，按 F 也可切換
let musicEnabled = true;
let musicCtx = null;
let musicMaster = null;      // 總音量（接既有音量滑桿）
let musicTrackGain = null;   // 目前這首的 gain（切換時淡出）
let musicTimer = null;
let musicCurrentId = null;
let musicPendingId = null;
let musicSwitchToken = 0;
let musicStep = 0;
let musicNextTime = 0;
let musicNoiseBuffer = null;

// 每首 32 個八分音符步進（4 小節）循環；0 = 休止。melody/bass 用 MIDI 音高。
const MUSIC_TRACKS = {
  // 主畫面：輕鬆動森風，木琴/鋼琴感三角波，C 大調五聲、輕快
  main: {
    bpm: 112, wave: "triangle", melodyGain: 0.15, noteLen: 0.42, filter: 2600,
    melody: [72,0,76,79, 81,79,76,0, 74,0,76,74, 72,0,0,0,
             72,0,76,79, 84,81,79,76, 74,76,74,71, 72,0,0,0],
    bass:   [48,0,0,0, 55,0,0,0, 53,0,0,0, 55,0,0,0,
             48,0,0,0, 55,0,0,0, 53,0,55,0, 48,0,0,0],
    drum: "x...o...x...o...x...o...x...o..."
  },
  // 桌球：輕快彈跳，短促方波撥弦、左右聲道交替像乒乓球來回
  tt: {
    bpm: 134, wave: "square", melodyGain: 0.07, noteLen: 0.16, filter: 3400, pingpong: true, fx: "ball",
    melody: [79,0,84,0, 79,0,76,0, 81,0,84,0, 86,0,84,0,
             79,0,84,0, 88,0,86,0, 84,0,81,0, 79,0,0,0],
    bass:   [48,0,55,0, 48,0,55,0, 53,0,60,0, 55,0,62,0,
             48,0,55,0, 50,0,57,0, 53,0,55,0, 48,0,0,0],
    drum: "x.o.x.o.x.o.x.o.x.o.x.o.x.o.x.o."
  },
  // 羽球：明亮跳躍，正弦琶音上下飛
  bad: {
    bpm: 124, wave: "sine", melodyGain: 0.16, noteLen: 0.34, filter: 3000, fx: "whoosh",
    melody: [76,79,84,79, 81,79,76,74, 76,79,84,88, 86,84,81,0,
             74,79,83,79, 81,84,81,79, 76,74,72,74, 76,0,0,0],
    bass:   [48,0,0,55, 0,0,53,0, 50,0,0,57, 0,0,55,0,
             48,0,0,55, 0,0,53,0, 55,0,53,0, 48,0,0,0],
    drum: "x..o..x.x..o..x.x..o..x.x..o..x."
  },
  // 游泳：流動波浪感，慢、長音、低通柔和
  swim: {
    bpm: 82, wave: "sine", melodyGain: 0.17, noteLen: 1.15, filter: 1500, waveNoise: true,
    melody: [69,0,0,72, 0,0,76,0, 0,74,0,0, 72,0,0,0,
             67,0,0,71, 0,0,74,0, 0,72,0,69, 0,0,0,0],
    bass:   [45,0,0,0, 0,0,0,0, 41,0,0,0, 0,0,0,0,
             43,0,0,0, 0,0,0,0, 45,0,0,0, 0,0,0,0],
    drum: "................................"
  },
  // 柔道：沉穩鼓點＋日式五聲音階（都節調式色彩），低通鋸齒撥弦
  judo: {
    bpm: 92, wave: "sawtooth", melodyGain: 0.07, noteLen: 0.5, filter: 1200, taiko: true,
    melody: [69,0,0,72, 0,74,0,0, 76,0,74,72, 69,0,0,0,
             69,0,0,72, 0,74,0,79, 76,0,74,0, 69,0,0,0],
    bass:   [45,0,0,0, 0,0,45,0, 41,0,0,0, 0,0,43,0,
             45,0,0,0, 0,0,45,0, 43,0,41,0, 45,0,0,0],
    drum: "X...x...X...x...X...x...X.X.x..."
  },
  // 擊劍：緊張快速，弦樂感鋸齒短音＋低音八分脈衝，A 小調
  fence: {
    bpm: 146, wave: "sawtooth", melodyGain: 0.06, noteLen: 0.2, filter: 2200, fx: "clang",
    melody: [81,0,80,81, 83,0,81,0, 79,0,81,0, 76,0,0,0,
             81,0,80,81, 84,0,83,0, 81,79,76,74, 76,0,0,0],
    bass:   [45,45,45,45, 45,45,45,45, 41,41,41,41, 43,43,43,43,
             45,45,45,45, 45,45,45,45, 40,40,40,40, 45,45,45,45],
    drum: "x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x."
  },
  // 跳水最終挑戰：清亮水花感，木琴高音跳躍＋波浪水聲，頒獎感
  dive: {
    bpm: 104, wave: "triangle", melodyGain: 0.16, noteLen: 0.5, filter: 3200, waveNoise: true,
    melody: [76,0,79,84, 0,81,79,76, 74,0,76,79, 81,0,0,0,
             76,0,79,84, 88,86,84,81, 79,81,79,76, 72,0,0,0],
    bass:   [48,0,0,0, 55,0,0,0, 53,0,0,0, 55,0,0,0,
             48,0,0,0, 55,0,0,0, 53,0,55,0, 48,0,0,0],
    drum: "x...o...x...o...x...o...x.o.o..."
  }
};

function desiredMusicId() {
  if (scene === "olympic-hall") return "dive";
  if (scene === "game" && g && sports[g.i]) return sports[g.i].id;
  return "main";
}

function midiFreq(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function applyMusicVolume() {
  if (!musicCtx || !musicMaster) return;
  let v = musicEnabled ? volumeLevel * 0.55 : 0;
  musicMaster.gain.setTargetAtTime(v, musicCtx.currentTime, 0.05);
}

// 第一次使用者互動（點畫面/START/按鍵）時呼叫，符合自動播放限制
function unlockMusic() {
  if (!musicCtx) {
    let AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    musicCtx = new AC();
    musicMaster = musicCtx.createGain();
    musicMaster.gain.value = musicEnabled ? volumeLevel * 0.55 : 0;
    musicMaster.connect(musicCtx.destination);
    // 預先做一段白噪音給打擊/水聲用
    let len = musicCtx.sampleRate;
    musicNoiseBuffer = musicCtx.createBuffer(1, len, musicCtx.sampleRate);
    let data = musicNoiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }
  if (musicCtx.state === "suspended") musicCtx.resume();
  updateMusicForScene();
}

function musicNote(midi, time, dur, wave, gainVal, filterFreq, pan) {
  let osc = musicCtx.createOscillator();
  let gn = musicCtx.createGain();
  osc.type = wave;
  osc.frequency.value = midiFreq(midi);
  gn.gain.setValueAtTime(0, time);
  gn.gain.linearRampToValueAtTime(gainVal, time + 0.012);
  gn.gain.exponentialRampToValueAtTime(0.0001, time + dur);
  let node = gn;
  if (filterFreq) {
    let f = musicCtx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = filterFreq;
    gn.connect(f);
    node = f;
  }
  if (pan !== undefined && musicCtx.createStereoPanner) {
    let p = musicCtx.createStereoPanner();
    p.pan.value = pan;
    node.connect(p);
    node = p;
  }
  osc.connect(gn);
  node.connect(musicTrackGain);
  osc.start(time);
  osc.stop(time + dur + 0.05);
}

function musicDrum(kind, time, taiko) {
  if (kind === "X" || (taiko && kind === "x")) {
    // 太鼓：正弦音高下滑
    let osc = musicCtx.createOscillator();
    let gn = musicCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(kind === "X" ? 130 : 100, time);
    osc.frequency.exponentialRampToValueAtTime(45, time + 0.22);
    gn.gain.setValueAtTime(kind === "X" ? 0.5 : 0.28, time);
    gn.gain.exponentialRampToValueAtTime(0.0001, time + 0.28);
    osc.connect(gn);
    gn.connect(musicTrackGain);
    osc.start(time);
    osc.stop(time + 0.32);
    return;
  }
  if (!musicNoiseBuffer) return;
  let src = musicCtx.createBufferSource();
  src.buffer = musicNoiseBuffer;
  let f = musicCtx.createBiquadFilter();
  f.type = "highpass";
  f.frequency.value = kind === "x" ? 5000 : 7000;
  let gn = musicCtx.createGain();
  let dur = kind === "x" ? 0.05 : 0.035;
  gn.gain.setValueAtTime(kind === "x" ? 0.1 : 0.06, time);
  gn.gain.exponentialRampToValueAtTime(0.0001, time + dur);
  src.connect(f);
  f.connect(gn);
  gn.connect(musicTrackGain);
  src.start(time, Math.random() * 0.5);
  src.stop(time + dur + 0.02);
}

function musicWaveNoise(time, dur) {
  if (!musicNoiseBuffer) return;
  let src = musicCtx.createBufferSource();
  src.buffer = musicNoiseBuffer;
  src.loop = true;
  let f = musicCtx.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.setValueAtTime(400, time);
  f.frequency.linearRampToValueAtTime(900, time + dur / 2);
  f.frequency.linearRampToValueAtTime(400, time + dur);
  let gn = musicCtx.createGain();
  gn.gain.setValueAtTime(0, time);
  gn.gain.linearRampToValueAtTime(0.035, time + dur / 2);
  gn.gain.linearRampToValueAtTime(0, time + dur);
  src.connect(f);
  f.connect(gn);
  gn.connect(musicTrackGain);
  src.start(time);
  src.stop(time + dur + 0.05);
}


// 運動音效層：桌球彈跳／羽球揮拍呼聲／擊劍金屬刺擊，貼合各館感覺
function musicBallTick(time, pan) {
  if (!musicNoiseBuffer) return;
  let src = musicCtx.createBufferSource(); src.buffer = musicNoiseBuffer;
  let f = musicCtx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2600; f.Q.value = 6;
  let gn = musicCtx.createGain();
  gn.gain.setValueAtTime(0.16, time);
  gn.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
  let node = gn;
  if (musicCtx.createStereoPanner) { let p = musicCtx.createStereoPanner(); p.pan.value = pan; gn.connect(p); node = p; }
  src.connect(f); f.connect(gn); node.connect(musicTrackGain);
  src.start(time, Math.random() * 0.5); src.stop(time + 0.07);
}
function musicWhoosh(time) {
  if (!musicNoiseBuffer) return;
  let src = musicCtx.createBufferSource(); src.buffer = musicNoiseBuffer; src.loop = true;
  let f = musicCtx.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 2.2;
  f.frequency.setValueAtTime(500, time);
  f.frequency.exponentialRampToValueAtTime(2400, time + 0.13);
  f.frequency.exponentialRampToValueAtTime(600, time + 0.26);
  let gn = musicCtx.createGain();
  gn.gain.setValueAtTime(0, time);
  gn.gain.linearRampToValueAtTime(0.07, time + 0.12);
  gn.gain.linearRampToValueAtTime(0, time + 0.27);
  src.connect(f); f.connect(gn); gn.connect(musicTrackGain);
  src.start(time); src.stop(time + 0.3);
}
function musicClang(time) {
  [5230, 7140, 9320].forEach((fr, i) => {
    let osc = musicCtx.createOscillator(); osc.type = "sine"; osc.frequency.value = fr;
    let gn = musicCtx.createGain();
    gn.gain.setValueAtTime(0.028 - i * 0.007, time);
    gn.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
    osc.connect(gn); gn.connect(musicTrackGain);
    osc.start(time); osc.stop(time + 0.2);
  });
}

function scheduleMusicStep(track, step, time) {
  let mel = track.melody[step];
  if (mel) {
    let pan = track.pingpong ? (step % 4 === 0 ? -0.55 : 0.55) : undefined;
    musicNote(mel, time, track.noteLen, track.wave, track.melodyGain, track.filter, pan);
    // 木琴/鋼琴感：主畫面加一層輕柔高八度泛音
    if (track.wave === "triangle") {
      musicNote(mel + 12, time, track.noteLen * 0.6, "sine", track.melodyGain * 0.35, track.filter);
    }
  }
  let bas = track.bass[step];
  if (bas) {
    musicNote(bas, time, Math.min(0.9, track.noteLen + 0.25), "sine", 0.13, 900);
  }
  let d = track.drum[step];
  if (d && d !== ".") musicDrum(d, time, track.taiko);
  if (track.waveNoise && step % 16 === 0) {
    musicWaveNoise(time, (60 / track.bpm) * 8);
  }
  if (track.fx === "ball" && step % 2 === 0) musicBallTick(time, step % 4 === 0 ? -0.6 : 0.6);
  if (track.fx === "whoosh" && step % 8 === 4) musicWhoosh(time);
  if (track.fx === "clang" && step % 8 === 0) musicClang(time);
}

function startMusicTrack(id) {
  if (!musicCtx || !musicEnabled) return;
  let track = MUSIC_TRACKS[id];
  if (!track) return;
  musicCurrentId = id;
  musicPendingId = null;
  musicTrackGain = musicCtx.createGain();
  musicTrackGain.gain.setValueAtTime(0, musicCtx.currentTime);
  musicTrackGain.gain.linearRampToValueAtTime(1, musicCtx.currentTime + 0.45);
  musicTrackGain.connect(musicMaster);
  musicStep = 0;
  musicNextTime = musicCtx.currentTime + 0.08;
  let stepDur = 60 / track.bpm / 2;
  musicTimer = setInterval(() => {
    if (!musicCtx) return;
    while (musicNextTime < musicCtx.currentTime + 0.16) {
      scheduleMusicStep(track, musicStep, musicNextTime);
      musicStep = (musicStep + 1) % 32;
      musicNextTime += stepDur;
    }
  }, 30);
}

function stopMusicTrack(fadeSec) {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  if (musicTrackGain && musicCtx) {
    let old = musicTrackGain;
    old.gain.cancelScheduledValues(musicCtx.currentTime);
    old.gain.setTargetAtTime(0, musicCtx.currentTime, fadeSec / 3);
    setTimeout(() => { try { old.disconnect(); } catch (e) {} }, fadeSec * 1000 + 120);
  }
  musicTrackGain = null;
  musicCurrentId = null;
}

// 依目前畫面決定要播哪首；進館切該館、回地圖切回主畫面，淡入淡出不重疊
function updateMusicForScene() {
  if (!musicCtx || !musicEnabled) return;
  let want = desiredMusicId();
  if (want === musicCurrentId || want === musicPendingId) return;
  let token = ++musicSwitchToken;
  if (!musicCurrentId) {
    startMusicTrack(want);
    return;
  }
  musicPendingId = want;
  stopMusicTrack(0.38);
  setTimeout(() => {
    if (token !== musicSwitchToken || !musicEnabled) return;
    // 等待期間畫面可能又變了，以最新畫面為準
    startMusicTrack(desiredMusicId());
  }, 400);
}

function toggleMusic() {
  musicEnabled = !musicEnabled;
  musicSwitchToken++;
  if (!musicEnabled) {
    musicPendingId = null;
    stopMusicTrack(0.25);
    applyMusicVolume();
  } else {
    unlockMusic();
    applyMusicVolume();
    updateMusicForScene();
  }
}

// 答對/答錯明顯不同音效（五館＋跳水共用）：
// 答對＝上揚開心琶音（do-mi-sol-do 高音閃亮）；答錯＝低沉下行嗡鳴（低音往下掉）。
// 音量跟音樂音量滑桿連動，靜音（喇叭關）時不播；播放時音樂短暫變小聲不打架。
function playAnswerSfx(ok) {
  unlockMusic();
  if (!musicCtx || !musicEnabled || volumeLevel <= 0.01) return;
  if (musicCtx.state === "suspended") musicCtx.resume();
  let t = musicCtx.currentTime;
  if (musicMaster) {
    let base = volumeLevel * 0.55;
    musicMaster.gain.cancelScheduledValues(t);
    musicMaster.gain.setTargetAtTime(base * 0.35, t, 0.03);
    musicMaster.gain.setTargetAtTime(base, t + (ok ? 0.55 : 0.7), 0.15);
  }
  let vol = 0.05 + volumeLevel * 0.22; // 跟音量滑桿連動
  if (ok) {
    [72, 76, 79, 84].forEach((m, i) => { // 上揚琶音
      let osc = musicCtx.createOscillator(), gn = musicCtx.createGain();
      osc.type = "triangle"; osc.frequency.value = midiFreq(m);
      let at = t + i * 0.09;
      gn.gain.setValueAtTime(0, at);
      gn.gain.linearRampToValueAtTime(vol, at + 0.015);
      gn.gain.exponentialRampToValueAtTime(0.0001, at + 0.42);
      osc.connect(gn); gn.connect(musicCtx.destination);
      osc.start(at); osc.stop(at + 0.48);
    });
  } else {
    [50, 46, 41].forEach((m, i) => { // 低沉下行
      let osc = musicCtx.createOscillator(), gn = musicCtx.createGain();
      osc.type = "sawtooth"; osc.frequency.value = midiFreq(m);
      let at = t + i * 0.16;
      osc.frequency.setValueAtTime(midiFreq(m), at);
      osc.frequency.exponentialRampToValueAtTime(midiFreq(m - 3), at + 0.2);
      gn.gain.setValueAtTime(0, at);
      gn.gain.linearRampToValueAtTime(vol * 0.8, at + 0.02);
      gn.gain.exponentialRampToValueAtTime(0.0001, at + 0.3);
      let flt = musicCtx.createBiquadFilter(); flt.type = "lowpass"; flt.frequency.value = 700;
      osc.connect(flt); flt.connect(gn); gn.connect(musicCtx.destination);
      osc.start(at); osc.stop(at + 0.36);
    });
  }
}

function drawMusicButton() {
  let b = musicButtonRect();
  let hover = inside(b.x, b.y, b.w, b.h);
  push();
  rectMode(CORNER);
  noStroke();
  fill(120, 90, 55, 70);
  circle(b.x + b.w / 2, b.y + b.h / 2 + 3, b.w);
  fill(hover ? "#FFE9A8" : "#FFF5DF");
  stroke("#D9B878");
  strokeWeight(3);
  circle(b.x + b.w / 2, b.y + b.h / 2, b.w);
  // 喇叭圖形（不用 emoji）
  let cx = b.x + b.w / 2;
  let cy = b.y + b.h / 2;
  noStroke();
  fill("#8A6A45");
  rect(cx - 14, cy - 5, 8, 10, 2);
  triangle(cx - 7, cy - 5, cx - 7, cy + 5, cx + 3, cy + 12);
  triangle(cx - 7, cy - 5, cx + 3, cy - 12, cx + 3, cy + 12);
  if (musicEnabled) {
    noFill();
    stroke("#8A6A45");
    strokeWeight(3);
    arc(cx + 5, cy, 16, 16, -0.9, 0.9);
    arc(cx + 5, cy, 26, 26, -0.9, 0.9);
  } else {
    stroke("#C45A4A");
    strokeWeight(4);
    line(cx - 13, cy + 13, cx + 15, cy - 13);
  }
  pop();
}

// ==============================
// 初始化與非同步資源載入
// ==============================

function releaseNameInputFocus() {
  // 選角後命名框會隱藏；若它仍保持聚焦，方向鍵事件會被輸入框攔截，
  // 地圖還能點滑鼠走，但柔道館只能方向鍵就會卡住不出題。必須主動 blur 並把焦點還給 canvas。
  if (nameInput && nameInput.elt) nameInput.elt.blur();
  if (gameCanvas && gameCanvas.elt) gameCanvas.elt.focus();
}

function setup() {
  // 每次重新整理頁面都從頭開始：清空角色、名字與小背包紀錄（不讀 localStorage）
  scene = "intro";
  selectedChar = -1;
  playerName = "";
  nameError = "";
  medals = new Set();
  unlockedCards = new Set();
  playRecords = {};
  lastQuestionSets = loadQuestionHistory(); // 重新整理後第一抽也避開上次那組
  dialogue = null;
  olympicDialogue = null;
  olympicIgnored = false;
  near = -1;
  ignored = -1;
  g = null;
  result = null;
  olympicHallVisited = false;
  olympicDiveCleared = false;
  olympicDiveAttempts = 0;
  olympicDiveBest = 0;
  dive = null;
  settingsConfirm = "";
  controlMode = detectControlMode();
  controlGuideOpen = false;
  controlGuideShown = false;
  joy = { active: false, dx: 0, dy: 0, knobX: 0, knobY: 0 };
  portraitReminderOpen = false;
  portraitPausedAt = 0;
  portraitPausedTotal = 0;
  portraitPausedMusic = false;
  portraitPausedVideo = false;
  portraitResumeAtFrame = -1;
  pendingSave = loadSaveData();
  if (pendingSave && saveIsAllCollected(pendingSave)) {
    // 全部集齊（五館完成＋進過奧運館）：下次重新整理一定重新開始，不跳續玩。
    clearSaveData();
    pendingSave = null;
  }
  savePromptOpen = !!pendingSave;
  if (savePromptOpen) scene = "save-prompt";
  pixelDensity(1); // 效能：全螢幕固定 1 倍像素，retina 不再 4 倍面積硬畫；圖片平滑開啟保持清晰
  let cv = createCanvas(window.innerWidth || windowWidth, window.innerHeight || windowHeight);
  if (drawingContext) { drawingContext.imageSmoothingEnabled = true; drawingContext.imageSmoothingQuality = "high"; }
  gameCanvas = cv;
  cv.style("display", "block");
  cv.style("position", "fixed");
  cv.style("left", "0");
  cv.style("top", "0");
  cv.style("width", "100vw");
  cv.style("height", "100vh");
  cv.style("width", "100dvw");
  cv.style("height", "100dvh");
  cv.style("margin", "0");
  cv.style("padding", "0");
  cv.style("border", "0");
  cv.style("overflow", "hidden");
  document.documentElement.style.margin = "0";
  document.documentElement.style.padding = "0";
  document.documentElement.style.width = "100%";
  document.documentElement.style.height = "100%";
  document.documentElement.style.overflow = "hidden";
  document.documentElement.style.background = "#79C7E3";
  document.body.style.margin = "0";
  document.body.style.padding = "0";
  document.body.style.width = "100%";
  document.body.style.height = "100%";
  document.body.style.overflow = "hidden";
  document.body.style.background = "#79C7E3";
  document.body.style.touchAction = "none";

  cv.elt.tabIndex = 0;
  cv.elt.focus();
  fitView();

  loadImage("遊戲主畫面 .PNG", img => { mainScreenImg = img; }, () => { mainScreenImg = null; });
  loadImage("標題畫面.jpg", img => { titleImg = img; }, () => { titleImg = null; });
  loadImage("桌球館背景橫向.png", img => { tableTennisImg = img; }, () => { tableTennisImg = null; });
  loadImage("柔道場館.PNG", img => { judoVenueImg = img; }, () => { judoVenueImg = null; });
  loadImage("擊劍場館.PNG", img => { fencingVenueImg = img; }, () => { fencingVenueImg = null; });
  loadImage("羽球場館.PNG", img => { badmintonVenueImg = img; }, () => { badmintonVenueImg = null; });
  loadImage("奧運館守護獅.png", img => { olympicGuideImg = img; }, () => { olympicGuideImg = null; });
  loadImage("小知識狗狗.png", img => { triviaDogImg = img; }, () => { triviaDogImg = null; });
  loadImage("跳水場館.PNG", img => { diveVenueImg = img; }, () => { diveVenueImg = null; });
  loadImage("奧運之星頒獎背景.PNG", img => { awardVenueImg = img; }, () => { awardVenueImg = null; });
  loadImage("奧運之星獎盃.png", img => { awardTrophyImg = img; }, () => { awardTrophyImg = null; });
  loadImage("守護獅側面頒獎.png", img => { awardLionSideImg = img; }, () => { awardLionSideImg = null; });

  const COACH_FILES = { tt: "教練桌球熊.png", bad: "教練羽球企鵝.png", swim: "教練游泳水獺.png", judo: "教練柔道狗.png", fence: "教練擊劍貓.png", dive: "教練跳水守護獅.png" };
  Object.keys(COACH_FILES).forEach(k => {
    loadImage(COACH_FILES[k], img => { coachImgs[k] = img; }, () => { coachImgs[k] = null; });
  });

  sports.forEach(s => {
    loadImage(
      s.avatarFile,
      img => { avatarImgs[s.id] = img; },
      () => { avatarImgs[s.id] = null; }
    );
  });

  CHARACTERS.forEach((ch, ci) => {
    ["front", "back", "left", "right"].forEach(dir => {
      let f = ch.files[dir];
      if (!f) return;
      loadImage(f, img => {
        cleanSpriteImage(img);
        walkImgs[ci][dir] = img;
      }, () => {
        walkImgs[ci][dir] = null;
        console.error("無法載入角色走路素材：" + f);
      });
    });
  });

  // 柔道精靈讀「角色柔道」資料夾：被過肩摔四格、推倒別人、柔道館走動都是柔道服版。
  CHARACTERS.forEach((ch, ci) => {
    ["throw", "thrown"].forEach(kind => {
      loadImage(ch.judo[kind], img => { judoImgs[ci][kind] = img; }, () => {
        judoImgs[ci][kind] = null;
        console.error("無法載入柔道精靈素材：" + ch.judo[kind]);
      });
    });
    ["front", "back", "left", "right"].forEach(dir => {
      loadImage(ch.judoWalk[dir], img => { cleanSpriteImage(img); judoWalkImgs[ci][dir] = img; },
        () => { judoWalkImgs[ci][dir] = null; });
    });
  });

  // 桌球精靈讀「角色桌球」資料夾（整套重做乾淨版）：每格一個人、一張臉、一把紅拍。
  CHARACTERS.forEach((ch, ci) => {
    ["smash", "face"].forEach(kind => {
      loadImage(ch.tt[kind], img => { ttImgs[ci][kind] = img; }, () => {
        ttImgs[ci][kind] = null;
        console.error("無法載入桌球精靈素材：" + ch.tt[kind]);
      });
    });
  });

  // 擊劍精靈讀「角色擊劍」資料夾：每格一個人、一個頭盔、一把劍，不重疊。
  CHARACTERS.forEach((ch, ci) => {
    ["red", "blue"].forEach(kind => {
      loadImage(ch.fence[kind], img => { fenceImgs[ci][kind] = img; }, () => {
        fenceImgs[ci][kind] = null;
        console.error("無法載入擊劍精靈素材：" + ch.fence[kind]);
      });
    });
  });

  CHARACTERS.forEach((ch, ci) => {
    ["smash", "hit"].forEach(kind => {
      let f = ch.bad[kind];
      loadImage(f, img => { keepLargestSpriteComponent(img); badImgs[ci][kind] = img; }, () => {
        badImgs[ci][kind] = null;
        console.error("無法載入羽球精靈素材：" + f);
      });
    });
  });

  loadImage("游泳場館.PNG", img => { swimmingVenueImg = img; }, () => { swimmingVenueImg = null; });
  CHARACTERS.forEach((ch, ci) => {
    ["swim", "drown"].forEach(kind => {
      let f = ch.swim[kind]; // 男1也是讀「角色游泳」資料夾的新圖，不用拼圖版
      loadImage(f, img => { swimImgs[ci][kind] = img; }, () => { swimImgs[ci][kind] = null; });
    });
  });
  // 跳水精靈讀「角色跳水」資料夾。
  CHARACTERS.forEach((ch, ci) => {
    loadImage(ch.dive, img => { diveImgs[ci] = img; }, () => { diveImgs[ci] = null; });
  });

  nameInput = createInput("");
  nameInput.attribute("placeholder", "輸入你的名字");
  nameInput.attribute("maxlength", "10");
  nameInput.style("position", "fixed");
  nameInput.style("z-index", "9999");
  nameInput.style("pointer-events", "auto");
  nameInput.style("touch-action", "manipulation");
  nameInput.style("user-select", "text");
  nameInput.style("-webkit-user-select", "text");
  nameInput.style("text-align", "center");
  nameInput.style("font-weight", "bold");
  nameInput.style("color", "#5B4636");
  nameInput.style("background", "#FFFEF7");
  nameInput.style("border", "3px solid #D9B878");
  nameInput.style("box-shadow", "0 4px 0 rgba(160,120,70,0.25)");
  nameInput.style("font-family", "sans-serif");
  nameInput.style("border-radius", "999px");
  nameInput.style("outline", "none");
  nameInput.style("box-sizing", "border-box");
  nameInput.value("");
  nameInput.hide();
  nameInput.elt.addEventListener("input", () => { nameError = ""; });
  // 點命名框時只聚焦輸入，不讓 canvas 的 mousePressed 攔截（否則游標進不去、打不了字）
  ["mousedown", "touchstart", "click"].forEach(ev => {
    nameInput.elt.addEventListener(ev, e => {
      e.stopPropagation();
      nameInput.elt.focus();
    });
  });
  nameInput.elt.addEventListener("keydown", e => {
    if (scene === "character-select") e.stopPropagation();
    else releaseNameInputFocus();
  });
  nameInput.elt.addEventListener("keyup", e => {
    if (scene === "character-select") e.stopPropagation();
  });

  openingVideo = createVideo("開場動畫.MP4");
  openingVideo.hide();
  openingVideo.elt.muted = true;
  openingVideo.elt.loop = false;
  openingVideo.elt.playsInline = true;
  openingVideo.elt.addEventListener("ended", () => {
    if (scene === "intro") {
      scene = "start";
    }
  });
  openingVideo.elt.addEventListener("error", () => {
    if (scene === "intro") {
      scene = "start";
    }
  });

  let playback = openingVideo.elt.play();
  if (playback) {
    playback.catch(() => {
      if (scene === "intro") {
        scene = "start";
      }
    });
  }

  textFont("sans-serif");
  textAlign(CENTER, CENTER);
  frameRate(60);
  noStroke();

  if (typeof masterVolume === "function") {
    masterVolume(volumeLevel);
  }

  window.addEventListener("blur", () => {
    held.clear();
  });
  // 未玩完就退出/重新整理：離開前自動存檔，下次開啟問要續玩還是重開。
  window.addEventListener("beforeunload", () => { saveGame(); });
  window.addEventListener("pagehide", () => { saveGame(); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveGame();
  });
  // 進出全螢幕自動 resize，畫面填滿、點擊座標與命名框位置同步
  document.addEventListener("fullscreenchange", () => {
    setTimeout(resizeGameCanvas, 60);
  });
  document.addEventListener("webkitfullscreenchange", () => {
    setTimeout(resizeGameCanvas, 60);
  });
  window.addEventListener("resize", () => { resizeGameCanvas(); }); // 響應式：視窗尺寸變就重算滿版
  if (window.visualViewport) window.visualViewport.addEventListener("resize", () => { resizeGameCanvas(); });
  window.addEventListener("orientationchange", () => {
    setTimeout(resizeGameCanvas, 120);
  });
}

// ==============================
// 配合螢幕大小：全螢幕延展縮放
// ==============================

function fitView() {
  // 真全螢幕滿版無邊條：1280x720 邏輯內容完整顯示不裁切（五館招牌、引導員、
  // 背包與設定、場館人物都不被擠出畫面）；viewVisible 是實際螢幕對應的邏輯範圍，
  // 主畫面地圖與各場館背景都填滿 viewVisible，不留上下左右邊條。
  const vw = max(1, window.innerWidth || windowWidth);
  const vh = max(1, window.innerHeight || windowHeight);
  const scale = min(vw / W, vh / H);
  viewScaleX = scale;
  viewScaleY = scale;
  viewOX = (vw - W * scale) / 2;
  viewOY = (vh - H * scale) / 2;
  viewVisible = { x: -viewOX / scale, y: -viewOY / scale, w: vw / scale, h: vh / scale };
}
// UI 錨定實際可見範圍邊緣：全螢幕時貼齊螢幕安全區，不被擠出畫面
function dtFactor() {
  if (frameCountLogic === portraitResumeAtFrame) return 0; // 直拿轉橫拿恢復第一幀不跳動
  // 以 60fps 為基準換算移動量：機器慢、幀率低時人物速度不變慢
  let dt = (typeof deltaTime === "number" && deltaTime > 0) ? deltaTime : 16.7;
  return constrain(dt / 16.7, 0.5, 2.5);
}
function safeLeft(m = 18) { return viewVisible.x + m; }
function safeRight(m = 18) { return viewVisible.x + viewVisible.w - m; }
function safeTop(m = 16) { return viewVisible.y + m; }
function safeBottom(m = 18) { return viewVisible.y + viewVisible.h - m; }
// 背景 cover 填滿實際可見範圍：單張裁切填滿，不上下拼接、不重疊第二張。
// 預縮放快取：背景只在載入/視窗尺寸改變時縮放一次，每幀只貼一張快取圖，不再每幀大圖縮放。
let bgCache = new Map();
function cachedCoverImage(img, dw, dh) {
  if (!img || !img.width || !img.height) return null;
  if (img.elt && img.elt.tagName === "VIDEO") return null; // 影片逐幀變，不快取
  let key = (img._bgCacheId || (img._bgCacheId = Math.random().toString(36).slice(2))) +
    "|" + round(dw) + "x" + round(dh);
  let hit = bgCache.get(key);
  if (hit) return hit;
  if (bgCache.size > 12) bgCache.clear(); // 尺寸一直變時避免快取無限長大
  let srcRatio = img.width / img.height;
  let dstRatio = dw / dh;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (srcRatio > dstRatio) { sw = img.height * dstRatio; sx = (img.width - sw) / 2; }
  else { sh = img.width / dstRatio; sy = (img.height - sh) / 2; }
  // 快取解析度上限 1920 寬，夠清晰又不拖慢
  let cw = max(2, round(min(dw, 1920)));
  let ch = max(2, round(cw * dh / dw));
  let g2 = createGraphics(cw, ch);
  g2.pixelDensity(1);
  if (g2.drawingContext) { g2.drawingContext.imageSmoothingEnabled = true; g2.drawingContext.imageSmoothingQuality = "high"; }
  g2.image(img, 0, 0, cw, ch, sx, sy, sw, sh);
  bgCache.set(key, g2);
  return g2;
}
function drawCoverImage(img, dx, dy, dw, dh) {
  if (!img || !img.width || !img.height) return false;
  dx = dx === undefined ? viewVisible.x : dx;
  dy = dy === undefined ? viewVisible.y : dy;
  dw = dw === undefined ? viewVisible.w : dw;
  dh = dh === undefined ? viewVisible.h : dh;
  let cached = cachedCoverImage(img, dw, dh);
  push(); imageMode(CORNER);
  if (cached) {
    image(cached, dx, dy, dw, dh);
  } else {
    let srcRatio = img.width / img.height;
    let dstRatio = dw / dh;
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (srcRatio > dstRatio) { sw = img.height * dstRatio; sx = (img.width - sw) / 2; }
    else { sh = img.width / dstRatio; sy = (img.height - sh) / 2; }
    image(img, dx, dy, dw, dh, sx, sy, sw, sh);
  }
  pop();
  return true;
}
// 場館背景只畫一張 cover 快取圖填滿可見範圍（舊版再疊一張 1280x720 原圖，
// 非 16:9 時上下露出錯位條＝背景重疊屋頂，而且每幀兩張大圖縮放拖慢整體）。
function drawVenueImage(img) {
  if (!img || !img.width) return false;
  return drawCoverImage(img);
}
function fillVisible(colorValue) {
  push(); rectMode(CORNER); noStroke(); fill(colorValue);
  rect(viewVisible.x, viewVisible.y, viewVisible.w, viewVisible.h); pop();
}
// 主畫面地圖填滿：把 1280x720 地圖座標等比拉伸到實際可見範圍（viewVisible），
// 地圖單張填滿整個螢幕，不留邊條、不複製圖示/招牌。走路與點擊座標用同一組換算。
function mapFillScaleX() { return viewVisible.w / W; }
function mapFillScaleY() { return viewVisible.h / H; }
function mapRectToScreen(r) {
  return {
    x: viewVisible.x + r.x * mapFillScaleX(),
    y: viewVisible.y + r.y * mapFillScaleY(),
    w: r.w * mapFillScaleX(),
    h: r.h * mapFillScaleY()
  };
}
// 主畫面右上背包/設定只用「遊戲主畫面 .PNG」原本的圓形圖示，程式不再另外畫奶油框按鈕（避免重複兩個）。
// 原圖示在地圖座標背包約(1127,11,70,70)、設定約(1204,11,70,70)；主畫面填滿後點擊判定同步換算，點中間有效。
function backpackButtonRect() {
  let r = { x: 1127, y: 11, w: 70, h: 70 };
  return scene === "map" ? mapRectToScreen(r) : r;
}
function settingsButtonRect() {
  let r = { x: 1204, y: 11, w: 70, h: 70 };
  return scene === "map" ? mapRectToScreen(r) : r;
}
function musicButtonRect() { return { x: safeLeft(18), y: safeBottom(72), w: 54, h: 54 }; }
function fullscreenButtonRect() { return { x: safeRight(72), y: safeBottom(72), w: 54, h: 54 }; }
function gameBackRect() { return { x: safeRight(158), y: safeTop(16), w: 140, h: 50 }; }
function readyButtonRect() {
  let y = sports[g.i].id === "tt" ? 640 : 575;
  return { x: 475, y: min(y, safeBottom(80)), w: 330, h: 62 };
}

function resizeGameCanvas() {
  resizeCanvas(window.innerWidth || windowWidth, window.innerHeight || windowHeight);
  if (gameCanvas) {
    gameCanvas.style("position", "fixed");
    gameCanvas.style("left", "0");
    gameCanvas.style("top", "0");
    gameCanvas.style("width", "100vw");
    gameCanvas.style("height", "100vh");
    gameCanvas.style("width", "100dvw");
    gameCanvas.style("height", "100dvh");
    gameCanvas.style("margin", "0");
    gameCanvas.style("padding", "0");
  }
  fitView();
  nameInputSyncKey = ""; // 強制命名框依新尺寸重新定位同步
}

function windowResized() {
  resizeGameCanvas();
}

function requestGameFullscreen() {
  fullscreenAttempted = true;
  if (document.fullscreenElement) return;
  const target = document.documentElement || document.body;
  const request = target.requestFullscreen || target.webkitRequestFullscreen;
  if (typeof request !== "function") {
    console.warn("此瀏覽器不支援全螢幕模式。");
    return;
  }
  try {
    const result = request.call(target);
    if (result && typeof result.catch === "function") {
      result.catch(error => {
        fullscreenAttempted = false; // 被瀏覽器擋下時，下一次點擊/START 還能再試
        console.warn("無法進入全螢幕模式，請按右下全螢幕鈕或 F。", error);
      });
    }
  } catch (error) {
    fullscreenAttempted = false;
    console.warn("無法進入全螢幕模式，請按右下全螢幕鈕或 F。", error);
  }
  setTimeout(resizeGameCanvas, 120);
}
function requestFullscreenOnFirstClick() {
  if (!fullscreenAttempted && !document.fullscreenElement) requestGameFullscreen();
}

function toggleGameFullscreen() {
  if (document.fullscreenElement) {
    let result = document.exitFullscreen();
    if (result && typeof result.catch === "function") result.catch(() => {});
  } else {
    requestGameFullscreen();
  }
  if (gameCanvas && gameCanvas.elt) gameCanvas.elt.focus();
}

function drawFullscreenButton() {
  let b = fullscreenButtonRect();
  let hover = inside(b.x, b.y, b.w, b.h);
  push();
  rectMode(CORNER);
  noStroke();
  fill(120, 90, 55, 70);
  circle(b.x + b.w / 2, b.y + b.h / 2 + 3, b.w);
  fill(hover ? "#FFE9A8" : "#FFF5DF");
  stroke("#D9B878");
  strokeWeight(3);
  circle(b.x + b.w / 2, b.y + b.h / 2, b.w);
  // 全螢幕圖示：四個角（不用 emoji）
  let cx = b.x + b.w / 2, cy = b.y + b.h / 2, d = 11, len = 8;
  stroke("#8A6A45");
  strokeWeight(3.5);
  noFill();
  line(cx - d, cy - d + len, cx - d, cy - d); line(cx - d, cy - d, cx - d + len, cy - d);
  line(cx + d - len, cy - d, cx + d, cy - d); line(cx + d, cy - d, cx + d, cy - d + len);
  line(cx - d, cy + d - len, cx - d, cy + d); line(cx - d, cy + d, cx - d + len, cy + d);
  line(cx + d - len, cy + d, cx + d, cy + d); line(cx + d, cy + d - len, cx + d, cy + d);
  pop();
}

let diveView = { s: 1, ox: 0, oy: 0 };
let diveCoordsActive = false;
function updateDiveView() {
  // 跳水館 cover 滿版：1280x720 整幕等比放大填滿可見範圍（響應式），
  // 背景、跳台、水面、人物、HUD 同一組變換，任何視窗尺寸都不留邊、不錯位。
  let sc = max(viewVisible.w / W, viewVisible.h / H);
  diveView = { s: sc, ox: viewVisible.x + (viewVisible.w - W * sc) / 2, oy: viewVisible.y + (viewVisible.h - H * sc) / 2 };
}
function mx() {
  let raw = (mouseX - viewOX) / viewScaleX;
  return diveCoordsActive ? (raw - diveView.ox) / diveView.s : raw;
}

function my() {
  let raw = (mouseY - viewOY) / viewScaleY;
  return diveCoordsActive ? (raw - diveView.oy) / diveView.s : raw;
}

function wmx() {
  // 主畫面地圖填滿可見範圍：先把螢幕邏輯座標換回地圖座標，再套鏡頭縮放
  let mapX = scene === "map" ? (mx() - viewVisible.x) / mapFillScaleX() : mx();
  return cam.x + (mapX - W / 2) / cam.zoom;
}

function wmy() {
  let mapY = scene === "map" ? (my() - viewVisible.y) / mapFillScaleY() : my();
  return cam.y + (mapY - H / 2) / cam.zoom;
}

// ==============================
// 主繪圖迴圈
// ==============================

function draw() {
  fitView();
  if (syncPortraitReminder()) {
    drawPortraitReminder();
    return; // 直拿提醒時暫停整個遊戲，橫過來從原本畫面與進度自動繼續
  }
  frameCountLogic++;
  if (selectedChar >= 0 && !savePromptOpen && gameMillis() - lastAutoSaveAt > 2500 &&
      ["map", "game", "result", "olympic-hall", "collection", "sports-guide", "medals", "olympic-facts"].includes(scene)) {
    lastAutoSaveAt = gameMillis();
    saveGame();
  }
  syncNameInput();
  background("#79C7E3");

  push();
  translate(viewOX, viewOY);
  scale(viewScaleX, viewScaleY);
  rectMode(CORNER);
  imageMode(CORNER);
  textAlign(CENTER, CENTER);

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(viewVisible.x, viewVisible.y, viewVisible.w, viewVisible.h);
  drawingContext.clip();

  fillVisible("#BFE8FF");

  if (
    backpackOpen &&
    (
      scene === "map" ||
      scene === "collection" ||
      scene === "sports-guide" ||
      scene === "medals" ||
      scene === "olympic-facts"
    )
  ) {
    drawBackpackStandalone();
  } else if (scene === "intro" || scene === "start") {
    drawOpening();
  } else if (scene === "fade") {
    drawOpening();

    let p = constrain((gameMillis() - fadeAt) / 650, 0, 1);
    fill(255, 255 * p);
    rect(viewVisible.x, viewVisible.y, viewVisible.w, viewVisible.h);

    if (p >= 1) {
      scene = selectedChar >= 0 ? "map" : "character-select";
      volumeOpen = false;
      backpackOpen = false;
      resetCameraInstant();
    }
  } else if (scene === "save-prompt") {
    drawSavePrompt();
  } else if (scene === "character-select") {
    drawCharacterSelect();
  } else if (scene === "map") {
    drawMap();
  } else if (scene === "olympic-hall") {
    drawOlympicHall();
  } else if (
    scene === "collection" ||
    scene === "sports-guide" ||
    scene === "medals" ||
    scene === "olympic-facts"
  ) {
    drawHubPage();
  } else if (scene === "game") {
    drawGame();
  } else if (scene === "result") {
    drawResult();
  }

  if (volumeOpen && !backpackOpen && scene !== "intro" && scene !== "start" && scene !== "fade" && scene !== "save-prompt") {
    drawSettingsControl();
  }
  // 進到遊戲主畫面（地圖）先跳操作說明，按「我了解了」才開始（本次開啟一次）
  if (scene === "map" && !controlGuideShown && !backpackOpen && !volumeOpen) controlGuideOpen = true;
  if (controlGuideOpen && scene === "map") drawControlGuide();
  drawJoystick();

  updateMusicForScene();
  drawMusicButton();
  drawFullscreenButton();

  drawingContext.restore();
  pop();
}

// ==============================
// 開場影片、標題畫面與獨立背包畫面（無「奧運探索島」文字畫面）
// ==============================

function drawOpening() {
  let hasVideo = openingVideo && openingVideo.elt && openingVideo.elt.readyState >= 2;
  if (hasVideo) {
    if (!drawCoverImage(openingVideo)) image(openingVideo, 0, 0, W, H);
    if (scene === "intro" && openingVideo.elt.currentTime >= OPENING_START_AT) {
      scene = "start";
    }
  } else if (titleImg && titleImg.width > 0) {
    drawCoverImage(titleImg);
    if (scene === "intro") {
      scene = "start";
    }
  } else if (mainScreenImg && mainScreenImg.width > 0) {
    drawCoverImage(mainScreenImg);
    if (scene === "intro") {
      scene = "start";
    }
  } else {
    if (scene === "intro") {
      scene = "start";
    }
  }
}

function openingStartVisible() {
  return (
    scene === "start" ||
    !(openingVideo && openingVideo.elt) ||
    (openingVideo.elt.readyState >= 2 && openingVideo.elt.currentTime >= OPENING_START_AT)
  );
}

function drawCuteBackdrop() {
  fillVisible("#FFF6DC");
  push();
  noStroke();
  fill(242, 220, 170, 90);
  for (let x = viewVisible.x + 45; x < viewVisible.x + viewVisible.w; x += 90) {
    for (let y = viewVisible.y + 38; y < viewVisible.y + viewVisible.h; y += 86) {
      circle(x + ((round((y - viewVisible.y) / 86) % 2) * 34), y, 13);
    }
  }
  fill("#BFE3A8");
  ellipse(viewVisible.x + 110, viewVisible.y + viewVisible.h + 72, max(640, viewVisible.w * 0.62), 215);
  ellipse(viewVisible.x + viewVisible.w - 90, viewVisible.y + viewVisible.h + 84, max(720, viewVisible.w * 0.66), 235);
  fill("#A8D98F");
  ellipse(640, viewVisible.y + viewVisible.h + 122, max(920, viewVisible.w * 0.82), 225);
  pop();
  drawLeaf(82, 72, 1.15, -0.55, "#8FCB7A");
  drawLeaf(128, 48, 0.85, 0.35, "#A8D98F");
  drawLeaf(W - 82, 72, 1.15, 0.55, "#8FCB7A");
  drawLeaf(W - 128, 48, 0.85, -0.35, "#A8D98F");
  drawLeaf(70, 632, 0.95, 0.5, "#8FCB7A");
  drawLeaf(W - 70, 632, 0.95, -0.5, "#8FCB7A");
}

function drawWoodTitle(cx, cy, w, h, label, size) {
  push();
  rectMode(CENTER);
  noStroke();
  fill(120, 82, 50, 45);
  rect(cx, cy + 7, w, h, h * 0.38);
  fill("#A9744F");
  rect(cx, cy, w, h, h * 0.38);
  fill("#C08A5C");
  rect(cx, cy - 4, w - 22, h - 14, (h - 14) * 0.38);
  fill("#8A5A3B");
  circle(cx - w / 2 + 28, cy - 2, 11);
  circle(cx + w / 2 - 28, cy - 2, 11);
  pop();
  drawLeaf(cx - w / 2 + 58, cy - h / 2 + 8, 0.58, -0.5, "#8FCB7A");
  txt(label, cx, cy - 2, size, "#FFF8E6");
}

function drawCloseButton(r) {
  let hover = inside(r.x, r.y, r.w, r.h);
  push();
  rectMode(CORNER);
  noStroke();
  fill(120, 90, 55, 55);
  circle(r.x + r.w / 2, r.y + r.h / 2 + 3, r.w);
  fill(hover ? "#FFE1D6" : "#FFFDF6");
  stroke("#D9B878");
  strokeWeight(3);
  circle(r.x + r.w / 2, r.y + r.h / 2, r.w);
  stroke("#8A5A3B");
  strokeWeight(5);
  let cx = r.x + r.w / 2, cy = r.y + r.h / 2;
  line(cx - 10, cy - 10, cx + 10, cy + 10);
  line(cx + 10, cy - 10, cx - 10, cy + 10);
  pop();
}

function drawCutePanel(r, dashedColor) {
  push();
  rectMode(CORNER);
  noStroke();
  fill(120, 90, 55, 62);
  rect(r.x, r.y + 8, r.w, r.h, 42);
  fill("#FFF8E7");
  stroke(255, 255, 255);
  strokeWeight(7);
  rect(r.x, r.y, r.w, r.h, 42);
  noFill();
  stroke(dashedColor || "#E8B84B");
  strokeWeight(2);
  drawingContext.setLineDash([8, 8]);
  rect(r.x + 22, r.y + 22, r.w - 44, r.h - 44, 34);
  drawingContext.setLineDash([]);
  pop();
}

function drawBackpackIcon(kind, cx, cy, colorValue) {
  push();
  noStroke();
  fill("#FFFDF6");
  circle(cx, cy, 64);
  if (kind === "book") {
    fill(colorValue);
    rectMode(CENTER);
    rect(cx, cy, 38, 44, 7);
    fill("#FFF8E7");
    rect(cx, cy, 28, 34, 4);
    stroke(colorValue);
    strokeWeight(3);
    line(cx, cy - 17, cx, cy + 17);
    noStroke();
    fill("#F7C948");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(19);
    text("★", cx, cy + 1);
  } else if (kind === "medal") {
    fill("#E4572E");
    triangle(cx - 15, cy - 24, cx - 3, cy - 24, cx - 9, cy - 2);
    fill("#2B7FD4");
    triangle(cx + 3, cy - 24, cx + 15, cy - 24, cx + 9, cy - 2);
    fill("#F7C948");
    stroke("#D9A62E");
    strokeWeight(3);
    circle(cx, cy + 9, 38);
    noStroke();
    fill("#FFF3C4");
    circle(cx, cy + 9, 27);
    fill("#D9A62E");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(20);
    text("★", cx, cy + 10);
  } else {
    fill("#FFF3C4");
    stroke("#E8B84B");
    strokeWeight(3);
    circle(cx, cy - 5, 38);
    noStroke();
    fill("#B7A27E");
    rectMode(CENTER);
    rect(cx, cy + 19, 18, 10, 3);
    stroke("#E8B84B");
    strokeWeight(3);
    for (let a of [-2.45, -1.57, -0.69]) {
      line(cx + cos(a) * 25, cy - 5 + sin(a) * 25, cx + cos(a) * 31, cy - 5 + sin(a) * 31);
    }
    noStroke();
    fill("#8FCB7A");
    ellipse(cx + 7, cy - 8, 15, 8);
  }
  pop();
}

function drawBackpackStandalone() {
  // 小背包選單（重做）：只畫背包面板與三個紀錄入口，不再疊舊全螢幕圖片。
  drawCuteBackdrop();
  // 底部草地與小花（照參考圖）
  push(); noStroke();
  fill("#8FCB7A"); ellipse(640, 760, 1500, 190);
  fill("#A8D98F"); ellipse(180, 742, 560, 150); ellipse(1120, 742, 560, 150);
  for (let fx of [150, 205, 1085, 1145]) { fill("#FFFFFF"); circle(fx, 692, 17); fill("#F7C948"); circle(fx, 692, 7); }
  pop();
  drawCutePanel(BACKPACK_PANEL, "#E8B84B");
  drawWoodTitle(640, 104, 430, 76, "小背包", 42);
  let sum = recordSummary();
  push();
  rectMode(CENTER);
  noStroke();
  fill("#F7DFA7");
  rect(640, 178, 680, 46, 23);
  pop();
  txt(
    "已完成 " + sum.cleared + " / 5 館　・　獎牌 " + sum.medals + " / 5　・　知識卡 " + sum.cards + " / 5",
    640, 179, 23, "#7A5A3A"
  );
  for (let b of BACKPACK_MENU_BUTTONS) {
    let hover = inside(b.x, b.y, b.w, b.h);
    push();
    rectMode(CORNER);
    noStroke();
    fill(120, 90, 55, hover ? 72 : 48);
    rect(b.x, b.y + (hover ? 4 : 7), b.w, b.h, 49);
    fill(hover ? "#FFFBEB" : "#FFFDF6");
    stroke(b.color);
    strokeWeight(hover ? 6 : 4);
    rect(b.x, b.y + (hover ? -3 : 0), b.w, b.h, 49);
    pop();
    drawBackpackIcon(b.icon, b.x + 105, b.y + b.h / 2 + (hover ? -3 : 0), b.color);
    push(); stroke("#E8D9BE"); strokeWeight(2);
    line(b.x + 185, b.y + 20 + (hover ? -3 : 0), b.x + 185, b.y + b.h - 20 + (hover ? -3 : 0)); pop();
    txt(b.label, b.x + b.w / 2 + 92, b.y + 36 + (hover ? -3 : 0), 34, "#5B4636");
    txt(b.sub, b.x + b.w / 2 + 92, b.y + 70 + (hover ? -3 : 0), 20, "#9A7B55");
  }
  drawCloseButton(BACKPACK_CLOSE);
}


// ==============================
// 存檔續玩：未玩完退出自動存；全集齊下次必重開；設定可重開/續玩
// ==============================
function currentSaveData() {
  if (selectedChar < 0 || !playerName) return null;
  let records = {};
  for (let sp of sports) {
    let r = recordForSport(sp);
    records[sp.id] = {
      cleared: !!r.cleared, attempts: r.attempts || 0, wins: r.wins || 0,
      bestCorrect: r.bestCorrect || 0, lastCorrect: r.lastCorrect || 0,
      card: !!r.card, medal: !!r.medal
    };
  }
  return {
    version: 1,
    selectedChar: selectedChar,
    playerName: playerName,
    playRecords: records,
    olympicHallVisited: !!olympicHallVisited,
    olympicDiveCleared: !!olympicDiveCleared,
    olympicDiveAttempts: olympicDiveAttempts || 0,
    olympicDiveBest: olympicDiveBest || 0,
    hero: { x: hero.x, y: hero.y, dir: hero.dir || "front" },
    volumeLevel: volumeLevel,
    savedAt: Date.now()
  };
}
function saveIsAllCollected(data) {
  // 全部集齊＝五館完成＋奧運館跳水最終挑戰過關（只進過奧運館不算）
  if (!data || !data.playRecords || !data.olympicDiveCleared) return false;
  return sports.every(sp => data.playRecords[sp.id] && data.playRecords[sp.id].cleared);
}
function saveGame() {
  try {
    let data = currentSaveData();
    if (!data) return false;
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    pendingSave = data;
    return true;
  } catch (e) { return false; }
}
function loadSaveData() {
  try {
    let raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    let data = JSON.parse(raw);
    if (!data || data.selectedChar < 0 || data.selectedChar >= CHARACTERS.length || !data.playerName) return null;
    return data;
  } catch (e) { return null; }
}
function clearSaveData() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  pendingSave = null;
}
function restoreSaveData(data) {
  if (!data) return false;
  selectedChar = constrain(data.selectedChar, 0, CHARACTERS.length - 1);
  playerName = String(data.playerName || "");
  playRecords = {};
  medals = new Set();
  unlockedCards = new Set();
  for (let sp of sports) {
    let r = (data.playRecords && data.playRecords[sp.id]) || {};
    playRecords[sp.id] = {
      cleared: !!r.cleared, attempts: r.attempts || 0, wins: r.wins || 0,
      bestCorrect: r.bestCorrect || 0, lastCorrect: r.lastCorrect || 0,
      card: !!r.card, medal: !!r.medal
    };
    if (playRecords[sp.id].medal) medals.add(sp.name);
    if (playRecords[sp.id].card) unlockedCards.add(sp.name);
  }
  olympicHallVisited = !!data.olympicHallVisited;
  olympicDiveCleared = !!data.olympicDiveCleared;
  olympicDiveAttempts = data.olympicDiveAttempts || 0;
  olympicDiveBest = data.olympicDiveBest || 0;
  dive = null;
  if (data.hero) {
    hero.x = constrain(data.hero.x || 520, 60, 1220);
    hero.y = constrain(data.hero.y || 650, 70, 680);
    hero.dir = data.hero.dir || "front";
    // 舊存檔若停在羽球往下封住的捷徑區，回到羽球前庭，不要從阻擋帶裡穿過去
    if (SHORTCUT_BLOCKERS.some(r => hero.x >= r.left && hero.x <= r.right && hero.y >= r.top && hero.y <= r.bottom)) {
      hero.x = 1050; hero.y = 313;
    }
  }
  hero.tx = hero.x; hero.ty = hero.y; hero.path = []; hero.walk = false;
  if (typeof data.volumeLevel === "number") volumeLevel = constrain(data.volumeLevel, 0, 1);
  dialogue = null; olympicDialogue = null; g = null; result = null;
  backpackOpen = false; volumeOpen = false; settingsConfirm = "";
  savePromptOpen = false;
  if (nameInput) { nameInput.value(playerName); nameInput.hide(); }
  releaseNameInputFocus();
  resetCameraInstant();
  scene = "map";
  return true;
}
function restartGameFromSave() {
  clearSaveData();
  selectedChar = -1;
  playerName = "";
  nameError = "";
  medals = new Set();
  unlockedCards = new Set();
  playRecords = {};
  // 題目歷史不清除：重新開始後進館也不要抽到跟上次一樣的題目組
  olympicHallVisited = false;
  olympicDiveCleared = false;
  olympicDiveAttempts = 0;
  olympicDiveBest = 0;
  dive = null;
  dialogue = null; olympicDialogue = null; olympicIgnored = false;
  near = -1; ignored = -1; g = null; result = null;
  hero.x = 520; hero.y = 650; hero.tx = 520; hero.ty = 650;
  hero.path = []; hero.dir = "back"; hero.walk = false;
  backpackOpen = false; volumeOpen = false; settingsConfirm = "";
  savePromptOpen = false;
  if (nameInput) { nameInput.value(""); nameInput.hide(); }
  releaseNameInputFocus();
  resetCameraInstant();
  scene = "start"; // 回標題 START → 命名選角重新開始
}
function savePromptButtonRects() {
  return [
    { x: 330, y: 472, w: 292, h: 64, action: "continue", label: "從上次遊玩到的地方開始" },
    { x: 658, y: 472, w: 292, h: 64, action: "restart", label: "重新開始遊戲" }
  ];
}
function drawSavePrompt() {
  drawCuteBackdrop();
  let box = { x: 250, y: 132, w: 780, h: 456 };
  drawCutePanel(box, "#8FCB7A");
  drawWoodTitle(640, 204, 500, 70, "歡迎回來！", 40);
  let sumText = "";
  if (pendingSave && pendingSave.playRecords) {
    let cleared = sports.filter(sp => pendingSave.playRecords[sp.id] && pendingSave.playRecords[sp.id].cleared).length;
    sumText = pendingSave.playerName + "，上次已完成 " + cleared + " / 5 館";
  }
  txt("你上次的遊戲還沒玩完喔", 640, 292, 30, "#5B4636");
  txt(sumText, 640, 340, 24, "#7A5A3A");
  txt("要從上次遊玩到的地方開始，還是重新開始遊戲？", 640, 402, 24, "#7A5A3A");
  for (let b of savePromptButtonRects()) {
    drawButton(b.x, b.y, b.w, b.h, b.label, b.action === "continue" ? "#4ECB71" : "#F5D480",
      b.action === "continue" ? "#FFFFFF" : "#5B4636");
  }
}

// ===== 操作說明框＋圓形虛擬搖桿（手機版） =====
function controlGuideRects() {
  let w = min(720, viewVisible.w - 60), h = 386;
  let x = viewVisible.x + (viewVisible.w - w) / 2;
  let y = viewVisible.y + (viewVisible.h - h) / 2;
  return { box: { x: x, y: y, w: w, h: h },
           btn: { x: x + w / 2 - 130, y: y + h - 86, w: 260, h: 60 } };
}
function drawControlGuide() {
  let r = controlGuideRects(), b = r.box;
  push(); rectMode(CORNER); noStroke();
  fill(60, 40, 20, 90); rect(viewVisible.x, viewVisible.y, viewVisible.w, viewVisible.h);
  pop();
  panel(b.x, b.y, b.w, b.h, "#FFF5DF");
  txt("怎麼控制角色？", b.x + b.w / 2, b.y + 56, 32, "#5B4636");
  if (isMobileMode()) {
    txt("你是手機版：用左下角的圓形搖桿", b.x + b.w / 2, b.y + 134, 25, "#2B7FD4");
    txt("往上下左右推，控制角色方向移動", b.x + b.w / 2, b.y + 182, 25, "#2B7FD4");
    txt("也可以點畫面地面走過去、點按鈕和選項", b.x + b.w / 2, b.y + 232, 22, "#7A5A3A");
  } else {
    txt(controlText("你是電腦版：利用電腦上下左右鍵"), b.x + b.w / 2, b.y + 134, 25, "#2B7FD4");
    txt("控制角色移動", b.x + b.w / 2, b.y + 182, 25, "#2B7FD4");
    txt("也可以點畫面地面走過去、點按鈕和選項", b.x + b.w / 2, b.y + 232, 22, "#7A5A3A");
  }
  txt("操作模式可以在右上角「設定」→「3. 操作方式」裡改手機版／電腦版", b.x + b.w / 2, b.y + 278, 19, "#9A7B55");
  drawButton(r.btn.x, r.btn.y, r.btn.w, r.btn.h, "我了解了", "#8FCB7A", "#5B4636");
}
function joystickVisible() {
  if (!isMobileMode() || portraitReminderActive() || controlGuideOpen || volumeOpen || backpackOpen) return false;
  if (scene === "map") return !dialogue && !olympicDialogue;
  if (scene === "game") return !!(g && g.phase === "ready" && !(g.hint && g.hint.open));
  if (scene === "olympic-hall") return !!(dive && (dive.phase === "run" || dive.phase === "air") && !(dive.hint && dive.hint.open));
  return false;
}
function joystickGeom() {
  // 左下角圓形，避開左下喇叭鈕與中央題目框，半透明不擋重要畫面
  return { cx: safeLeft(150), cy: safeBottom(108), r: 62, knobR: 27 };
}
function joystickHit() {
  if (!joystickVisible()) return false;
  let j = joystickGeom();
  return dist(mx(), my(), j.cx, j.cy) <= j.r + 14;
}
function updateJoystickFromPointer() {
  let j = joystickGeom();
  let vx = mx() - j.cx, vy = my() - j.cy;
  let d = Math.hypot(vx, vy), maxD = j.r - 10;
  if (d > maxD) { vx = vx / d * maxD; vy = vy / d * maxD; d = maxD; }
  joy.knobX = vx; joy.knobY = vy;
  let dead = 8;
  joy.dx = d <= dead ? 0 : vx / maxD;
  joy.dy = d <= dead ? 0 : vy / maxD;
  // 游泳／跳水助跑：搖桿左右來回推＝交替划水／助跑
  if (joy.active && Math.abs(joy.dx) > 0.55) {
    let side = joy.dx < 0 ? "left" : "right";
    if (joy.lastSide !== side) {
      joy.lastSide = side;
      if (scene === "game" && g && sports[g.i].id === "swim") swimStroke(side);
      if (scene === "olympic-hall" && dive && dive.phase === "run") diveRunStep(side);
    }
  } else if (Math.abs(joy.dx) < 0.25) joy.lastSide = "";
}
function drawJoystick() {
  if (!joystickVisible()) { if (!joy.active) { joy.dx = 0; joy.dy = 0; } return; }
  let j = joystickGeom();
  push(); rectMode(CORNER);
  noStroke(); fill(255, 248, 231, 95); circle(j.cx, j.cy, j.r * 2);
  noFill(); stroke(255, 255, 255, 170); strokeWeight(3); circle(j.cx, j.cy, j.r * 2);
  noStroke(); fill(122, 90, 58, 120);
  triangle(j.cx, j.cy - j.r + 12, j.cx - 9, j.cy - j.r + 26, j.cx + 9, j.cy - j.r + 26);
  triangle(j.cx, j.cy + j.r - 12, j.cx - 9, j.cy + j.r - 26, j.cx + 9, j.cy + j.r - 26);
  triangle(j.cx - j.r + 12, j.cy, j.cx - j.r + 26, j.cy - 9, j.cx - j.r + 26, j.cy + 9);
  triangle(j.cx + j.r - 12, j.cy, j.cx + j.r - 26, j.cy - 9, j.cx + j.r - 26, j.cy + 9);
  let kx = j.cx + (joy.active ? joy.knobX : 0), ky = j.cy + (joy.active ? joy.knobY : 0);
  fill(0, 0, 0, 45); circle(kx, ky + 4, j.knobR * 2);
  fill(joy.active ? "#FFD98A" : "#FFF5DF"); stroke("#D9B878"); strokeWeight(3);
  circle(kx, ky, j.knobR * 2);
  pop();
}
function settingsPanelRect() {
  let h = settingsPage === "" ? 336 : settingsPage === "record" && settingsConfirm ? 400 : 320;
  return { x: safeRight(398), y: safeTop(82), w: 380, h: h };
}
// 設定主選單三個項目：1.音量 2.遊戲紀錄 3.操作方式，點進去各自改
function settingsMenuRects() {
  let p = settingsPanelRect();
  return [
    { x: p.x + 24, y: p.y + 64, w: 332, h: 72, page: "volume", label: "1. 音量", sub: musicEnabled ? "目前 " + floor(volumeLevel * 100) + "%" : "目前靜音", col: "#FFE3A3" },
    { x: p.x + 24, y: p.y + 150, w: 332, h: 72, page: "record", label: "2. 遊戲紀錄", sub: "從上次開始玩／放棄紀錄重來", col: "#BFE3B4" },
    { x: p.x + 24, y: p.y + 236, w: 332, h: 72, page: "control", label: "3. 操作方式", sub: "目前：" + (isMobileMode() ? "手機版（圓形搖桿）" : "電腦版（方向鍵）"), col: "#BFE0F2" }
  ];
}
function settingsBackRect() {
  let p = settingsPanelRect();
  return { x: p.x + 24, y: p.y + p.h - 66, w: 332, h: 48 };
}
function volumeSliderRect() {
  let p = settingsPanelRect();
  return { x: p.x + 86, y: p.y + 108, w: 190, h: 10 };
}
function volumeMuteRect() {
  let p = settingsPanelRect();
  return { x: p.x + 24, y: p.y + 150, w: 332, h: 52 };
}
function controlModeRects() {
  if (settingsPage !== "control") return [];
  let p = settingsPanelRect();
  return [
    { x: p.x + 24, y: p.y + 96, w: 160, h: 56, mode: "mobile", label: "手機版" },
    { x: p.x + 196, y: p.y + 96, w: 160, h: 56, mode: "desktop", label: "電腦版" }
  ];
}
function settingsActionRects() {
  if (settingsPage !== "record") return [];
  let p = settingsPanelRect();
  if (settingsConfirm) {
    return [
      { x: p.x + 24, y: p.y + 252, w: 158, h: 54, action: "confirm", label: "確定" },
      { x: p.x + 198, y: p.y + 252, w: 158, h: 54, action: "cancel", label: "取消" }
    ];
  }
  return [
    { x: p.x + 24, y: p.y + 92, w: 332, h: 52, action: "continue", label: "從上次開始玩" },
    { x: p.x + 24, y: p.y + 158, w: 332, h: 52, action: "restart", label: "放棄之前紀錄，重新開始" }
  ];
}
function handleSettingsAction(action) {
  if (action === "cancel") { settingsConfirm = ""; return true; }
  if (action === "continue" || action === "restart") { settingsConfirm = action; return true; }
  if (action === "confirm") {
    let what = settingsConfirm;
    settingsConfirm = "";
    if (what === "restart") restartGameFromSave();
    else if (what === "continue") {
      let data = loadSaveData() || pendingSave;
      if (data && !saveIsAllCollected(data)) restoreSaveData(data);
      else if (data) { clearSaveData(); restartGameFromSave(); }
    }
    return true;
  }
  return false;
}
function openSettingsPage(page) {
  settingsPage = page || "";
  settingsConfirm = "";
}

function drawSettingsControl() {
  let p = settingsPanelRect();
  panel(p.x, p.y, p.w, p.h, "#FFF5DF");
  rectMode(CORNER);
  if (settingsPage === "") {
    txt("設定", p.x + p.w / 2, p.y + 32, 24, "#5B4636");
    for (let b of settingsMenuRects()) {
      drawButton(b.x, b.y, b.w, b.h, "", b.col, "#5B4636");
      txt(b.label, b.x + b.w / 2 - 14, b.y + 24, 22, "#5B4636");
      txt(b.sub, b.x + b.w / 2 - 14, b.y + 52, 16, "#9A7B55");
      txt("›", b.x + b.w - 26, b.y + b.h / 2, 30, "#9A7B55");
    }
    return;
  }
  let titles = { volume: "1. 音量", record: "2. 遊戲紀錄", control: "3. 操作方式" };
  txt(titles[settingsPage] || "設定", p.x + p.w / 2, p.y + 32, 24, "#5B4636");
  if (settingsPage === "volume") {
    let sl = volumeSliderRect();
    txt("音量", p.x + 45, sl.y + 5, 18);
    fill("#D7C6A8");
    rect(sl.x, sl.y, sl.w, sl.h, 5);
    fill("#E8B94F");
    rect(sl.x, sl.y, sl.w * volumeLevel, sl.h, 5);
    fill("#FFFDF6");
    circle(sl.x + sl.w * volumeLevel, sl.y + 5, 20);
    txt(floor(volumeLevel * 100) + "%", p.x + 322, sl.y + 5, 16);
    txt("拖動滑桿調整音樂與答對答錯音效", p.x + p.w / 2, p.y + 82, 15, "#9A7B55");
    let mr = volumeMuteRect();
    drawButton(mr.x, mr.y, mr.w, mr.h, musicEnabled ? "音樂開啟中（點我靜音）" : "已靜音（點我開啟音樂）",
      musicEnabled ? "#BFE3B4" : "#EFE6D2", "#5B4636");
  } else if (settingsPage === "control") {
    txt("選一種操作方式，會記住你的選擇", p.x + p.w / 2, p.y + 70, 16, "#9A7B55");
    for (let b of controlModeRects()) {
      let on = controlMode === b.mode;
      drawButton(b.x, b.y, b.w, b.h, (on ? "● " : "○ ") + b.label, on ? "#8FCB7A" : "#EFE6D2", "#5B4636");
    }
    txt(isMobileMode() ? "手機版：左下圓形搖桿控制方向，也可以點畫面" : "電腦版：上下左右鍵控制移動，也可以點畫面",
      p.x + p.w / 2, p.y + 190, 16, "#9A7B55");
    if (isMobileMode()) {
      txt("手機直拿會提醒橫過來，橫過來自動繼續", p.x + p.w / 2, p.y + 220, 15, "#9A7B55");
    }
  } else if (settingsPage === "record") {
    if (settingsConfirm) {
      txt(settingsConfirm === "restart" ? "確定放棄之前紀錄，重新開始嗎？" : "確定從上次開始玩嗎？",
        p.x + p.w / 2, p.y + 120, 21, "#B0503C");
      txt(settingsConfirm === "restart" ? "角色、獎牌與知識紀錄都會清除" : "會回到上次存檔的進度與位置",
        p.x + p.w / 2, p.y + 162, 18, "#9A7B55");
      txt("想好了再按確定，不想改就按取消", p.x + p.w / 2, p.y + 202, 15, "#9A7B55");
    } else {
      txt("未玩完會自動存檔，下次可以繼續", p.x + p.w / 2, p.y + 70, 16, "#9A7B55");
    }
    for (let b of settingsActionRects()) {
      let col = b.action === "restart" ? "#F2A7C3" : b.action === "continue" ? "#BFE3B4" :
        b.action === "confirm" ? "#F28BA8" : "#EFE6D2";
      drawButton(b.x, b.y, b.w, b.h, b.label, col, "#5B4636");
    }
  }
  let back = settingsBackRect();
  drawButton(back.x, back.y, back.w, back.h, "← 返回設定", "#EFE6D2", "#5B4636");
}

function setVolumeFromPointer() {
  let sl = volumeSliderRect();
  volumeLevel = constrain((mx() - sl.x) / sl.w, 0, 1);
  if (typeof masterVolume === "function") {
    masterVolume(volumeLevel);
  }
  applyMusicVolume();
}

// ==============================
// 鏡頭平滑聚焦與拉回
// ==============================

function resetCameraInstant() {
  cam.x = cam.tx = W / 2;
  cam.y = cam.ty = H / 2;
  cam.zoom = cam.tzoom = 1;
  camPhase = "full";
  pendingVenueIdx = -1;
  focusVenueIdx = -1;
}

function cameraTargetForVenue(idx) {
  let s = sports[idx];
  let zoom = 1.65;
  return {
    zoom: zoom,
    x: constrain((s.bx + s.x) / 2, W / (2 * zoom), W - W / (2 * zoom)),
    y: constrain((s.by + s.y) / 2 + 25, H / (2 * zoom), H - H / (2 * zoom))
  };
}

function startVenueFocus(idx) {
  if (idx < 0 || idx >= sports.length) return;
  hero.tx = hero.x;
  hero.ty = hero.y;
  hero.walk = false;
  focusVenueIdx = idx;
  pendingVenueIdx = idx;
  camPhase = "zoomIn";
  let t = cameraTargetForVenue(idx);
  cam.tx = t.x;
  cam.ty = t.y;
  cam.tzoom = t.zoom;
  cam.zoomStart = gameMillis();
}

function updateCamera() {
  cam.x = lerp(cam.x, cam.tx, 0.14);
  cam.y = lerp(cam.y, cam.ty, 0.14);
  cam.zoom = lerp(cam.zoom, cam.tzoom, 0.14);

  if (
    camPhase === "zoomIn" &&
    pendingVenueIdx >= 0 &&
    (gameMillis() - cam.zoomStart > 360 || cam.zoom > 1.52)
  ) {
    let idx = pendingVenueIdx;
    pendingVenueIdx = -1;
    camPhase = "dialogue";
    startDialogue(idx);
  } else if (camPhase === "zoomOut" && cam.zoom < 1.02) {
    resetCameraInstant();
  }
}

function closeDialogueNo() {
  if (!dialogue) return;
  ignored = dialogue.venueIdx;
  near = -1;
  dialogue = null;
  focusVenueIdx = -1;
  pendingVenueIdx = -1;
  camPhase = "zoomOut";
  cam.tx = W / 2;
  cam.ty = H / 2;
  cam.tzoom = 1;
  cam.zoomStart = gameMillis();
}

// ==============================
// 單一主體重疊繪製（會動的直接站在不會動的位置重疊）
// ==============================

function guideBob(s) {
  return sin(frameCountLogic * 0.055 + s.x * 0.013) * 4;
}

function drawGuideOnMap(s) {
  let bob = guideBob(s);
  let sway = sin(frameCountLogic * 0.04 + s.x * 0.013) * 0.045;
  let gx = s.x;
  let gy = s.y + 12;

  push();
  noStroke();
  fill(0, 0, 0, 35);
  ellipse(gx, gy + 44, 66, 14);

  // 會動的角色直接站在 (gx, gy) 原本位置重疊
  translate(gx, gy + bob);
  rotate(sway);

  let img = avatarImgs[s.id];
  if (img && img.width > 0) {
    imageMode(CENTER);
    let size = 86;
    let w = img.width >= img.height ? size : (size * img.width) / img.height;
    let h = img.height >= img.width ? size : (size * img.height) / img.width;
    image(img, 0, 0, w, h);
  }
  pop();
}

function drawGuideBubble(s, idx) {
  let gx = s.x;
  let gy = s.y + 12;
  let amp = focusVenueIdx === idx ? 4 : 2;
  let bob = guideBob(s) + sin(frameCountLogic * 0.12 + gx) * amp;

  // 泡泡往場館外側偏，避開招牌文字（左半場館往左、右半往右），高度貼近引導員頭側
  let side = gx < W / 2 ? -1 : 1;
  let bx = constrain(gx + side * 62, 46, W - 46);
  let by = gy - 34 + bob;

  push();
  noStroke();
  fill(0, 0, 0, 28);
  ellipse(bx + 2, by + 4, 62, 46);
  triangle(bx - side * 6, by + 16, bx + side * 14, by + 10, gx + side * 18, gy - 22 + bob);

  fill(255, 255, 255, 250);
  ellipse(bx, by, 62, 46);
  triangle(bx - side * 6, by + 15, bx + side * 14, by + 9, gx + side * 18, gy - 24 + bob);

  fill("#7C7267");
  circle(bx - 13, by, 6);
  circle(bx, by, 6);
  circle(bx + 13, by, 6);
  pop();
}

// ==============================
// 可愛人物繪製
// ==============================

function person(x, y, dir = "front", shirt = "#8DB5DA", z = 1, step = 0, shadow = true) {
  push();
  translate(x, y);
  scale(z);
  noStroke();

  if (shadow) {
    fill(90, 65, 45, 35);
    ellipse(0, 3, 52, 13);
  }

  fill("#65584D");
  rect(-16, -20 + step * 4, 13, 22, 6);
  rect(3, -20 - step * 4, 13, 22, 6);

  fill(shirt);
  rect(-24, -53, 48, 39, 13);

  fill("#F1C5A2");
  ellipse(-26, -36 + step * 5, 13, 23);
  ellipse(26, -36 - step * 5, 13, 23);

  fill("#F2CFAD");
  circle(0, -76, 58);

  fill("#87634E");
  if (dir === "back") {
    circle(0, -77, 57);
    fill("#FFF0D7");
    rect(-15, -49, 30, 31, 8);
  } else {
    arc(0, -83, 60, 48, PI, TWO_PI);

    let dx = 0;
    if (dir === "left") dx = -7;
    if (dir === "right") dx = 7;

    fill("#58463F");
    ellipse(-9 + dx, -76, 4, 7);
    ellipse(9 + dx, -76, 4, 7);

    fill("#E8A18E");
    ellipse(-17 + dx, -66, 9, 5);
    ellipse(17 + dx, -66, 9, 5);

    stroke("#98644E");
    noFill();
    arc(dx, -65, 11, 6, 0, PI);
    noStroke();
  }

  fill("#FFF2DB");
  arc(0, -90, 62, 39, PI, TWO_PI);
  rect(-31, -92, 62, 10, 6);

  pop();
}

// ==============================
// 遊戲主畫面與地圖
// ==============================

function drawMap() {
  if (!volumeOpen) {
    updateCamera();
    moveHero();
    checkProximity();
  }

  // 地圖單張填滿整個螢幕：1280x720 地圖座標拉伸到 viewVisible，
  // 無上下左右邊條/漸層條，也不延伸複製右上背包/設定圖示與場館招牌。
  // 引導員、泡泡、玩家都在同一組座標裡，招牌與泡泡相對位置不變、不重疊。
  push();
  translate(viewVisible.x, viewVisible.y);
  scale(mapFillScaleX(), mapFillScaleY());
  translate(W / 2, H / 2);
  scale(cam.zoom);
  translate(-cam.x, -cam.y);

  if (mainScreenImg) {
    image(mainScreenImg, 0, 0, W, H);
  } else {
    fill("#AEE3FF"); rect(0, 0, W, H);
    fill("#8FD07A"); rect(0, 140, W, H - 140);
  }

  for (let i = 0; i < sports.length; i++) {
    drawGuideOnMap(sports[i]);
    drawGuideBubble(sports[i], i);
  }
  drawOlympicGuideOnMap();

  drawHeroSprite();
  pop();

  if (dialogue) {
    drawDialogue();
  } else if (olympicDialogue) {
    drawOlympicDialogue();
  }
}


// ==============================
// 選角色＋命名頁、主角精靈圖、場館建築碰撞判定（新增）
// ==============================

const NAME_BOX = { x: 440, y: 150, w: 400, h: 54 };
const CHAR_CARD = { w: 260, h: 408, y: 248, gap: 28 };

function charCardRect(i) {
  let total = CHARACTERS.length * CHAR_CARD.w + (CHARACTERS.length - 1) * CHAR_CARD.gap;
  return { x: (W - total) / 2 + i * (CHAR_CARD.w + CHAR_CARD.gap), y: CHAR_CARD.y, w: CHAR_CARD.w, h: CHAR_CARD.h };
}

let nameInputSyncKey = "";
function syncNameInput() {
  if (!nameInput) return;
  if (scene !== "character-select") {
    if (nameInputSyncKey !== "hidden") { nameInput.hide(); nameInputSyncKey = "hidden"; }
    return;
  }
  // 只在位置/尺寸真的改變時才動 DOM，避免每幀 show/position/size 打斷點擊聚焦與中文輸入法
  let key = [round(viewOX + NAME_BOX.x * viewScaleX), round(viewOY + NAME_BOX.y * viewScaleY),
    round(NAME_BOX.w * viewScaleX), round(NAME_BOX.h * viewScaleY)].join(",");
  if (key === nameInputSyncKey) return;
  nameInputSyncKey = key;
  nameInput.show();
  nameInput.position(viewOX + NAME_BOX.x * viewScaleX, viewOY + NAME_BOX.y * viewScaleY);
  nameInput.size(NAME_BOX.w * viewScaleX, NAME_BOX.h * viewScaleY);
  nameInput.style("font-size", max(14, 26 * min(viewScaleX, viewScaleY)) + "px");
}

function drawWalkFrame(img, cx, bottomY, targetH, frameIdx, mirror, insetFrac) {
  if (!img || img.width <= 0) return false;
  let fw = img.width / 4;
  let fh = img.height;
  // insetFrac：每格左右各裁掉一點，避免精靈格邊緣露出隔壁格人物造成重疊雙影（擊劍用）
  let inset = fw * (insetFrac || 0);
  let srcW = fw - inset * 2;
  let dw = targetH * (srcW / fh);
  push();
  imageMode(CORNER);
  if (mirror) { translate(cx, 0); scale(-1, 1); translate(-cx, 0); }
  image(img, cx - dw / 2, bottomY - targetH, dw, targetH, frameIdx * fw + inset, 0, srcW, fh);
  pop();
  return true;
}

// 清掉精靈圖的奶油色矩形底、圖內多餘的彩色橢圓，並柔化邊緣黑線。
// 做法：每格先從邊界 flood-fill 移除淺奶油/白底，再只保留最大連通主體（橢圓影子是分離的，會被移除），
// 最後把最外圈深色描邊變淡、半透明，選角卡上就不會有黑邊。
// 精靈橫排逐格只保留最大連通主體：擊劍格內露出的隔壁人物、羽球精靈自帶的
// 多餘羽毛球都是分離小塊，載入時直接清掉，畫面只剩一個人物、一顆程式羽球。
// 桌球精靈逐格清殘影：低透明渣清掉、只留最大主體、格邊緣鄰格臉/碎片清掉。
function keepLargestSpriteComponent(img, keepSword) {
  if (!img || img.width <= 0) return;
  img.loadPixels();
  let w = img.width, h = img.height, px = img.pixels;
  let fw = floor(w / 4);
  for (let f = 0; f < 4; f++) {
    let x0 = f * fw, x1 = (f === 3 ? w : x0 + fw);
    let label = new Int32Array(w * h).fill(-1);
    let comps = [];
    for (let y = 0; y < h; y++) for (let x = x0; x < x1; x++) {
      let pos = y * w + x;
      if (label[pos] >= 0 || px[pos * 4 + 3] < 24) continue;
      let id = comps.length, size = 0, st = [pos], mnx=x,mxx=x,mny=y,mxy=y;
      label[pos] = id;
      while (st.length) {
        let cur = st.pop(); size++;
        let cx = cur % w, cy = floor(cur / w); mnx=min(mnx,cx);mxx=max(mxx,cx);mny=min(mny,cy);mxy=max(mxy,cy);
        // 4 連通：斜角沾到的隔壁人物頭盔不會跟主體算同一塊
        if (cx > x0 && label[cur - 1] < 0 && px[(cur - 1) * 4 + 3] >= 24) { label[cur - 1] = id; st.push(cur - 1); }
        if (cx < x1 - 1 && label[cur + 1] < 0 && px[(cur + 1) * 4 + 3] >= 24) { label[cur + 1] = id; st.push(cur + 1); }
        if (cy > 0 && label[cur - w] < 0 && px[(cur - w) * 4 + 3] >= 24) { label[cur - w] = id; st.push(cur - w); }
        if (cy < h - 1 && label[cur + w] < 0 && px[(cur + w) * 4 + 3] >= 24) { label[cur + w] = id; st.push(cur + w); }
      }
      comps.push({size,bw:mxx-mnx+1,bh:mxy-mny+1,cy:(mny+mxy)/2});
    }
    if (comps.length > 1) {
      let keep = comps.reduce((a,c,i)=>c.size>comps[a].size?i:a,0);
      for (let y = 0; y < h; y++) for (let x = x0; x < x1; x++) {
        let pos = y * w + x, id = label[pos];
        if (id < 0 || id === keep) continue;
        let c = comps[id];
        // 擊劍保留精靈自帶的細長劍身（與手分離時不被清掉），只清隔壁人物等非細長塊
        let isSword = keepSword && c.size >= 24 && max(c.bw,c.bh) > fw*0.22 && min(c.bw,c.bh) < fw*0.10 && c.cy > h*0.2 && c.cy < h*0.8;
        if (!isSword) px[pos * 4 + 3] = 0;
      }
    }
  }
  img.updatePixels();
}
function cleanSpriteImage(img) {
  if (!img || img.width <= 0) return;
  img.loadPixels();
  let w = img.width, h = img.height, px = img.pixels;
  let fw = floor(w / 4);
  let isBg = idx => {
    let r = px[idx], g = px[idx + 1], b = px[idx + 2], a = px[idx + 3];
    // 只清暖奶油色矩形底（b 明顯偏低、r-b 差距大）；白裙/白衣/白帽/白鞋 b 接近 r，
    // 不可當背景，否則女生往右走的白裙會被清成透明。
    return a < 24 || (r > 238 && g > 222 && b > 178 && b < 240 && r - b >= 18 && r - g >= 4 && r - g <= 28);
  };
  for (let f = 0; f < 4; f++) {
    let x0 = f * fw, x1 = (f === 3 ? w : x0 + fw);
    let seen = new Uint8Array(w * h);
    let stack = [];
    for (let x = x0; x < x1; x++) { stack.push(x, x + (h - 1) * w); }
    for (let y = 0; y < h; y++) { stack.push(x0 + y * w, (x1 - 1) + y * w); }
    while (stack.length) {
      let pos = stack.pop();
      let x = pos % w, y = floor(pos / w);
      if (x < x0 || x >= x1 || y < 0 || y >= h || seen[pos]) continue;
      seen[pos] = 1;
      if (!isBg(pos * 4)) continue;
      px[pos * 4 + 3] = 0;
      stack.push(pos - 1, pos + 1, pos - w, pos + w);
    }
    // 只保留最大連通主體，移除分離的橢圓影子/雜點
    let label = new Int32Array(w * h).fill(-1);
    let comps = [];
    for (let y = 0; y < h; y++) for (let x = x0; x < x1; x++) {
      let pos = y * w + x;
      if (label[pos] >= 0 || px[pos * 4 + 3] < 24) continue;
      let id = comps.length, size = 0, st = [pos];
      label[pos] = id;
      while (st.length) {
        let cur = st.pop(); size++;
        let cx = cur % w, cy = floor(cur / w);
        [[1,0],[-1,0],[0,1],[0,-1]].forEach(d => {
          let nx = cx + d[0], ny = cy + d[1];
          if (nx < x0 || nx >= x1 || ny < 0 || ny >= h) return;
          let np = ny * w + nx;
          if (label[np] < 0 && px[np * 4 + 3] >= 24) { label[np] = id; st.push(np); }
        });
      }
      comps.push(size);
    }
    if (comps.length > 1) {
      let keep = comps.indexOf(Math.max(...comps));
      for (let y = 0; y < h; y++) for (let x = x0; x < x1; x++) {
        let pos = y * w + x;
        if (label[pos] >= 0 && label[pos] !== keep) px[pos * 4 + 3] = 0;
      }
    }
  }
  // 柔化最外圈深色描邊
  let orig = px.slice();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let idx = (y * w + x) * 4;
    if (orig[idx + 3] < 24) continue;
    let edge = x === 0 || y === 0 || x === w - 1 || y === h - 1 ||
      orig[idx - 4 + 3] < 24 || orig[idx + 4 + 3] < 24 ||
      orig[idx - w * 4 + 3] < 24 || orig[idx + w * 4 + 3] < 24;
    if (edge && orig[idx] < 150 && orig[idx + 1] < 135 && orig[idx + 2] < 125) {
      px[idx] = floor((orig[idx] + 196) / 2);
      px[idx + 1] = floor((orig[idx + 1] + 164) / 2);
      px[idx + 2] = floor((orig[idx + 2] + 132) / 2);
      px[idx + 3] = min(orig[idx + 3], 165);
    }
  }
  img.updatePixels();
}

function drawLeaf(x, y, s, angle, c) {
  push();
  translate(x, y);
  rotate(angle);
  noStroke();
  fill(c);
  ellipse(0, 0, 54 * s, 26 * s);
  stroke(90, 140, 80, 120);
  strokeWeight(2);
  line(-22 * s, 0, 22 * s, 0);
  pop();
}

function drawCharacterSelect() {
  // 動森風選角頁：背景延伸填滿可見範圍。
  drawCuteBackdrop();

  // 木牌標題
  push();
  rectMode(CENTER);
  noStroke();
  fill(120, 82, 50, 45);
  rect(W / 2, 63, 486, 78, 28);
  fill("#A9744F");
  rect(W / 2, 56, 486, 78, 28);
  fill("#C08A5C");
  rect(W / 2, 52, 462, 64, 24);
  fill("#8A5A3B");
  circle(W / 2 - 205, 52, 11);
  circle(W / 2 + 205, 52, 11);
  pop();
  drawLeaf(W / 2 - 168, 38, 0.62, -0.5, "#8FCB7A");
  txt("選擇你的角色", W / 2, 54, 42, "#FFF8E6");

  // 命名標籤（輸入框本身在 syncNameInput 定位，奶油圓角框）
  push();
  rectMode(CENTER);
  noStroke();
  fill(120, 82, 50, 35);
  rect(W / 2, 125, 300, 42, 21);
  fill("#F7DFA7");
  rect(W / 2, 121, 300, 42, 21);
  pop();
  txt("為你的角色命名", W / 2, 122, 26, "#7A5A3A");
  if (nameError) {
    let shake = sin((gameMillis() - nameErrorAt) * 0.05) * 4;
    txt(nameError, W / 2 + shake, 226, 23, "#D95D39");
  } else {
    txt("先輸入名字，再點選一個角色", W / 2, 226, 21, "#9A7B55");
  }

  for (let i = 0; i < CHARACTERS.length; i++) {
    let r = charCardRect(i);
    let hover = inside(r.x, r.y, r.w, r.h);
    let bounce = hover ? -7 + sin(frameCountLogic * 0.18 + i) * 3 : 0;
    let cy = r.y + bounce;
    push();
    rectMode(CORNER);
    noStroke();
    fill(120, 95, 60, hover ? 62 : 42);
    rect(r.x, cy + 9, r.w, r.h, 38);
    fill(hover ? "#FFFBEB" : "#FFFDF6");
    rect(r.x, cy, r.w, r.h, 38);
    stroke(hover ? CHARACTERS[i].accent : "#EBD6A8");
    strokeWeight(hover ? 6 : 3);
    noFill();
    rect(r.x + 4, cy + 4, r.w - 8, r.h - 8, 34);
    // 腳下彩色橢圓影子（藍／粉／藍／綠），卡片下方保持空白、不寫角色名稱。
    noStroke();
    fill(CHARACTERS[i].shadow);
    ellipse(r.x + r.w / 2, cy + 352, 158, 34);
    pop();
    if (!drawWalkFrame(walkImgs[i].front, r.x + r.w / 2, cy + 348, 292, 1, false)) {
      person(r.x + r.w / 2, cy + 340, "front", CHARACTERS[i].shirt, 2.25, 0, false);
    }
  }
}

function chooseCharacter(i) {
  let name = nameInput ? nameInput.value().trim() : "";
  if (!name) {
    nameError = "先為你的角色命名喔！";
    nameErrorAt = gameMillis();
    if (nameInput) nameInput.elt.focus();
    return false;
  }
  playerName = name;
  selectedChar = i;
  nameError = "";
  if (nameInput) nameInput.hide();
  releaseNameInputFocus();
  hero.dir = "front";
  hero.walk = false;
  hero.tx = hero.x; hero.ty = hero.y;
  resetCameraInstant();
  scene = "map";
  saveGame();
  return true;
}

function heroWalkImg() {
  if (selectedChar < 0) return { img: null, mirror: false };
  let imgs = walkImgs[selectedChar];
  if (hero.dir === "right" && !imgs.right) return { img: imgs.left, mirror: true };
  return { img: imgs[hero.dir], mirror: false };
}

function drawHeroSprite() {
  let frameIdx = hero.walk ? floor(frameCountLogic / 6) % 4 : 1; // 走路動畫跟上加快的速度
  let got = heroWalkImg();
  push();
  noStroke(); fill(90, 65, 45, 35);
  ellipse(hero.x, hero.y + 8, 62, 15);
  pop();
  if (!drawWalkFrame(got.img, hero.x, hero.y + 10, 118, frameIdx, got.mirror)) {
    person(hero.x, hero.y, hero.dir,
      selectedChar >= 0 ? CHARACTERS[selectedChar].shirt : "#9BBDDD",
      1.35, hero.walk ? sin(frameCountLogic * 0.42) : 0);
  }
  if (playerName) {
    push();
    textSize(22); textStyle(BOLD);
    let tw = textWidth(playerName) + 34;
    rectMode(CENTER); noStroke();
    fill(255, 253, 246, 238); rect(hero.x, hero.y - 126, tw, 34, 17);
    fill("#5B4636"); textAlign(CENTER, CENTER);
    text(playerName, hero.x, hero.y - 125);
    pop();
  }
}

function canWalkAt(x, y) {
  // 去羽球館三條路線優先放行（方向鍵與點地面路徑都通）；橫路下緣只到 y334，
  // 再往下（x940 以東）仍被捷徑阻擋帶擋住，不能從羽球往下直達擊劍館。
  if (BADMINTON_ROUTES.some(r => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom)) return true;
  // 主畫面只有場館建築與中央奧運館／樹不能穿越，其他地方（草地、廣場、池塘邊）都可以走
  if (CENTRAL_BLOCKERS.some(r => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)) return false;
  // 羽球館往下直達擊劍館的捷徑封住（優先於前庭通道，方向鍵與點地圖路徑都擋）
  if (SHORTCUT_BLOCKERS.some(r => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom)) return false;
  return !blockedAt(x, y);
}

function walkLineClear(x1, y1, x2, y2) {
  let d = dist(x1, y1, x2, y2);
  let steps = max(1, ceil(d / 8));
  for (let i = 0; i <= steps; i++) {
    if (!canWalkAt(x1 + (x2 - x1) * i / steps, y1 + (y2 - y1) * i / steps)) return false;
  }
  return true;
}

function findWalkPath(sx, sy, tx, ty) {
  // 格狀 BFS 繞建築：斜走時兩邊正交格也要可走，避免切牆角卡住；
  // 找到路後用直線可視段平滑，人物沿道路自然繞過柔道館上方到羽球企鵝面前。
  const step = 16;
  const gx = v => constrain(round((v - 85) / step), 0, 69);
  const gy = v => constrain(round((v - 75) / step), 0, 36);
  const px = i => 85 + i * step, py = j => 75 + j * step;
  let start = [gx(sx), gy(sy)], goal = [gx(tx), gy(ty)];
  let key = (i, j) => i + "," + j;
  let prev = new Map([[key(...start), null]]);
  let queue = [start];
  while (queue.length) {
    let [i, j] = queue.shift();
    if (i === goal[0] && j === goal[1]) break;
    for (let [di, dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]) {
      let ni = i + di, nj = j + dj;
      if (ni < 0 || ni > 69 || nj < 0 || nj > 36 || prev.has(key(ni, nj))) continue;
      if (!canWalkAt(px(ni), py(nj))) continue;
      if (di && dj && (!canWalkAt(px(i + di), py(j)) || !canWalkAt(px(i), py(j + dj)))) continue;
      prev.set(key(ni, nj), [i, j]);
      queue.push([ni, nj]);
    }
  }
  if (!prev.has(key(...goal))) return [];
  let raw = [], cur = goal;
  while (cur) { raw.unshift({ x: px(cur[0]), y: py(cur[1]) }); cur = prev.get(key(...cur)); }
  raw.push({ x: tx, y: ty });
  // 平滑：從目前位置往最遠可直線到達的路點走，路線順、不鋸齒
  let path = [], anchor = { x: sx, y: sy }, idx = 0;
  while (idx < raw.length) {
    let far = idx;
    for (let k = raw.length - 1; k >= idx; k--) {
      if (walkLineClear(anchor.x, anchor.y, raw[k].x, raw[k].y)) { far = k; break; }
    }
    path.push(raw[far]);
    anchor = raw[far];
    idx = far + 1;
  }
  return path;
}

// 滑鼠不能點場館／引導員／守護獅進館：點到建築或引導員本人都不觸發對話、也不設定走路目標。
// 只有點地圖地面才走路；人物實際走到引導員／守護獅旁邊時，checkProximity 才跳對話問是／否。
function isVenueOrGuideClick(x, y) {
  // 中央奧運館建築本體
  let central = CENTRAL_BLOCKERS[0];
  if (x >= central.x - 10 && x <= central.x + central.w + 10 &&
      y >= central.y - 20 && y <= central.y + central.h + 8) return true;
  // 守護獅本人（精靈中心約在 OLYMPIC_GUIDE.y - 58，腳底在 OLYMPIC_GUIDE.y）
  if (dist(x, y, OLYMPIC_GUIDE.x, OLYMPIC_GUIDE.y - 45) < 68) return true;

  for (let i = 0; i < sports.length; i++) {
    let s = sports[i];
    let b = VENUE_BLOCKERS[i];
    // 場館建築本體（含屋頂／招牌上方一點，前庭地面不算）
    if (x >= b.left - 10 && x <= b.right + 10 &&
        y >= b.top - 40 && y <= b.bottom + 8) return true;
    // 引導員本人
    if (dist(x, y, s.x, s.y + 12) < 52) return true;
  }
  return false;
}

// 點引導員／守護獅附近的地面時，走路目標停在引導員前方，
// 人物沿路徑走過去、靠近後才由 checkProximity 觸發對話（點擊當下不觸發）。
function guideFrontWalkTarget(x, y) {
  if (dist(x, y, OLYMPIC_GUIDE.x, OLYMPIC_GUIDE.y) < 150) {
    return { x: 748, y: 302, guideIdx: -1 }; // 守護獅右前方空地，避開中央樹木碰撞框
  }
  for (let i = 0; i < sports.length; i++) {
    let s = sports[i];
    if (dist(x, y, s.x, s.y + 18) < 135) {
      // 羽球企鵝前方就是封住的捷徑阻擋帶，停在前庭內企鵝正前方即可靠近觸發，不往下走
      if (i === 1) return { x: s.x, y: s.y + 38, guideIdx: i };
      return { x: s.x, y: s.y + 72, guideIdx: i }; // 引導員正前方
    }
  }
  return null;
}

function nearestWalkablePoint(x, y) {
  // 點到草地等可走處就直接走過去，不吸附回道路；
  // 只有點進場館建築裡時，才退到建築外最近的可走點，避免角色卡在牆邊一直走。
  x = constrain(x, 85, 1195);
  y = constrain(y, 75, 650);
  if (canWalkAt(x, y)) return { x, y };
  let best = { x: hero.x, y: hero.y }, bd = 1e9;
  for (let gy = 75; gy <= 650; gy += 10) {
    for (let gx = 85; gx <= 1195; gx += 10) {
      if (!canWalkAt(gx, gy)) continue;
      let d = dist(x, y, gx, gy);
      if (d < bd) { bd = d; best = { x: gx, y: gy }; }
    }
  }
  return best;
}

// ==============================
// 動森風對話框
// ==============================

function wrapLines(str, maxW) {
  let lines = [];
  let line = "";
  for (let ch of String(str)) {
    let punct = "，。！？；：、）」』".includes(ch);
    if (line && !punct && textWidth(line + ch) > maxW) {
      lines.push(line);
      line = ch;
    } else {
      line += ch;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// 選項文字自動縮小＋換行，完整留在自己的框內，長選項不溢出、不擋到旁邊的框。
function drawFittedOptionText(str, r, colorValue) {
  let maxW = r.w - 30;
  let chosen = null;
  // 先試縮小字級單行放下（長選項縮到 18 還放不下才換行）
  for (let size = 25; size >= 18 && !chosen; size--) {
    textSize(size);
    textStyle(BOLD);
    if (textWidth(str) <= maxW) chosen = { size: size, lines: [str] };
  }
  for (let size = 25; size >= 16 && !chosen; size--) {
    textSize(size);
    textStyle(BOLD);
    let lines = wrapLines(str, maxW);
    if (lines.length <= 2 && lines.every(l => textWidth(l) <= maxW) &&
        lines.length * size * 1.18 <= r.h - 14) {
      chosen = { size: size, lines: lines };
      break;
    }
  }
  if (!chosen) {
    textSize(16);
    chosen = { size: 16, lines: wrapLines(str, maxW).slice(0, 2) };
  }
  push();
  noStroke();
  fill(colorValue || "#5B4636");
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(chosen.size);
  textLeading(chosen.size * 1.18);
  text(chosen.lines.join("\n"), r.x + r.w / 2, r.y + r.h / 2 + 1);
  pop();
}

function checkProximity() {
  if (dialogue || olympicDialogue || pendingVenueIdx >= 0 || camPhase !== "full") return;

  let dOlympic = dist(hero.x, hero.y, OLYMPIC_GUIDE.x, OLYMPIC_GUIDE.y);
  if (olympicIgnored) {
    if (dOlympic > 132) olympicIgnored = false;
  } else if (dOlympic < 84 && hero.y < OLYMPIC_GUIDE.y + 26 && walkGuideTarget <= -1) {
    // 點地面走去某館引導員的途中，經過守護獅不攔截；走近守護獅本人（或目標就是守護獅）才觸發
    walkGuideTarget = -2;
    startOlympicDialogue();
    return;
  }

  for (let i = 0; i < sports.length; i++) {
    // 點地面走去特定引導員／守護獅的途中，經過其他引導員不攔截觸發
    if (walkGuideTarget !== -2 && walkGuideTarget !== i) continue;
    let s = sports[i];
    // 只認人物走到引導員旁邊；靠近場館建築本身不觸發，滑鼠點場館也不觸發。
    let dGuide = dist(hero.x, hero.y, s.x, s.y + 18);

    if (i === ignored) {
      if (dGuide > 145) {
        ignored = -1;
      }
      continue;
    }

    if (dGuide < 95) {
      near = i;
      walkGuideTarget = -2;
      startVenueFocus(i);
      break;
    }
  }
}

function startDialogue(venueIdx) {
  hero.tx = hero.x;
  hero.ty = hero.y;
  hero.walk = false;
  dialogue = {
    venueIdx: venueIdx,
    idx: 0,
    start: gameMillis(),
    full: false
  };
}

function guideDisplayName(s) {
  return s.short + s.animalName;
}

function dialogueSegments(s) {
  return s.rules.concat(["要進入" + s.name + "嗎？"]);
}

function dialogueText() {
  let s = sports[dialogue.venueIdx];
  let segs = dialogueSegments(s);
  let full = controlText(segs[dialogue.idx]);
  let n = floor((gameMillis() - dialogue.start) / 28);
  if (n >= full.length) dialogue.full = true;
  return full.substring(0, min(n, full.length));
}

function isLastDialogueSegment() {
  let s = sports[dialogue.venueIdx];
  return dialogue.idx === dialogueSegments(s).length - 1;
}

function advanceDialogue() {
  if (!dialogue) return;
  if (!dialogue.full) {
    dialogue.full = true;
    dialogue.start = gameMillis() - 99999;
    return;
  }
  if (!isLastDialogueSegment()) {
    dialogue.idx++;
    dialogue.start = gameMillis();
    dialogue.full = false;
  }
}

// 規則對話文字自動適配：依整段文字挑字級，完整留在框內、不跟「繼續」提示重疊
function drawFittedDialogueText(shown, full, x, y, maxW, maxH) {
  let size = 25, leading = 34, lines = null;
  for (let sz = 25; sz >= 18; sz--) {
    textSize(sz); textStyle(BOLD);
    let ls = wrapLines(full, maxW);
    if (ls.length * sz * 1.34 <= maxH) { size = sz; leading = sz * 1.34; lines = ls; break; }
    if (sz === 18) { size = 18; leading = 24; lines = ls; }
  }
  push(); rectMode(CORNER); fill("#5b4636"); textAlign(LEFT, TOP); textStyle(BOLD);
  textSize(size); textLeading(leading);
  text(wrapLines(shown, maxW).join("\n"), x, y);
  pop();
  return lines ? lines.length * leading : 0;
}

function drawDialogue() {
  let s = sports[dialogue.venueIdx];
  let boxX = 200;
  let boxY = 468;
  let boxW = 880;
  let boxH = 212;

  push();
  rectMode(CORNER);
  noStroke();
  fill(60, 40, 20, 45);
  rect(viewVisible.x, viewVisible.y, viewVisible.w, viewVisible.h);

  fill(0, 0, 0, 45);
  rect(boxX + 4, boxY + 6, boxW, boxH, 42);
  fill("#ffffff");
  rect(boxX - 8, boxY - 8, boxW + 16, boxH + 16, 44);
  fill("#fff7e2");
  rect(boxX, boxY, boxW, boxH, 38);
  stroke("#ebd6a8");
  strokeWeight(2.5);
  noFill();
  rect(boxX + 5, boxY + 5, boxW - 10, boxH - 10, 34);
  noStroke();

  let ax = boxX + 92;
  let ay = boxY + boxH / 2 + sin(frameCountLogic * 0.06) * 3;
  let ar = 60;
  fill(0, 0, 0, 35);
  circle(ax + 2, ay + 4, ar * 2 + 10);
  fill("#ffffff");
  circle(ax, ay, ar * 2 + 10);
  fill("#fffdf7");
  circle(ax, ay, ar * 2);

  let img = avatarImgs[s.id];
  if (img && img.width > 0) {
    drawingContext.save();
    drawingContext.beginPath();
    drawingContext.arc(ax, ay, ar, 0, TWO_PI);
    drawingContext.clip();
    imageMode(CENTER);
    let drawSize = ar * 2.04;
    let w = img.width >= img.height ? drawSize : (drawSize * img.width) / img.height;
    let h = img.height >= img.width ? drawSize : (drawSize * img.height) / img.width;
    image(img, ax, ay, w, h);
    drawingContext.restore();
  }

  stroke("#ffffff");
  strokeWeight(4);
  noFill();
  circle(ax, ay, ar * 2 + 4);
  noStroke();

  drawFittedDialogueText(dialogueText(), controlText(dialogueSegments(s)[dialogue.idx]),
    boxX + 178, boxY + 26, 640, boxH - 76);

  if (isLastDialogueSegment() && dialogue.full) {
    drawButton(742, boxY + 136, 132, 50, "是", "#4ecb71");
    drawButton(890, boxY + 136, 132, 50, "否", "#b8a88f");
  } else if (dialogue.full) {
    fill("#ff8a3d");
    textAlign(RIGHT, CENTER);
    textSize(19);
    textStyle(BOLD);
    text("▼ 點一下或按右鍵繼續", boxX + boxW - 32, boxY + boxH - 24);
  }

  let tagX = boxX + 28;
  let tagY = boxY - 26;
  let tagW = 192;
  let tagH = 44;
  rectMode(CORNER);
  noStroke();
  fill("#ffffff");
  rect(tagX - 4, tagY - 4, tagW + 8, tagH + 8, (tagH + 8) / 2);
  fill(s.c);
  rect(tagX, tagY, tagW, tagH, tagH / 2);
  fill("#ffffff");
  textAlign(CENTER, CENTER);
  textSize(23);
  textStyle(BOLD);
  text(guideDisplayName(s), tagX + tagW / 2, tagY + tagH / 2 + 1);
  pop();
}


// ==============================
// 中央奧運館門口守護獅：未完成「？」鎖定、全部完成「！」進大廳佔位頁
// ==============================

function olympicRemainingSports() {
  return sports.filter(s => !recordForSport(s).cleared);
}
function olympicUnlocked() {
  return recordSummary().cleared >= sports.length;
}
function drawOlympicGuideOnMap() {
  let bob = sin(frameCountLogic * 0.055 + 2.1) * 4;
  let sway = sin(frameCountLogic * 0.04 + 2.1) * 0.035;
  let gx = OLYMPIC_GUIDE.x, gy = OLYMPIC_GUIDE.y;
  push();
  noStroke(); fill(0, 0, 0, 38);
  ellipse(gx, gy + 8, 78, 16);
  translate(gx, gy + bob); rotate(sway);
  if (olympicGuideImg && olympicGuideImg.width > 0) {
    imageMode(CENTER);
    let lh = 132, lw = lh * olympicGuideImg.width / olympicGuideImg.height;
    image(olympicGuideImg, 0, -58, lw, lh);
  } else {
    drawOlympicGuardianFallback(0, 4, 1.05);
  }
  pop();
  // 泡泡：未全部完成「？」，全部完成「！」
  let unlocked = olympicUnlocked();
  let bx = gx + 82, by = gy - 92 + bob // 泡泡偏右下避開奧運館五環招牌 + sin(frameCountLogic * 0.12) * 2.5;
  push(); noStroke();
  fill(0, 0, 0, 28); ellipse(bx + 2, by + 4, 58, 48);
  triangle(bx - 14, by + 18, bx + 8, by + 19, gx + 18, gy - 72 + bob);
  fill(255, 255, 255, 252); ellipse(bx, by, 58, 48);
  triangle(bx - 14, by + 17, bx + 8, by + 18, gx + 18, gy - 74 + bob);
  fill(unlocked ? "#E4572E" : "#B07A2A");
  textAlign(CENTER, CENTER); textStyle(BOLD); textSize(34);
  text(unlocked ? "！" : "？", bx, by + 1);
  pop();
}
function drawOlympicGuardianFallback(cx, bottomY, z) {
  push(); translate(cx, bottomY); scale(z); noStroke();
  fill("#E8A84B");
  for (let i = 0; i < 12; i++) {
    let a = i / 12 * TWO_PI;
    circle(cos(a) * 34, -82 + sin(a) * 34, 34);
  }
  fill("#FFDCAD"); circle(0, -82, 72);
  fill("#5B4636"); circle(-13, -86, 7); circle(13, -86, 7);
  fill("#C96A5A"); triangle(-7, -72, 7, -72, 0, -62);
  fill("#FFFDF6"); rect(-30, -48, 60, 48, 16);
  fill("#D64545"); triangle(-18, -48, 18, -48, 0, -24);
  fill("#46648C"); rect(-26, -4, 20, 18, 6); rect(6, -4, 20, 18, 6);
  pop();
}
function startOlympicDialogue() {
  hero.tx = hero.x; hero.ty = hero.y; hero.walk = false; hero.path = [];
  let remain = olympicRemainingSports();
  let unlocked = remain.length === 0;
  let segments = unlocked ? [
    "太厲害了！五個場館全部完成！中央奧運館是跳水最終挑戰，我是裁判，會在池邊幫你加油，過關我親自頒奧運之星獎盃給你！",
    "每跳先答一題，共 5 題混合跳水和五館知識。答對才能左右鍵交替助跑、空白鍵起跳，空中左右鍵翻轉，接近水面按空白鍵壓水花，跳得漂亮水花小。",
    "答錯就是跳水失敗，入水水花超大、整個螢幕都會是水喔！",
    "題目跳出來之後，右上角有一個「裁判提示」按鈕，點下去我就會跳出來給你這一題的提示，每題可以問一次。",
    "5 跳至少 3 跳漂亮，就頒給你奧運之星獎盃。要進入奧運館挑戰跳水嗎？"
  ] : [
    "站住！我是奧運館守護獅，這裡是中央奧運館。",
    "你尚未完成其他場館，要全部完成才能進來喔！還差 " + remain.length + " 館：" + remain.map(s => s.name).join("、") + "。",
    "完成五館挑戰、收集五面獎牌後，再來找我吧！"
  ];
  olympicDialogue = { idx: 0, start: gameMillis(), full: false, unlocked, segments };
}
function olympicDialogueText() {
  let full = controlText(olympicDialogue.segments[olympicDialogue.idx]);
  let n = floor((gameMillis() - olympicDialogue.start) / 28);
  if (n >= full.length) olympicDialogue.full = true;
  return full.substring(0, min(n, full.length));
}
function isLastOlympicSegment() {
  return olympicDialogue.idx === olympicDialogue.segments.length - 1;
}
function advanceOlympicDialogue() {
  if (!olympicDialogue) return;
  if (!olympicDialogue.full) {
    olympicDialogue.full = true;
    olympicDialogue.start = gameMillis() - 99999;
    return;
  }
  if (!isLastOlympicSegment()) {
    olympicDialogue.idx++;
    olympicDialogue.start = gameMillis();
    olympicDialogue.full = false;
  } else if (!olympicDialogue.unlocked) {
    closeOlympicDialogue();
  }
}
function closeOlympicDialogue() {
  olympicDialogue = null;
  olympicIgnored = true;
}
function drawOlympicDialogue() {
  let boxX = 200, boxY = 468, boxW = 880, boxH = 212;
  push(); rectMode(CORNER); noStroke();
  fill(60, 40, 20, 45); rect(viewVisible.x, viewVisible.y, viewVisible.w, viewVisible.h);
  fill(0, 0, 0, 45); rect(boxX + 4, boxY + 6, boxW, boxH, 42);
  fill("#ffffff"); rect(boxX - 8, boxY - 8, boxW + 16, boxH + 16, 44);
  fill("#fff7e2"); rect(boxX, boxY, boxW, boxH, 38);
  stroke("#ebd6a8"); strokeWeight(2.5); noFill();
  rect(boxX + 5, boxY + 5, boxW - 10, boxH - 10, 34); noStroke();
  let ax = boxX + 92, ay = boxY + boxH / 2 + sin(frameCountLogic * 0.06) * 3, ar = 60;
  fill(0, 0, 0, 35); circle(ax + 2, ay + 4, ar * 2 + 10);
  fill("#ffffff"); circle(ax, ay, ar * 2 + 10);
  fill("#fff3d6"); circle(ax, ay, ar * 2);
  if (olympicGuideImg && olympicGuideImg.width > 0) {
    drawingContext.save(); drawingContext.beginPath();
    drawingContext.arc(ax, ay, ar, 0, TWO_PI); drawingContext.clip();
    imageMode(CENTER); image(olympicGuideImg, ax, ay + 14, ar * 1.62, ar * 2.05);
    drawingContext.restore();
  } else {
    drawOlympicGuardianFallback(ax, ay + 52, 1.15);
  }
  stroke("#ffffff"); strokeWeight(4); noFill(); circle(ax, ay, ar * 2 + 4); noStroke();
  drawFittedDialogueText(olympicDialogueText(), controlText(olympicDialogue.segments[olympicDialogue.idx]),
    boxX + 178, boxY + 26, 640, boxH - 76);
  if (olympicDialogue.unlocked && isLastOlympicSegment() && olympicDialogue.full) {
    drawButton(742, boxY + 136, 132, 50, "是", "#4ecb71");
    drawButton(890, boxY + 136, 132, 50, "否", "#b8a88f");
  } else if (olympicDialogue.full) {
    fill("#ff8a3d"); textAlign(RIGHT, CENTER); textSize(19); textStyle(BOLD);
    text(isLastOlympicSegment() ? "▼ 點一下或按右鍵關閉" : "▼ 點一下或按右鍵繼續", boxX + boxW - 32, boxY + boxH - 24);
  }
  let tagX = boxX + 28, tagY = boxY - 26, tagW = 192, tagH = 44;
  rectMode(CORNER); noStroke(); fill("#ffffff");
  rect(tagX - 4, tagY - 4, tagW + 8, tagH + 8, (tagH + 8) / 2);
  fill(OLYMPIC_GUIDE.c); rect(tagX, tagY, tagW, tagH, tagH / 2);
  fill("#ffffff"); textAlign(CENTER, CENTER); textSize(23); textStyle(BOLD);
  text(OLYMPIC_GUIDE.name, tagX + tagW / 2, tagY + tagH / 2 + 1);
  pop();
}
function diveVisibleRect() {
  // cover 滿版後跳水座標實際看得到的範圍，獅子/返回鍵都夾在裡面不被裁
  updateDiveView();
  return {
    x: (viewVisible.x - diveView.ox) / diveView.s,
    y: (viewVisible.y - diveView.oy) / diveView.s,
    w: viewVisible.w / diveView.s,
    h: viewVisible.h / diveView.s
  };
}
function olympicHallBackRect() {
  let v = diveVisibleRect();
  return { x: v.x + 22, y: v.y + 20, w: 170, h: 56 }; // 返回鍵完整在安全區，不被裁
}

// ==============================
// 中央奧運館：跳水最終挑戰（她確認的模擬）
// 高台跳水池、守護獅裁判、五引導員池邊加油；每跳先出題共 5 題
// （跳水＋五館混合知識，選項同運動相近干擾、每次進館題目與選項位置不同、
// 是非題是左否右）。答對才左右鍵交替助跑、空白鍵起跳、空中左右鍵翻轉、
// 接近水面按空白鍵壓水花，時機好水花小獅子舉高分，時機差肚子拍水；
// 答錯不滑倒：跳水失敗直接入水、
// 水花超大飛濺蓋滿整個螢幕、獅子裁判搖頭舉 0.0 分，該跳不漂亮，下一跳重置。
// 答對漂亮入水維持小水花形成對比。5 跳至少 3 跳漂亮過關。
// ==============================

const DIVING_BANK = [
  { q: "奧運跳水比賽常用的跳台高度，下列哪一個正確？", opts: ["10 公尺跳台", "5 公尺跳台", "7.5 公尺跳台", "3 公尺跳台"], ans: 0 },
  { q: "是非題：跳水選手入水時水花越小，通常分數越高。", opts: ["是", "否"], ans: 0 },
  { q: "跳水動作中，身體在空中向後翻轉一圈叫什麼？", opts: ["後空翻", "前空翻", "側翻", "轉體"], ans: 0 },
  { q: "是非題：跳水比賽可以穿著鞋子跳下水。", opts: ["是", "否"], ans: 1 },
  { q: "跳水評分主要看下列哪一項？", opts: ["起跳、空中動作與入水水花", "游泳速度與轉身", "助跑距離與跳遠成績", "水下憋氣時間"], ans: 0 },
  { q: "是非題：雙人同步跳水要兩個人動作整齊一致。", opts: ["是", "否"], ans: 0 },
  { q: "彈簧跳板比賽常用的高度是多少？", opts: ["3 公尺", "1 公尺", "5 公尺", "10 公尺"], ans: 0 },
  { q: "是非題：跳水選手起跳前會先在跳台邊站穩準備。", opts: ["是", "否"], ans: 0 },
  { q: "入水前把身體伸直、雙手先入水的姿勢有助於什麼？", opts: ["壓小水花", "游得更快", "跳得更高", "看清水下"], ans: 0 },
  { q: "是非題：跳水比賽的裁判會舉分數牌給分。", opts: ["是", "否"], ans: 0 },
  { q: "下列哪一個是跳水空中動作的名稱？", opts: ["抱膝翻騰", "蛙式蹬腿", "海豚式打水", "仰式交替踢水"], ans: 0 },
  { q: "是非題：肚子先拍到水面是漂亮的入水姿勢。", opts: ["是", "否"], ans: 1 }
];

let dive = null;
let olympicDiveCleared = false;
let olympicDiveAttempts = 0;
let olympicDiveBest = 0;

const DIVE_PLATFORM_Y = 320; // drawDiver 腳底 = PLATFORM_Y-14 = 306，精靈腳底約 300，正好站在跳台/橘板上
const DIVE_EDGE_X = 500; // 橘板板尖
const DIVE_WATER_Y = 550; // 背景泳池水面

function drawDiveQuestions() {
  // 每次進奧運館重新抽：2 題跳水＋3 題來自三個不同場館，組合/順序/選項位置都不同，
  // 避免與上一次進奧運館完全相同；是非題是左否右（shuffledQuestion 處理）。
  let last = lastQuestionSets.dive || null;
  let mapped = null;
  for (let attempt = 0; attempt < 160; attempt++) {
    let picked = shuffle(DIVING_BANK.slice()).slice(0, 2).map(q => ({ q: q, sport: "跳水" }));
    let venueIds = shuffle(sports.map(s => s.id)).slice(0, 3);
    for (let id of venueIds) {
      let sp = sports.find(x => x.id === id);
      picked.push({ q: shuffle(BANKS[id].slice())[0], sport: sp ? sp.short : id });
    }
    picked = shuffle(picked);
    // 題幹寫清楚是哪個運動：【羽球運動】…、【跳水運動】…
    mapped = picked.map(p => {
      let m = shuffledQuestion(p.q);
      m.sport = p.sport;
      m.q = "【" + p.sport + "運動】" + m.q;
      return m;
    });
    let setKey = picked.map(p => p.q.q).sort().join("|");
    let orderKey = picked.map(p => p.q.q).join("|");
    let ansKey = mapped.map(q => q.ans).join(",");
    let mcAns = mapped.filter(q => q.opts.length > 2).map(q => q.ans);
    let variedAns = mcAns.length < 2 || new Set(mcAns).size > 1;
    if (variedAns && (!last || (setKey !== last.setKey && orderKey !== last.orderKey && ansKey !== last.ansKey))) {
      lastQuestionSets.dive = { setKey: setKey, orderKey: orderKey, ansKey: ansKey };
      persistQuestionHistory();
      break;
    }
    if (attempt === 159) { lastQuestionSets.dive = { setKey: setKey, orderKey: orderKey, ansKey: ansKey }; persistQuestionHistory(); }
  }
  return mapped;
}

function startDiveChallenge() {
  dive = {
    phase: "ready", // ready（直接空白鍵/點螢幕出題，不先講說明）/ quiz / run / air / fail / splash / final
    qs: drawDiveQuestions(),
    qi: 0,
    answered: 0,
    correct: 0,
    beautiful: 0,
    q: null,
    ok: null,
    x: 230, y: DIVE_PLATFORM_Y,
    vx: 0, vy: 0, angle: 0, angVel: 0,
    runLastKey: "", runSteps: 0, runStart: 0,
    jumpTiming: "", pressTiming: "", pressed: false,
    lastT: gameMillis(), phaseStart: gameMillis(),
    splashAt: 0, splashBig: false, splashMega: false, score: 0, msg: "", slipped: false, slipStart: 0, slipFalling: false, finalAt: 0,
    hint: freshHintState(), particles: []
  };
  held.clear();
  releaseNameInputFocus();
}

function diveBeginQuiz() {
  if (!dive) return;
  dive.q = dive.qs[dive.qi];
  if (!dive.hint) dive.hint = freshHintState(); // 題目跳出前問過的提示保留，不重置
  dive.hint.open = false; dive.hint.seek = false;
  dive.ok = null;
  dive.slipped = false; dive.slipFalling = false; dive.splashMega = false; dive.particles = [];
  dive.angle = 0; dive.vx = 0; dive.vy = 0;
  dive.x = 230; dive.y = DIVE_PLATFORM_Y; dive.roamTarget = null; // 出題回跳台站位
  dive.phase = "quiz";
  dive.phaseStart = gameMillis();
}

function diveAnswerQuiz(idx) {
  if (!dive || dive.phase !== "quiz" || !dive.q) return;
  dive.ok = idx === dive.q.ans;
  dive.answered++;
  if (dive.ok) dive.correct++;
  playAnswerSfx(dive.ok);
  dive.x = 230; dive.y = DIVE_PLATFORM_Y;
  dive.angle = 0; dive.angVel = 0; dive.vx = 0; dive.vy = 0;
  dive.runLastKey = ""; dive.runSteps = 0;
  dive.jumpTiming = ""; dive.pressTiming = ""; dive.pressed = false;
  dive.slipped = !dive.ok;
  dive.slipFalling = false;
  if (dive.ok) {
    // 答對才助跑起跳
    dive.runStart = gameMillis();
    dive.phase = "run";
  } else {
    // 答錯不滑倒：就是跳水失敗，直接跳下去入水水花超大
    dive.slipStart = gameMillis();
    dive.phase = "fail";
  }
  dive.phaseStart = gameMillis();
}

function diveRunStep(side) {
  if (!dive || dive.phase !== "run") return;
  let alternate = dive.runLastKey && dive.runLastKey !== side;
  dive.x += alternate ? 27 : (dive.runLastKey ? 7 : 16);
  dive.runLastKey = side;
  dive.runSteps++;
  if (dive.x >= DIVE_EDGE_X) {
    dive.x = DIVE_EDGE_X;
    diveJump(); // 跑到跳台邊自動起跳，時機算最好
  }
}

function diveJump() {
  if (!dive || dive.phase !== "run") return;
  dive.jumpTiming = dive.x >= 455 ? "good" : dive.x >= 405 ? "ok" : "poor";
  dive.vx = dive.jumpTiming === "good" ? 272 : dive.jumpTiming === "ok" ? 238 : 198;
  dive.vy = dive.jumpTiming === "poor" ? -430 : -535;
  dive.angVel = 128; // 起跳帶一點前翻，空中左右鍵控制翻轉
  dive.phase = "air";
  dive.phaseStart = gameMillis();
  dive.lastT = gameMillis();
}

function divePressSplash() {
  if (!dive || dive.phase !== "air" || dive.pressed) return;
  dive.pressed = true;
  dive.pressTiming = dive.y >= 428 ? "good" : dive.y >= 342 ? "ok" : "poor";
  dive.angVel *= 0.25; // 壓水花時收住翻轉，身體伸直入水
}

function diveSlipLand() {
  // 跳水失敗入水：水花超大，落點爆發＋池面浪花＋鏡頭前水滴，
  // 整個螢幕都是飛濺的水；溺水冒泡暈星，獅子裁判搖頭舉 0.0 分。
  dive.splashBig = true;
  dive.splashMega = true;
  dive.score = 0;
  dive.msg = "跳水失敗！水花超大，整個螢幕都是水！";
  dive.particles = [];
  // 1) 落點主爆發：高速往四面八方衝，足以飛到畫面頂端與左右邊緣
  for (let i = 0; i < 300; i++) {
    dive.particles.push({
      kind: "burst",
      x: dive.x + (Math.random() - 0.5) * 190,
      y: DIVE_WATER_Y + (Math.random() - 0.5) * 24,
      vx: (Math.random() - 0.5) * 1560,
      vy: -(260 + Math.random() * 790),
      r: 3 + Math.random() * 13,
      delay: Math.random() * 0.18
    });
  }
  // 2) 池面大浪泡沫：沿水面向左右整片擴散
  for (let i = 0; i < 90; i++) {
    dive.particles.push({
      kind: "foam",
      x: dive.x + (Math.random() - 0.5) * 760,
      y: DIVE_WATER_Y + Math.random() * 52,
      vx: (Math.random() - 0.5) * 620,
      vy: -(70 + Math.random() * 300),
      r: 8 + Math.random() * 19,
      delay: Math.random() * 0.42
    });
  }
  // 3) 鏡頭前水滴：直接分布在整個可見螢幕上往下流，蓋滿畫面
  for (let i = 0; i < 110; i++) {
    dive.particles.push({
      kind: "screen",
      x: viewVisible.x + Math.random() * viewVisible.w,
      y: viewVisible.y + Math.random() * viewVisible.h * 0.78,
      vx: (Math.random() - 0.5) * 210,
      vy: 170 + Math.random() * 470,
      r: 4 + Math.random() * 15,
      delay: 0.08 + Math.random() * 0.85
    });
  }
  dive.phase = "splash";
  dive.splashAt = gameMillis();
  dive.phaseStart = gameMillis();
  playAnswerSfx(false);
}

function diveLand() {
  let a = ((dive.angle % 360) + 360) % 360;
  let upright = min(abs(a - 0), abs(a - 180), abs(a - 360)) <= 48;
  let points = (dive.ok ? 2 : 0) +
    (dive.jumpTiming === "good" ? 1 : 0) +
    (dive.pressTiming === "good" ? 1 : 0) +
    (upright ? 1 : 0);
  let beautiful = !!dive.ok && points >= 4;
  dive.splashBig = !beautiful;
  dive.splashMega = false; // 答對漂亮維持小水花；時機差也只是一般大水花，不蓋滿螢幕
  dive.score = beautiful ? 8.6 + points * 0.28 : 3.4 + points * 0.55;
  if (beautiful) dive.beautiful++;
  dive.msg = beautiful
    ? "漂亮！水花好小，守護獅舉高分！"
    : "時機沒抓好，肚子拍水了！";
  dive.particles = [];
  let n = dive.splashBig ? 90 : 34;
  for (let i = 0; i < n; i++) {
    dive.particles.push({
      kind: "burst",
      x: dive.x + (Math.random() - 0.5) * (dive.splashBig ? 150 : 64),
      y: DIVE_WATER_Y,
      vx: (Math.random() - 0.5) * (dive.splashBig ? 330 : 150),
      vy: -(120 + Math.random() * (dive.splashBig ? 360 : 190)),
      r: 3 + Math.random() * (dive.splashBig ? 9 : 6),
      delay: 0
    });
  }
  dive.phase = "splash";
  dive.splashAt = gameMillis();
  dive.phaseStart = gameMillis();
  playAnswerSfx(beautiful);
}

function diveNextOrFinal() {
  dive.qi++;
  if (dive.qi >= 5) {
    dive.phase = "final";
    dive.phaseStart = gameMillis();
    dive.finalAt = gameMillis(); // 頒獎典禮動畫（煙火／獎牌飛入）從這一刻開始
    olympicDiveAttempts++;
    olympicDiveBest = max(olympicDiveBest, dive.beautiful);
    if (dive.beautiful >= 3) olympicDiveCleared = true;
    saveGame(); // 全集齊（含奧運館跳水過關）下次重新整理一定重開
  } else {
    dive.x = 230; dive.y = DIVE_PLATFORM_Y; dive.angle = 0;
    dive.vx = 0; dive.vy = 0; dive.slipped = false; dive.slipFalling = false; dive.splashMega = false;
    dive.q = null; dive.hint = freshHintState(); // 下一題：先回跳台側身站好
    dive.phase = "ready"; dive.phaseStart = gameMillis();
  }
}

function updateDive() {
  if (!dive) return;
  let now = gameMillis();
  if (dive.phase === "ready" || dive.phase === "quiz") {
    dive.x = 230; dive.y = DIVE_PLATFORM_Y; dive.roamTarget = null; // 側身站在跳水板上，不自由走動找裁判
  }
  let dt = constrain((now - dive.lastT) / 1000, 0, 0.05);
  dive.lastT = now;
  if (dive.phase === "run" && now - dive.runStart > 7000) {
    diveJump(); // 助跑太久自動起跳，不會卡住
  } else if (dive.phase === "fail") {
    // 答錯不滑倒：跳水失敗，直接往前跳下去、身體拍水，水花超大
    let t = (now - dive.slipStart) / 1000;
    if (t < 0.38) {
      dive.x = 230 + t * 150; dive.y = DIVE_PLATFORM_Y; dive.angle = 0;
    } else {
      if (!dive.slipFalling) { dive.slipFalling = true; dive.vx = 255; dive.vy = -300; }
      dive.vy += 920 * dt;
      dive.x += dive.vx * dt;
      dive.y += dive.vy * dt;
      dive.angle = min(88, dive.angle + 170 * dt);
      if (dive.y >= DIVE_WATER_Y) {
        dive.y = DIVE_WATER_Y;
        diveSlipLand();
      }
    }
  } else if (dive.phase === "air") {
    let kd = code => typeof keyIsDown === "function" && keyIsDown(code);
    let dir = ((held.has("ArrowRight") || held.has("d") || kd(RIGHT_ARROW)) ? 1 : 0) -
              ((held.has("ArrowLeft") || held.has("a") || kd(LEFT_ARROW)) ? 1 : 0) +
              (joy.active ? joy.dx : 0);
    dive.angVel += dir * 620 * dt;
    dive.angVel = constrain(dive.angVel, -330, 330);
    dive.angle += dive.angVel * dt;
    dive.vy += 920 * dt;
    dive.x += dive.vx * dt;
    dive.y += dive.vy * dt;
    if (dive.y >= DIVE_WATER_Y) {
      dive.y = DIVE_WATER_Y;
      diveLand();
    }
  } else if (dive.phase === "splash") {
    let splashAge = (now - dive.splashAt) / 1000;
    for (let p of dive.particles) {
      if (splashAge < (p.delay || 0)) continue;
      p.vy += (p.kind === "screen" ? 250 : 820) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    if (now - dive.splashAt > (dive.splashMega ? 3200 : 2400)) diveNextOrFinal();
  }
}

function diveOptionRect(i) {
  if (!dive || !dive.q) return { x: 0, y: 0, w: 0, h: 0 };
  if (dive.q.opts.length === 2) return { x: 370 + i * 280, y: 452, w: 260, h: 80 };
  return { x: 370 + (i % 2) * 280, y: 386 + floor(i / 2) * 96, w: 260, h: 80 };
}
function diveActionRects() {
  if (!dive) return [];
  if (dive.phase === "ready") return [{ x: 490, y: 486, w: 300, h: 62, action: "start", label: isMobileMode() ? "點一下螢幕出題" : "按空白鍵出題" }];
  if (dive.phase === "run") return [
    { x: 430, y: 632, w: 150, h: 58, action: "left", label: "← 左" },
    { x: 600, y: 632, w: 150, h: 58, action: "right", label: "右 →" },
    { x: 770, y: 632, w: 190, h: 58, action: "jump", label: isMobileMode() ? "起跳" : "空白 起跳" }
  ];
  if (dive.phase === "air") return [
    { x: 430, y: 632, w: 150, h: 58, action: "spin-left", label: "← 翻轉" },
    { x: 600, y: 632, w: 150, h: 58, action: "spin-right", label: "翻轉 →" },
    { x: 770, y: 632, w: 210, h: 58, action: "press", label: isMobileMode() ? "壓水花" : "空白 壓水花" }
  ];
  if (dive.phase === "final") {
    // 兩個鍵放左上與右上安全區；跳水成功不出現再挑戰一次，只返回地圖（右上）
    let dv = diveVisibleRect();
    let lx = dv.x + 22, rx = dv.x + dv.w - 252, ty = dv.y + 20;
    if (dive.beautiful >= 3) {
      return [{ x: rx, y: ty, w: 230, h: 56, action: "map", label: "返回地圖" }];
    }
    return [
      { x: lx, y: ty, w: 230, h: 56, action: "retry", label: "再挑戰一次" },
      { x: rx, y: ty, w: 230, h: 56, action: "map", label: "返回地圖" }
    ];
  }
  return [];
}

function drawDiver(cx, feetY, angleDeg, pose) {
  // 跳水人物就是她選的那個四角色之一：站台用正面走路精靈、助跑用右走精靈
  // （男2沒有右走圖，鏡像左走）、空中/壓水花/入水優先用該角色游泳精靈，
  // 游泳精靈缺圖時用同一角色走路精靈旋轉，髮型衣服顏色全程同一角色，
  // 不再用程式通用人物。髮型保留，不戴泳帽、不戴蛙鏡。
  let ci = selectedChar >= 0 ? selectedChar : 0;
  // 優先用該角色跳水精靈（照圖版跳水服，髮型保留，不戴泳帽/蛙鏡）：
  // 0正面站台、1側面站板、2-5助跑、6空中抱膝、7直身壓水花；缺圖才退回原角色。
  let diveImg = diveImgs[ci];
  if (diveImg && diveImg.width > 0) {
    let df = pose === "podium" ? 0
      : pose === "stand" ? 1
      : pose === "run" ? 2 + (floor(frameCountLogic / 5) % 4)
      : pose === "fail" ? 2 + (floor(frameCountLogic / 4) % 4)
      : (pose === "belly" || pose === "drown" || pose === "press") ? 7 : 6;
    let dh = 158;
    let dbob = pose === "run" ? abs(sin(frameCountLogic * 0.55)) * 6 : 0;
    push();
    translate(cx, feetY - dh / 2 - dbob);
    rotate(radians(angleDeg || 0)); // belly 由呼叫端給 90 度橫躺入水，不再抵銷成站著
    let fw = diveImg.width / 8, fh = diveImg.height;
    imageMode(CORNER);
    image(diveImg, -dh / 2, -dh / 2, dh, dh, df * fw, 0, fw, fh);
    pop();
    return;
  }
  let walk = walkImgs[ci] || {};
  let swim = swimImgs[ci] || {};
  let img = null, frame = 1, mirror = false, usingWalk = false;
  if (pose === "podium") {
    img = walk.front; frame = 1; usingWalk = true;
  } else if (pose === "stand" || pose === "run" || pose === "fail") {
    // 站在跳水板上是側面：用右走側面精靈站好（男2鏡像左走）
    if (walk.right) img = walk.right;
    else { img = walk.left; mirror = true; }
    frame = pose === "stand" ? 1 : floor(frameCountLogic / 5) % 4; usingWalk = true;
  } else if (pose === "belly" || pose === "drown") {
    img = swim.drown || swim.swim; frame = floor(frameCountLogic / 8) % 4;
  } else { // air / press
    img = swim.swim; frame = pose === "press" ? 2 : floor(frameCountLogic / 6) % 4;
  }
  if (!img || img.width <= 0) {
    // 游泳精靈不在本地時，仍用同一角色的走路精靈（右走）旋轉翻轉
    if (walk.right) { img = walk.right; mirror = false; }
    else { img = walk.left || walk.front; mirror = !!walk.left; }
    frame = pose === "press" ? 1 : floor(frameCountLogic / 6) % 4;
    usingWalk = true;
  }
  if (!img || img.width <= 0) { drawDiverFallback(cx, feetY, angleDeg, pose); return; }
  let height = 146;
  let bob = pose === "run" ? abs(sin(frameCountLogic * 0.55)) * 6 : 0;
  push();
  translate(cx, feetY - height / 2 - bob);
  rotate(radians(angleDeg || 0));
  // drawWalkFrame 以底部中心定位；這裡已平移到角色中心，底部在 +height/2
  drawWalkFrame(img, 0, height / 2, height, frame, mirror);
  pop();
}

function drawDiverFallback(cx, feetY, angleDeg, pose) {
  // 只有該角色精靈圖完全缺失時才用的保底（正常情況不會出現）。
  let suitColors = ["#2B7FD4", "#F28BB4", "#2456A6", "#3FA46A"];
  let hairColors = ["#7A4A2B", "#5B3A29", "#2E2A33", "#7A4A2B"];
  let ci = selectedChar >= 0 ? selectedChar : 0;
  let bob = pose === "run" ? abs(sin(frameCountLogic * 0.55)) * 7 : 0;
  push();
  translate(cx, feetY - 62 - bob);
  rotate(radians(angleDeg || 0));
  noStroke();
  // 腿
  fill("#F2CFAD");
  if (pose === "run") {
    let s = sin(frameCountLogic * 0.55) * 16;
    push(); translate(-8, 30); rotate(radians(s)); rect(-6, 0, 12, 34, 6); pop();
    push(); translate(8, 30); rotate(radians(-s)); rect(-6, 0, 12, 34, 6); pop();
  } else if (pose === "belly") {
    rect(-24, 26, 13, 34, 6); rect(11, 26, 13, 34, 6);
  } else {
    rect(-15, 28, 12, 36, 6); rect(3, 28, 12, 36, 6);
  }
  // 泳裝身體
  fill(suitColors[ci]);
  rect(-22, -18, 44, 52, 16);
  fill(255, 255, 255, 190);
  rect(-22, 8, 44, 9, 4);
  // 手臂
  fill("#F2CFAD");
  if (pose === "air" || pose === "press" || pose === "fail") {
    push(); translate(-20, -12); rotate(radians(pose === "press" ? -168 : -128)); rect(-6, 0, 12, 38, 6); pop();
    push(); translate(20, -12); rotate(radians(pose === "press" ? 168 : 128)); rect(-6, 0, 12, 38, 6); pop();
  } else if (pose === "run") {
    let s = sin(frameCountLogic * 0.55) * 26;
    push(); translate(-22, -10); rotate(radians(s)); rect(-6, 0, 12, 34, 6); pop();
    push(); translate(22, -10); rotate(radians(-s)); rect(-6, 0, 12, 34, 6); pop();
  } else {
    push(); translate(-22, -10); rotate(radians(14)); rect(-6, 0, 12, 34, 6); pop();
    push(); translate(22, -10); rotate(radians(-14)); rect(-6, 0, 12, 34, 6); pop();
  }
  // 頭＋頭髮（不戴泳帽、不戴蛙鏡）
  fill(hairColors[ci]);
  circle(0, -40, 56);
  if (ci === 0) { circle(-27, -22, 20); circle(27, -22, 20); } // 雙辮
  if (ci === 3) { circle(-22, -56, 24); circle(22, -56, 24); circle(0, -64, 26); } // 捲毛
  fill("#F7D7B5");
  circle(0, -38, 50);
  // 跳水選手不戴泳帽、不戴蛙鏡，髮型和眼睛直接看得到
  fill("#3B2A20"); circle(-10, -36, 5); circle(10, -36, 5);
  fill("#E8A18E");
  ellipse(-16, -24, 10, 6); ellipse(16, -24, 10, 6);
  stroke("#98644E"); strokeWeight(2.5); noFill();
  if (pose === "belly" || pose === "drown") arc(0, -18, 12, 8, PI, TWO_PI);
  else arc(0, -25, 13, 8, 0, PI);
  noStroke();
  pop();
}

function drawOlympicHall() {
  updateDiveView();
  push();
  translate(diveView.ox, diveView.oy);
  scale(diveView.s, diveView.s);
  diveCoordsActive = true;
  drawOlympicHallInner();
  diveCoordsActive = false;
  pop();
}
function drawOlympicHallInner() {
  if (!dive) startDiveChallenge();
  updateDive();
  // 跳水背景用她給的圖（跳水場館.PNG）：左跳台橘板、下泳池、右看台五環。
  // 圖精確貼 0,0,1280,720，角色腳底對齊橘板（約 y300）、板尖 x500、水面 y550；
  // 非 16:9 螢幕可見範圍外以天藍（上）/水藍（下）延展，不裁切、不錯位。
  if (diveVenueImg && diveVenueImg.width > 0) {
    fillVisible("#7EC8F2");
    push(); noStroke(); fill("#2FA8E8");
    rect(viewVisible.x, DIVE_WATER_Y, viewVisible.w, viewVisible.y + viewVisible.h - DIVE_WATER_Y);
    pop();
    push(); imageMode(CORNER); image(diveVenueImg, 0, 0, W, H); pop();
    // 水面波光（疊在背景泳池上，不擋入水點）
    push(); noStroke(); fill(255, 255, 255, 90);
    for (let i = 0; i < 18; i++) {
      let wx = 430 + ((i * 173 + frameCountLogic * 1.6) % 820);
      ellipse(wx, DIVE_WATER_Y + 30 + (i % 4) * 34, 74, 10);
    }
    pop();
  } else {
    // 跳水池背景（程式繪製動森可愛風，全螢幕填滿）
    fillVisible("#BFE8FF");
    push(); noStroke();
    fill("#FFF3D6");
    rect(viewVisible.x, viewVisible.y, viewVisible.w, 500 - viewVisible.y);
    // 窗戶與旗幟
    for (let i = 0; i < 5; i++) {
      let wx = 470 + i * 165;
      fill("#DFF4FF"); rect(wx, 52, 128, 118, 18);
      fill(255, 255, 255, 170); rect(wx + 14, 64, 44, 94, 12);
    }
    let ringCols = ["#2B7FD4", "#F2C230", "#3B3B3B", "#3FA46A", "#E4572E"];
    noFill();
    for (let i = 0; i < 5; i++) {
      stroke(ringCols[i]); strokeWeight(6);
      circle(548 + i * 46 + (i % 2) * 0, 206 + (i % 2) * 16, 40);
    }
    noStroke();
    // 池邊地面與水池
    fill("#F6E3BC");
    rect(viewVisible.x, 500, viewVisible.w, 72);
    fill("#57B8E8");
    rect(viewVisible.x, DIVE_WATER_Y, viewVisible.w, viewVisible.y + viewVisible.h - DIVE_WATER_Y);
    fill("#7CCBF2");
    for (let i = 0; i < 26; i++) {
      let wx = viewVisible.x + ((i * 173 + frameCountLogic * 1.6) % max(1, viewVisible.w));
      ellipse(wx, DIVE_WATER_Y + 26 + (i % 4) * 30, 74, 11);
    }
    stroke(255, 255, 255, 170); strokeWeight(4);
    for (let i = 0; i < 4; i++) line(430, DIVE_WATER_Y + 34 + i * 36, 1120, DIVE_WATER_Y + 34 + i * 36);
    noStroke();
    // 高台跳台塔
    fill("#E8D9BE"); rect(96, DIVE_PLATFORM_Y, 92, 344, 14);
    fill("#D9C49A"); rect(96, DIVE_PLATFORM_Y + 92, 92, 16); rect(96, DIVE_PLATFORM_Y + 196, 92, 16);
    fill("#FFF8E7"); rect(84, DIVE_PLATFORM_Y - 14, 308, 16, 8);
    fill("#E4572E"); rect(330, DIVE_PLATFORM_Y - 14, 62, 16, 8);
    fill("#8A5A3B"); rect(120, DIVE_PLATFORM_Y + 300, 44, 62, 10);
    pop();
  }
  if (!diveVenueImg || !diveVenueImg.width) txt("10 公尺跳台", 238, DIVE_PLATFORM_Y + 52, 21, "#9A713B");

  // 守護獅裁判站池邊最右甲板（腳底約 y528），不擋跳台與水面
  let lionBob = sin(frameCountLogic * 0.055) * 3;
  // 跳水失敗時，獅子裁判搖頭
  let lionShake = (dive.slipped && (dive.phase === "fail" || dive.phase === "splash"))
    ? sin(frameCountLogic * 0.9) * 7 : 0;
  let dv = diveVisibleRect();
  let lionX = min(1096, dv.x + dv.w - 104); // 獅子往中間站一點，任何尺寸都不被裁
  if (olympicGuideImg && olympicGuideImg.width > 0) {
    imageMode(CENTER);
    let lh = 148, lw = lh * olympicGuideImg.width / olympicGuideImg.height;
    image(olympicGuideImg, lionX + lionShake, 454 + lionBob, lw, lh);
  } else drawOlympicGuardianFallback(lionX + lionShake, 528 + lionBob, 1.3);
  if (dive.phase === "splash" || dive.phase === "final") {
    // 獅子舉分數牌
    push(); rectMode(CENTER); noStroke();
    fill(120, 90, 55, 60); rect(lionX - 118, 330, 128, 84, 16);
    fill("#FFFDF6"); stroke("#E8B84B"); strokeWeight(4); rect(lionX - 118, 324, 128, 84, 16);
    noStroke(); pop();
    txt(dive.score.toFixed(1) + " 分", lionX - 118, 326, 34, dive.splashBig ? "#B0503C" : "#2E8B57");
  }

  // 跳水員
  if (dive.phase === "ready" || dive.phase === "quiz" || dive.phase === "run") {
    drawDiver(dive.x, dive.y - 14, 0, dive.phase === "run" && dive.runSteps > 0 ? "run" : "stand");
    if (playerName) drawNamePill(playerName, dive.x, dive.y - 168, 23);
  } else if (dive.phase === "fail") {
    // 答錯不滑倒：跳水失敗往前跳下去
    drawDiver(dive.x, dive.y - 14, dive.angle, "fail");
    if (playerName) drawNamePill(playerName, dive.x, dive.y - 168, 23);
  } else if (dive.phase === "air") {
    drawDiver(dive.x, dive.y + 62, dive.angle, dive.pressed ? "press" : "air");
  } else if (dive.phase === "splash") {
    if (dive.slipped) {
      // 跳水失敗：肚子拍水、水花超大（不滑倒、不溺水敘述）
      let sink = constrain((gameMillis() - dive.splashAt) / 1400, 0, 1) * 92;
      drawDiver(dive.x, DIVE_WATER_Y + 26 + sink, 90, "belly"); // 答錯掉下去橫躺沉下去，不是站著
    } else {
      let sink = constrain((gameMillis() - dive.splashAt) / 1100, 0, 1) * (dive.splashBig ? 92 : 52);
      drawDiver(dive.x, DIVE_WATER_Y + 34 + sink, dive.splashBig ? 90 : 180, dive.splashBig ? "belly" : "press");
    }
    push(); noStroke();
    let splashAge = (gameMillis() - dive.splashAt) / 1000;
    for (let p of dive.particles) {
      if (splashAge < (p.delay || 0) || p.kind === "screen") continue;
      if (p.kind === "foam") {
        fill(220, 248, 255, 175);
        ellipse(p.x, p.y, p.r * 2.5, p.r * 1.25);
      } else if (p.y < DIVE_WATER_Y + 30) {
        fill(235, 251, 255, 232);
        circle(p.x, p.y, p.r * 2);
        fill(140, 220, 255, 170);
        circle(p.x - p.r * 0.28, p.y - p.r * 0.28, p.r * 0.85);
      }
    }
    pop();
    if (dive.splashBig) drawStars(dive.x, DIVE_WATER_Y - 74, 3, 46);
  }

  // HUD
  drawWoodTitle(640, 66, 520, 64, "奧運館・跳水最終挑戰", 34);
  panel(430, 126, 420, 50, "#FFF5DF"); // 下移，不擋最終挑戰牌子
  txt("第 " + min(dive.qi + 1, 5) + " / 5 跳　漂亮 " + dive.beautiful + " 跳　答對 " + dive.correct + " 題",
    640, 151, 22);
  if (dive.phase !== "final") {
    let back = olympicHallBackRect();
    drawButton(back.x, back.y, back.w, back.h, "← 返回地圖", "#F5D480", "#5B4636");
  } // final 時左上/右上就是再挑戰/返回地圖，不疊第二顆返回鍵

  if (dive.phase === "ready") {
    panel(390, 612, 500, 58, "#FFF5DF");
    txt(isMobileMode() ? "側身站好，點一下螢幕出題" : "側身站好，按空白鍵出題", 640, 641, 25, "#2B7FD4");
  } else if (dive.phase === "run") {
    txt(controlText("答對了！左右鍵交替助跑，跑到紅色邊緣按空白鍵起跳！"), 640, 196, 26, "#2E8B57");
    // 助跑進度
    push(); rectMode(CORNER); noStroke();
    fill(255, 248, 231, 230); rect(430, 216, 420, 20, 10);
    fill("#57B8E8"); rect(430, 216, 420 * constrain((dive.x - 230) / (DIVE_EDGE_X - 230), 0, 1), 20, 10);
    pop();
  } else if (dive.phase === "fail") {
    panel(390, 196, 500, 58, "#FFF5DF");
    txt("答錯了！跳水失敗——", 640, 225, 25, "#B0503C");
  } else if (dive.phase === "air") {
    txt(dive.pressed ? "壓水花！" : "空中左右鍵翻轉，接近水面按空白鍵壓水花！", 640, 196, 26, "#2B7FD4");
  } else if (dive.phase === "splash") {
    panel(360, 176, 560, 58, "#FFF5DF");
    txt(dive.msg, 640, 205, 25, dive.splashBig ? "#B0503C" : "#2E8B57");
  }

  for (let b of diveActionRects()) {
    drawButton(b.x, b.y, b.w, b.h, b.label, b.action === "map" ? "#B8A88F" : "#57B8E8", "#FFFFFF");
  }

  if (dive.phase === "quiz") {
    drawDiveQuizPanel();
    if (dive.hint && dive.hint.open) drawCoachHintDialog(diveHintGuide(), dive.hint, dive.q);
  }
  if (dive.phase === "final") drawDiveFinal();
  drawDiveMegaSplashOverlay(); // 最後蓋在 HUD 上，答錯時整個螢幕都是水
}


function drawDiveMegaSplashOverlay() {
  // 答錯專屬滿螢幕水花：藍色水霧、落點擴散大浪、飛濺水柱、
  // 鏡頭前水滴與水痕蓋滿整個可見螢幕；答對小水花不會呼叫這一層。
  if (!dive || dive.phase !== "splash" || !dive.splashMega) return;
  let age = (gameMillis() - dive.splashAt) / 1000;
  let fade = constrain(1.18 - age / 3.2, 0, 1);
  let vx = viewVisible.x, vy = viewVisible.y, vw = viewVisible.w, vh = viewVisible.h;
  push(); noStroke();
  // 整片水霧先撲滿螢幕，再慢慢退掉
  fill(95, 205, 255, 42 * fade);
  rect(vx, vy, vw, vh);
  // 落點一圈圈往外擴散的大浪，寬到接近整個池面
  noFill();
  for (let i = 0; i < 6; i++) {
    let pr = constrain((age - i * 0.16) / 1.55, 0, 1);
    if (pr <= 0) continue;
    stroke(235, 251, 255, 190 * (1 - pr) * fade);
    strokeWeight(10 - i);
    ellipse(dive.x, DIVE_WATER_Y + 18, 180 + pr * vw * 1.08, 34 + pr * 150);
  }
  // 落點衝天水柱與兩側大浪牆
  noStroke();
  let crown = constrain(age / 0.38, 0, 1) * constrain(1.25 - age / 2.4, 0, 1);
  for (let i = 0; i < 34; i++) {
    let side = i / 33 - 0.5;
    let bx = dive.x + side * 620;
    let bh = (150 + 330 * (1 - abs(side) * 1.45) + sin(i * 2.3) * 42) * crown;
    fill(225, 248, 255, 150 * fade);
    ellipse(bx, DIVE_WATER_Y - bh / 2, 54 + (i % 4) * 13, max(18, bh));
    fill(255, 255, 255, 205 * fade);
    circle(bx + sin(i * 3.1) * 18, DIVE_WATER_Y - bh, 16 + (i % 5) * 6);
  }
  // 鏡頭前水滴粒子（分布全螢幕）＋高光
  for (let p of dive.particles) {
    if (p.kind !== "screen" || age < (p.delay || 0)) continue;
    fill(205, 242, 255, 205 * fade);
    ellipse(p.x, p.y, p.r * 1.55, p.r * 2.25);
    fill(255, 255, 255, 225 * fade);
    circle(p.x - p.r * 0.28, p.y - p.r * 0.42, p.r * 0.55);
  }
  // 全螢幕斜飛水痕，連畫面四角都有水
  stroke(225, 249, 255, 150 * fade);
  for (let i = 0; i < 95; i++) {
    let sx = vx + ((i * 173 + frameCountLogic * (5 + (i % 5))) % max(1, vw));
    let sy = vy + ((i * 211 + frameCountLogic * (8 + (i % 7))) % max(1, vh));
    strokeWeight(2 + (i % 4));
    line(sx, sy, sx - 16 - (i % 5) * 7, sy + 34 + (i % 6) * 9);
  }
  pop();
}

function drawDiveQuizPanel() {
  push();
  fill(70, 50, 30, 105);
  rect(viewVisible.x, viewVisible.y, viewVisible.w, viewVisible.h);
  pop();
  let box = { x: 240, y: 200, w: 800, h: 436 };
  push(); rectMode(CORNER); noStroke();
  fill(120, 90, 55, 70); rect(box.x, box.y + 8, box.w, box.h, 38);
  fill("#FFF8E7"); stroke(255, 255, 255); strokeWeight(7); rect(box.x, box.y, box.w, box.h, 38);
  noFill(); stroke("#57B8E8"); strokeWeight(2);
  drawingContext.setLineDash([8, 8]); rect(box.x + 22, box.y + 22, box.w - 44, box.h - 44, 32);
  drawingContext.setLineDash([]); pop();
  drawLeaf(268, 232, 0.7, -0.55, "#8FCB7A");
  drawLeaf(1012, 232, 0.7, 0.55, "#8FCB7A");
  push(); rectMode(CENTER); noStroke(); fill("#2B7FD4"); rect(640, 200, 340, 46, 23); pop();
  txt("跳水最終挑戰", 640, 201, 25, "#FFFFFF");
  txt((dive.q.opts.length === 2 ? "是非題" : "選擇題") + "　第 " + (dive.qi + 1) + " / 5 跳　漂亮 " + dive.beautiful + " 跳",
    640, 244, 21, "#9A7B55");
  push(); fill("#5B4636"); textAlign(CENTER, TOP); textStyle(BOLD); textSize(31); textLeading(40);
  text(wrapLines(dive.q.q, 680).join("\n"), 640, 278); pop();
  for (let i = 0; i < dive.q.opts.length; i++) {
    let r = diveOptionRect(i);
    let hover = inside(r.x, r.y, r.w, r.h);
    push(); rectMode(CORNER); noStroke();
    fill(150, 115, 70, 55); rect(r.x, r.y + 5, r.w, r.h, 26);
    fill(hover ? "#E3F4FF" : "#FFFFFF"); stroke("#57B8E8"); strokeWeight(hover ? 5 : 3);
    rect(r.x, r.y, r.w, r.h, 26); pop();
    drawFittedOptionText(dive.q.opts[i], r, "#5B4636");
  }
  drawHintButton(diveHintGuide(), dive.hint, "裁判提示");
}



function drawGuideBadge(img, cx, cy, h) {
  // 引導員／守護獅圖放進白色圓徽章裁切，白底圖也不會露出方框
  if (!img || img.width <= 0) return false;
  let w = h * img.width / img.height;
  push(); noStroke(); fill(255, 253, 246, 245); circle(cx, cy, h * 1.04);
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.arc(cx, cy, h * 0.5, 0, Math.PI * 2);
  drawingContext.clip();
  imageMode(CENTER);
  image(img, cx, cy, w, h);
  drawingContext.restore();
  noFill(); stroke(255, 255, 255, 230); strokeWeight(4); circle(cx, cy, h * 1.04);
  pop();
  return true;
}



function drawAwardTrophy(cx, cy, s) {
  // 獎盃用她給的圖「奧運之星獎盃.png」（去白底透明）；缺圖才用程式繪製保底
  if (awardTrophyImg && awardTrophyImg.width > 0) {
    let th = 224 * s, tw = th * awardTrophyImg.width / awardTrophyImg.height;
    push(); imageMode(CENTER); image(awardTrophyImg, cx, cy, tw, th); pop();
    return;
  }
  // 金色星星獎盃保底：大星星杯頂＋雙耳杯身＋底座牌「奧運之星」
  push(); translate(cx, cy); scale(s); noStroke();
  // 雙耳
  noFill(); stroke("#D99A16"); strokeWeight(13);
  arc(-62, -6, 58, 74, PI * 0.55, PI * 1.55);
  arc(62, -6, 58, 74, -PI * 0.55, PI * 0.45);
  noStroke();
  // 杯身
  fill("#E8A81C"); arc(0, -34, 132, 104, 0, PI);
  fill("#F7C948"); arc(0, -38, 132, 104, 0, PI);
  fill("#FFE29A"); ellipse(-30, -18, 34, 52);
  // 杯腳與底座
  fill("#E8A81C"); rect(-17, 12, 34, 34, 8);
  fill("#C97F10"); rect(-48, 44, 96, 16, 7);
  fill("#8A5A2B"); rect(-58, 58, 116, 34, 8);
  fill("#FFF3C4"); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(19);
  text("奧運之星", 0, 76);
  // 頂上大星星
  fill("#FFD93B"); stroke("#D99A16"); strokeWeight(4);
  beginShape();
  for (let i = 0; i < 10; i++) {
    let a = -PI / 2 + i * PI / 5;
    let r = i % 2 === 0 ? 54 : 23;
    vertex(cos(a) * r, -86 + sin(a) * r);
  }
  endShape(CLOSE);
  // 月桂小葉
  noStroke(); fill("#D99A16");
  for (let side of [-1, 1]) for (let i = 0; i < 4; i++) {
    push(); translate(side * (46 + i * 4), -52 + i * 17); rotate(side * (0.7 - i * 0.18));
    ellipse(0, 0, 11, 24); pop();
  }
  pop();
}

function drawAwardCeremony() {
  // 奧運之星頒獎：照參考圖感覺——木拱門「奧運之星」牌、五環、彩旗、
  // 圓形 1 號頒獎台；玩家選的角色與守護獅站在台上一起扶金色星星獎盃，
  // 彩帶飄下、版面乾淨不擠。不要獎牌、不出現各館裁判。
  let elapsed = (gameMillis() - (dive.finalAt || dive.phaseStart)) / 1000;
  if (awardVenueImg && awardVenueImg.width > 0) {
    drawCoverImage(awardVenueImg); // 無人物背景 cover 滿版，響應式
  } else {
    // 缺背景圖保底：天空＋木牌＋圓台，感覺相同不空白
    fillVisible("#BDE7F5");
    push(); noStroke(); fill("#A8D98A");
    rect(viewVisible.x, 470, viewVisible.w, viewVisible.h - 470 + viewVisible.y);
    fill("#F3E2C2"); ellipse(640, 596, 760, 150);
    fill("#E8D9BE"); rect(300, 596, 680, 74, 18);
    fill("#F7C948"); circle(640, 640, 64);
    fill("#8A5A2B"); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(36);
    text("1", 640, 642); pop();
    drawWoodTitle(640, 92, 560, 84, "奧運之星", 48);
  }

  // 名字與成績：一小塊半透明膠囊放在拱門下，不擋人物與獎盃
  push(); rectMode(CORNER); noStroke();
  fill(255, 248, 231, 218); rect(390, 182, 500, 78, 39);
  pop();
  txt((playerName || "你") + " 冠軍！", 640, 208, 34, "#B0503C");
  txt("五跳漂亮 " + dive.beautiful + " 跳・答對 " + dive.correct + " 題", 640, 240, 20, "#5B4636");

  let podiumFeet = 596; // 圓台台面，玩家與獅子腳都踩在台面上不懸空
  let champBob = abs(sin(frameCountLogic * 0.10)) * 4;

  // 守護獅從右邊走上台，站玩家右邊一起扶獎盃
  let lionIn = constrain(elapsed / 1.2, 0, 1);
  lionIn = 1 - pow(1 - lionIn, 3);
  let lionX = lerp(1050, 847, lionIn); // 獅子站右邊，離中間獎盃有一點點距離不貼著
  let lionBob = elapsed < 1.2 ? abs(sin(elapsed * 10)) * 5 : champBob * 0.6;
  push(); noStroke(); fill(90, 60, 20, 28);
  ellipse(463, podiumFeet + 5, 150, 20);
  ellipse(lionX, podiumFeet + 5, 160, 20); pop();

  // 獎盃先畫，兩人的手再疊在獎盃兩側，像一起扶著
  let give = constrain((elapsed - 1.1) / 1.3, 0, 1);
  give = give * give * (3 - 2 * give);
  let trophyX = lerp(lionX - 90, 640, give);
  let trophyY = lerp(478, 462 - champBob, give) - sin(give * PI) * 26;
  drawAwardTrophy(trophyX, trophyY, lerp(0.76, 0.92, give)); // 獎盃小一點，用她給的奧運之星獎盃.png

  // 玩家：她選的那個角色站台左邊，側面朝右伸手扶獎盃（男2右走鏡像左走）
  let ci = selectedChar >= 0 ? selectedChar : 0;
  let side = walkImgs[ci] && (walkImgs[ci].right || walkImgs[ci].left);
  let sideMirror = !(walkImgs[ci] && walkImgs[ci].right);
  let playerX = [463, 477, 491, 480][ci] || 463; // 離獎盃有一點點距離，身體不貼著獎盃
  if (!drawWalkFrame(side, playerX, podiumFeet - champBob, 278, 0, sideMirror)) {
    drawDiver(playerX, podiumFeet - champBob, 0, "podium");
  }

  // 守護獅站台右邊，側面朝左伸手扶獎盃；缺側面圖才用正面保底
  let lionImg = awardLionSideImg || coachImgs.dive || olympicGuideImg;
  if (lionImg && lionImg.width > 0) {
    imageMode(CENTER);
    let lh = 278, lw = lh * lionImg.width / lionImg.height;
    image(lionImg, lionX, podiumFeet - lh / 2 - lionBob, lw, lh);
  } else {
    drawOlympicGuardianFallback(lionX, podiumFeet - lionBob, 1.9);
  }

  // 不要星星轉圈圈特效，獎盃本身就好

  // 彩帶從上面飄下來：長條左右搖擺慢慢落下，數量克制不亂、不擋臉
  push(); noStroke();
  let cols = ["#E4572E", "#F2C230", "#57B8E8", "#F2A7C3", "#7ECB8F"];
  for (let i = 0; i < 22; i++) {
    let speed = 0.55 + (i % 4) * 0.16;
    let fx = viewVisible.x + ((i * 173) % max(1, round(viewVisible.w))) +
      sin(frameCountLogic * 0.03 + i * 1.7) * 16;
    let fy = viewVisible.y + ((i * 97 + frameCountLogic * speed) % max(1, round(viewVisible.h)));
    fill(cols[i % cols.length]);
    push(); translate(fx, fy); rotate(sin(frameCountLogic * 0.05 + i) * 0.7);
    rect(-4, -15, 8, 30, 4); pop();
  }
  pop();
}

function drawDiveFinal() {
  let win = dive.beautiful >= 3;
  if (win) {
    // 頒獎是完整一幕（拱門圓台背景），不再疊暗幕與面板擋住畫面
    drawAwardCeremony();
    for (let b of diveActionRects()) {
      drawButton(b.x, b.y, b.w, b.h, b.label, b.action === "map" ? "#B8A88F" : "#57B8E8", "#FFFFFF");
    }
    return;
  }
  push(); fill(70, 50, 30, 120); rect(viewVisible.x, viewVisible.y, viewVisible.w, viewVisible.h); pop();
  let box = { x: 250, y: 84, w: 780, h: 572 };
  drawCutePanel(box, "#E8B84B");
  drawWoodTitle(640, 170, 560, 68, "差一點點，再挑戰！", 38);
  drawDiver(640, 330, 0, "stand");
  txt((playerName || "你") + "，五跳漂亮 " + dive.beautiful + " 跳，要至少 3 跳漂亮才過關喔！",
      640, 392, 25, "#5B4636");
  txt("答對才能起跳，答錯就是跳水失敗水花大；接近水面壓水花！", 640, 432, 23, "#7A5A3A");
  for (let b of diveActionRects()) {
    drawButton(b.x, b.y, b.w, b.h, b.label, b.action === "map" ? "#B8A88F" : "#57B8E8", "#FFFFFF");
  }
}

function handleDiveClick() {
  if (!dive) return false;
  let back = olympicHallBackRect();
  if (dive.phase !== "final" && inside(back.x, back.y, back.w, back.h)) {
    scene = "map";
    resetCameraInstant();
    saveGame();
    return true;
  }
  if (dive.hint && dive.hint.open) { closeCoachHint(dive.hint); return true; }
  if (dive.phase === "ready" && isMobileMode()) { diveBeginQuiz(); return true; } // 手機版點一下螢幕出題
  if (dive.phase === "quiz") {
    if (handleHintClick(dive.hint, false)) return true;
    for (let i = 0; i < dive.q.opts.length; i++) {
      let r = diveOptionRect(i);
      if (inside(r.x, r.y, r.w, r.h)) { diveAnswerQuiz(i); return true; }
    }
    return true;
  }
  for (let b of diveActionRects()) {
    if (!inside(b.x, b.y, b.w, b.h)) continue;
    if (b.action === "start") diveBeginQuiz();
    else if (b.action === "left") diveRunStep("left");
    else if (b.action === "right") diveRunStep("right");
    else if (b.action === "jump") diveJump();
    else if (b.action === "spin-left") dive.angVel = constrain(dive.angVel - 190, -330, 330);
    else if (b.action === "spin-right") dive.angVel = constrain(dive.angVel + 190, -330, 330);
    else if (b.action === "press") divePressSplash();
    else if (b.action === "retry") { startDiveChallenge(); }
    else if (b.action === "map") { scene = "map"; resetCameraInstant(); saveGame(); }
    return true;
  }
  return true;
}

// ==============================
// 小背包三頁（重做）：運動圖鑑 / 我的獎牌 / 奧運小知識，全部即時讀取 playRecords
// ==============================

function recordForSport(s) {
  if (!playRecords[s.id]) {
    playRecords[s.id] = {
      cleared: false, attempts: 0, wins: 0,
      bestCorrect: 0, lastCorrect: 0, card: false, medal: false
    };
  }
  let r = playRecords[s.id];
  // 與既有解鎖集合保持一致（例如舊流程已解鎖時，背包立刻反映）。
  if (unlockedCards.has(s.name)) { r.card = true; r.cleared = true; }
  if (medals.has(s.name)) { r.medal = true; r.cleared = true; }
  return r;
}

function recordSummary() {
  let sum = { cleared: 0, medals: 0, cards: 0 };
  for (let s of sports) {
    let r = recordForSport(s);
    if (r.cleared) sum.cleared++;
    if (r.medal) sum.medals++;
    if (r.card) sum.cards++;
  }
  return sum;
}

function bestScoreText(s, r) {
  if (r.attempts <= 0 && !r.cleared) return "尚未挑戰";
  return s.id === "fence"
    ? "最佳答對 " + r.bestCorrect + " 題"
    : "最佳答對 " + r.bestCorrect + " / 5 題";
}

function recordLineText(r) {
  if (r.attempts <= 0) return r.cleared ? "已完成挑戰" : "還沒有挑戰紀錄";
  return "挑戰 " + r.attempts + " 次・完成 " + r.wins + " 次";
}

function drawCenterWrapped(str, cx, cy, maxW, size, colorValue, leading) {
  push();
  fill(colorValue);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(size);
  textLeading(leading || size + 7);
  text(wrapLines(str, maxW).join("\n"), cx, cy);
  pop();
}

function drawBackpackPageShell(title, subtitle, accent) {
  drawCuteBackdrop();
  drawCutePanel(BACKPACK_PAGE_PANEL, accent || "#E8B84B");
  drawButton(
    BACKPACK_PAGE_BACK.x, BACKPACK_PAGE_BACK.y,
    BACKPACK_PAGE_BACK.w, BACKPACK_PAGE_BACK.h,
    "← 小背包", "#F5D480", "#5B4636"
  );
  drawCloseButton(BACKPACK_PAGE_CLOSE);
  drawWoodTitle(640, 104, 430, 68, title, 38);
  txt(subtitle, 640, 166, 22, "#7A5A3A");
}

function backpackCardRect(i) {
  return { x: 124 + i * 210, y: 204, w: 192, h: 388 };
}

function drawGuideAvatar(s, cx, cy, unlocked, z, sticker) {
  push();
  if (z) { translate(cx, cy); scale(z); translate(-cx, -cy); }
  if (sticker) {
    // 動森貼紙感：白色花邊＋柔和影子，頭像像貼在卡片上。
    noStroke(); fill(120, 90, 55, 34);
    for (let i = 0; i < 12; i++) {
      let a = i * TWO_PI / 12;
      circle(cx + cos(a) * 47, cy + 4 + sin(a) * 47, 30);
    }
    fill("#FFFFFF");
    for (let i = 0; i < 12; i++) {
      let a = i * TWO_PI / 12;
      circle(cx + cos(a) * 47, cy + sin(a) * 47, 30);
    }
  }
  noStroke();
  fill(120, 90, 55, 38);
  circle(cx, cy + 4, 96);
  fill("#FFFFFF");
  circle(cx, cy, 96);
  fill(unlocked ? "#FFF3D6" : "#EFE6D2");
  circle(cx, cy, 86);
  let img = avatarImgs[s.id];
  if (img && img.width > 0) {
    drawingContext.save();
    drawingContext.beginPath();
    drawingContext.arc(cx, cy, 42, 0, TWO_PI);
    drawingContext.clip();
    if (!unlocked && typeof tint === "function") tint(185, 185, 185, 190);
    imageMode(CENTER);
    let drawSize = 88;
    let w = img.width >= img.height ? drawSize : (drawSize * img.width) / img.height;
    let h = img.height >= img.width ? drawSize : (drawSize * img.height) / img.width;
    image(img, cx, cy, w, h);
    if (typeof noTint === "function") noTint();
    drawingContext.restore();
  } else {
    // 引導員圖缺失時用動物臉保底，不留空圈。
    let faces = { tt: "🐻", bad: "🐧", swim: "🦦", judo: "🐶", fence: "🐱" };
    fill("#5B4636"); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(46);
    text(faces[s.id] || "★", cx, cy + 2);
  }
  if (!unlocked) {
    fill(120, 105, 85, 92);
    circle(cx, cy, 86);
    fill("#FFFFFF");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(42);
    text("？", cx, cy + 1);
  }
  noFill();
  stroke(unlocked ? s.c : "#C9B18C");
  strokeWeight(4);
  circle(cx, cy, 92);
  pop();
}

function drawStatusPill(cx, cy, label, unlocked, pillW) {
  push();
  rectMode(CENTER);
  noStroke();
  fill(unlocked ? "#CDEBC0" : "#EFE6D2");
  rect(cx, cy, pillW || 118, 38, 19);
  pop();
  txt(label, cx, cy + 1, 19, unlocked ? "#2E7D4F" : "#9A7B55");
}

function drawHubPage() {
  if (scene === "medals") {
    drawMedalsPage();
  } else if (scene === "sports-guide" || scene === "collection") {
    drawSportsGuidePage();
  } else if (scene === "olympic-facts") {
    drawOlympicFactsPage();
  }
}

function drawSportsGuidePage() {
  let sum = recordSummary();
  drawBackpackPageShell(
    "運動圖鑑",
    "已收藏 " + sum.cards + " / 5 張知識卡・完成場館挑戰就會解鎖",
    "#F2A7C3"
  );
  for (let i = 0; i < sports.length; i++) {
    let s = sports[i];
    let r = recordForSport(s);
    let unlocked = r.card;
    let c = backpackCardRect(i);
    push();
    rectMode(CORNER);
    noStroke();
    fill(120, 90, 55, 48);
    rect(c.x, c.y + 7, c.w, c.h, 30);
    fill(unlocked ? "#FFFDF6" : "#F4EBD8");
    stroke(unlocked ? s.c : "#C9B18C");
    strokeWeight(4);
    rect(c.x, c.y, c.w, c.h, 30);
    noStroke();
    fill(unlocked ? s.c : "#B7A27E");
    rect(c.x, c.y, c.w, 52, 30);
    rect(c.x, c.y + 26, c.w, 26);
    pop();
    txt(s.name, c.x + c.w / 2, c.y + 27, 24, "#FFFFFF");
    drawGuideAvatar(s, c.x + c.w / 2, c.y + 112, unlocked);
    drawCenterWrapped(
      unlocked ? s.card.title : "？？？知識卡",
      c.x + c.w / 2, c.y + 190, 164, 21,
      unlocked ? "#5B4636" : "#9A7B55", 27
    );
    drawStatusPill(c.x + c.w / 2, c.y + 242, unlocked ? "已解鎖" : "未解鎖", unlocked);
    txt(bestScoreText(s, r), c.x + c.w / 2, c.y + 292, 19, "#735748");
    txt(recordLineText(r), c.x + c.w / 2, c.y + 326, 17, "#9A7B55");
    txt(unlocked ? "知識卡收藏完成" : "完成挑戰解鎖", c.x + c.w / 2, c.y + 358, 17,
      unlocked ? "#2E7D4F" : "#B08A5A");
  }
  txt("紀錄會在完成挑戰後立刻更新", 640, 630, 19, "#9A7B55");
}

function drawMedalIcon(cx, cy, unlocked, scaleValue) {
  let z = scaleValue || 1;
  push();
  translate(cx, cy);
  scale(z);
  noStroke();
  fill(unlocked ? "#E4572E" : "#B7A27E");
  triangle(-24, -48, -5, -48, -15, -8);
  fill(unlocked ? "#2B7FD4" : "#C9B18C");
  triangle(5, -48, 24, -48, 15, -8);
  fill(unlocked ? "#F7C948" : "#D8C9A8");
  stroke(unlocked ? "#D9A62E" : "#B7A27E");
  strokeWeight(4);
  circle(0, 12, 72);
  noStroke();
  fill(unlocked ? "#FFF3C4" : "#EFE6D2");
  circle(0, 12, 54);
  fill(unlocked ? "#D9A62E" : "#B7A27E");
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(34);
  text(unlocked ? "★" : "☆", 0, 13);
  pop();
}

function drawMedalsPage() {
  // 照參考圖：奶油圓角面板＋虛線縫、木牌標題、五張直卡。
  // 已獲得：場館色標題與卡框＋金牌閃光；尚未獲得：灰褐標題＋灰牌。
  let sum = recordSummary();
  drawBackpackPageShell(
    "我的獎牌",
    "已獲得 " + sum.medals + " / 5 面獎牌・每完成一館就多一面",
    "#D9B878"
  );
  for (let i = 0; i < sports.length; i++) {
    let s = sports[i];
    let r = recordForSport(s);
    let unlocked = r.medal;
    let c = { x: 113 + i * 214, y: 198, w: 198, h: 402 };
    let cx = c.x + c.w / 2;
    push();
    rectMode(CORNER);
    noStroke();
    fill(120, 90, 55, 44);
    rect(c.x, c.y + 7, c.w, c.h, 28);
    fill(unlocked ? "#FFFDF6" : "#F7EFE0");
    stroke(unlocked ? s.c : "#C9B18C");
    strokeWeight(unlocked ? 4.5 : 3.5);
    rect(c.x, c.y, c.w, c.h, 28);
    // 場館色標題列（下緣平直，像參考圖卡片上蓋）
    noStroke();
    fill(unlocked ? s.c : "#B7A27E");
    rect(c.x + 2, c.y + 2, c.w - 4, 54, 26);
    rect(c.x + 2, c.y + 30, c.w - 4, 26);
    pop();
    txt(s.name, cx, c.y + 29, 25, "#FFFFFF");
    drawMedalIcon(cx, c.y + 130, unlocked, 1.08);
    if (unlocked) {
      // 金牌兩側小閃光（參考圖的黃色短線）
      push();
      stroke("#E8B84B");
      strokeWeight(4);
      strokeCap(ROUND);
      line(cx - 62, c.y + 118, cx - 50, c.y + 124);
      line(cx - 64, c.y + 142, cx - 52, c.y + 140);
      line(cx + 50, c.y + 124, cx + 62, c.y + 118);
      line(cx + 52, c.y + 140, cx + 64, c.y + 142);
      pop();
    }
    drawStatusPill(cx, c.y + 224, unlocked ? "已獲得" : "尚未獲得", unlocked, 132);
    // 列間虛線分隔（參考圖）
    push();
    stroke("#DCC7A0");
    strokeWeight(2);
    drawingContext.setLineDash([5, 6]);
    line(c.x + 22, c.y + 254, c.x + c.w - 22, c.y + 254);
    line(c.x + 22, c.y + 300, c.x + c.w - 22, c.y + 300);
    line(c.x + 22, c.y + 340, c.x + c.w - 22, c.y + 340);
    drawingContext.setLineDash([]);
    pop();
    txt(bestScoreText(s, r), cx, c.y + 278, 19, "#735748");
    txt(recordLineText(r), cx, c.y + 321, 17, "#9A7B55");
    txt(unlocked ? "★ " + s.short + "獎牌收藏完成 ★" : "完成挑戰獲得",
      cx, c.y + 366, 16, unlocked ? "#2E7D4F" : "#B08A5A");
  }
  let foot = sum.medals >= 5 ? "五面獎牌全部收集完成，太厲害了！" : "紀錄會在完成挑戰後立刻更新";
  drawLeaf(640 - 182, 632, 0.55, -0.35, "#8FCB7A");
  drawLeaf(640 + 182, 632, 0.55, 0.35, "#8FCB7A");
  txt(foot, 640, 632, 19, "#9A7B55");
}

function drawLockIcon(cx, cy) {
  push();
  noFill();
  stroke("#9A7B55");
  strokeWeight(5);
  arc(cx, cy - 8, 34, 34, PI, TWO_PI);
  noStroke();
  fill("#C9A86A");
  rectMode(CENTER);
  rect(cx, cy + 10, 42, 34, 8);
  fill("#FFF8E7");
  circle(cx, cy + 8, 9);
  rect(cx, cy + 16, 6, 12, 3);
  pop();
}

function drawOlympicRings(cx, cy, r) {
  // 奧運五環小裝飾（藍黃黑綠紅）
  let cols = ["#2B7FD4", "#F7C948", "#3A3A3A", "#3FA65A", "#E4572E"];
  let pos = [[-2, 0], [-1, 0.55], [0, 0], [1, 0.55], [2, 0]];
  push(); noFill(); strokeWeight(max(3, r * 0.22));
  for (let i = 0; i < 5; i++) { stroke(cols[i]); circle(cx + pos[i][0] * r * 1.08, cy + pos[i][1] * r, r * 2); }
  pop();
}


function drawCuteSparkle(cx, cy, size, colorValue) {
  push();
  translate(cx, cy);
  noStroke();
  fill(colorValue);
  beginShape();
  vertex(0, -size);
  quadraticVertex(size * 0.16, -size * 0.16, size, 0);
  quadraticVertex(size * 0.16, size * 0.16, 0, size);
  quadraticVertex(-size * 0.16, size * 0.16, -size, 0);
  quadraticVertex(-size * 0.16, -size * 0.16, 0, -size);
  endShape(CLOSE);
  pop();
}

function drawFactStatusPill(cx, cy, unlocked, accent) {
  push();
  rectMode(CENTER);
  noStroke();
  fill(120, 90, 55, 34);
  rect(cx, cy + 3, 132, 40, 20);
  fill(unlocked ? accent : "#E7DCC8");
  stroke("#FFFFFF");
  strokeWeight(3);
  rect(cx, cy, 132, 40, 20);
  pop();
  if (unlocked) {
    txt("★ 已解鎖", cx, cy + 1, 20, "#FFFFFF");
  } else {
    drawLockIcon(cx - 39, cy - 3);
    txt("未解鎖", cx + 15, cy + 1, 20, "#9A7B55");
  }
}

function drawSportToolIcon(s, cx, cy, unlocked) {
  // 小知識頭像改運動工具圖示，乾淨不花：桌球拍/羽球拍/泳鏡游泳圈/柔道服/擊劍劍。
  push();
  translate(cx, cy);
  let a = unlocked ? 255 : 150;
  if (s.id === "tt") {
    stroke(150, 100, 60, a); strokeWeight(9); line(10, 12, 26, 30);
    noStroke(); fill(215, 70, 60, a); circle(-4, -6, 52);
    fill(255, 255, 255, a); circle(24, -24, 17);
  } else if (s.id === "bad") {
    // 參考圖是羽球本身：白色羽毛裙＋藍色球頭。
    noStroke(); fill(255, 255, 255, a);
    beginShape();
    vertex(-24, -34); vertex(-12, -38); vertex(-4, -6); vertex(-14, -2);
    endShape(CLOSE);
    beginShape();
    vertex(-6, -40); vertex(6, -40); vertex(4, -4); vertex(-5, -4);
    endShape(CLOSE);
    beginShape();
    vertex(12, -38); vertex(24, -34); vertex(14, -2); vertex(4, -6);
    endShape(CLOSE);
    stroke(190, 200, 205, a); strokeWeight(2);
    line(-18, -22, 18, -22); line(-14, -12, 14, -12);
    noStroke(); fill(70, 140, 200, a); rectMode(CENTER); rect(0, 2, 30, 10, 4);
    fill(255, 255, 255, a); arc(0, 6, 30, 30, 0, PI);
  } else if (s.id === "swim") {
    // 參考圖是藍色泳鏡。
    noStroke(); fill(70, 150, 215, a);
    ellipse(-18, 0, 40, 30); ellipse(18, 0, 40, 30);
    rectMode(CENTER); rect(0, -4, 18, 9, 4);
    fill(165, 215, 245, a);
    ellipse(-18, 0, 28, 19); ellipse(18, 0, 28, 19);
    fill(255, 255, 255, a * 0.85);
    ellipse(-24, -5, 11, 6); ellipse(12, -5, 11, 6);
  } else if (s.id === "judo") {
    noStroke(); fill(255, 255, 255, a);
    beginShape();
    vertex(-24, -30); vertex(-6, -34); vertex(0, -14); vertex(6, -34); vertex(24, -30);
    vertex(30, 28); vertex(-30, 28);
    endShape(CLOSE);
    stroke(200, 190, 170, a); strokeWeight(3); line(-18, -28, 4, 8); line(18, -28, -4, 8);
    noStroke(); fill(45, 45, 55, a); rectMode(CENTER); rect(0, 16, 58, 11, 4);
  } else if (s.id === "fence") {
    // 參考圖是擊劍面罩＋劍。
    noStroke(); fill(105, 110, 125, a);
    ellipse(-13, -4, 40, 50);
    fill(70, 75, 90, a); ellipse(-13, -2, 30, 40);
    stroke(190, 198, 210, a * 0.8); strokeWeight(2);
    for (let gx = -24; gx <= -2; gx += 6) line(gx, -20, gx + 3, 16);
    stroke(175, 185, 198, a); strokeWeight(5); line(2, 28, 32, -32);
    noStroke(); fill(205, 175, 95, a); circle(4, 24, 19);
    stroke(120, 90, 60, a); strokeWeight(8); line(0, 28, -8, 38);
  }
  pop();
}

function drawRingsFlag(cx, cy, flip) {
  // 頂部木牌兩側的五環小旗（參考圖）：木夾子＋白旗＋小五環，離標題字適當距離。
  push();
  translate(cx, cy);
  scale(flip, 1);
  rotate(0.05);
  noStroke();
  fill(120, 90, 55, 40);
  rectMode(CENTER);
  rect(3, 6, 118, 66, 8);
  fill("#FFFDF4");
  stroke("#E8D9B8");
  strokeWeight(2);
  rect(0, 0, 118, 66, 8);
  noStroke();
  fill("#D9A86A");
  rect(-38, -40, 13, 22, 5);
  rect(38, -40, 13, 22, 5);
  fill("#B9834F");
  circle(-38, -36, 7);
  circle(38, -36, 7);
  pop();
  drawOlympicRings(cx, cy - 4, 10.5);
}

function drawJudoDogMascot(cx, cy) {
  // 左下柔道小狗：優先用她給的「小知識狗狗.png」，缺圖退回 狗.png，再缺圖程式畫保底。
  let img = (triviaDogImg && triviaDogImg.width > 0) ? triviaDogImg : avatarImgs.judo;
  if (img && img.width > 0) {
    push();
    imageMode(CENTER);
    let h = 252;
    let w = (h * img.width) / img.height;
    image(img, cx, cy, w, h);
    pop();
    return;
  }
  push();
  translate(cx, cy);
  noStroke();
  // 身體：白色柔道服＋黑帶
  fill("#FFFFFF");
  beginShape();
  vertex(-42, 18); vertex(42, 18); vertex(52, 96); vertex(-52, 96);
  endShape(CLOSE);
  stroke("#E3D5BC"); strokeWeight(3);
  line(-30, 22, 12, 62); line(30, 22, -12, 62);
  noStroke(); fill("#3A3A44");
  rectMode(CENTER); rect(0, 72, 96, 15, 5);
  rect(-8, 90, 12, 26, 5); rect(10, 90, 12, 22, 5);
  // 舉起的爪子
  fill("#F7DCA8");
  ellipse(58, 6, 30, 44);
  fill("#FFF3D6"); circle(58, -14, 26);
  fill("#F2A7A0"); circle(58, -14, 10);
  // 頭：奶油黃圓臉＋垂耳
  fill("#F2C078");
  ellipse(-56, -38, 44, 82);
  ellipse(56, -38, 44, 82);
  fill("#FBE3B0");
  circle(0, -44, 118);
  fill("#FFF6DC");
  ellipse(0, -22, 66, 46);
  // 開心閉眼＋舌頭＋腮紅
  noFill(); stroke("#7A5A3A"); strokeWeight(5);
  arc(-26, -52, 30, 24, PI * 0.12, PI * 0.88);
  arc(26, -52, 30, 24, PI * 0.12, PI * 0.88);
  noStroke(); fill("#5B4636");
  ellipse(0, -36, 17, 12);
  fill("#F49AB0");
  ellipse(0, -16, 22, 26);
  fill(244, 154, 176, 130);
  circle(-42, -28, 22); circle(42, -28, 22);
  pop();
  drawCuteSparkle(cx + 78, cy - 96, 13, "#F7C948");
  drawCuteSparkle(cx + 102, cy - 66, 9, "#F7C948");
}

function drawOlympicFactsPage() {
  // 照參考圖：木質公告牌＋頂部木牌（兩側五環小旗）＋五列圓角卡＋左下柔道小狗。
  let sum = recordSummary();
  drawCuteBackdrop();

  // 公告牌木框與奶油內板（全螢幕完整顯示在 1280×720 邏輯畫面內）
  push();
  rectMode(CORNER);
  noStroke();
  fill(120, 82, 50, 55);
  rect(148, 52, 984, 632, 46);
  fill("#B9834F");
  stroke("#8A5A3B");
  strokeWeight(5);
  rect(140, 40, 1000, 632, 46);
  fill("#C99A63");
  noStroke();
  rect(140, 40, 1000, 54, 46);
  rect(140, 68, 1000, 26);
  fill("#FFF3D9");
  stroke("#E8CFA0");
  strokeWeight(3);
  rect(168, 92, 944, 556, 34);
  // 木框兩側支柱
  noStroke();
  fill("#A9744F");
  rect(140, 120, 30, 552, 15);
  rect(1110, 120, 30, 552, 15);
  fill("#8A5A3B");
  circle(155, 150, 11); circle(155, 642, 11);
  circle(1125, 150, 11); circle(1125, 642, 11);
  pop();

  // 頂部木牌標題＋兩側五環小旗（五環離標題字拉開，不貼字）
  drawRingsFlag(330, 78, 1);
  drawRingsFlag(950, 78, -1);
  push();
  rectMode(CENTER);
  noStroke();
  fill(120, 82, 50, 45);
  rect(640, 76, 452, 84, 40);
  fill("#EBCB96");
  stroke("#C08A5C");
  strokeWeight(4);
  rect(640, 70, 452, 84, 40);
  pop();
  drawLeaf(452, 70, 0.72, -0.5, "#8FCB7A");
  drawLeaf(828, 70, 0.72, 0.5, "#8FCB7A");
  txt("奧運小知識", 640, 71, 46, "#6B4A2B");

  // 已解鎖進度膠囊
  push();
  rectMode(CENTER);
  noStroke();
  fill("#FFFDF4");
  stroke("#E8CFA0");
  strokeWeight(2);
  rect(640, 140, 560, 42, 21);
  pop();
  drawCuteSparkle(342, 140, 10, "#F7C948");
  drawCuteSparkle(938, 140, 10, "#F7C948");
  txt("已解鎖 " + sum.cards + " / 5 則・完成場館挑戰就能打開", 640, 141, 23, "#7A5A3A");

  // 五列圓角卡：場館彩色膠囊＋運動工具＋小百科標題內容＋解鎖狀態
  let tints = ["#FDECE8", "#EDF6E9", "#E9F4FB", "#FFF3DC", "#F1ECFA"];
  for (let i = 0; i < sports.length; i++) {
    let s = sports[i];
    let r = recordForSport(s);
    let unlocked = r.card;
    let x = 196, y = 176 + i * 84, w = 888, h = 74;
    push();
    rectMode(CORNER);
    noStroke();
    fill(120, 90, 55, 30);
    rect(x, y + 4, w, h, 30);
    fill(unlocked ? tints[i] : "#F6EFE0");
    stroke("#FFFFFF");
    strokeWeight(4);
    rect(x, y, w, h, 30);
    pop();

    push();
    rectMode(CENTER); noStroke();
    fill(s.c); // 參考圖未解鎖場館膠囊仍保留場館色
    stroke("#FFFFFF"); strokeWeight(3);
    rect(x + 96, y + 37, 158, 50, 25);
    pop();
    txt(s.name, x + 96, y + 38, 24, "#FFFFFF");

    drawSportToolIcon(s, x + 228, y + 37, true); // 工具圖示照參考圖保持彩色
    if (unlocked) {
      drawCuteSparkle(x + 266, y + 14, 8, "#F7C948");
      push();
      fill("#5B4636");
      textAlign(LEFT, CENTER);
      textStyle(BOLD);
      textSize(24);
      text(s.card.title, x + 292, y + 22);
      fill("#735748");
      textSize(19);
      textLeading(23);
      text(wrapLines(s.card.fact, 438).join("\n"), x + 292, y + 54);
      pop();
    } else {
      push();
      fill("#9A7B55");
      textAlign(LEFT, CENTER);
      textStyle(BOLD);
      textSize(22);
      text("完成" + s.name + "挑戰後解鎖小知識", x + 292, y + 38);
      pop();
    }
    drawFactStatusPill(x + w - 88, y + 37, unlocked, s.c);
  }

  // 底部解鎖提示膠囊
  push();
  rectMode(CENTER);
  noStroke();
  fill("#FFFDF4");
  stroke("#E8CFA0");
  strokeWeight(2);
  rect(680, 622, 640, 42, 21);
  pop();
  drawCuteSparkle(342, 622, 10, "#F7C948");
  drawCuteSparkle(1018, 622, 10, "#F7C948");
  txt(sum.cards >= 5 ? "五則小知識全部收集完成，你是奧運小博士！" : "解鎖後回來小背包，就能看到新的小知識！",
    680, 623, 21, "#8A6A45");

  // 左下柔道小狗（疊在公告牌左下角外，像參考圖）
  drawJudoDogMascot(100, 592);

  // 返回小背包／關閉（點擊座標與既有判定共用同一組常數）
  drawButton(
    BACKPACK_PAGE_BACK.x, BACKPACK_PAGE_BACK.y,
    BACKPACK_PAGE_BACK.w, BACKPACK_PAGE_BACK.h,
    "← 小背包", "#F5D480", "#5B4636"
  );
  drawCloseButton(BACKPACK_PAGE_CLOSE);
}

// ==============================
// 玩家移動與碰撞
// ==============================

function moveHero() {
  if (controlGuideOpen) { hero.walk = false; return; }
  if (dialogue || olympicDialogue || pendingVenueIdx >= 0 || camPhase === "zoomIn") {
    hero.walk = false;
    return;
  }

  let dx =
    (held.has("ArrowRight") || held.has("d") ? 1 : 0) -
    (held.has("ArrowLeft") || held.has("a") ? 1 : 0) + (joy.active ? joy.dx : 0);

  let dy =
    (held.has("ArrowDown") || held.has("s") ? 1 : 0) -
    (held.has("ArrowUp") || held.has("w") ? 1 : 0) + (joy.active ? joy.dy : 0);
  dx = constrain(dx, -1, 1); dy = constrain(dy, -1, 1);

  let speed = 7.4 * dtFactor(); // 主畫面走路比上一版慢一點點、仍靈活（乘 dtFactor，幀率低也不變慢）

  if (dx !== 0 || dy !== 0) {
    let mag = Math.hypot(dx, dy);
    let norm = mag > 1 ? mag : 1;
    let nx = constrain(hero.x + (dx * speed) / norm, 85, 1195);
    let ny = constrain(hero.y + (dy * speed) / norm, 75, 650);

    hero.walk = true;
    if (Math.abs(dx) >= Math.abs(dy) && dx) hero.dir = dx > 0 ? "right" : "left";
    else if (dy) hero.dir = dy > 0 ? "front" : "back";

    if (canWalkAt(nx, hero.y) || !canWalkAt(hero.x, hero.y)) hero.x = nx;
    if (canWalkAt(hero.x, ny) || !canWalkAt(hero.x, hero.y)) hero.y = ny;

    hero.tx = hero.x;
    hero.ty = hero.y;
    hero.path = [];
    walkGuideTarget = -2; // 改用方向鍵走路，取消點地面走去引導員的目標鎖定
  } else {
    if (hero.path && hero.path.length) {
      let wp = hero.path[0];
      if (dist(hero.x, hero.y, wp.x, wp.y) <= speed + 2) { hero.x = wp.x; hero.y = wp.y; hero.path.shift(); }
      else { hero.tx = wp.x; hero.ty = wp.y; }
    }
    let d = dist(hero.x, hero.y, hero.tx, hero.ty);
    if (d > 4) {
      let stepX = ((hero.tx - hero.x) / d) * speed;
      let stepY = ((hero.ty - hero.y) / d) * speed;
      let nx = constrain(hero.x + stepX, 85, 1195);
      let ny = constrain(hero.y + stepY, 75, 650);

      hero.walk = true;
      if (abs(hero.tx - hero.x) > 2) {
        hero.dir = hero.tx > hero.x ? "right" : "left";
      }

      if (canWalkAt(nx, hero.y) || !canWalkAt(hero.x, hero.y)) hero.x = nx;
      if (canWalkAt(hero.x, ny) || !canWalkAt(hero.x, hero.y)) hero.y = ny;
    } else {
      hero.walk = false;
      if (!hero.path || !hero.path.length) walkGuideTarget = -2;
    }
  }
}

function blockedAt(x, y) {
  if (TOP_VENUE_PASSAGES.some(path =>
    x >= path.left &&
    x <= path.right &&
    y >= path.top &&
    y <= path.bottom
  )) {
    return false;
  }

  return VENUE_BLOCKERS.some(blocker => {
    let insideVenue =
      x >= blocker.left &&
      x <= blocker.right &&
      y >= blocker.top &&
      y <= blocker.bottom;

    if (!insideVenue) return false;

    let insideEntrance =
      x >= blocker.doorLeft &&
      x <= blocker.doorRight &&
      y >= blocker.doorStopY;

    return !insideEntrance;
  });
}

// ==============================
// 進入場館與問答 PK
// ==============================

// 柔道館專用：榻榻米上自由走動，靠近電腦選手才出題（其他四館不使用）
const JUDO_PLAYER_START = { x: 400, y: 578 };
const JUDO_OPP_POS = { x: 820, y: 578 };
const JUDO_TRIGGER_DIST = 300; // 照她傳的程式：玩家腳底與對手腳底距離小於此值才出題
const TT_ANIM_MS = 2700; // 桌球殺球／打臉完整播放（放慢版）：準備→揮拍→跳起殺球→球飛越球網→打臉→落地回站位
const TT_ANIM_TOTAL_MS = 3300; // 動畫播完再停留落地＋裁判對話，之後才進下一題／結算
// 橫向桌球背景站位（1280x720）：角色站在桌子後面一點點，不要站在桌前面。
// 桌面後緣約372、前緣約505；腳底492在桌面前緣後方，身體在桌兩端後方，
// 人物依深度縮小到218、左右貼桌兩端278/1002，頭和上半身高過桌面拿拍打球，
// 下半身由桌子本身自然遮住（drawTTTableOverlay 只重畫桌面多邊形，不疊矩形色塊）。
const TT_PLAYER_POS = { x: 185, bottomY: 532, height: 228 }; // 照實測截圖：站在球桌側邊端外地板上，不是桌子正中間
const TT_OPP_POS = { x: 1095, bottomY: 532, height: 228 }; // 電腦選手站在另一端側邊端外
// 殺球／打臉瞬間移到桌端外側的中央深度：腳在桌端外側地板，不貼桌角、不被桌面切一半；
// 殺球者原地跳起，球拍伸到桌面上方，落地後再回到桌後待機站位。
const TT_SMASH_PLAYER_POS = { x: 178, bottomY: 532, height: 234 };
const TT_SMASH_OPP_POS = { x: 1102, bottomY: 532, height: 234 };
const TT_FACE_PLAYER_POS = { x: 172, bottomY: 532, height: 228 };
const TT_FACE_OPP_POS = { x: 1108, bottomY: 532, height: 228 };
const TT_TABLE = { backY: 372, frontY: 505, centerY: 438, netTopY: 315, bounceY: 448, leftX: 234, rightX: 1046 }; // 低桌桌面/中央深度（球彈跳/軌跡對齊用）
const JUDO_ANIM_MS = 1900; // 照她傳的程式：過肩摔四格完整播放時間（每格約 475ms）
const JUDO_ANIM_TOTAL_MS = 2650; // 動畫播完再停留落地＋裁判對話，之後才重置距離
const JUDO_TYPE_MS = 55; // 打字機每字毫秒
const FENCE_PLAYER_START_X = 330;
const FENCE_OPP_START_X = 1010;
const FENCE_TRIGGER_GAP = 365; // 走近電腦選手（間距小於此）才出題，沒遇到不出題
const FENCE_ANIM_MS = 2800; // 前進刺擊→被刺後退重傷倒地躺一下→爬起拉開距離
const FENCE_BOTTOM_Y = 568; // 腳底對齊劍道墊子中央深度（墊子約 y483~578），不站在藍地板前面
const FENCE_CHAR_H = 228;
const BAD_PLAYER_START_X = 360; // 指定背景球網在中央 x640，玩家左半場、電腦右半場
const BAD_OPP_X = 920;
const BAD_BOTTOM_Y = 575; // 腳底在綠色球場中央深度，不站在球場最前面木地板
const BAD_ANIM_MS = 2400; // 跳殺→羽球在對方/自己場地落地彈一下→裁判說話（不打臉、不插頭、不跌倒）
const BAD_CATCH_R = 78; // 必須跑進落點圈內（圈半寬約86）才算接到，圈外不算

// 每次進館抽不一樣的題：隨機抽題、打亂題目順序與選項順序，
 // 題庫夠時避免與上一次進同一館抽到完全相同的一組（擊劍共5題）。
function shuffledQuestion(q) {
  // 是非題固定「是」左、「否」右，不跟著選項打亂左右交換
  if (q.opts.length === 2 && q.opts.includes("是") && q.opts.includes("否")) {
    return { q: q.q, opts: ["是", "否"], ans: q.opts[q.ans] === "是" ? 0 : 1 };
  }
  let order = shuffle(q.opts.map((_, idx) => idx));
  return {
    q: q.q,
    opts: order.map(idx => q.opts[idx]),
    ans: order.indexOf(q.ans)
  };
}

function drawQuestionsFor(s) {
  // 不管哪一館，每次進館（重新整理後也一樣）都重新隨機抽題：
  // 題目組合、題目順序、選擇題選項位置都打亂，避免跟上一次進同一館完全相同；
  // 是非題固定「是」左、「否」右（shuffledQuestion 處理）。
  let bank = BANKS[s.id];
  let need = min(5, bank.length); // 五館都共 5 題（擊劍每題 20 分，滿分 100）
  let last = lastQuestionSets[s.id] || null;
  let recent = (last && last.recent) ? last.recent.slice() : (last && last.setKey ? [last.setKey] : []);
  let mapped = null;
  for (let attempt = 0; attempt < 200; attempt++) {
    let picked = shuffle(bank.slice()).slice(0, need);
    mapped = picked.map(shuffledQuestion);
    let setKey = picked.map(q => q.q).sort().join("|");
    let orderKey = picked.map(q => q.q).join("|");
    let ansKey = mapped.map(q => q.ans).join(",");
    let mcAns = mapped.filter(q => q.opts.length > 2).map(q => q.ans);
    let variedAns = mcAns.length < 2 || new Set(mcAns).size > 1; // 正確答案不要全擠同一位置
    // 每次重新整理/進館：題目組合不能跟最近幾次相同（歷史存 localStorage，刷新也記得）
    if (variedAns && !recent.includes(setKey) && (!last || orderKey !== last.orderKey)) {
      recent.unshift(setKey);
      lastQuestionSets[s.id] = { setKey: setKey, orderKey: orderKey, ansKey: ansKey, recent: recent.slice(0, 3) };
      persistQuestionHistory();
      break;
    }
    if (attempt === 199) {
      // 保底：硬換一題不在上次組合裡的，保證跟上次不同
      let lastSet = last && last.setKey ? last.setKey.split("|") : [];
      let fresh = bank.filter(q => !lastSet.includes(q.q));
      if (fresh.length && picked.length) picked[0] = shuffle(fresh.slice())[0];
      mapped = picked.map(shuffledQuestion);
      setKey = picked.map(q => q.q).sort().join("|");
      recent.unshift(setKey);
      lastQuestionSets[s.id] = { setKey: setKey, orderKey: picked.map(q => q.q).join("|"), ansKey: mapped.map(q => q.ans).join(","), recent: recent.slice(0, 3) };
      persistQuestionHistory();
    }
  }
  return mapped;
}

const OPPONENT_NAMES = ["小星", "阿橘", "布丁", "麻糬", "糰子", "柚子", "桃桃", "豆豆", "奶蓋", "雪糕",
  "波波", "圓圓", "跳跳", "樂樂", "安安", "晴晴", "米米", "可可", "茶茶", "瓜瓜",
  "莓莓", "雲朵", "星星", "月月", "陽陽", "風風", "小葵", "小楓", "小樹", "泡泡"];
let lastOpponentName = "";
function randomOpponentName() {
  let pool = OPPONENT_NAMES.filter(n => n !== lastOpponentName && n !== playerName);
  let name = pool[floor(random(pool.length))];
  lastOpponentName = name;
  return name;
}
function opponentName() { return (g && g.oppName) || "電腦選手"; }

function enter(i) {
  let s = sports[i];

  g = {
    i: i,
    phase: "ready",
    qs: drawQuestionsFor(s),
    qi: 0,
    answered: 0,
    correct: 0,
    q: null,
    pick: -1,
    ok: null,
    msg: "",
    animStart: 0,
    swimX: 220,
    fromX: 220,
    toX: 220,
    swimDist: 0,        // 玩家已游距離（世界座標，浮標/終點都用這個）
    swimOppDist: 0,     // 電腦選手已游距離
    swimVel: 0,         // 划水速度（交替按左右累積，慢慢衰減）
    swimLastKey: "",    // 上一次划水按的鍵，交替才加速
    swimStroke: 0,      // 划水次數，決定精靈格與提示下一個鍵
    swimIdleAt: gameMillis(),
    swimAnimFrom: null,
    swimToDist: 0,
    swimOppToDist: 0,
    playerX: s.id === "swim" ? 230 : s.id === "judo" ? JUDO_PLAYER_START.x : s.id === "tt" ? TT_PLAYER_POS.x : s.id === "fence" ? FENCE_PLAYER_START_X : s.id === "bad" ? BAD_PLAYER_START_X : 420,
    playerY: s.id === "swim" ? SWIM_PLAYER_LANE_Y : s.id === "tt" ? TT_PLAYER_POS.bottomY : s.id === "bad" ? BAD_BOTTOM_Y : s.id === "fence" ? FENCE_BOTTOM_Y : JUDO_PLAYER_START.y,
    roamTarget: null, // 點場館地面自由走過去的目標
    oppX: s.id === "fence" ? FENCE_OPP_START_X : s.id === "bad" ? BAD_OPP_X : JUDO_OPP_POS.x,
    oppY: JUDO_OPP_POS.y,
    quizStart: 0,
    quizTypedFull: false,
    judoTarget: null,
    judoAnimFrom: null,
    playerDir: "right",
    playerWalk: false,
    playerScore: 0, // 擊劍雙方一開始 0 分，答對一題 +20，共 5 題
    oppScore: 0,
    round: 1,
    hitSide: null,
    fenceScroll: 0,
    fenceMove: 0,
    fenceAnimFrom: null,
    badShuttle: null,
    badServeAt: 0,
    badOutcome: null, // correct=答對殺球落地得分 / wrong=答錯羽球落地 / miss=沒跑進圈落地失敗
    badLandX: 0,
    badLandY: 568,
    badPrevLand: null,
    badIntro: s.id === "bad",
    badIntroAt: gameMillis(),
    badWind: 0,
    badMsg: "",
    badMsgUntil: 0,
    hint: freshHintState(), // 下一題提示：題目跳出前去找裁判問，每題一次
    swimLaneOffset: 0,
    oppName: randomOpponentName(), // 每次進館隨機可愛名字，館內標籤同步
    cardUnlocked: false
  };

  result = null;
  dialogue = null;
  pendingVenueIdx = -1;
  near = -1;
  scene = "game";
  volumeOpen = false;
  backpackOpen = false;
  held.clear();
  releaseNameInputFocus();
  if (s.id === "bad") scheduleBadServe(1700); // 直接進館，說明看完就發球
}

function finishMatch(win) {
  let s = sports[g.i];
  let r = recordForSport(s);
  g.cardUnlocked = win && !r.card;

  // 遊玩紀錄即時更新：小背包三頁下次打開（或回地圖立刻打開）就同步。
  r.attempts++;
  r.lastCorrect = g.correct;
  r.bestCorrect = max(r.bestCorrect, g.correct);
  if (win) {
    r.wins++;
    r.cleared = true;
    r.card = true;
    r.medal = true;
    unlockedCards.add(s.name);
    medals.add(s.name);
  }

  result = {
    win: win,
    venueIdx: g.i,
    correct: g.correct,
    answered: g.answered,
    playerScore: g.playerScore || 0,
    oppScore: g.oppScore || 0,
    cardUnlocked: g.cardUnlocked
  };
  scene = "result";
  saveGame();
}

function backFromGameToMap() {
  let exitedIdx = g ? g.i : -1;
  scene = "map";
  result = null;
  g = null;
  dialogue = null;
  pendingVenueIdx = -1;
  focusVenueIdx = -1;
  camPhase = "zoomOut";
  cam.tx = W / 2;
  cam.ty = H / 2;
  cam.tzoom = 1;
  cam.zoomStart = gameMillis();

  if (exitedIdx >= 0) {
    let s = sports[exitedIdx];
    hero.x = constrain(s.x + 55, 85, 1195);
    // 羽球館離館回到企鵝前方前庭內，不要落在往下封住的捷徑阻擋帶上
    hero.y = constrain(s.y + (exitedIdx === 1 ? 38 : 65), 75, 650);
    hero.tx = hero.x;
    hero.ty = hero.y;
    ignored = exitedIdx;
  }
  saveGame();
}

// 羽球館走動接球：電腦選手發球到玩家半場不同位置，偶爾有風吹飄移；
// 玩家必須跑進落點圈內接到才出題；沒進圈羽球落地＝這題失敗，不能答題。
function scheduleBadServe(delayMs) {
  if (!g) return;
  g.badShuttle = null;
  g.badServeAt = gameMillis() + (delayMs || 700);
  let r = Math.random();
  g.badWind = r < 0.22 ? -1 : r < 0.44 ? 1 : 0; // 約四成有風
}
function launchBadShuttle() {
  // 落點圈每一球隨機換位置（左右＋上下都換），不跟上一球同一個地方，
  // 玩家要走到圈圈裡才答題；含風偏後仍在玩家左半場走得到。
  let targetX = 230, landY = 568;
  for (let tries = 0; tries < 24; tries++) {
    targetX = 205 + Math.random() * 300; // 205..505
    landY = 505 + Math.random() * 118;   // 505..623，圈圈上下也換位
    let prev = g.badPrevLand;
    if (!prev || Math.hypot(targetX + g.badWind * 58 - prev.x, landY - prev.y) > 150) break;
  }
  g.badPrevLand = { x: targetX + g.badWind * 58, y: landY };
  g.badLandY = landY;
  g.badShuttle = {
    fromX: BAD_OPP_X - 82, fromY: 420,
    targetX: targetX, landY: landY,
    start: gameMillis(), dur: 2600 // 飛行看得清楚大羽球與落點圈，又不會等太久
  };
}
function badShuttlePos() {
  let sh = g.badShuttle;
  if (!sh) return null;
  let t = constrain((gameMillis() - sh.start) / sh.dur, 0, 1);
  let drift = g.badWind * 58 * t * t; // 風把羽球吹偏，越接近落地偏越多
  let x = lerp(sh.fromX, sh.targetX, t) + drift;
  let y = lerp(sh.fromY, sh.landY, t) - sin(t * PI) * 190;
  return { x: x, y: y, t: t, landX: sh.targetX + g.badWind * 58, landY: sh.landY };
}
function updateBadShuttle() {
  if (!g || g.phase !== "ready") return;
  // 自由走去找裁判時（走到球場上半部、提示還沒問）發球先暫停，不會偷跑落地害這題失敗；
  // 問完提示或走回下半場就繼續發球，跑進圈接球規則不變。
  if (g.playerY < 468 && g.hint && !g.hint.used) {
    let pauseMs = 16.7 * dtFactor();
    if (g.badShuttle) g.badShuttle.start += pauseMs;
    if (g.badServeAt) g.badServeAt += pauseMs;
    return;
  }
  if (!g.badShuttle) {
    if (!g.badServeAt || gameMillis() >= g.badServeAt) launchBadShuttle();
    return;
  }
  let pos = badShuttlePos();
  // 必須跑進圈圈內才算接到：羽球接近落地時玩家在圈內，才出題。
  let inCircle = Math.pow((pos.landX - g.playerX) / 92, 2) + Math.pow((pos.landY - g.playerY) / 62, 2) <= 1; // 走進隨機落點圈（橢圓）才算接到
  if (pos.t > 0.72 && inCircle) {
    g.badShuttle = null;
    g.playerWalk = false;
    g.badMsg = "跑進圈圈接到羽球了！";
    g.badMsgUntil = gameMillis() + 900;
    attackQuiz();
    return;
  }
  if (pos.t >= 1) {
    // 沒跑到圈圈內：羽球落地，這題失敗，不能回答問題，直接下一球（不自動接到）。
    g.badShuttle = null;
    g.playerWalk = false;
    g.ok = false;
    g.pick = -1;
    g.answered++;
    g.badOutcome = "miss";
    g.badLandX = pos.landX; g.badLandY = pos.landY;
    g.msg = "沒跑進圈圈，羽球落地了！這題失敗，不能回答問題。";
    playAnswerSfx(false);
    g.phase = "anim";
    g.animStart = gameMillis();
  }
}

function attackQuiz() {
  if (!g || scene !== "game" || g.phase !== "ready") return;
  if (g.qi >= g.qs.length) {
    g.qs = drawQuestionsFor(sports[g.i]); // 保底補題也重新抽題＋洗選項，不用原始順序
    g.qi = 0;
  }
  g.q = g.qs[g.qi++];
  if (!g.hint) g.hint = freshHintState(); // 題目跳出前問過的提示保留，不重置
  g.hint.open = false; g.hint.seek = false;
  if (sports[g.i].id === "tt") { g.playerX = TT_PLAYER_POS.x; g.playerY = TT_PLAYER_POS.bottomY; } // 找完裁判回桌後站位
  if (sports[g.i].id === "fence") g.playerY = FENCE_BOTTOM_Y;
  if (sports[g.i].id === "swim") { g.swimLaneOffset = 0; g.playerX = swimScreenX(g.swimDist, swimScroll(g.swimDist)); g.playerY = SWIM_PLAYER_LANE_Y; } // 找完裁判回自己水道
  g.roamTarget = null;
  g.pick = -1;
  g.quizStart = gameMillis();
  g.quizTypedFull = false;
  g.phase = "quiz";
}

// 柔道題目打字機：目前已打出的字數（點一下可直接顯示完整題目）
function judoTypedCount() {
  if (!g || !g.q) return 0;
  if (g.quizTypedFull) return g.q.q.length;
  return min(g.q.q.length, floor((gameMillis() - g.quizStart) / JUDO_TYPE_MS));
}

function judoTypingDone() {
  return !!g && !!g.q && judoTypedCount() >= g.q.q.length;
}

function isJudoGame() {
  return !!g && scene === "game" && sports[g.i].id === "judo";
}

function answerQuiz(pick) {
  if (!g || scene !== "game" || g.phase !== "quiz") return;
  // 柔道題目還沒打完、選項還沒出現時不能作答
  if (sports[g.i].id === "judo" && !judoTypingDone()) return;
  let s = sports[g.i];
  g.pick = pick;
  g.ok = pick === g.q.ans;
  playAnswerSfx(g.ok);

  if (s.id === "fence") {
    g.answered++;
    if (g.ok) g.correct++;
    if (g.ok) {
      g.playerScore += 20;
      g.hitSide = "opp";
      g.msg = "答對了！前進刺中對方，你得 20 分！現在你 " + g.playerScore + " 分、電腦 " + g.oppScore + " 分。";
    } else {
      g.oppScore += 20;
      g.hitSide = "player";
      g.msg = "答錯了！被刺後退倒地，電腦得 20 分！現在你 " + g.playerScore + " 分、電腦 " + g.oppScore + " 分。正確答案是「" + g.q.opts[g.q.ans] + "」";
    }
    g.fenceAnimFrom = { playerX: g.playerX, oppX: g.oppX, scroll: g.fenceScroll };
    g.phase = "anim";
    g.animStart = gameMillis();
    return;
  }

  if (g.ok) g.correct++;
  g.answered++;

  const okMsg = {
    tt: "答對了！殺球得分！",
    bad: "答對了！跳殺得分，羽球落在對方場地！",
    swim: "答對了！加速衝刺，" + opponentName() + "落後你了！",
    judo: "答對了！過肩摔把對方摔倒了！"
  };
  const noMsg = {
    tt: "答錯了！球打到臉上！正確答案是「" + g.q.opts[g.q.ans] + "」",
    bad: "答錯了！羽球落地，沒接到！正確答案是「" + g.q.opts[g.q.ans] + "」",
    swim: "答錯了！溺水下沉，" + opponentName() + "超前贏過你了！正確答案是「" + g.q.opts[g.q.ans] + "」",
    judo: "答錯了！被對方過肩摔了！正確答案是「" + g.q.opts[g.q.ans] + "」"
  };

  g.msg = g.ok ? okMsg[s.id] : noMsg[s.id];
  if (s.id === "bad") {
    g.badOutcome = g.ok ? "correct" : "wrong";
    // 答錯羽球落在玩家旁邊地上（不打臉）；答對落在電腦選手後方地上得分
    g.badLandX = g.ok ? BAD_OPP_X + 105 : g.playerX + 95;
  }

  if (s.id === "swim") {
    // 答對：玩家衝刺、電腦只慢慢游，判定後玩家至少領先一大段，電腦明顯落後。
    // 答錯：玩家溺水只漂一點、電腦加速超前，判定後電腦至少領先一大段贏過玩家。
    // 兩邊都只往前不倒退；用目標距離差保證領先/落後看得出來，不被原本位置吃掉。
    g.swimAnimFrom = { dist: g.swimDist, opp: g.swimOppDist };
    if (g.ok) {
      g.swimOppToDist = min(SWIM_FINISH_DIST, g.swimOppDist + 40);
      g.swimToDist = min(SWIM_FINISH_DIST, max(g.swimDist + 360, g.swimOppToDist + 280));
    } else {
      g.swimToDist = min(SWIM_FINISH_DIST, g.swimDist + 25);
      g.swimOppToDist = min(SWIM_FINISH_DIST, max(g.swimOppDist + 380, g.swimToDist + 320));
    }
    g.fromX = g.playerX;
    g.toX = g.playerX;
  }

  if (s.id === "judo") {
    // 記下作答當下雙方位置，判定動畫從這裡走過去過肩摔，不會瞬移或畫到畫面外
    g.judoAnimFrom = {
      playerX: g.playerX, playerY: g.playerY,
      oppX: g.oppX, oppY: g.oppY
    };
  }
  g.phase = "anim";
  g.animStart = gameMillis();
}

function updateQuizFlow() {
  let s = sports[g.i];

  if (s.id === "fence") {
    if (g.phase === "anim" && gameMillis() - g.animStart > FENCE_ANIM_MS + 650) {
      if (g.answered >= 5) finishMatch(g.playerScore > g.oppScore); // 5題後分數高獲勝（答對至少3題）
      else {
        // 判定後雙方拉開距離，要再用方向鍵走近電腦選手才出下一題
        g.playerX = FENCE_PLAYER_START_X;
        g.playerY = FENCE_BOTTOM_Y;
        g.oppX = FENCE_OPP_START_X;
        g.fenceScroll = 0; // 回答完畫面回到正中間，背景不累積捲動偏移
        g.fenceMove = 0;
        g.fenceAnimFrom = null;
        g.hint = freshHintState(); // 下一題提示重置
        held.clear();
        g.phase = "ready";
        g.round++;
      }
    }
    return;
  }

  if (g.phase === "anim" && gameMillis() - g.animStart > (s.id === "judo" ? JUDO_ANIM_TOTAL_MS : s.id === "tt" ? TT_ANIM_TOTAL_MS : s.id === "bad" ? BAD_ANIM_MS + 500 : 2200)) {
    if (s.id === "swim") {
      g.swimDist = g.swimToDist;
      g.swimOppDist = g.swimOppToDist;
      g.swimVel = 1.4;
      g.swimLastKey = "";
      g.swimIdleAt = gameMillis();
    }
    if (g.answered >= 5) {
      if (s.id === "swim") {
        g.phase = g.correct >= 3 ? "finish" : "drown";
        g.swimAnimFrom = { dist: g.swimDist, opp: g.swimOppDist };
        g.animStart = gameMillis();
      } else {
        finishMatch(g.correct >= 3);
      }
    } else {
      if (s.id === "bad") {
        // 判定後回到自己半場正中間，電腦選手重新發球，玩家走動接到才出下一題
        g.badOutcome = null;
        g.playerX = BAD_PLAYER_START_X;
        g.playerY = BAD_BOTTOM_Y;
        g.playerDir = "right";
        g.playerWalk = false;
        scheduleBadServe(900);
      }
      if (s.id === "judo") {
        // 判定後雙方回到起始距離，要再走近對手才出下一題
        g.playerX = JUDO_PLAYER_START.x;
        g.playerY = JUDO_PLAYER_START.y;
        g.oppX = JUDO_OPP_POS.x;
        g.oppY = JUDO_OPP_POS.y;
        g.playerDir = "right";
        g.playerWalk = false;
        g.judoTarget = null;
        g.judoAnimFrom = null;
        held.clear();
      }
      g.hint = freshHintState(); // 下一題提示重置（羽球沒接到也算一題）
      if (s.id === "tt") { g.playerX = TT_PLAYER_POS.x; g.playerY = TT_PLAYER_POS.bottomY; }
      if (s.id === "bad") { g.playerX = BAD_PLAYER_START_X; g.playerY = BAD_BOTTOM_Y; } // 回答完回到正中間
      if (s.id === "swim") { g.swimLaneOffset = 0; g.playerX = swimScreenX(g.swimDist, swimScroll(g.swimDist)); g.playerY = SWIM_PLAYER_LANE_Y; }
      g.roamTarget = null;
      g.phase = "ready";
    }
  } else if (g.phase === "finish" && gameMillis() - g.animStart > 1300) {
    finishMatch(true);
  } else if (g.phase === "drown" && gameMillis() - g.animStart > 1500) {
    finishMatch(false);
  }
}

// 答題框幾何（動森風、縮小版）：寬 800 = 畫面寬 62.5%，置中 x 240..1040、y 184..620。
// 題目、進度、名字膠囊、選項全部以 640 為中心對齊，選項文字在各自框中心。
const QUIZ_BOX = { cx: 640, cy: 402, w: 800, h: 436 };
function quizScale() {
  return min(1, (viewVisible.w - 24) / QUIZ_BOX.w, (viewVisible.h - 24) / QUIZ_BOX.h);
}
function quizOptionBaseRect(i) {
  if (!g || !g.q) return { x: 0, y: 0, w: 0, h: 0 };
  if (g.q.opts.length === 2) {
    // 是在左、否在右（opts 已固定順序）
    return { x: 370 + i * 280, y: 452, w: 260, h: 80 };
  }
  return {
    x: 370 + (i % 2) * 280,
    y: 386 + floor(i / 2) * 96,
    w: 260,
    h: 80
  };
}
function quizOptionRect(i) {
  let r = quizOptionBaseRect(i), qs = quizScale();
  return {
    x: QUIZ_BOX.cx + (r.x - QUIZ_BOX.cx) * qs,
    y: QUIZ_BOX.cy + (r.y - QUIZ_BOX.cy) * qs,
    w: r.w * qs, h: r.h * qs
  };
}

// ==============================
// 提示角色（接近觸發）：裁判像圖片精靈站在比賽畫面中上方圈起位置，
// 題目框跳出來之前就看得到，玩家主動走過去找他，靠近才給下一題提示，每題一次。
// 答題中若還沒問，點「去找裁判」會回到比賽畫面找裁判，問完同一題再跳出來。
// ==============================

function freshHintState() {
  return { used: false, open: false, seek: false, openAt: 0, happyAt: 0 };
}
function coachPos(sportId) {
  // 每館裁判像圖片精靈站在中上方圈起位置（選手後方中央），柔道在欄杆前中央
  if (sportId === "judo") return { x: 640, y: 352 }; // 她圈起的地方：中上方欄杆前、黃墊後緣
  if (sportId === "swim") return { x: 640, y: -999 }; // 游泳館裁判不在場館裡，改題目右上角「裁判提示」按鈕跳出來
  if (sportId === "fence") return { x: 640, y: 398 }; // 擊劍裁判不站場館；按「裁判提示」才在藍桌前中央（她紅圈處）跳出，腳底約461
  if (sportId === "dive") return { x: 575, y: 298 }; // 跳台右邊中上方，玩家在跳台上走過去
  return { x: 640, y: 302 }; // 桌球／羽球／擊劍：兩位選手後方中上方中央
}
const COACH_SPRITE_H = 126; // 裁判明顯比選手小（選手約218高），站在後方中上方
function coachFrontPos(sportId) {
  // 玩家自由走任何地方，走到裁判面前這個位置附近就觸發提示
  if (sportId === "swim") return { x: 640, y: -999 }; // 游泳不用走去找裁判
  if (sportId === "fence") return { x: 640, y: -999 }; // 擊劍不用走去找裁判
  if (sportId === "dive") return { x: 575, y: 438 };
  if (sportId === "judo") return { x: 640, y: 478 };
  return { x: 640, y: 472 }; // 桌球／羽球／擊劍裁判正前方
}
function arenaDirKeys() {
  let kd = code => typeof keyIsDown === "function" && keyIsDown(code);
  return {
    dx: constrain(((held.has("ArrowRight") || held.has("d") || kd(RIGHT_ARROW)) ? 1 : 0) -
        ((held.has("ArrowLeft") || held.has("a") || kd(LEFT_ARROW)) ? 1 : 0) + (joy.active ? joy.dx : 0), -1, 1),
    dy: constrain(((held.has("ArrowDown") || held.has("s") || kd(DOWN_ARROW)) ? 1 : 0) -
        ((held.has("ArrowUp") || held.has("w") || kd(UP_ARROW)) ? 1 : 0) + (joy.active ? joy.dy : 0), -1, 1)
  };
}
// 場館內自由走動：方向鍵上下左右走任何地方（或點地面走過去；點裁判不會自動走），
// 不限制沿桌邊、網前、特定路線。bounds 是該館可走範圍（整個場館畫面）。
function moveFreeInArena(bounds, speed) {
  let k = arenaDirKeys();
  let dx = k.dx, dy = k.dy;
  if (dx || dy) {
    g.roamTarget = null;
    if (g.hint) g.hint.seek = false;
    let mag = Math.hypot(dx, dy);
    let norm = mag > 1 ? 1 / mag : 1;
    let nx = constrain(g.playerX + dx * speed * norm * dtFactor(), bounds.x0, bounds.x1);
    let ny = constrain(g.playerY + dy * speed * norm * dtFactor(), bounds.y0, bounds.y1);
    g.playerWalk = nx !== g.playerX || ny !== g.playerY;
    g.playerX = nx; g.playerY = ny;
    if (Math.abs(dx) >= Math.abs(dy) && dx) g.playerDir = dx > 0 ? "right" : "left";
    else if (dy) g.playerDir = dy > 0 ? "front" : "back";
    return { dx: dx, dy: dy };
  }
  let target = null; // 只能玩家自己走去找裁判：不自動走向裁判，只走玩家點的地面
  if (g.roamTarget) target = g.roamTarget;
  else if (g.judoTarget) target = g.judoTarget;
  if (target) {
    let tx = constrain(target.x, bounds.x0, bounds.x1);
    let ty = constrain(target.y, bounds.y0, bounds.y1);
    let d = dist(g.playerX, g.playerY, tx, ty);
    if (d <= 7) {
      g.roamTarget = null; g.judoTarget = null; g.playerWalk = false;
    } else {
      let step = min(speed * dtFactor(), d);
      g.playerX += ((tx - g.playerX) / d) * step;
      g.playerY += ((ty - g.playerY) / d) * step;
      g.playerWalk = true;
      if (abs(tx - g.playerX) > 10) g.playerDir = tx > g.playerX ? "right" : "left";
      else if (abs(ty - g.playerY) > 10) g.playerDir = ty > g.playerY ? "front" : "back";
    }
    return { dx: 0, dy: 0, auto: true };
  }
  g.playerWalk = false;
  return { dx: 0, dy: 0 };
}
function nearCoach(sportId, px, py) {
  let f = coachFrontPos(sportId);
  return dist(px, py, f.x, f.y) < 96;
}
function coachClickHit(sportId) {
  let c = coachPos(sportId);
  return inside(c.x - 72, c.y - COACH_SPRITE_H / 2 - 46, 144, COACH_SPRITE_H + 56);
}
function triggerCoachHint(state) {
  if (!state || state.used || state.open) return false;
  state.used = true;
  state.open = true;
  state.seek = false;
  state.openAt = gameMillis();
  state.happyAt = gameMillis(); // 靠近後「！」消失，裁判開心跳一下冒愛心
  if (g) g.playerWalk = false;
  held.clear();
  return true;
}
function closeCoachHint(state) {
  if (!state) return;
  state.open = false;
  held.clear();
  // 羽球問提示時發球暫停，關掉對話後重新發球，不會偷跑落地
  if (g && scene === "game" && sports[g.i].id === "bad" && g.phase === "ready" && !g.badShuttle) {
    scheduleBadServe(1200);
  }
}
const HINT_BUTTON_BASE = { x: 846, y: 196, w: 178, h: 48 };
const FENCE_HINT_ICON = { x: 978, y: 198, w: 46, h: 46 }; // 擊劍：融入題目框右上角的小裁判圖示，不另外加大按鍵
function isFenceQuiz() { return scene === "game" && g && sports[g.i] && sports[g.i].id === "fence"; }
function hintButtonRect(scaled) {
  let r = isFenceQuiz() ? FENCE_HINT_ICON : HINT_BUTTON_BASE;
  if (!scaled) return { x: r.x, y: r.y, w: r.w, h: r.h };
  let qs = quizScale();
  if (isJudoGame() && g.phase === "quiz") {
    let popAnim = sin(constrain((gameMillis() - g.quizStart) / 240, 0, 1) * PI * 0.5);
    qs *= 0.92 + 0.08 * popAnim;
  }
  return {
    x: QUIZ_BOX.cx + (r.x - QUIZ_BOX.cx) * qs,
    y: QUIZ_BOX.cy + (r.y - QUIZ_BOX.cy) * qs,
    w: r.w * qs, h: r.h * qs
  };
}
function venueHintGuide(s) {
  return { name: s.animalName, display: s.short + "裁判", c: s.c, img: coachImgs[s.id] || avatarImgs[s.id] };
}
function diveHintGuide() {
  return { name: "守護獅", display: "跳水裁判", c: OLYMPIC_GUIDE.c, img: coachImgs.dive || olympicGuideImg };
}
function drawCoachBadge(guide, cx, cy, h) {
  // 裁判造型：引導員頭像＋脖子掛哨子＋下方「裁判」小名牌
  let ok = drawGuideBadge(guide.img, cx, cy, h);
  if (!ok) txt("★", cx, cy, 40, guide.c);
  push(); noStroke();
  stroke("#E4572E"); strokeWeight(3); noFill();
  arc(cx, cy + h * 0.18, h * 0.52, h * 0.52, PI * 0.15, PI * 0.85);
  noStroke(); fill("#F2C230"); stroke("#D9A62E"); strokeWeight(2);
  circle(cx, cy + h * 0.46, h * 0.24);
  rectMode(CORNER); rect(cx + h * 0.05, cy + h * 0.38, h * 0.22, h * 0.11, 4);
  noStroke(); fill("#8A5A2B"); circle(cx, cy + h * 0.46, h * 0.08);
  rectMode(CENTER); fill(guide.c); stroke(255, 255, 255); strokeWeight(3);
  rect(cx, cy + h * 0.62, h * 0.78, h * 0.3, h * 0.15);
  noStroke(); fill("#FFFFFF"); textAlign(CENTER, CENTER); textStyle(BOLD);
  textSize(h * 0.19); text("裁判", cx, cy + h * 0.63);
  pop();
  return ok;
}
function drawVenueCoach(guide, state, sportId) {
  // 裁判像圖片精靈站在中上方圈起位置：全身去背圖、腳下影子、輕輕晃動
  // 一開始頭上「！」泡泡；玩家走靠近後「！」消失，裁判開心跳一下、冒愛心星星說提示
  let c = coachPos(sportId);
  let happy = state && state.used; // 問過提示後保持開心表情
  let sinceHappy = happy ? (gameMillis() - (state.happyAt || 0)) / 1000 : 99;
  let jump = sinceHappy < 1.4 ? -abs(sin(sinceHappy * PI * 2.2)) * 20 * (1 - sinceHappy / 1.4) : 0;
  let onFloor = sportId === "fence"; // 擊劍裁判站在地板上，不懸浮晃動
  let bob = onFloor ? 0 : (happy ? jump : sin(frameCountLogic * 0.07) * 4);
  let sway = onFloor ? 0 : sin(frameCountLogic * 0.045) * 0.035;
  let h = COACH_SPRITE_H * (sinceHappy < 0.35 ? 1.07 : 1);
  push(); noStroke(); fill(0, 0, 0, 42);
  ellipse(c.x, c.y + COACH_SPRITE_H / 2 + 4, 84, 15); // 腳下影子
  pop();
  push();
  translate(c.x, c.y + bob);
  rotate(sway);
  // 裁判提示跳出時不加假耳朵三角裝飾，裁判圖本身乾淨呈現
  let img = guide.img;
  if (img && img.width > 0) {
    imageMode(CENTER);
    let w = min(h * img.width / img.height, 145);
    image(img, 0, 0, w, h);
  } else {
    txt("★", 0, 0, 64, guide.c);
  }
  // 脖子小哨子，標明裁判身分
  noStroke(); fill("#F2C230"); stroke("#D9A62E"); strokeWeight(2);
  circle(0, h * 0.3, 20);
  rectMode(CORNER); rect(7, h * 0.3 - 6, 16, 9, 4);
  noStroke(); fill("#8A5A2B"); circle(0, h * 0.3, 6);
  pop();
  drawNamePill(guide.display, c.x, c.y - COACH_SPRITE_H / 2 - 24 + bob, 20);
  if (state && !state.used && !state.open) {
    // 頭上驚嘆號泡泡，上下彈跳吸引玩家走過去
    let bx = c.x + 70, by = c.y - COACH_SPRITE_H / 2 - 6 + sin(frameCountLogic * 0.14) * 6;
    push(); noStroke(); fill(0, 0, 0, 30); ellipse(bx + 3, by + 5, 58, 58);
    fill(255, 255, 255, 252); ellipse(bx, by, 58, 58);
    triangle(bx - 22, by + 16, bx - 2, by + 24, bx - 34, by + 38);
    fill("#E4572E"); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(38);
    text("！", bx, by + 2);
    pop();
  } else if (happy) {
    // 靠近後開心：愛心＋星星泡泡，取代驚嘆號
    let bx = c.x + 70, by = c.y - COACH_SPRITE_H / 2 - 6 + sin(frameCountLogic * 0.16) * 5;
    push(); noStroke(); fill(0, 0, 0, 30); ellipse(bx + 3, by + 5, 58, 58);
    fill(255, 255, 255, 252); ellipse(bx, by, 58, 58);
    triangle(bx - 22, by + 16, bx - 2, by + 24, bx - 34, by + 38);
    fill("#F26D9D"); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(32);
    text("♥", bx, by + 2);
    pop();
    if (sinceHappy < 2.2) {
      push(); textAlign(CENTER, CENTER); textStyle(BOLD);
      for (let i = 0; i < 6; i++) {
        let a = i / 6 * TWO_PI + sinceHappy * 2.4;
        let d = 62 + sinceHappy * 20;
        fill(i % 2 ? "#F2C230" : "#F26D9D");
        textSize(24 - sinceHappy * 5);
        text(i % 2 ? "★" : "♥", c.x + cos(a) * d, c.y - 30 + sin(a) * d * 0.62 + jump);
      }
      pop();
    }
  }
}
function drawCoachHintDialog(guide, state, question) {
  if (!state || !state.open) return;
  push(); rectMode(CORNER); noStroke();
  fill(120, 90, 55, 70); rect(240, 552, 800, 138, 30);
  fill("#FFF8E7"); stroke(255, 255, 255); strokeWeight(5);
  rect(240, 544, 800, 138, 30);
  pop();
  push(); rectMode(CORNER); noStroke();
  fill(guide.c); rect(272, 528, 170, 38, 19);
  fill("#FFFFFF"); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(20);
  text(guide.display, 357, 548);
  pop();
  drawCoachBadge(guide, 322, 614, 76);
  push(); fill("#5B4636"); textAlign(LEFT, CENTER); textStyle(BOLD);
  textSize(25); textLeading(34);
  text(wrapLines("提示：" + hintForQuestion(question), 590).join("\n"), 386, 602);
  fill("#9A7B55"); textSize(19);
  text("點一下或按空白鍵繼續", 386, 656);
  pop();
}
function drawHintButton(guide, state, label) {
  if (!state) return;
  if (isFenceQuiz()) {
    // 擊劍提示入口只是題目框右上角小圖示（裁判頭像＋小問號），融入原有UI不突兀
    let r = FENCE_HINT_ICON;
    let hover = !state.used && inside(hintButtonRect(true).x, hintButtonRect(true).y, hintButtonRect(true).w, hintButtonRect(true).h);
    push(); noStroke();
    fill(state.used ? "rgba(207,200,188,0.85)" : (hover ? "#FFF1CF" : "rgba(255,255,255,0.92)"));
    stroke(state.used ? "#B8B0A0" : guide.c); strokeWeight(hover ? 3 : 2);
    circle(r.x + r.w / 2, r.y + r.h / 2, r.w);
    pop();
    if (!drawGuideBadge(guide.img, r.x + r.w / 2, r.y + r.h / 2, 38)) txt("?", r.x + r.w / 2, r.y + r.h / 2, 22, guide.c);
    if (!state.used) {
      push(); noStroke(); fill(guide.c); circle(r.x + r.w - 4, r.y + 6, 17);
      fill("#FFFFFF"); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(12);
      text("?", r.x + r.w - 4, r.y + 7); pop();
    }
    return;
  }
  let r = HINT_BUTTON_BASE;
  let hover = !state.used && inside(hintButtonRect(true).x, hintButtonRect(true).y, hintButtonRect(true).w, hintButtonRect(true).h);
  push(); rectMode(CORNER); noStroke();
  fill(150, 115, 70, 55); rect(r.x, r.y + 4, r.w, r.h, r.h / 2);
  fill(state.used ? "#CFC8BC" : (hover ? "#FFF1CF" : "#FFFFFF"));
  stroke(state.used ? "#B8B0A0" : guide.c); strokeWeight(hover ? 5 : 3);
  rect(r.x, r.y, r.w, r.h, r.h / 2);
  pop();
  drawCoachBadge(guide, r.x + 27, r.y + r.h / 2 - 4, 38);
  txt(state.used ? "提示用過了" : (label || "去找裁判"), r.x + 112, r.y + r.h / 2, 22, state.used ? "#8A8172" : "#5B4636");
}
function returnToCoachSeek() {
  // 答題中還沒問提示：回到比賽畫面，人物自己走去中上方裁判面前，問完同一題再跳出來
  if (scene === "olympic-hall" && dive && dive.phase === "quiz" && dive.hint && !dive.hint.used) {
    dive.phase = "ready"; dive.x = 230; dive.y = DIVE_PLATFORM_Y; dive.hint.seek = false; // 回到場館後自己走去找裁判，不自動走
    held.clear();
    return true;
  }
  if (!g || g.phase !== "quiz" || !g.hint || g.hint.used) return false;
  let id = sports[g.i].id;
  g.qi = max(0, g.qi - 1); // 同一題保留，找完裁判再出這題
  g.q = null;
  g.phase = "ready";
  g.hint.seek = false; // 回到場館後自己走去找裁判，不自動走
  if (id === "tt") { g.playerX = TT_PLAYER_POS.x; g.playerY = TT_PLAYER_POS.bottomY; }
  if (id === "bad") { g.playerX = min(g.playerX, 430); g.playerY = BAD_BOTTOM_Y; scheduleBadServe(2600); }
  if (id === "swim") { g.swimDist = max(g.answered * SWIM_BUOY_GAP, swimBuoyDist() - 300); g.swimVel = 0; g.playerX = swimScreenX(g.swimDist, swimScroll(g.swimDist)); g.playerY = SWIM_PLAYER_LANE_Y; }
  if (id === "judo") { g.playerX = 460; g.playerY = 578; g.oppX = JUDO_OPP_POS.x; g.oppY = JUDO_OPP_POS.y; }
  if (id === "fence") { g.playerX = FENCE_PLAYER_START_X; g.playerY = FENCE_BOTTOM_Y; g.oppX = FENCE_OPP_START_X; g.fenceMove = 0; }
  g.roamTarget = null;
  held.clear();
  return true;
}
function handleHintClick(state, scaled) {
  if (!state || state.used) return false;
  let br = hintButtonRect(scaled);
  if (!inside(br.x, br.y, br.w, br.h)) return false;
  // 游泳／擊劍／跳水：題目右上角「裁判提示」按了，裁判直接跳出來給提示，不用走去找
  if (scene === "olympic-hall") return triggerCoachHint(state);
  if (scene === "game" && g && (sports[g.i].id === "swim" || sports[g.i].id === "fence")) return triggerCoachHint(state);
  return returnToCoachSeek(); // 其他館回到場館，玩家自己走去找裁判（不自動走）
}

function drawQuizPanel(accent) {
  let s = sports[g.i];
  push();
  fill(70, 50, 30, 105);
  rect(viewVisible.x, viewVisible.y, viewVisible.w, viewVisible.h);
  pop();
  push();
  translate(QUIZ_BOX.cx, QUIZ_BOX.cy);
  scale(quizScale());
  translate(-QUIZ_BOX.cx, -QUIZ_BOX.cy);
  // 動森風奶油圓角題目框：白邊、內圈、葉子裝飾，全部置中
  rectMode(CENTER);
  noStroke();
  fill(120, 90, 55, 70);
  rect(QUIZ_BOX.cx, QUIZ_BOX.cy + 8, QUIZ_BOX.w, QUIZ_BOX.h, 38);
  fill("#FFF8E7");
  stroke(255, 255, 255);
  strokeWeight(7);
  rect(QUIZ_BOX.cx, QUIZ_BOX.cy, QUIZ_BOX.w, QUIZ_BOX.h, 38);
  noFill();
  stroke(accent);
  strokeWeight(2);
  drawingContext.setLineDash([8, 8]);
  rect(QUIZ_BOX.cx, QUIZ_BOX.cy, QUIZ_BOX.w - 44, QUIZ_BOX.h - 44, 32);
  drawingContext.setLineDash([]);
  drawLeaf(268, 214, 0.7, -0.55, "#8FCB7A");
  drawLeaf(1012, 214, 0.7, 0.55, "#8FCB7A");
  drawLeaf(268, 592, 0.62, 0.5, "#A8D98F");
  drawLeaf(1012, 592, 0.62, -0.5, "#A8D98F");
  // 名字膠囊（疊在框上緣中央，文字在膠囊中心）
  push();
  rectMode(CENTER);
  noStroke();
  fill(accent);
  rect(640, 184, 300, 46, 23);
  fill("#FFFFFF");
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(25);
  text(s.name + "挑戰", 640, 185);
  // 進度（置中）
  fill("#9A7B55");
  textSize(21);
  let progText = s.id === "fence"
    ? "第 " + min(g.round, 5) + " / 5 題　你 " + g.playerScore + " 分・電腦 " + g.oppScore + " 分"
    : (g.q.opts.length === 2 ? "是非題" : "選擇題") + "　第 " + min(g.answered + 1, 5) + " / 5 題　答對 " + g.correct + " 題";
  text(progText, 640, 226);
  // 題目文字置中換行
  fill("#5B4636");
  textAlign(CENTER, TOP);
  textSize(31);
  textLeading(40);
  text(wrapLines(g.q.q, 680).join("\n"), 640, 280);
  pop();
  // 選項框置中排列、文字置中
  for (let i = 0; i < g.q.opts.length; i++) {
    let r = quizOptionBaseRect(i);
    let hr = quizOptionRect(i);
    let hover = inside(hr.x, hr.y, hr.w, hr.h);
    push();
    rectMode(CORNER);
    noStroke();
    fill(150, 115, 70, 55);
    rect(r.x, r.y + 5, r.w, r.h, 26);
    fill(hover ? "#FFF1CF" : "#FFFFFF");
    stroke(accent);
    strokeWeight(hover ? 5 : 3);
    rect(r.x, r.y, r.w, r.h, 26);
    noStroke();
    fill("#5B4636");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    drawFittedOptionText(g.q.opts[i], r, "#5B4636");
    pop();
  }
  drawHintButton(venueHintGuide(s), g.hint, (s.id === "swim" || s.id === "fence") ? "裁判提示" : "去找裁判");
  pop();
}

function animProg() {
  // 柔道過肩摔動畫要完整播完，不能跟其他館一樣 0.9 秒就閃完
  let dur = sports[g.i].id === "judo" ? JUDO_ANIM_MS : sports[g.i].id === "tt" ? TT_ANIM_MS : sports[g.i].id === "fence" ? FENCE_ANIM_MS : sports[g.i].id === "bad" ? BAD_ANIM_MS : sports[g.i].id === "swim" ? 1600 : 900;
  return constrain((gameMillis() - g.animStart) / dur, 0, 1);
}

// ==============================
// 五個場館畫面
// ==============================



function drawGame() {
  let s = sports[g.i];
  moveArenaPlayer();
  updateQuizFlow();

  if (s.id === "tt") drawTT();
  else if (s.id === "bad") drawBad();
  else if (s.id === "swim") drawSwim();
  else if (s.id === "judo") drawJudo();
  else if (s.id === "fence") drawFence();

  if (g.phase === "ready" && s.id !== "swim" && s.id !== "fence") {
    drawVenueCoach(venueHintGuide(s), g.hint, s.id);
    if (g.hint && g.hint.open) drawCoachHintDialog(venueHintGuide(s), g.hint, g.qs[g.qi]);
  }
  if ((s.id === "swim" || s.id === "fence") && g.phase === "quiz" && g.hint && g.hint.open) {
    // 擊劍裁判只在按提示時跳出，站在藍桌前中央（紅圈處），不在劍道上
    if (s.id === "fence") drawVenueCoach(venueHintGuide(s), g.hint, s.id);
    drawCoachHintDialog(venueHintGuide(s), g.hint, g.q); // 按「裁判提示」後裁判跳出來，給這一題提示
  }
  panel(safeLeft(18), safeTop(16), 280, 52, "#FFF5DF");
  txt(s.name + "挑戰", safeLeft(18) + 140, safeTop(16) + 26, 22);
  let backR = gameBackRect();
  drawButton(backR.x, backR.y, backR.w, backR.h, "回地圖", "#B8A88F");
}

function drawQuizHud(label) {
  panel(430, safeTop(16), 420, 54, "#FFF5DF");
  txt(
    label + " 第 " + min(g.answered + ((g.phase === "quiz" || (sports[g.i].id === "bad" && g.phase === "ready")) ? 1 : 0), 5) + " / 5 題 答對 " + g.correct + " 題",
    640,
    safeTop(16) + 27,
    22
  );
}


function moveArenaPlayer() {
  if (!g || g.phase !== "ready") {
    if (g) g.playerWalk = false;
    return;
  }
  if (g.hint && g.hint.open) { g.playerWalk = false; return; } // 聽裁判提示時比賽暫停

  let sportId = sports[g.i].id;
  // 每館都可上下左右自由走任何地方去找中上方裁判，不限制路線；
  // 裁判觸發永遠優先於出題觸發（靠近對手／接球／浮標原規則保留）。
  const ARENA_BOUNDS = { x0: 92, x1: 1188, y0: 398, y1: 664 };

  if (sportId === "judo") {
    // 照她傳的程式：榻榻米範圍 x200..1080、y445..645，速度 5.6，走近對手（<300）才出題。
    // 只保留後來加的圓形搖桿（arenaDirKeys 內）與走去找裁判提示，裁判觸發優先於出題。
    moveFreeInArena({ x0: 200, x1: 1080, y0: 445, y1: 645 }, 5.6);
    if (nearCoach("judo", g.playerX, g.playerY) && triggerCoachHint(g.hint)) {
      g.judoTarget = null; g.roamTarget = null;
      return;
    }
    if (dist(g.playerX, g.playerY, g.oppX, g.oppY) < JUDO_TRIGGER_DIST) {
      g.playerWalk = false;
      g.judoTarget = null; g.roamTarget = null;
      attackQuiz();
    }
    return;
  }

  if (sportId === "bad") {
    moveFreeInArena({ x0: 92, x1: 605, y0: 398, y1: 664 }, 6.4); // 自己左半場走動去追隨機落點圈，速度配走路幀順順走
    if (nearCoach("bad", g.playerX, g.playerY) && triggerCoachHint(g.hint)) {
      g.badShuttle = null; // 發球暫停，聽完提示重新發球
      g.roamTarget = null;
      return;
    }
    updateBadShuttle(); // 跑進落點圈接到才出題（在上半部找裁判時發球暫停，見 updateBadShuttle）
    return;
  }

  if (sportId === "fence") {
    // 改回原本方式：只能左右鍵在劍道上前進後退（上下鍵無效），走近電腦選手才出題；
    // 提示改跟游泳一樣題目右上角「裁判提示」按鈕跳出來，不用走去找裁判。
    let beforeX = g.playerX;
    let k = arenaDirKeys();
    let dx = k.dx; // 只取左右，忽略上下
    if (dx) {
      g.roamTarget = null;
      g.playerX = constrain(g.playerX + dx * 6.2 * dtFactor(), 150, 900);
      g.playerDir = dx > 0 ? "right" : "left";
      g.playerWalk = g.playerX !== beforeX;
    } else if (g.roamTarget) {
      let tx = constrain(g.roamTarget.x, 150, 900); // 點地面只沿劍道左右走過去
      let d = tx - g.playerX;
      if (abs(d) <= 7) { g.roamTarget = null; g.playerWalk = false; }
      else {
        g.playerX += Math.sign(d) * min(6.2 * dtFactor(), abs(d));
        g.playerDir = d > 0 ? "right" : "left";
        g.playerWalk = true;
      }
    } else g.playerWalk = false;
    g.playerY = FENCE_BOTTOM_Y; // 固定劍道深度，不上下移動
    g.fenceMove = g.playerWalk ? (g.playerDir === "left" ? -1 : 1) : 0;
    g.fenceScroll += (g.playerX - beforeX); // 背景視差跟著前進後退捲
    if (g.oppX - g.playerX <= FENCE_TRIGGER_GAP) {
      g.playerWalk = false;
      g.fenceMove = 0; g.roamTarget = null;
      attackQuiz();
    }
    return;
  }

  if (sportId === "swim") {
    // 只能左右鍵交替划水：上下鍵無效，不能游到其他水道，固定自己水道。
    // 左右交替按是划水加速（keyPressed / 搖桿左右累積）；點地面也不移動。
    g.roamTarget = null;
    g.swimLaneOffset = 0;
    g.playerY = SWIM_PLAYER_LANE_Y;
    g.playerX = swimScreenX(g.swimDist, swimScroll(g.swimDist));
    updateSwimRace();
    g.playerY = SWIM_PLAYER_LANE_Y;
    g.playerX = swimScreenX(g.swimDist, swimScroll(g.swimDist));
    return;
  }

  // 桌球：場館裡自由走任何地方，走到中上方裁判面前給提示；空白鍵出題不變
  moveFreeInArena(ARENA_BOUNDS, 5.8);
  if (nearCoach("tt", g.playerX, g.playerY) && triggerCoachHint(g.hint)) {
    g.roamTarget = null;
  }
}

// 電腦對手：從四個角色中派一個不是玩家選的人物
function opponentCharIdx() {
  let base = selectedChar >= 0 ? selectedChar : 0;
  return (base + 1 + ((g ? g.i : 0) % 3)) % CHARACTERS.length;
}

function drawNamePill(label, x, y, size = 23) {
  push();
  textSize(size);
  textStyle(BOLD);
  let tw = textWidth(label) + 38;
  rectMode(CENTER);
  noStroke();
  fill(255, 253, 246, 240);
  rect(x, y, tw, size + 20, (size + 20) / 2);
  fill("#5B4636");
  textAlign(CENTER, CENTER);
  text(label, x, y + 1);
  pop();
}

function drawStars(x, y, n = 3, radius = 44) {
  push();
  fill("#F2B705");
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(34);
  for (let i = 0; i < n; i++) {
    let a = frameCountLogic * 0.12 + i * (TWO_PI / n);
    text("★", x + cos(a) * radius, y + sin(a) * 14);
  }
  pop();
}

// 畫一個對決人物（玩家或電腦對手），無黑影；rot=倒下旋轉、flat=受擊壓扁
function drawDuelist(charIdx, dir, x, bottomY, height, opt = {}) {
  let frameIdx = opt.frame !== undefined ? opt.frame : 1;
  let inJudo = scene === "game" && g && sports[g.i] && sports[g.i].id === "judo";
  let sprite = charIdx >= 0 ? (inJudo && judoWalkImgs[charIdx] && (judoWalkImgs[charIdx].front || judoWalkImgs[charIdx].right) ? judoWalkImgs[charIdx] : walkImgs[charIdx]) : null;
  let img = sprite ? sprite[dir] : null;
  let mirror = false;
  if (!img && sprite) {
    if (dir === "right" && sprite.left) { img = sprite.left; mirror = true; }
    if (dir === "left" && sprite.right) { img = sprite.right; mirror = true; }
  }
  push();
  translate(x, bottomY);
  if (opt.rot) rotate(opt.rot);
  if (opt.flat) scale(1.12, opt.flat);
  translate(-x, -bottomY);
  if (!drawWalkFrame(img, x, bottomY, height, frameIdx, mirror)) {
    person(x, bottomY - height * 0.42, dir,
      charIdx >= 0 ? CHARACTERS[charIdx].shirt : "#9BBDDD",
      height / 88, opt.step || 0, false);
  }
  pop();
  if (opt.stars) drawStars(x, bottomY - height - 6);
}

function drawArenaPlayer(x, bottomY, height, opt = {}) {
  let frameIdx = opt.frame !== undefined ? opt.frame
    : (g.playerWalk ? floor(frameCountLogic / 8) % 4 : 1);
  drawDuelist(selectedChar, opt.dir || g.playerDir || "right", x, bottomY, height,
    { ...opt, frame: frameIdx, step: g.playerWalk ? sin(frameCountLogic * 0.3) : 0 });
  if (playerName) drawNamePill(playerName, x, bottomY - height - 30, 24);
}

function drawArenaOpponentHuman(x, bottomY, height, opt = {}) {
  let frameIdx = opt.frame !== undefined ? opt.frame
    : (g.phase === "ready" ? floor(frameCountLogic / 14) % 4 : 1);
  drawDuelist(opponentCharIdx(), opt.dir || "left", x, bottomY, height,
    { ...opt, frame: frameIdx });
  drawNamePill(opponentName(), x, bottomY - height - 30, 24);
}

// 場館對決畫面不疊小引導員動物（柔道小狗等只出現在地圖入口與對話框）。

// 裁判判定對話框：動森風奶油圓角白邊框＋「裁判」名字膠囊，大字置中，停留到動畫結束。
function drawRefereeDialog(msg, ok) {
  push();
  textStyle(BOLD);
  textSize(33);
  let lines = wrapLines(msg, 680);
  let textW = max(...lines.map(l => textWidth(l)));
  let boxW = min(max(textW + 100, 420), 800);
  let boxH = lines.length * 43 + 42;
  let popAnim = g && g.phase === "anim"
    ? sin(constrain((gameMillis() - g.animStart) / 260, 0, 1) * PI * 0.5) : 1;
  let cy = 116 + boxH / 2 - (1 - popAnim) * 14; // 框頂在 HUD 下方，名字膠囊不與上方膠囊重疊
  rectMode(CENTER);
  noStroke();
  fill(120, 90, 55, 80);
  rect(640, cy + 7, boxW, boxH, 34);
  fill("#FFF8E7");
  stroke(255, 255, 255);
  strokeWeight(6);
  rect(640, cy, boxW, boxH, 34);
  // 「裁判」名字膠囊疊在框左上外側
  noStroke();
  fill(ok ? "#2e9e5b" : "#e4572e");
  rect(640 - boxW / 2 + 86, cy - boxH / 2, 150, 46, 23);
  fill("#FFFFFF");
  textAlign(CENTER, CENTER);
  textSize(26);
  text("裁判", 640 - boxW / 2 + 86, cy - boxH / 2 + 1);
  drawLeaf(640 + boxW / 2 - 42, cy - boxH / 2 + 6, 0.55, 0.5, "#8FCB7A");
  // 判定大字置中
  fill(ok ? "#1f7a44" : "#c93f1d");
  textSize(33);
  textLeading(43);
  text(lines.join("\n"), 640, cy + 8);
  pop();
}

function drawAnimMsg() {
  drawRefereeDialog(g.msg, g.ok);
}

// 桌球館人物：進館就拿紅色球拍（殺球精靈第1格準備姿勢）隔桌對打，不空手。
// 答對玩家播「打桌球」殺球、電腦選手播「桌球打臉」；答錯相反。圖缺失用走路圖＋紅拍保底。
function drawTTPaddleFallback(x, bottomY, height, facing) {
  push();
  noStroke();
  fill("#c49669");
  rectMode(CENTER);
  rect(x + facing * height * 0.30, bottomY - height * 0.42, 10, 34, 5);
  fill("#de3932");
  circle(x + facing * height * 0.34, bottomY - height * 0.55, height * 0.30);
  pop();
}

function drawTTChar(charIdx, kind, frame, x, bottomY, height, mirror, label, opt = {}) {
  let img = charIdx >= 0 && ttImgs[charIdx] ? ttImgs[charIdx][kind] : null;
  if (!drawWalkFrame(img, x, bottomY, height, frame, mirror)) {
    drawDuelist(charIdx, mirror ? "left" : "right", x, bottomY, height,
      { frame: 1, flat: opt.flat, stars: opt.stars });
    drawTTPaddleFallback(x, bottomY, height, mirror ? -1 : 1);
  } else if (opt.stars) {
    drawStars(x, bottomY - height - 6);
  }
  if (label) drawNamePill(label, x, bottomY - height - 30, 24);
}

function ttSmooth(t) {
  t = constrain(t, 0, 1);
  return t * t * (3 - 2 * t);
}

function ttLerpPos(a, b, t) {
  return {
    x: a.x + (b.x - a.x) * t,
    bottomY: a.bottomY + (b.bottomY - a.bottomY) * t,
    height: a.height + (b.height - a.height) * t
  };
}

// 殺球編排：先從桌後待機位移到桌端外側中央深度，原地跳起殺球，
// 球在跳起後段離拍、飛越球網，打中對手臉後殺球者落地並回到桌後站位。
function ttAnimPose(prog) {
  let enter = ttSmooth(prog / 0.22);
  let back = ttSmooth((prog - 0.84) / 0.16);
  let smashFrame = prog < 0.22 ? 0 : prog < 0.45 ? 1 : prog < 0.68 ? 2 : 3;
  let faceFrame = prog < 0.80 ? 0 : prog < 0.88 ? 1 : prog < 0.96 ? 2 : 3;
  let jump = prog >= 0.45 && prog < 0.68
    ? sin((prog - 0.45) / 0.23 * PI) * 58 : 0;
  let crouch = prog >= 0.36 && prog < 0.45
    ? sin((prog - 0.36) / 0.09 * PI) * 6 : 0;
  let shake = prog >= 0.80 ? sin((prog - 0.80) * 90) * 5 * (1 - prog) : 0;
  // 落地格人物在精靈格內偏向桌子，站位再往外退一點，腳才不會踩進桌角。
  let landOut = ttSmooth((prog - 0.68) / 0.16) * 28;
  let playerSmashStance = { ...TT_SMASH_PLAYER_POS, x: TT_SMASH_PLAYER_POS.x - landOut };
  let oppSmashStance = { ...TT_SMASH_OPP_POS, x: TT_SMASH_OPP_POS.x + landOut };
  let playerSmash = ttLerpPos(
    ttLerpPos(TT_PLAYER_POS, playerSmashStance, enter), TT_PLAYER_POS, back);
  let oppSmash = ttLerpPos(
    ttLerpPos(TT_OPP_POS, oppSmashStance, enter), TT_OPP_POS, back);
  let playerFace = ttLerpPos(
    ttLerpPos(TT_PLAYER_POS, TT_FACE_PLAYER_POS, enter), TT_PLAYER_POS, back);
  let oppFace = ttLerpPos(
    ttLerpPos(TT_OPP_POS, TT_FACE_OPP_POS, enter), TT_OPP_POS, back);
  playerSmash.bottomY += crouch - jump;
  oppSmash.bottomY += crouch - jump;
  playerFace.x += shake;
  oppFace.x += shake;
  return { smashFrame, faceFrame, playerSmash, oppSmash, playerFace, oppFace };
}

function drawTTSmashBall(prog) {
  if (prog < 0.58 || prog >= 0.80) return;
  let t = (prog - 0.58) / 0.22;
  let ease = t * t * (3 - 2 * t);
  // 起點貼殺球者拍面，終點貼被打者臉；中點在球網上方。
  let startX = g.ok ? 262 : 1018;
  let endX = g.ok ? 1072 : 208;
  let x = startX + (endX - startX) * ease;
  let y = 302 + (377 - 302) * ease - sin(t * PI) * 34;
  push();
  // 只畫一顆球，加一條速度線，不要殘影看起來像好幾顆球。
  stroke(255, 255, 255, 150);
  strokeWeight(5);
  line(x - (g.ok ? 42 : -42), y + 8, x - (g.ok ? 14 : -14), y + 3);
  noStroke();
  fill("#ffffff");
  stroke(180, 160, 140, 180);
  strokeWeight(2);
  circle(x, y, 26);
  pop();
}

function drawTTDuelists(prog, upperOnly = false) {
  let oppIdx = opponentCharIdx();
  let bob = sin(frameCountLogic * 0.14) * 4;
  let px = g.phase === "anim" ? TT_PLAYER_POS.x : (g.playerX || TT_PLAYER_POS.x), ox = TT_OPP_POS.x;
  let pBottom = g.phase === "anim" ? TT_PLAYER_POS.bottomY : (g.playerY || TT_PLAYER_POS.bottomY), oBottom = TT_OPP_POS.bottomY;
  let h = TT_PLAYER_POS.height;
  let pH = g.phase === "anim" ? h : constrain(map(pBottom, 398, 664, 188, 240), 188, 240); // 自由走動：越前面越大
  if (g.phase === "anim") {
    let pose = ttAnimPose(prog);
    if (g.ok) {
      drawTTChar(selectedChar, "smash", pose.smashFrame,
        pose.playerSmash.x, pose.playerSmash.bottomY, pose.playerSmash.height,
        false, playerName);
      drawTTChar(oppIdx, "face", pose.faceFrame,
        pose.oppFace.x, pose.oppFace.bottomY, pose.oppFace.height,
        true, opponentName(), { flat: 0.88, stars: prog >= 0.88 });
    } else {
      drawTTChar(selectedChar, "face", pose.faceFrame,
        pose.playerFace.x, pose.playerFace.bottomY, pose.playerFace.height,
        false, playerName, { flat: 0.88, stars: prog >= 0.88 });
      drawTTChar(oppIdx, "smash", pose.smashFrame,
        pose.oppSmash.x, pose.oppSmash.bottomY, pose.oppSmash.height,
        true, opponentName());
    }
    drawTTSmashBall(prog);
    return;
  }
  // ready 對打待機：準備／揮拍兩格交替，站在橫向桌左右兩端中央深度；quiz 時停準備姿勢拿拍
  let idleFrame = g.phase === "ready" ? (floor(frameCountLogic / 18) % 2) : 0;
  if (upperOnly === "player") {
    drawTTChar(selectedChar, "smash", idleFrame, px, pBottom + bob, pH, false, playerName);
  } else if (upperOnly === "opp") {
    drawTTChar(oppIdx, "smash", 1 - idleFrame, ox, oBottom - bob, h, true, opponentName());
  } else {
    drawTTChar(selectedChar, "smash", idleFrame, px, pBottom + bob, pH, false, upperOnly ? playerName : null);
    drawTTChar(oppIdx, "smash", 1 - idleFrame, ox, oBottom - bob, h, true, upperOnly ? opponentName() : null);
  }
}

// 角色站在桌子後面：畫完角色後只把桌面多邊形（桌面＋桌沿）重畫一次，
// 下半身被桌子自然遮住；不用矩形裁切，不會在桌腳旁出現硬色塊。
// 之後再以裁切重畫角色腰部以上，頭、手臂與球拍仍在桌面上方。
function drawTTTableOverlay() {
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.moveTo(330, TT_TABLE.backY);
  drawingContext.lineTo(950, TT_TABLE.backY);
  drawingContext.lineTo(1046, TT_TABLE.frontY);
  drawingContext.lineTo(1046, TT_TABLE.frontY + 27);
  drawingContext.lineTo(234, TT_TABLE.frontY + 27);
  drawingContext.lineTo(234, TT_TABLE.frontY);
  drawingContext.closePath();
  drawingContext.clip();
  if (tableTennisImg) drawVenueImage(tableTennisImg);
  else drawTTFallbackBg();
  drawingContext.restore();
}

function drawTTUpperBody(prog) {
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(0, 0, W, 442);
  drawingContext.clip();
  drawTTDuelists(prog, true);
  drawingContext.restore();
}

// 缺新背景圖時的保底：程式畫橫向桌（長邊左右、球網中央垂直），不畫大藍矩形蓋住畫面
function drawTTFallbackBg() {
  fillVisible("#F7E8C9");
  fillVisible("#F7E8C9");
  push();
  noStroke();
  fill("#BFE3F2");
  rect(0, 0, W, 300); // 窗戶牆
  fill("#E8C79A");
  rect(0, 300, W, 420); // 木地板
  stroke(190, 150, 100, 120);
  strokeWeight(3);
  for (let y = 350; y < H; y += 52) line(0, y, W, y);
  noStroke();
  fill("#D94F43");
  rect(150, 40, 110, 190, 12);
  rect(1020, 40, 110, 190, 12);
  // 中央只留乾淨窗戶與獎盃櫃，不畫比分計分板
  fill("#FFF3D6");
  rect(470, 178, 340, 92, 14);
  fill("#E8B84B");
  circle(640, 216, 42);
  rect(622, 232, 36, 22, 4);
  // 橫向低桌：桌面降到人物腰部以下、桌腳縮短，左右兩端外留空給角色站
  fill("#2B7FD4");
  quad(320, TT_TABLE.backY, 960, TT_TABLE.backY, 1010, TT_TABLE.frontY, 270, TT_TABLE.frontY);
  stroke("#FFFFFF");
  strokeWeight(5);
  line(320, TT_TABLE.backY, 960, TT_TABLE.backY);
  line(270, TT_TABLE.frontY, 1010, TT_TABLE.frontY);
  line(640, TT_TABLE.backY, 640, TT_TABLE.frontY);
  noStroke();
  fill("#1F5FA8");
  rect(270, TT_TABLE.frontY, 740, 26);
  fill("#E9EEF4");
  rect(345, TT_TABLE.frontY + 26, 26, 92);
  rect(909, TT_TABLE.frontY + 26, 26, 92);
  rect(345, TT_TABLE.frontY + 92, 590, 16);
  // 球網中央垂直，上緣約人物胸口下
  fill(40, 70, 120, 200);
  rect(634, TT_TABLE.netTopY, 12, TT_TABLE.frontY - TT_TABLE.netTopY + 10);
  stroke(255, 255, 255, 220);
  strokeWeight(2);
  for (let y = TT_TABLE.netTopY + 8; y < TT_TABLE.frontY; y += 12) line(620, y, 660, y);
  pop();
}

function drawTT() {
  if (tableTennisImg) {
    drawVenueImage(tableTennisImg); // 新橫向背景：桌子左右橫放，不再疊程式大藍桌
  } else {
    drawTTFallbackBg();
  }

  let prog = g.phase === "anim" ? animProg() : 0;

  let behindTable = g.phase !== "anim" &&
    (g.playerY || TT_PLAYER_POS.bottomY) < 520 &&
    (g.playerX || TT_PLAYER_POS.x) > 234 && (g.playerX || TT_PLAYER_POS.x) < 1046;
  if (behindTable) {
    // 自由走到桌子後面時桌面遮住下半身；平常兩位選手站在桌子側邊端外全身完整
    drawTTDuelists(prog);
    drawTTTableOverlay();
    drawTTUpperBody(prog);
  } else {
    drawTTDuelists(prog);
  }

  // 對打待機只畫一顆來回球：在橫向桌上方、越過中央球網來回
  // （打桌球精靈自帶球已移除；判定動畫時只剩打臉精靈那顆球）
  if (g.phase === "ready") {
    let t = frameCountLogic * 0.055;
    push();
    noStroke();
    fill(90, 60, 30, 70);
    ellipse(640 + sin(t) * 300, TT_TABLE.bounceY + 8, 34, 10); // 低桌面上的球影
    fill("#ffffff");
    stroke(180, 160, 140, 160);
    strokeWeight(2);
    circle(640 + sin(t) * 300, TT_TABLE.bounceY - abs(cos(t)) * 72, 26); // 在桌面彈跳、越過中央球網
    pop();
  }

  drawQuizHud("桌球對打");
  if (g.phase === "ready") { let rb = readyButtonRect(); drawButton(rb.x, rb.y, rb.w, rb.h, isMobileMode() ? "點這裡出題" : "按空白鍵出題", "#e4572e"); } // HUD簡化：只保留上方標題/題數與出題按鈕，不再疊提示膠囊
  else if (g.phase === "quiz") drawQuizPanel("#e4572e");
  // 裁判對話框等殺球／打臉動畫後段才跳，不蓋住動作
  else if (g.phase === "anim" && prog > 0.86) drawAnimMsg(); // 球打中臉後裁判才說話，不蓋殺球與飛行球
}


// 羽球玩家走路：用四方向走路精靈順順走（上下左右朝向正確、腳步交替），
// 不再拿打羽球精靈的準備格/轉身格輪播（那樣走起來像一直轉身，怪怪的）。
// 走路時不另外補畫拍子（不會有隱形拍子）；站著時用打羽球精靈準備姿勢面對球網。
function drawBadPlayerReady(px, bottomY, height) {
  if (g.playerWalk) {
    let dir = g.playerDir || "right";
    let frame = floor(frameCountLogic / 7) % 4; // 腳步交替，跟移動速度配
    drawDuelist(selectedChar, dir, px, bottomY, height, { frame: frame }); // 走路時不另外補畫拍子，不會有隱形拍子
  } else if (g.playerDir === "front" || g.playerDir === "back") {
    // 往上/往下走停下來，維持以前的正面/背面走路圖站著，不要跳成打羽球圖
    drawDuelist(selectedChar, g.playerDir, px, bottomY, height, { frame: 1 });
  } else {
    drawBadChar(selectedChar, "smash", 0, px, bottomY, height,
      g.playerDir === "left", null, {});
  }
  drawNamePill(playerName || "你", px, bottomY - height - 28, 24);
}

function drawBadChar(charIdx, kind, frame, x, bottomY, height, mirror, label, opt = {}) {
  let img = charIdx >= 0 && badImgs[charIdx] ? badImgs[charIdx][kind] : null;
  push();
  if (opt.rot) { translate(x, bottomY); rotate(opt.rot); translate(-x, -bottomY); }
  if (!drawWalkFrame(img, x, bottomY, height, frame, mirror)) {
    drawDuelist(charIdx, mirror ? "left" : "right", x, bottomY, height,
      { frame: 1, stars: false });
    // 保底羽球拍
    push();
    let dir = mirror ? -1 : 1;
    stroke("#8A5A33"); strokeWeight(5); strokeCap(ROUND);
    let hx = x + dir * height * 0.26, hy = bottomY - height * 0.52;
    line(hx, hy, hx + dir * height * 0.30, hy - height * 0.30);
    noFill(); stroke("#5B7A8C"); strokeWeight(4);
    ellipse(hx + dir * height * 0.40, hy - height * 0.42, height * 0.30, height * 0.38);
    pop();
  }
  pop();
  if (opt.stars) drawStars(opt.starX !== undefined ? opt.starX : x,
    opt.starY !== undefined ? opt.starY : bottomY - height - 6);
  if (label) drawNamePill(label, x, opt.labelY !== undefined ? opt.labelY : bottomY - height - 28, 24);
}

function drawShuttlecock(x, y, sizeScale = 1, angle = 0, flame = false) {
  // 注意：參數不可叫 scale，會遮蔽 p5 的 scale()，羽球一出現就每幀丟錯凍結畫面
  push();
  translate(x, y); rotate(angle); scale(sizeScale);
  if (flame) {
    noStroke(); fill(255, 138, 61, 190);
    ellipse(-24, 0, 52, 24); fill(255, 209, 102, 220); ellipse(-14, 0, 34, 16);
  }
  noStroke(); fill(255, 255, 255, 245);
  triangle(-4, -15, -4, 15, 18, 0);
  stroke(190, 205, 215); strokeWeight(2);
  line(-4, -15, 14, -3); line(-4, 0, 16, 0); line(-4, 15, 14, 3);
  noStroke(); fill("#F2B705"); circle(18, 0, 15);
  pop();
}

function drawBadFallbackCourt() {
  // 羽球場館.PNG 缺失時程式畫完整木屋羽球場：彩旗、窗戶、觀眾、綠球場白線、中央球網。
  fillVisible("#D9A066");
  push(); rectMode(CORNER); noStroke();
  fill("#E8B878"); rect(viewVisible.x, viewVisible.y, viewVisible.w, 405 - viewVisible.y);
  fill("#C98B4E"); rect(viewVisible.x, 650, viewVisible.w, viewVisible.y + viewVisible.h - 650);
  // 窗戶與彩旗
  for (let i = 0; i < 4; i++) {
    let x = 70 + i * 300;
    fill("#8A5A33"); rect(x, 112, 240, 218, 12);
    fill("#BFE8FF"); rect(x + 14, 126, 212, 190, 8);
    fill("#8FD07A"); ellipse(x + 58, 292, 110, 58); ellipse(x + 178, 292, 120, 64);
    fill("#FFF3C4"); circle(x + 178, 168, 42);
    stroke("#8A5A33"); strokeWeight(7); line(x + 120, 126, x + 120, 316); noStroke();
  }
  let flagCols = ["#F2A7C3", "#F7D154", "#A8D98F", "#9BD1F2", "#F6B17A"];
  for (let i = 0; i < 14; i++) {
    fill(flagCols[i % flagCols.length]);
    let x = 28 + i * 92, y = 58 + sin(i * 0.9) * 10;
    triangle(x, y, x + 62, y + 4, x + 30, y + 58);
  }
  // 觀眾席與小觀眾
  fill("#D9A066"); rect(150, 330, 980, 76, 10);
  for (let i = 0; i < 10; i++) {
    if (i === 4 || i === 5) continue;
    fill(["#A9B7C6", "#C9B8A8", "#9FB6C9"][i % 3]);
    circle(235 + i * 92, 330, 54);
    triangle(218 + i * 92, 314, 230 + i * 92, 286, 242 + i * 92, 314);
    triangle(242 + i * 92, 314, 254 + i * 92, 286, 266 + i * 92, 314);
  }
  // 綠色球場與白線（透視）
  fill("#69B96F"); quad(70, 405, 1210, 405, 1280, 650, 0, 650);
  stroke(255); strokeWeight(6);
  line(70, 405, 1210, 405); line(0, 650, 1280, 650);
  line(70, 405, 0, 650); line(1210, 405, 1280, 650);
  line(42, 482, 1238, 482); line(18, 585, 1262, 585);
  line(430, 405, 360, 650); line(850, 405, 920, 650);
  // 中央球網（只有保底場地才畫；指定背景已有球網不疊第二層）
  fill(255, 255, 255, 82); noStroke(); rect(626, 300, 28, 322);
  stroke(255, 255, 255, 205); strokeWeight(2);
  for (let y = 306; y <= 616; y += 20) line(626, y, 654, y);
  for (let x = 630; x <= 650; x += 7) line(x, 300, x, 622);
  noStroke(); fill("#FFFFFF"); rect(620, 292, 40, 14, 6);
  fill("#4A4A4A"); rect(636, 300, 8, 350, 4);
  pop();
}
function drawBad() {
  if (badmintonVenueImg) {
    drawVenueImage(badmintonVenueImg); // 指定木屋背景 cover 延伸滿版，中央球網用背景原網
  } else {
    drawBadFallbackCourt();
  }

  let prog = g.phase === "anim" ? animProg() : 0;
  let bottomY = g.phase === "anim" ? BAD_BOTTOM_Y : (g.playerY || BAD_BOTTOM_Y);
  let height = g.phase === "anim" ? 218 : constrain(map(bottomY, 398, 664, 188, 240), 188, 240);
  let px = g.playerX, ox = BAD_OPP_X;
  let pKind = "smash", oKind = "smash", pFrame = 0, oFrame = 0;
  let pMirror = g.phase === "ready" && g.playerDir === "left";
  let pJump = 0, oJump = 0;
  let shuttle = null;

  if (g.phase === "ready") {
    pFrame = 0; // 走路改用四方向走路精靈（drawBadPlayerReady），不用打羽球格輪播
    // 電腦選手一開始就面對球網／玩家：第 0 格鏡像朝左站好，發球瞬間用第 2 格揮拍；
    // 第 1 格是轉身背對的姿勢，待機時絕不輪播到它（之前待機輪播會背對球網）。
    let pos = badShuttlePos();
    oFrame = pos && pos.t < 0.22 ? 2 : 0;
    if (pos) {
      // 落點提示圈：玩家必須跑進圈內才算接到（風吹時落點會偏）
      let inCircle = Math.pow((pos.landX - px) / 92, 2) + Math.pow((pos.landY - bottomY) / 62, 2) <= 1;
      push();
      let pulse = 1 + sin(frameCountLogic * 0.22) * 0.16;
      noStroke(); fill(inCircle ? color(120, 230, 140, 110) : color(255, 209, 102, 92));
      ellipse(pos.landX, pos.landY, 190 * pulse, 52 * pulse);
      noFill(); stroke(inCircle ? color(46, 190, 90) : color(255, 170, 0)); strokeWeight(7);
      ellipse(pos.landX, pos.landY, 172 * pulse, 44 * pulse);
      stroke(255, 255, 255, 235); strokeWeight(3);
      ellipse(pos.landX, pos.landY, 132 * pulse, 32 * pulse);
      // 明顯箭頭指向落點圈
      let ay = pos.landY - 116 + sin(frameCountLogic * 0.22) * 10;
      noStroke(); fill(inCircle ? "#2EBE5A" : "#FF9F1C"); stroke(255); strokeWeight(3);
      triangle(pos.landX - 24, ay, pos.landX + 24, ay, pos.landX, ay + 42);
      rectMode(CENTER); rect(pos.landX, ay - 18, 22, 38, 6);
      pop();
      shuttle = { x: pos.x, y: pos.y, angle: atan2(0.8, -1) + pos.t * 0.7, flame: false };
    }
  } else if (g.phase === "quiz") {
    pFrame = 0; oFrame = 0;
  } else if (g.phase === "anim") {
    // 新規則：球只落地，不打臉、不插頭、不跌倒。
    let frameSeq = prog < 0.16 ? 0 : prog < 0.58 ? 1 : 3; // 不用自帶羽毛球的接觸格，旁邊不會多一顆球
    let landX = g.badLandX || px + 95;
    // 落地彈一下：飛行段結束後在地上小彈跳衰減
    let bounceY = t => 565 - abs(sin(constrain(t, 0, 1) * PI * 2)) * 26 * (1 - constrain(t, 0, 1));
    if (g.badOutcome === "correct") {
      // 答對：玩家跳殺，羽球飛向電腦選手那邊，落在地上得分（對方沒接到）
      pFrame = frameSeq; pJump = sin(min(prog / 0.58, 1) * PI) * 74;
      oFrame = prog > 0.58 ? 1 : 0; // 球落地漏接後才轉身背對玩家；落地前一直面對球網想接
      if (prog > 0.30) {
        let t = constrain((prog - 0.30) / 0.28, 0, 1);
        let bt = constrain((prog - 0.58) / 0.42, 0, 1);
        shuttle = prog < 0.58
          ? { x: lerp(px + 92, landX, t), y: lerp(405, 565, t) - sin(t * PI) * 40, angle: 0.7, flame: true }
          : { x: landX, y: bounceY(bt), angle: 2.6, flame: false };
      }
    } else if (g.badOutcome === "wrong") {
      // 答錯：電腦選手面對玩家跳殺（第 2 格揮拍鏡像朝左），羽球落在玩家旁邊地上；
      // 球落地漏接後玩家轉身背對電腦選手（轉身格鏡像朝左，背向右邊的電腦選手）
      oFrame = prog < 0.16 ? 0 : prog < 0.58 ? 2 : 0; oJump = sin(min(prog / 0.58, 1) * PI) * 74;
      pFrame = prog > 0.58 ? 1 : 0;
      pMirror = prog > 0.58;
      if (prog > 0.30) {
        let t = constrain((prog - 0.30) / 0.28, 0, 1);
        let bt = constrain((prog - 0.58) / 0.42, 0, 1);
        shuttle = prog < 0.58
          ? { x: lerp(ox - 92, landX, t), y: lerp(405, 565, t) - sin(t * PI) * 40, angle: PI - 0.7, flame: false }
          : { x: landX, y: bounceY(bt), angle: 2.6, flame: false };
      }
    } else {
      // 沒跑進圈圈：羽球已經落地，在落點圈裡彈一下，這題失敗；
      // 不管誰漏接，輸的那方都轉身背對對方（玩家背對電腦選手）
      pFrame = prog > 0.30 ? 1 : 0; oFrame = 0;
      pMirror = prog > 0.30;
      push();
      noFill(); stroke(255, 120, 90, 220); strokeWeight(6);
      ellipse(landX, g.badLandY || 568, 172, 44);
      pop();
      shuttle = { x: landX, y: bounceY(prog), angle: 2.6, flame: false };
    }
  }

  if (g.phase === "ready") drawBadPlayerReady(px, bottomY, height);
  else drawBadChar(selectedChar, pKind, pFrame, px, bottomY - pJump, height,
    pMirror, playerName || "你", {});
  // 電腦選手一律鏡像朝左面對球網／玩家打球；只有漏接（答對球落地後）用轉身格背對玩家
  let oMirror = true;
  drawBadChar(opponentCharIdx(), oKind, oFrame, ox, BAD_BOTTOM_Y - oJump, 218, oMirror,
    opponentName(), {});
  if (shuttle) drawShuttlecock(shuttle.x, shuttle.y, g.phase === "ready" ? 2.15 : 1.8, shuttle.angle, shuttle.flame);

  if (g.badIntro && gameMillis() - g.badIntroAt < 1600 && g.phase === "ready") {
    push();
    rectMode(CENTER); noStroke();
    fill(70, 50, 30, 72); rect(640, 360, viewVisible.w, viewVisible.h);
    fill(120, 90, 55, 70); rect(640, 566, 920, 150, 38);
    fill("#FFF8E7"); stroke(255); strokeWeight(6); rect(640, 558, 920, 150, 38);
    noStroke(); fill("#2E9E5B"); rect(360, 492, 210, 46, 23);
    fill("#FFFFFF"); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(25);
    text("羽球企鵝", 360, 493);
    fill("#5B4636"); textSize(31); textLeading(42);
    text(controlText("黃色圈圈每一球隨機換位置，走到圈圈裡接球才能答題！"), 640, 548);
    textSize(24); fill("#9A7B55");
    text("沒進圈羽球落地就失敗；答對殺球落地得分，答錯球落地！", 640, 596);
    pop();
  }
  drawQuizHud("羽球接球");
  // 風向顯示（偶爾有風，羽球會飄移）
  if (g.phase === "ready") {
    push();
    rectMode(CENTER); noStroke();
    fill(255, 248, 231, 238); stroke(255, 255, 255); strokeWeight(3);
    rect(640, safeTop(92), 300, 46, 23);
    noStroke(); fill(g.badWind ? "#2E7DA6" : "#9A7B55");
    textAlign(CENTER, CENTER); textStyle(BOLD); textSize(24);
    text(g.badWind < 0 ? "風向 ← 羽球往左飄" : g.badWind > 0 ? "風向 → 羽球往右飄" : "無風", 640, safeTop(92) + 1);
    if (g.badWind) {
      fill(126, 203, 143, 210);
      for (let i = 0; i < 5; i++) {
        let lx = ((frameCountLogic * (2 + i * 0.4) * g.badWind + i * 270) % 1400 + 1400) % 1400 - 60;
        ellipse(lx, 210 + i * 54 + sin(frameCountLogic * 0.1 + i) * 8, 26, 12);
      }
    }
    pop();
    // 下方操作提示／沒接到訊息
    push();
    rectMode(CENTER); noStroke();
    fill(255, 248, 231, 242); stroke(255, 255, 255); strokeWeight(4);
    rect(640, safeBottom(46), min(920, viewVisible.w - 48), 56, 28);
    noStroke(); fill("#2E9E5B");
    textAlign(CENTER, CENTER); textStyle(BOLD); textSize(23);
    let hint = gameMillis() < g.badMsgUntil ? g.badMsg : "圈圈隨機換位置，走到黃色圈圈裡接球，沒進圈落地就失敗";
    text(hint, 640, safeBottom(46) + 1);
    pop();
  } else if (g.phase === "quiz") {
    drawQuizPanel("#2E9E5B");
  } else if (g.phase === "anim" && prog > 0.60) {
    drawAnimMsg(); // 羽球落地後裁判才說話
  }
}


// ===== 游泳館：左右交替划水 → 浮標出題 =====
const SWIM_BUOY_GAP = 640;                 // 每題浮標間距（世界距離）
const SWIM_FINISH_DIST = SWIM_BUOY_GAP * 5 + 460; // 終點
const SWIM_OPP_LANE_Y = 360;               // 對齊背景水道中央（電腦選手水道）
const SWIM_PLAYER_LANE_Y = 535;            // 對齊背景水道中央（玩家水道）
function swimBuoyDist() { return SWIM_BUOY_GAP * (g.answered + 1); }
function swimScroll(dist) { return max(0, dist - 150); } // 玩家游過畫面中段後背景捲動
function swimScreenX(dist, scroll) { return 230 + dist - scroll; }

function swimStroke(dir) {
  if (!g || scene !== "game" || sports[g.i].id !== "swim" || g.phase !== "ready") return;
  // 交替按左右才加速；連按同一鍵效果很小
  if (g.swimLastKey && g.swimLastKey !== dir) g.swimVel = min(g.swimVel + 2.7, 7.6);
  else if (!g.swimLastKey) g.swimVel = min(g.swimVel + 1.8, 7.6);
  else g.swimVel = min(g.swimVel + 0.15, 7.6);
  g.swimLastKey = dir;
  g.swimStroke++;
  g.swimIdleAt = gameMillis();
  g.playerWalk = true;
}

function updateSwimRace() {
  if (!g || g.phase !== "ready") return;
  let dt = dtFactor();
  g.swimVel *= Math.pow(0.968, dt);
  // 沒划水會慢慢漂，漂太久自動加速一點，不會卡死在半路
  let idleSec = (gameMillis() - g.swimIdleAt) / 1000;
  let drift = idleSec > 10 ? 1.5 : idleSec > 5 ? 0.8 : 0.28;
  g.swimDist += (g.swimVel + drift) * dt;
  g.playerWalk = g.swimVel > 0.7;
  // 電腦選手自己穩穩往前游；答對拉開的領先、答錯被超前的落後要保留得住，
  // 追趕只稍微調整速度，不會一下把距離差吃掉。
  let gap = g.swimDist - g.swimOppDist;
  let oppSpeed = gap > 420 ? 2.0 : gap < -420 ? 1.35 : 1.65;
  g.swimOppDist = min(g.swimOppDist + oppSpeed * dt, SWIM_FINISH_DIST);
  // 游到浮標停下出題
  if (g.swimDist >= swimBuoyDist()) {
    g.swimDist = swimBuoyDist();
    g.swimVel = 0;
    g.swimLastKey = "";
    g.playerWalk = false;
    attackQuiz();
  }
}

// 游泳背景捲動延伸：她自己做的「游泳場館.PNG」整張鏡像平移拼接，
// 相鄰兩張鏡像相接不重疊、不露縫，水道繩連續；捲動速度與人物距離同步。
function drawSwimBackground(scroll) {
  if (swimmingVenueImg && swimmingVenueImg.width > 0) {
    let img = swimmingVenueImg;
    let dh = viewVisible.h;
    let dw = dh * img.width / img.height;
    if (dw < viewVisible.w) { dw = viewVisible.w; dh = dw * img.height / img.width; }
    let dy = viewVisible.y + (viewVisible.h - dh) / 2;
    let off = -((scroll * 0.82) % (dw * 2));
    push(); imageMode(CORNER);
    for (let x = viewVisible.x + off - dw; x < viewVisible.x + viewVisible.w + dw; x += dw) {
      let idx = Math.round((x - viewVisible.x - off) / dw);
      if (idx % 2 === 0) {
        image(img, x, dy, dw, dh);
      } else {
        push(); translate(x + dw, 0); scale(-1, 1); image(img, 0, dy, dw, dh); pop();
      }
    }
    pop();
    return true;
  }
  // 缺圖保底：程式畫泳池，水道繩跟著捲動
  fillVisible("#cdefff");
  push(); noStroke();
  fill("#AEE3FF"); rect(viewVisible.x, viewVisible.y, viewVisible.w, 240 - viewVisible.y);
  fill("#FFF3D6"); rect(viewVisible.x, 150, viewVisible.w, 92);
  for (let i = 0; i < 14; i++) {
    fill(["#F28BB4","#F7C948","#7FC8A9","#6FB7E8"][i % 4]);
    let fx = 55 + i * 92 - (scroll * 0.35 % 92);
    triangle(fx, 118, fx + 58, 118, fx + 29, 158);
  }
  fill("#3FA9E0"); rect(viewVisible.x, 242, viewVisible.w, 398);
  fill("#5BC0F0"); rect(viewVisible.x, 242, viewVisible.w, 130);
  // 水道繩（紅白藍浮球）捲動
  [330, 424, 518, 612].forEach(ry => {
    for (let x = viewVisible.x - 40; x < viewVisible.x + viewVisible.w + 40; x += 34) {
      let wx = x + ((scroll * 0.82) % 34);
      fill(["#FF5D5D","#FFFFFF","#3E7BD9"][Math.abs(Math.floor((x + scroll * 0.82) / 34)) % 3]);
      circle(wx, ry, 17);
    }
  });
  pop();
  return false;
}

function drawSwimBuoy(x, laneY, label) {
  // 浮標站在水道上：紅白浮球＋旗子，輕輕浮動
  let bobY = sin(frameCountLogic * 0.14 + x * 0.01) * 4;
  push();
  stroke(90, 70, 50); strokeWeight(4);
  line(x, laneY + bobY, x, laneY - 86 + bobY);
  noStroke(); fill("#FF5D5D");
  triangle(x, laneY - 86 + bobY, x, laneY - 58 + bobY, x + 44, laneY - 72 + bobY);
  fill("#FF5D5D"); ellipse(x, laneY + 6 + bobY, 58, 30);
  fill("#FFFFFF"); ellipse(x, laneY + 2 + bobY, 40, 20);
  fill("#FF5D5D"); circle(x, laneY - 4 + bobY, 20);
  if (label) {
    fill(255, 248, 231, 240); stroke(255,255,255); strokeWeight(3);
    rectMode(CENTER); rect(x, laneY - 116 + bobY, 118, 40, 20);
    noStroke(); fill("#C0392B"); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(22);
    text(label, x, laneY - 115 + bobY);
  }
  pop();
}

function drawSwimChar(charIdx, kind, frame, x, waterY, height, label, sink = 0, dizzy = false) {
  let img = charIdx >= 0 && swimImgs[charIdx] ? swimImgs[charIdx][kind] : null;
  let bottomY = waterY + height * 0.42 + sink;
  // 水花與泡泡先畫，人物在水面上划水／下沉
  push(); noStroke();
  for (let i = 0; i < 9; i++) {
    let a = frameCountLogic * 0.16 + i * 1.7;
    fill(255, 255, 255, 150 + (i % 3) * 30);
    ellipse(x - height * 0.42 + (i % 5) * height * 0.18 + sin(a) * 5,
      waterY + 10 + (i % 3) * 8, 22 + (i % 4) * 7, 9);
  }
  if (kind === "drown" || sink > 8) {
    noFill(); stroke(255,255,255,210); strokeWeight(2.5);
    for (let i = 0; i < 7; i++) {
      let bx = x - 48 + i * 16 + sin(frameCountLogic * 0.2 + i) * 4;
      let by = waterY - 8 - ((frameCountLogic * 1.4 + i * 17) % 58);
      circle(bx, by, 8 + (i % 3) * 5);
    }
  }
  pop();
  if (img && img.width > 0) {
    drawWalkFrame(img, x, bottomY, height, frame, false);
  } else {
    // 保底：既有角色圖傾斜成划水姿勢，下半身用水面遮住，再加泳帽與泳鏡。
    push();
    drawingContext.save();
    drawingContext.beginPath();
    drawingContext.rect(viewVisible.x, viewVisible.y, viewVisible.w, waterY + 18 + sink * 0.35 - viewVisible.y);
    drawingContext.clip();
    translate(x, waterY + sink);
    rotate(kind === "drown" ? sin(frameCountLogic * 0.18) * 0.10 : -0.10 + sin(frameCountLogic * 0.22) * 0.045);
    translate(-x, -(waterY + sink));
    drawDuelist(charIdx, "right", x, bottomY, height, { frame: frame });
    drawingContext.restore();
    pop();
    let capColors = ["#3E8FD9", "#F28BB4", "#2456A6", "#3FA46A"];
    push(); noStroke();
    fill(capColors[max(0, charIdx) % 4]);
    arc(x, waterY - height * 0.40 + sink, height * 0.44, height * 0.34, PI, TWO_PI);
    rect(x - height * 0.22, waterY - height * 0.42 + sink, height * 0.44, height * 0.08, 8);
    fill(35, 55, 80, 225);
    rect(x + height * 0.03, waterY - height * 0.38 + sink, height * 0.24, height * 0.10, 9);
    fill(170, 225, 255, 220);
    rect(x + height * 0.07, waterY - height * 0.36 + sink, height * 0.15, height * 0.05, 6);
    pop();
  }
  if (dizzy) drawStars(x, waterY - height * 0.72 + sink, 3, 42);
  if (label) drawNamePill(label, x, waterY - height * 0.88 + sink * 0.35, 24);
}

function drawSwim() {
  // 有效距離：判定動畫時在起訖距離之間插值（答對衝刺／答錯溺水電腦前進）
  let dist = g.swimDist, oppDist = g.swimOppDist, sink = 0;
  let prog = g.phase === "anim" ? constrain((gameMillis() - g.animStart) / 1600, 0, 1) : 0;
  let ease = prog * prog * (3 - 2 * prog);
  if (g.phase === "anim" && g.swimAnimFrom) {
    dist = lerp(g.swimAnimFrom.dist, g.swimToDist, ease);
    oppDist = lerp(g.swimAnimFrom.opp, g.swimOppToDist, ease);
    if (!g.ok) sink = sin(min(prog * 1.35, 1) * PI * 0.5) * 54;
  } else if (g.phase === "finish" && g.swimAnimFrom) {
    let fp = constrain((gameMillis() - g.animStart) / 1200, 0, 1);
    dist = lerp(g.swimAnimFrom.dist, SWIM_FINISH_DIST, fp * fp * (3 - 2 * fp));
  } else if (g.phase === "drown") {
    sink = 54 + constrain((gameMillis() - g.animStart) / 1400, 0, 1) * 46;
  }
  let scroll = swimScroll(dist);
  drawSwimBackground(scroll);

  // 終點線（游近才看得到）
  let finishX = swimScreenX(SWIM_FINISH_DIST, scroll);
  if (finishX > viewVisible.x - 60 && finishX < viewVisible.x + viewVisible.w + 60) {
    push(); noStroke();
    for (let y = 300; y < 620; y += 36) {
      fill((y / 36) % 2 ? "#FFFFFF" : "#333333");
      rect(finishX, y, 20, 36);
    }
    fill("#5B4636"); textStyle(BOLD); textSize(24); textAlign(CENTER, CENTER);
    text("終點", finishX + 10, 276);
    pop();
  }

  // 浮標在水道上：目前這題的浮標＋下一個浮標（看得到就畫）
  for (let i = g.answered; i < 5; i++) {
    let bx = swimScreenX(SWIM_BUOY_GAP * (i + 1), scroll);
    if (bx < viewVisible.x - 80 || bx > viewVisible.x + viewVisible.w + 80) continue;
    drawSwimBuoy(bx, SWIM_PLAYER_LANE_Y + 34, i === g.answered && g.phase === "ready" ? "游到浮標出題" : "");
    drawSwimBuoy(bx, SWIM_OPP_LANE_Y + 30, "");
  }

  let bob = sin(frameCountLogic * 0.22) * 4;
  let oppX = swimScreenX(oppDist, scroll);
  let px = swimScreenX(dist, scroll);
  // 划水格跟著交替按鍵走；沒按時慢慢漂用待機格
  let frame = g.phase === "ready"
    ? (g.swimStroke % 4)
    : floor(frameCountLogic / 8) % 4;
  let oppFrame = floor(frameCountLogic / 8) % 4;
  drawSwimChar(opponentCharIdx(), "swim", oppFrame, oppX, SWIM_OPP_LANE_Y + bob * 0.6, 168, opponentName());
  let playerKind = (!g.ok && (g.phase === "anim" || g.phase === "drown")) ? "drown" : "swim";
  let drownFrame = g.phase === "drown" ? 3 : min(3, floor(prog * 4));
  drawSwimChar(selectedChar, playerKind, playerKind === "drown" ? drownFrame : frame,
    px, SWIM_PLAYER_LANE_Y + bob, 186, playerName, sink,
    playerKind === "drown" && sink > 24);

  drawQuizHud("游泳比賽");
  // 名次提示：誰領先一眼看得出來（判定動畫中跟著位置即時更新）
  {
    let raceGap = dist - oppDist;
    let raceText = raceGap > 30 ? "你領先" + opponentName() + "！" :
      raceGap < -30 ? opponentName() + "領先你！" : "目前平手，加油！";
    let raceColor = raceGap > 30 ? "#1E8A4C" : raceGap < -30 ? "#C0392B" : "#5B4636";
    push();
    rectMode(CENTER); noStroke();
    fill(255, 248, 231, 242); stroke(255, 255, 255); strokeWeight(4);
    rect(640, safeTop(100), 360, 50, 25);
    noStroke(); fill(raceColor); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(26);
    text(raceText, 640, safeTop(100) + 1);
    pop();
  }
  if (g.phase === "ready") {
    // 交替划水提示：下一個該按的鍵亮起來
    let nextKey = g.swimLastKey === "left" ? "right" : "left";
    push();
    rectMode(CENTER); noStroke();
    fill(255, 248, 231, 242); stroke(255, 255, 255); strokeWeight(4);
    rect(640, safeBottom(48), 1040, 58, 29);
    noStroke(); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(25);
    fill(nextKey === "left" ? "#E4572E" : "#B8A88F");
    text("← 左手划", 285, safeBottom(48) + 1);
    fill("#5B4636");
    text(controlText("只能左右鍵交替划水，固定水道游到浮標出題"), 640, safeBottom(48) + 1);
    pop();
    push(); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(25);
    fill(nextKey === "right" ? "#E4572E" : "#B8A88F");
    text("右手划 →", 995, safeBottom(48) + 1);
    pop();
  }
  else if (g.phase === "quiz") drawQuizPanel("#2B7FD4");
  else if (g.phase === "anim") { if (prog > 0.45) drawAnimMsg(); }
  else if (g.phase === "finish") drawAnimMsg2("游到終點，贏得獎牌！", "#2B7FD4");
  else if (g.phase === "drown") drawAnimMsg2("溺水了……答對不到 3 題", "#E4572E");
}

function drawAnimMsg2(s, col) {
  drawRefereeDialog(s, col !== "#e4572e");
}

// 柔道未靠近時的小提示膠囊（動森風），不出現空白鍵出題按鈕
function drawJudoHint() {
  push();
  rectMode(CENTER);
  noStroke();
  fill(120, 90, 55, 70);
  rect(640, 656, 700, 54, 27);
  fill("#FFF8E7");
  stroke(255, 255, 255);
  strokeWeight(4);
  rect(640, 650, 700, 54, 27);
  noStroke();
  fill("#5B4636");
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(24);
  text(controlText("方向鍵自由走任何地方找裁判問提示，走近對手開始挑戰"), 640, 651);
  pop();
  drawLeaf(318, 640, 0.55, -0.5, "#8FCB7A");
  drawLeaf(962, 640, 0.55, 0.5, "#8FCB7A");
}

// 柔道出題對話框：動森風奶油圓角白邊＋名字膠囊，題目打字機逐字出現、文字置中；
// 打完選項才出現，是非題是下方黃色 O / X 按鈕（動森風）。
function drawJudoQuizPanel() {
  let accent = "#c98a12";
  let typed = judoTypedCount();
  let done = judoTypingDone();
  let popAnim = sin(constrain((gameMillis() - g.quizStart) / 240, 0, 1) * PI * 0.5);
  push();
  fill(70, 50, 30, 80);
  rect(viewVisible.x, viewVisible.y, viewVisible.w, viewVisible.h);
  pop();
  push();
  translate(QUIZ_BOX.cx, QUIZ_BOX.cy);
  scale((0.92 + 0.08 * popAnim) * quizScale());
  translate(-QUIZ_BOX.cx, -QUIZ_BOX.cy);
  rectMode(CENTER);
  noStroke();
  fill(120, 90, 55, 70);
  rect(QUIZ_BOX.cx, QUIZ_BOX.cy + 8, QUIZ_BOX.w, QUIZ_BOX.h, 38);
  fill("#FFF8E7");
  stroke(255, 255, 255);
  strokeWeight(7);
  rect(QUIZ_BOX.cx, QUIZ_BOX.cy, QUIZ_BOX.w, QUIZ_BOX.h, 38);
  noFill();
  stroke(accent);
  strokeWeight(2);
  drawingContext.setLineDash([8, 8]);
  rect(QUIZ_BOX.cx, QUIZ_BOX.cy, QUIZ_BOX.w - 44, QUIZ_BOX.h - 44, 32);
  drawingContext.setLineDash([]);
  drawLeaf(268, 214, 0.7, -0.55, "#8FCB7A");
  drawLeaf(1012, 214, 0.7, 0.55, "#8FCB7A");
  drawLeaf(268, 592, 0.62, 0.5, "#A8D98F");
  drawLeaf(1012, 592, 0.62, -0.5, "#A8D98F");
  push();
  rectMode(CENTER);
  noStroke();
  fill(accent);
  rect(640, 184, 340, 46, 23);
  fill("#FFFFFF");
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(25);
  text(opponentName() + "出題", 640, 185);
  fill("#9A7B55");
  textSize(21);
  text((g.q.opts.length === 2 ? "是非題" : "選擇題") +
    "　第 " + min(g.answered + 1, 5) + " / 5 題　答對 " + g.correct + " 題", 640, 226);
  // 題目打字機逐字出現，置中換行；打字中游標閃爍
  let shown = g.q.q.substring(0, typed);
  if (!done && floor(frameCountLogic / 18) % 2 === 0) shown += "▌";
  fill("#5B4636");
  textAlign(CENTER, TOP);
  textSize(31);
  textLeading(40);
  text(wrapLines(shown, 680).join("\n"), 640, 280);
  pop();
  if (!done) {
    push();
    fill("#9A7B55");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(22);
    text("點一下顯示完整題目", 640, 522);
    pop();
    drawHintButton(venueHintGuide(sports[g.i]), g.hint);
    pop();
    return;
  }
  // 選項在題目打完後才出現
  for (let i = 0; i < g.q.opts.length; i++) {
    let r = quizOptionBaseRect(i);
    let hr = quizOptionRect(i);
    let hover = inside(hr.x, hr.y, hr.w, hr.h);
    let isTF = g.q.opts.length === 2;
    push();
    rectMode(CORNER);
    noStroke();
    fill(150, 115, 70, 55);
    rect(r.x, r.y + 5, r.w, r.h, 26);
    // 是非題用影片下方那種黃色按鈕，改動森風奶油黃
    fill(isTF ? (hover ? "#FFE08A" : "#F7C948") : (hover ? "#FFF1CF" : "#FFFFFF"));
    stroke(isTF ? "#D9A62E" : accent);
    strokeWeight(hover ? 5 : 3);
    rect(r.x, r.y, r.w, r.h, 26);
    noStroke();
    fill("#5B4636");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    if (isTF) {
      textSize(34);
      text((i === 0 ? "○ " : "✕ ") + g.q.opts[i], r.x + r.w / 2, r.y + r.h / 2 + 1);
    } else {
      drawFittedOptionText(g.q.opts[i], r, "#5B4636");
    }
    pop();
  }
  drawHintButton(venueHintGuide(sports[g.i]), g.hint);
  pop();
}

// 柔道人物大小一致：推倒別人／被推倒精靈已直接放大烘進圖裡，
// 每格人物高 224、腳底 248，跟走路圖完全相同；判定動畫跟走路一樣
// 用同一個高度 218 畫，不再另外換算，人物不會變矮變小。
function drawJudoAnimFrame(img, charIdx, kind, cx, bottomY, frame, mirror) {
  return drawWalkFrame(img, cx, bottomY, 218, frame, mirror);
}

// 柔道判定動畫（約 1.9 秒）：摔人者先衝到對手旁，再播自己角色「過肩摔」4格，
// 被摔者播自己角色「被過肩摔」4格，飛出、空中翻轉、落地躺平冒星星。
// 答對玩家摔電腦、答錯電腦摔玩家。任一張圖沒載入時，該角色改用走路圖
// 旋轉飛出落地保底，絕對不會沒動作。精靈圖一律朝右畫，往左摔時鏡像。
function drawJudoThrowAnim(prog) {
  let throwerIdx = g.ok ? selectedChar : opponentCharIdx();
  let victimIdx = g.ok ? opponentCharIdx() : selectedChar;
  let throwImg = throwerIdx >= 0 ? judoImgs[throwerIdx].throw : null;
  let thrownImg = victimIdx >= 0 ? judoImgs[victimIdx].thrown : null;
  let from = g.judoAnimFrom || {
    playerX: g.playerX, playerY: g.playerY, oppX: g.oppX, oppY: g.oppY
  };
  let throwerStart = g.ok
    ? { x: from.playerX, y: from.playerY }
    : { x: from.oppX, y: from.oppY };
  let victimStart = g.ok
    ? { x: from.oppX, y: from.oppY }
    : { x: from.playerX, y: from.playerY };
  // 摔的方向：往被摔者所在的那一邊摔出去
  let dir = victimStart.x >= throwerStart.x ? 1 : -1;
  let baseY = constrain(victimStart.y, 500, 620);
  let frame = min(3, floor(prog * 4)); // 四格各停留約 475ms
  let smooth = t => { t = constrain(t, 0, 1); return t * t * (3 - 2 * t); };

  // 摔人者：先衝到被摔者旁邊（抓手臂位置），摔出後往前跨一步站穩
  let contactX = constrain(victimStart.x - dir * 96, 170, 1110);
  let dashP = smooth(prog / 0.24);
  let throwerX = lerp(throwerStart.x, contactX, dashP) +
    dir * 58 * smooth((prog - 0.38) / 0.62);
  let throwerY = lerp(throwerStart.y, baseY, dashP);
  throwerX = constrain(throwerX, 150, 1130);

  // 被摔者：前段被抓住，之後被扛起飛出、空中翻轉、落地躺平
  let flyP = smooth((prog - 0.30) / 0.60);
  let victimX = constrain(victimStart.x + dir * 250 * flyP, 170, 1110);
  let victimY = baseY - sin(flyP * PI) * 128;

  // 摔出瞬間的速度線，讓動作更明顯（不是圈圈、不是黑影）
  if (prog > 0.30 && prog < 0.72) {
    push();
    stroke(255, 255, 255, 190);
    strokeWeight(6);
    strokeCap(ROUND);
    for (let i = 0; i < 3; i++) {
      let ly = victimY - 150 + i * 42;
      line(victimX - dir * 118, ly, victimX - dir * 58, ly - 12);
    }
    pop();
  }
  // 落地奶油色塵土小雲
  if (prog > 0.86) {
    push();
    noStroke();
    fill(255, 248, 231, 190);
    ellipse(victimX - 58, baseY + 4, 92, 26);
    ellipse(victimX + 58, baseY + 4, 92, 26);
    ellipse(victimX, baseY + 10, 120, 28);
    pop();
  }

  // 先畫摔人者，再畫被摔者飛過上方
  if (!drawJudoAnimFrame(throwImg, throwerIdx, "throw", throwerX, throwerY, frame, dir < 0)) {
    drawDuelist(throwerIdx, dir > 0 ? "right" : "left", throwerX, throwerY, 218,
      { frame: frame, rot: dir * 0.22 * sin(min(prog * 1.6, 1) * PI) });
  }
  if (!drawJudoAnimFrame(thrownImg, victimIdx, "thrown", victimX, victimY, frame, dir < 0)) {
    // 保底：走路圖旋轉飛出、落地躺平，圖缺失也一定有被摔動作
    drawDuelist(victimIdx, dir > 0 ? "left" : "right", victimX, victimY, 218,
      { frame: frame, rot: dir * flyP * 1.45, stars: prog > 0.80 });
  } else if (prog > 0.80) {
    drawStars(victimX, victimY - 196);
  }

  // 名字標籤跟著人物走
  let playerPos = g.ok
    ? { x: throwerX, y: throwerY }
    : { x: victimX, y: victimY };
  let oppPos = g.ok
    ? { x: victimX, y: victimY }
    : { x: throwerX, y: throwerY };
  if (playerName) drawNamePill(playerName, playerPos.x, playerPos.y - 248, 24);
  drawNamePill(opponentName(), oppPos.x, oppPos.y - 248, 24);
  return true;
}

function drawJudo() {
  if (judoVenueImg) {
    drawVenueImage(judoVenueImg);
  } else {
    fillVisible("#fdf0d5");
  }

  let prog = g.phase === "anim" ? animProg() : 0;
  // 電腦選手站在對面等（輕輕上下浮動），玩家在榻榻米上自由走動
  let oppBob = g.phase === "ready" ? sin(frameCountLogic * 0.06) * 4 : 0;
  let jpx = g.playerX, jpy = g.playerY;
  let jox = g.oppX, joy = g.oppY + oppBob;
  let jprot = 0, jorot = 0;
  let toward = jox >= jpx ? 1 : -1;
  if (g.phase === "anim") {
    let lunge = sin(min(prog * 1.5, 1) * PI * 0.5);
    if (g.ok) { jpx += toward * lunge * 130; jorot = -toward * max(0, prog - 0.35) * 1.7; }
    else { jox -= toward * lunge * 130; jprot = toward * max(0, prog - 0.35) * 1.7; }
  }
  // 判定時播過肩摔動畫：答對玩家摔電腦、答錯電腦摔玩家，四格飛起翻轉躺地冒星星
  if (!(g.phase === "anim" && drawJudoThrowAnim(prog))) {
    // 出題與判定時雙方面向對方
    let playerFace = g.phase === "ready" ? g.playerDir : (toward > 0 ? "right" : "left");
    let oppFace = toward > 0 ? "left" : "right";
    drawArenaPlayer(jpx, jpy, 218,
      { dir: playerFace, rot: jprot, stars: g.phase === "anim" && !g.ok && prog > 0.55 });
    drawArenaOpponentHuman(jox, joy, 218,
      { dir: oppFace, frame: g.phase === "ready" ? 1 : undefined,
        rot: jorot, stars: g.phase === "anim" && g.ok && prog > 0.55 });
  }

  drawQuizHud("柔道對決");
  if (g.phase === "ready") drawJudoHint();
  else if (g.phase === "quiz") drawJudoQuizPanel();
  // 裁判對話等過肩摔落地後才跳出，不蓋住摔倒動畫
  else if (g.phase === "anim" && prog > 0.72) drawAnimMsg();
}

function drawFenceScoreBar(x, y, label, score, col) {
  push();
  rectMode(CORNER);
  noStroke();
  fill(255, 248, 231, 235);
  rect(x - 8, y - 34, 336, 74, 18);
  fill("#5b4636");
  textAlign(LEFT, CENTER);
  textStyle(BOLD);
  textSize(20);
  text(label + " " + max(0, score) + " / 100 分", x, y - 16);
  fill("#e8d5ae");
  rect(x, y, 320, 24, 12);
  fill(col);
  if (score > 0) rect(x, y, (320 * constrain(score, 0, 100)) / 100, 24, 12);
  pop();
}


// 擊劍下層地板：程式畫連續灰色劍道墊，不用背景圖鏡像拼接，
// 所以墊子斜邊線不會在拼接處相接成藍色 V 形尖角、地板線條也不會錯位。
// 墊面固定在邏輯座標 y462~580（人物腳底 568、倒地身體約 y483~577 都在墊子內），
// 橫線與中央虛線隨 scroll 平行平移，前方藍地板接縫同步移動，捲動時連續自然。
function drawFencePisteFloor(scroll) {
  let vx = viewVisible.x, vw = viewVisible.w;
  let vy = viewVisible.y, vh = viewVisible.h;
  let topY = 462, bottomY = 580, centerY = (topY + bottomY) / 2;
  push();
  rectMode(CORNER);
  noStroke();
  // 墊子以下先鋪藍地板（前方地板），填滿可見範圍下緣，全螢幕無邊
  fill("#5B83D6");
  rect(vx, topY, vw, vy + vh - topY);
  // 劍道墊：深藍外框＋灰色墊面，上下白邊線平行延伸到畫面外
  fill("#2F5FB3");
  rect(vx, topY, vw, bottomY - topY + 8);
  fill("#C9CBD2");
  rect(vx, topY + 6, vw, bottomY - topY - 10);
  fill(255, 255, 255, 46);
  rect(vx, topY + 6, vw, (bottomY - topY - 10) / 2);
  fill(90, 96, 112, 34);
  rect(vx, centerY, vw, bottomY - centerY - 4);
  // 墊面細紋：水平線，不隨捲動跳動
  stroke(120, 126, 140, 70); strokeWeight(2);
  for (let y = topY + 26; y < bottomY - 8; y += 22) line(vx, y, vx + vw, y);
  // 橫線（就位線／警戒線）：全部同方向平行斜線，隨 scroll 水平無縫平移，
  // 只畫在墊面範圍內，永遠不會鏡像相接成 V 形
  let spacing = 300;
  let phase = ((scroll % spacing) + spacing) % spacing;
  strokeCap(SQUARE);
  for (let x = vx - phase - spacing; x < vx + vw + spacing; x += spacing) {
    let worldIdx = Math.round((x + scroll) / spacing);
    let isRed = ((worldIdx % 4) + 4) % 4 === 0;
    stroke(isRed ? "#D64545" : "#F4F6FA");
    strokeWeight(isRed ? 7 : 6);
    line(x + 16, topY + 6, x - 16, bottomY - 4);
  }
  // 中央虛線：水平延伸，虛線段隨 scroll 平移
  stroke(255, 255, 255, 190); strokeWeight(5);
  let dash = 34, gap = 22, dashPhase = ((scroll % (dash + gap)) + dash + gap) % (dash + gap);
  for (let x = vx - dashPhase - dash; x < vx + vw + dash; x += dash + gap) {
    line(x, centerY, x + dash, centerY);
  }
  // 上下白邊線最後畫，壓住橫線端點，邊界乾淨連續
  noStroke(); fill("#F4F6FA");
  rect(vx, topY + 3, vw, 5);
  rect(vx, bottomY - 7, vw, 5);
  // 前方藍地板：地磚接縫隨 scroll 平移，與墊子同速，地板連續不斷裂
  let frontY = bottomY + 8;
  if (vy + vh > frontY) {
    fill("#648BD8");
    rect(vx, frontY, vw, vy + vh - frontY);
    stroke(70, 105, 180, 120); strokeWeight(3);
    let seamSpacing = 240;
    let seamPhase = ((scroll % seamSpacing) + seamSpacing) % seamSpacing;
    for (let x = vx - seamPhase - seamSpacing; x < vx + vw + seamSpacing; x += seamSpacing) {
      line(x + 10, frontY, x - 14, vy + vh);
    }
    let seamY = frontY + (vy + vh - frontY) * 0.55;
    line(vx, seamY, vx + vw, seamY);
  }
  pop();
}

// 擊劍館延伸背景：觀眾席／旗幟／燈光／劍道多層視差捲動，
// 玩家往前走時背景往後流動，看起來像劍道一直延伸、人物真的在前進。
function drawFenceBackground(scroll) {
  let vx = viewVisible.x, vw = viewVisible.w;
  let vy = viewVisible.y, vh = viewVisible.h;
  if (fencingVenueImg) {
    // 上層只取墊子上緣以上的觀眾／旗幟／牆面／後方藍地板，裁掉右邊裁判狗（約右側 18%），
    // 鏡像重複慢捲；下層墊子不再用背景圖拼接，改 drawFencePisteFloor 程式畫連續墊面，
    // 避免墊子斜邊線鏡像相接成藍色 V 形尖角。
    // 效能：上層條帶預先拼好快取（正＋鏡像一組），每幀只貼 1~2 張快取＋少量地板線條。
    let img = fencingVenueImg;
    let cropW = img.width * 0.82;
    let cropH = img.height * 0.648; // 原圖劍道墊子上緣（深藍邊）約在 64.8% 高度
    let pisteTopY = 462; // 與 drawFencePisteFloor 的墊面上緣對齊
    let dh = max(2, pisteTopY - vy);
    let tileW = dh * (cropW / cropH);
    let cacheKey = round(dh) + "x" + round(tileW);
    if (!drawFenceBackground._cache || drawFenceBackground._cache.key !== cacheKey) {
      let strip = createGraphics(max(2, round(tileW * 2)), max(2, round(dh)));
      strip.pixelDensity(1);
      if (strip.drawingContext) { strip.drawingContext.imageSmoothingEnabled = true; strip.drawingContext.imageSmoothingQuality = "high"; }
      strip.image(img, 0, 0, tileW, dh, 0, 0, cropW, cropH);
      strip.push(); strip.translate(tileW * 2, 0); strip.scale(-1, 1);
      strip.image(img, 0, 0, tileW, dh, 0, 0, cropW, cropH);
      strip.pop();
      drawFenceBackground._cache = { key: cacheKey, strip: strip, tileW: tileW, dh: dh };
    }
    let fc = drawFenceBackground._cache;
    let stripW = fc.tileW * 2;
    let off = ((scroll * 0.38) % stripW + stripW) % stripW;
    push(); imageMode(CORNER);
    for (let x = vx - off; x < vx + vw; x += stripW) {
      image(fc.strip, x, vy, stripW, fc.dh);
    }
    pop();
    drawFencePisteFloor(scroll);
    return;
  }
  push();
  noStroke();
  // 場館牆面
  fill("#2E4A7A"); rect(vx, vy, vw, vh);
  fill("#3D639E"); rect(vx, vy, vw, 300);
  // 頂燈（最慢層）
  let lightOff = -((scroll * 0.15) % 260);
  fill(255, 244, 190, 220);
  for (let x = vx + lightOff - 260; x < vx + vw + 260; x += 260) {
    ellipse(x, vy + 58, 150, 26);
    fill(255, 244, 190, 55); ellipse(x, vy + 92, 210, 70);
    fill(255, 244, 190, 220);
  }
  // 觀眾席（慢層）：階梯＋小觀眾頭像重複延伸
  let audOff = -((scroll * 0.28) % 128);
  for (let row = 0; row < 3; row++) {
    fill(row % 2 ? "#27436E" : "#315586");
    rect(vx, 96 + row * 52, vw, 52);
    for (let x = vx + audOff - 128; x < vx + vw + 128; x += 64) {
      let seed = floor((scroll * 0.28 + (x - vx)) / 64) + row * 17;
      let cols = ["#F2C49B", "#E8A87C", "#F6D7B0", "#D99A6C"];
      fill(cols[abs(seed) % cols.length]);
      circle(x + 32, 122 + row * 52, 30);
      fill(["#5B4636", "#2F2A26", "#8A5A33", "#C9A227"][abs(seed * 3) % 4]);
      arc(x + 32, 116 + row * 52, 32, 24, PI, TWO_PI);
      fill(["#E4572E", "#4A90D9", "#F7C948", "#7ECB8F", "#B4A1D5"][abs(seed * 7) % 5]);
      rect(x + 16, 136 + row * 52, 32, 18, 8);
    }
  }
  // 旗幟與圍欄（中層）
  let banOff = -((scroll * 0.5) % 360);
  for (let x = vx + banOff - 360; x < vx + vw + 360; x += 360) {
    let idx = round((scroll * 0.5 + (x - vx)) / 360);
    fill(idx % 2 ? "#2F6DB3" : "#C93F3F");
    rect(x + 30, 252, 210, 74, 10);
    fill(255, 255, 255, 235);
    textAlign(CENTER, CENTER); textStyle(BOLD); textSize(34);
    text(idx % 2 ? "⚔" : "◎", x + 135, 290);
  }
  fill("#D8DEE8"); rect(vx, 326, vw, 26);
  fill("#AEB9C9"); rect(vx, 348, vw, 10);
  // 劍道（快層）：藍色長條場地，橫線隨捲動流動
  fill("#315FA8");
  quad(vx, 720, vx + vw, 720, vx + vw, 430, vx, 430);
  fill("#3E74C4");
  quad(vx, 620, vx + vw, 620, vx + vw, 430, vx, 430);
  fill("#C94F4F");
  rect(vx, 452, vw, 34);
  rect(vx, 648, vw, 30);
  stroke(255, 255, 255, 235); strokeWeight(5);
  line(vx, 452, vx + vw, 452); line(vx, 486, vx + vw, 486);
  line(vx, 648, vx + vw, 648); line(vx, 678, vx + vw, 678);
  let laneOff = -((scroll * 1.0) % 190);
  stroke(255, 255, 255, 170); strokeWeight(4);
  for (let x = vx + laneOff - 190; x < vx + vw + 190; x += 190) {
    line(x, 430, x - 46, 720);
  }
  // 前景圍欄影（最快層，底部輕輕掠過）
  noStroke(); fill(20, 35, 60, 70);
  let fgOff = -((scroll * 1.35) % 300);
  for (let x = vx + fgOff - 300; x < vx + vw + 300; x += 300) {
    rect(x, 694, 170, 26, 10);
  }
  pop();
}

function drawFenceChar(charIdx, color, frame, x, bottomY, height, mirror, label, opt = {}) {
  let img = charIdx >= 0 && fenceImgs[charIdx] ? fenceImgs[charIdx][color] : null;
  push();
  if (opt.rot) { translate(x, bottomY); rotate(opt.rot); translate(-x, -bottomY); }
  if (opt.hurt) tint(255, 130, 130); // 被刺中紅色受傷閃爍
  let drew = drawWalkFrame(img, x, bottomY, height, frame, mirror, 0); // 精靈每格已重切乾淨，不裁邊，劍完整、隔壁人不露出
  noTint();
  // 只用精靈自帶的那一把劍，不再補畫，避免多出一把劍
  if (!drew) {
    drawDuelist(charIdx, mirror ? "left" : "right", x, bottomY, height,
      { frame: 1, stars: false });
    push();
    let dir = mirror ? -1 : 1;
    noStroke(); fill(color === "red" ? "#D64545" : "#3E74C4");
    rectMode(CENTER);
    rect(x, bottomY - height * 0.52, height * 0.34, height * 0.34, 18);
    stroke("#C7CEDA"); strokeWeight(5); strokeCap(ROUND);
    let hx = x + dir * height * 0.28, hy = bottomY - height * 0.55;
    line(hx, hy, hx + dir * height * (frame === 2 ? 0.62 : 0.42),
      hy - (frame === 2 ? 0 : height * 0.22));
    pop();
  }
  pop();
  if (opt.stars) drawStars(opt.starX !== undefined ? opt.starX : x,
    opt.starY !== undefined ? opt.starY : bottomY - height - 6);
  if (label) drawNamePill(label, x, opt.labelY !== undefined ? opt.labelY : bottomY - height - 28, 24);
}

function drawFence() {
  let prog = g.phase === "anim" ? animProg() : 0;
  let bottomY = FENCE_BOTTOM_Y;
  let height = FENCE_CHAR_H;
  let px = g.playerX, ox = g.oppX;
  let pFrame = 0, oFrame = 0;
  let pRot = 0, oRot = 0;
  let pHurt = false, oHurt = false;
  let pBottomY = bottomY, oBottomY = FENCE_BOTTOM_Y;
  let pHeight = height, oHeight = FENCE_CHAR_H;
  let scroll = g.fenceScroll || 0;

  if (g.phase === "ready") {
    if (g.fenceMove) pFrame = floor(frameCountLogic / 8) % 2;
    else pFrame = floor(frameCountLogic / 28) % 2;
    oFrame = floor(frameCountLogic / 24) % 2;
    ox += sin(frameCountLogic * 0.05) * 4;
  } else if (g.phase === "anim") {
    let from = g.fenceAnimFrom || { playerX: px, oppX: ox, scroll: scroll };
    let smooth = t => { t = constrain(t, 0, 1); return t * t * (3 - 2 * t); };
    // 答對才能前進刺中；答錯被刺後退。被刺者重傷倒地躺一下再爬起。
    let lungeP = smooth(prog / 0.26);                    // 前進刺擊
    let fallP = smooth((prog - 0.28) / 0.24);            // 被刺後仰跌倒
    let riseP = smooth((prog - 0.84) / 0.16);            // 爬起
    let fall = fallP * (1 - riseP);
    let hurtFlash = prog > 0.28 && prog < 0.80 && floor(prog * 18) % 2 === 0;
    if (g.hitSide === "opp") {
      px = from.playerX + 118 * lungeP - 42 * riseP;
      ox = from.oppX + 132 * fallP - 40 * riseP;
      scroll = from.scroll + 190 * lungeP;               // 前進時背景往後延伸捲動
      pFrame = prog < 0.14 ? 1 : 2;
      oFrame = prog < 0.28 ? 0 : 3;
      oRot = fall * 1.42;                                // 藍方往右重傷倒在墊子上
      oHurt = hurtFlash;
      // 倒下身體完整躺在劍道墊子內（墊子約 y483~578）：中心上移、略縮小，不掉到藍地板
      oBottomY = lerp(bottomY, 530, fall);
      oHeight = lerp(height, 110, fall); // 躺平厚度約94px，完整落在墊子 y483~578 內
      ox = constrain(ox, 300, 980);
    } else {
      ox = from.oppX - 118 * lungeP + 42 * riseP;
      px = from.playerX - 132 * fallP + 40 * riseP;
      scroll = from.scroll - 150 * fallP;                // 被刺後退，背景反向捲回
      oFrame = prog < 0.14 ? 1 : 2;
      pFrame = prog < 0.28 ? 0 : 3;
      pRot = -fall * 1.42;                               // 紅方往左重傷倒在墊子上
      pHurt = hurtFlash;
      pBottomY = lerp(bottomY, 530, fall);
      pHeight = lerp(height, 110, fall);
      px = constrain(px, 300, 980);
    }
    px = constrain(px, 180, 760);
    ox = constrain(ox, 560, 1160);
  }

  drawFenceBackground(scroll);

  let pLying = abs(pRot) > 0.7, oLying = abs(oRot) > 0.7;
  drawFenceChar(selectedChar, "red", pFrame, px, pBottomY, pHeight, false,
    playerName || "你",
    { rot: pRot, hurt: pHurt,
      stars: g.phase === "anim" && g.hitSide === "player" && prog > 0.34,
      starX: px - (pLying ? 82 : 0), starY: pLying ? 478 : bottomY - height - 6,
      labelY: pLying ? 452 : undefined });
  drawFenceChar(opponentCharIdx(), "blue", oFrame, ox, oBottomY, oHeight, true,
    opponentName(),
    { rot: oRot, hurt: oHurt,
      stars: g.phase === "anim" && g.hitSide === "opp" && prog > 0.34,
      starX: ox + (oLying ? 82 : 0), starY: oLying ? 478 : bottomY - height - 6,
      labelY: oLying ? 452 : undefined });

  // 被刺中「好痛！」＋得分提示，停留看得清楚
  if (g.phase === "anim" && prog > 0.28 && prog < 0.92) {
    push();
    textAlign(CENTER, CENTER); textStyle(BOLD);
    let victimX = g.hitSide === "opp" ? ox + 120 : px - 120;
    fill(255, 248, 231, 245); stroke(255, 255, 255); strokeWeight(4);
    rectMode(CENTER);
    rect(victimX, bottomY - 168, 150, 54, 27);
    noStroke(); fill("#C93F1D"); textSize(30);
    text("好痛！", victimX, bottomY - 167);
    textSize(42);
    fill(g.hitSide === "opp" ? "#2E9E5B" : "#E4572E");
    stroke(255, 248, 231); strokeWeight(6);
    let hx = g.hitSide === "opp" ? ox - 40 : px + 40;
    text(g.hitSide === "opp" ? "前進刺中！你 +20 分" : "被刺後退！電腦 +20 分", hx, 318 - (prog - 0.28) * 44);
    pop();
  }

  drawFenceScoreBar(safeLeft(42), safeTop(104), "紅方・你", g.playerScore, "#D64545");
  drawFenceScoreBar(safeRight(378), safeTop(104), "藍方・" + opponentName(), g.oppScore, "#3E74C4");
  panel(520, safeTop(16), 240, 50, "#FFF5DF");
  txt("第 " + min(g.round, 5) + " / 5 題", 640, safeTop(16) + 25, 23);

  if (g.phase === "ready") {
    push();
    rectMode(CENTER); noStroke();
    fill(255, 248, 231, 242); stroke(255, 255, 255); strokeWeight(4);
    rect(640, safeBottom(48), 700, 58, 29);
    noStroke(); fill("#8B5CC7");
    textAlign(CENTER, CENTER); textStyle(BOLD); textSize(26);
    text(controlText("左右鍵前進後退，走近電腦選手就出題"), 640, safeBottom(48) + 1);
    pop();
  } else if (g.phase === "quiz") {
    drawQuizPanel("#8B5CC7");
  } else if (g.phase === "anim" && prog > 0.60) {
    drawRefereeDialog(g.msg, g.hitSide === "opp");
  }
}

// ==============================
// 獎牌結算畫面（版面重排：文字、名字、角色、卡片、獎牌互不重疊）
// ==============================

const RESULT_PANEL = { x: 240, y: 64, w: 800, h: 592 };
const RESULT_LAYOUT = {
  titleY: 118,
  congratsY: 186,
  heroX: 470,
  heroBottomY: 424,
  heroH: 184,
  nameY: 466,
  card: { x: 688, y: 222, w: 232, h: 184 },
  medalX: 922,
  medalY: 404,
  detailX: 804,
  detailY: 466,
  collectionY: 512,
  buttonY: 548,
  buttonH: 58
};

function resultButtonRects(win) {
  if (win) return [{ x: 530, y: RESULT_LAYOUT.buttonY, w: 220, h: RESULT_LAYOUT.buttonH, action: "map" }];
  return [
    { x: 405, y: RESULT_LAYOUT.buttonY, w: 220, h: RESULT_LAYOUT.buttonH, action: "map" },
    { x: 655, y: RESULT_LAYOUT.buttonY, w: 220, h: RESULT_LAYOUT.buttonH, action: "retry" }
  ];
}

function drawResult() {
  let s = sports[result.venueIdx !== undefined ? result.venueIdx : g.i];
  let win = result.win;
  let L = RESULT_LAYOUT;
  drawCuteBackdrop();
  // 成功紙屑只在面板外飄落，不壓文字；面板內慶祝星星放在角色兩側，不在頭上。
  if (win) {
    let confettiCols = ["#F28BA8", "#F7C948", "#7ECB8F", "#6FA8D8", "#B4A1D5"];
    push();
    noStroke();
    for (let i = 0; i < 46; i++) {
      let cx = (i * 173 + 60) % W;
      let cy = ((i * 97 + frameCountLogic * (1.6 + (i % 4) * 0.45)) % (H + 40)) - 20;
      fill(confettiCols[i % confettiCols.length]);
      push();
      translate(cx, cy);
      rotate(i * 0.7 + frameCountLogic * 0.03);
      rect(-7, -4, 14, 8, 3);
      pop();
    }
    pop();
  }
  drawCutePanel(RESULT_PANEL, win ? "#E8B84B" : "#C9B18C");
  drawWoodTitle(640, L.titleY, 430, 68, win ? "挑戰成功！" : "再試一次！", 42);
  txt(
    win ? "恭喜完成" + s.name + "！" : "再試一次，你可以的！",
    640, L.congratsY, 30, "#7A5A3A"
  );

  // 玩家角色：名字標籤移到腳下，不再與恭喜文字或頭部重疊。
  let jump = win ? abs(sin(frameCountLogic * 0.11)) * 28
                 : sin(frameCountLogic * 0.06) * 5;
  push();
  noStroke();
  fill(selectedChar >= 0 ? CHARACTERS[selectedChar].shadow : "#F6C6DA");
  ellipse(L.heroX, L.heroBottomY + 8, 168, 30);
  pop();
  let heroFrame = win ? floor(frameCountLogic / 9) % 4 : 1;
  if (!drawWalkFrame(selectedChar >= 0 ? walkImgs[selectedChar].front : null,
        L.heroX, L.heroBottomY - jump, L.heroH, heroFrame, false)) {
    person(L.heroX, L.heroBottomY - 8 - jump, "front",
      selectedChar >= 0 ? CHARACTERS[selectedChar].shirt : "#9BBDDD", 1.5, 0, false);
  }
  if (playerName) drawNamePill(playerName, L.heroX, L.nameY, 22);
  if (win) {
    // 慶祝星星在角色左右兩側，贏了頭上沒有暈暈星星。
    push();
    fill("#F2B705");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(30);
    let bob = sin(frameCountLogic * 0.14) * 5;
    text("★", 352, 258 + bob);
    text("★", 588, 258 - bob);
    textSize(24);
    text("★", 360, 382 - bob);
    text("★", 580, 382 + bob);
    pop();
  } else {
    // 失敗才有暈暈星星，且位置在恭喜文字下方、角色頭上方，不壓字。
    drawStars(L.heroX, 224, 3, 34);
  }

  // 知識卡：獨立一區；獎牌在卡片右下角外側，不壓卡片文字或下方成績。
  let c = L.card;
  push();
  rectMode(CORNER);
  noStroke();
  fill(120, 90, 55, 50);
  rect(c.x, c.y + 7, c.w, c.h, 26);
  fill(win ? "#FFFFFF" : "#EFE6D2");
  stroke(win ? "#E8B84B" : "#C9B18C");
  strokeWeight(4);
  rect(c.x, c.y, c.w, c.h, 26);
  noStroke();
  fill(s.c);
  rect(c.x, c.y, c.w, 46, 26);
  rect(c.x, c.y + 24, c.w, 22);
  pop();
  txt(s.short + "知識卡", c.x + c.w / 2, c.y + 24, 23, "#FFFFFF");
  txt(win ? "★" : "？", c.x + c.w / 2, c.y + 102, 52, win ? "#F2B705" : "#B7A27E");
  txt(win ? "收藏完成" : "尚未解鎖", c.x + c.w / 2, c.y + 152, 20, "#9A7B55");
  drawMedalIcon(L.medalX, L.medalY - 12, win, 0.82);

  let correct = result.correct !== undefined ? result.correct : g.correct;
  let detailText = s.id === "fence"
    ? "你 " + (result.playerScore || 0) + " 分・電腦 " + (result.oppScore || 0) + " 分"
    : "答對 " + correct + " / 5 題";
  txt(detailText, L.detailX, L.detailY, 24, "#735748");
  txt(
    result.cardUnlocked
      ? "新收藏知識卡：" + s.card.title
      : win
        ? "已收藏 " + s.card.title
        : "完成挑戰即可解鎖收藏卡",
    640, L.collectionY, 21, "#9A713B"
  );

  for (let b of resultButtonRects(win)) {
    button(b.x, b.y, b.w, b.h, b.action === "map" ? "返回地圖" : "再次挑戰",
      b.action === "retry" ? "#B5D4BC" : "#F5D480");
  }
}

// ==============================
// 通用繪圖與互動判定
// ==============================

function txt(s, x, y, n = 22, c = "#735748") {
  // 文字永遠以 (x, y) 為中心；呼叫端傳框的中心座標，字就對齊自己的框。
  push();
  noStroke();
  fill(c);
  textSize(n);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text(s, x, y + 1);
  pop();
}

function panel(x, y, w, h, c = "#FFF5DF") {
  // 明確 CORNER 模式：不繼承前面函式留下的 rectMode，避免框畫偏、字對不齊框。
  push();
  rectMode(CORNER);
  noStroke();
  fill("#C8B397");
  rect(x, y + 4, w, h, 24);
  fill(c);
  rect(x, y, w, h, 24);
  pop();
}

function button(x, y, w, h, s, c = "#F5D480") {
  panel(x, y, w, h, inside(x, y, w, h) ? "#FFE9A8" : c);
  txt(s, x + w / 2, y + h / 2, 22);
}

function drawButton(x, y, w, h, label, col, txtCol) {
  let hover = inside(x, y, w, h);
  push();
  rectMode(CORNER);
  noStroke();
  fill(0, 0, 0, 60);
  rect(x, y + 4, w, h, h / 2);
  fill(hover ? lerpColor(color(col), color(255), 0.18) : color(col));
  rect(x, y, w, h, h / 2);
  fill(txtCol || "#ffffff");
  textAlign(CENTER, CENTER);
  textSize(min(24, h * 0.48));
  textStyle(BOLD);
  text(label, x + w / 2, y + h / 2 + 1);
  pop();
  return hover;
}

function inside(x, y, w, h) {
  return mx() >= x && mx() <= x + w && my() >= y && my() <= y + h;
}

function openHubMenu(nextScene) {
  if (!nextScene) return false;
  if (scene === "map") prevScene = "map";
  scene = nextScene;
  volumeOpen = false;
  backpackOpen = false;
  dialogue = null;
  pendingVenueIdx = -1;
  focusVenueIdx = -1;
  resetCameraInstant();
  return true;
}

function closeBackpackToMap() {
  backpackOpen = false;
  volumeOpen = false;
  if (scene !== "map") scene = prevScene || "map";
}

function backpackSceneAtPointer() {
  if (!backpackOpen) return null;
  for (let b of BACKPACK_MENU_BUTTONS) {
    if (inside(b.x, b.y, b.w, b.h)) return b.scene;
  }
  return null;
}

function clickTopBarOrBackpack() {
  if (backpackOpen) {
    if (inside(BACKPACK_CLOSE.x, BACKPACK_CLOSE.y, BACKPACK_CLOSE.w, BACKPACK_CLOSE.h)) {
      closeBackpackToMap();
      return true;
    }
    return false;
  }

  let setR = settingsButtonRect(), bagR = backpackButtonRect();
  if (inside(setR.x, setR.y, setR.w, setR.h)) {
    volumeOpen = !volumeOpen;
    openSettingsPage("");
    if (volumeOpen) backpackOpen = false;
    return true;
  }
  if (inside(bagR.x, bagR.y, bagR.w, bagR.h)) {
    backpackOpen = true;
    volumeOpen = false;
    return true;
  }

  if (volumeOpen) {
    let sp = settingsPanelRect();
    if (settingsPage === "") {
      for (let b of settingsMenuRects()) {
        if (inside(b.x, b.y, b.w, b.h)) { openSettingsPage(b.page); return true; }
      }
    } else {
      let back = settingsBackRect();
      if (inside(back.x, back.y, back.w, back.h)) { openSettingsPage(""); return true; }
      if (settingsPage === "volume") {
        let mr = volumeMuteRect();
        if (inside(mr.x, mr.y, mr.w, mr.h)) { toggleMusic(); return true; }
        let sl = volumeSliderRect();
        if (mx() >= sl.x - 14 && mx() <= sl.x + sl.w + 14 && my() >= sl.y - 24 && my() <= sl.y + 34) {
          setVolumeFromPointer();
          return true;
        }
      } else if (settingsPage === "control") {
        for (let b of controlModeRects()) {
          if (inside(b.x, b.y, b.w, b.h)) { setControlMode(b.mode); return true; }
        }
      } else if (settingsPage === "record") {
        for (let b of settingsActionRects()) {
          if (inside(b.x, b.y, b.w, b.h)) { handleSettingsAction(b.action); return true; }
        }
      }
    }
    if (inside(sp.x, sp.y, sp.w, sp.h)) return true; // 點設定面板內不穿透到地圖
  }

  return false;
}

// ==============================
// 滑鼠點擊操作
// ==============================

function mousePressed() {
  if (syncPortraitReminder()) return false; // 直拿提醒時點擊不穿透到遊戲
  unlockMusic();
  if (controlGuideOpen && scene === "map") {
    let btn = controlGuideRects().btn;
    if (inside(btn.x, btn.y, btn.w, btn.h)) {
      controlGuideOpen = false;
      controlGuideShown = true;
    }
    return false; // 說明框開著時點其他地方不穿透，按「我了解了」才開始
  }
  if (joystickHit()) {
    joy.active = true;
    updateJoystickFromPointer();
    return false;
  }
  let musicR = musicButtonRect();
  if (inside(musicR.x, musicR.y, musicR.w, musicR.h)) {
    toggleMusic();
    return false;
  }
  let fsR = fullscreenButtonRect();
  if (inside(fsR.x, fsR.y, fsR.w, fsR.h)) {
    toggleGameFullscreen();
    return false;
  }
  requestFullscreenOnFirstClick();
  if (scene === "save-prompt") {
    for (let b of savePromptButtonRects()) {
      if (inside(b.x, b.y, b.w, b.h)) {
        if (b.action === "continue") restoreSaveData(pendingSave);
        else restartGameFromSave();
        break;
      }
    }
    return false;
  }
  if (scene === "character-select") {
    if (inside(NAME_BOX.x, NAME_BOX.y, NAME_BOX.w, NAME_BOX.h)) {
      if (nameInput) nameInput.elt.focus();
      return true; // 允許瀏覽器預設行為，游標進輸入框可打字
    }
    for (let i = 0; i < CHARACTERS.length; i++) {
      let r = charCardRect(i);
      if (inside(r.x, r.y, r.w, r.h)) { chooseCharacter(i); break; }
    }
    return false;
  }

  if (scene === "intro" || scene === "start") {
    if (
      openingStartVisible() &&
      inside(
        OPENING_START_BUTTON.x,
        OPENING_START_BUTTON.y,
        OPENING_START_BUTTON.w,
        OPENING_START_BUTTON.h
      )
    ) {
        requestGameFullscreen();
      if (openingVideo && openingVideo.elt) {
        openingVideo.elt.pause();
      }
      scene = "fade";
      fadeAt = gameMillis();
    }
    return false;
  }

  if (
    scene === "collection" ||
    scene === "sports-guide" ||
    scene === "medals" ||
    scene === "olympic-facts"
  ) {
    if (backpackOpen) {
      if (clickTopBarOrBackpack()) return false;
      if (openHubMenu(backpackSceneAtPointer())) return false;
      if (!inside(BACKPACK_PANEL.x, BACKPACK_PANEL.y, BACKPACK_PANEL.w, BACKPACK_PANEL.h)) {
        closeBackpackToMap();
      }
      return false;
    }
    if (inside(BACKPACK_PAGE_CLOSE.x, BACKPACK_PAGE_CLOSE.y, BACKPACK_PAGE_CLOSE.w, BACKPACK_PAGE_CLOSE.h)) {
      scene = prevScene || "map";
      return false;
    }
    if (inside(BACKPACK_PAGE_BACK.x, BACKPACK_PAGE_BACK.y, BACKPACK_PAGE_BACK.w, BACKPACK_PAGE_BACK.h)) {
      backpackOpen = true;
      volumeOpen = false;
      return false;
    }
    if (clickTopBarOrBackpack()) return false;
    return false;
  }

  if (scene === "map") {
    if (clickTopBarOrBackpack()) return false;
    if (openHubMenu(backpackSceneAtPointer())) return false;

    if (backpackOpen) {
      if (!inside(BACKPACK_PANEL.x, BACKPACK_PANEL.y, BACKPACK_PANEL.w, BACKPACK_PANEL.h)) {
        backpackOpen = false;
      }
      return false;
    }

    if (olympicDialogue) {
      if (olympicDialogue.unlocked && isLastOlympicSegment() && olympicDialogue.full) {
        if (inside(742, 604, 132, 50)) {
          olympicDialogue = null;
          olympicIgnored = true;
          olympicHallVisited = true;
          resetCameraInstant();
          scene = "olympic-hall";
          startDiveChallenge(); // 每次進奧運館重新抽題
          saveGame(); // 進奧運館先存檔；跳水過關才算全部集齊，下次重新整理一定重開
          return false;
        }
        if (inside(890, 604, 132, 50)) {
          closeOlympicDialogue();
          return false;
        }
      } else {
        advanceOlympicDialogue();
      }
      return false;
    }

    if (dialogue) {
      if (isLastDialogueSegment() && dialogue.full) {
        if (inside(742, 604, 132, 50)) {
          let idx = dialogue.venueIdx;
          ignored = idx;
          dialogue = null;
          enter(idx);
          return false;
        }
        if (inside(890, 604, 132, 50)) {
          closeDialogueNo();
          return false;
        }
      } else {
        advanceDialogue();
      }
      return false;
    }

    if (pendingVenueIdx >= 0 || camPhase === "zoomIn") {
      return false;
    }

    // 不能用滑鼠點擊場館／引導員／守護獅進館：點到建築或引導員本人什麼都不發生，
    // 必須人物走到引導員或守護獅旁邊，靠近時才跳對話問要不要進入。
    if (isVenueOrGuideClick(wmx(), wmy())) {
      return false;
    }

    // 點地圖地面走路保留；點引導員／守護獅附近的地面，路徑走到他前方停下，
    // 靠近後才由 checkProximity 觸發對話，點擊當下不觸發。
    let walkTarget = guideFrontWalkTarget(wmx(), wmy()) ||
      nearestWalkablePoint(wmx(), wmy());
    walkGuideTarget = walkTarget.guideIdx === undefined ? -2 : walkTarget.guideIdx;
    hero.path = findWalkPath(hero.x, hero.y, walkTarget.x, walkTarget.y);
    hero.tx = walkTarget.x;
    hero.ty = walkTarget.y;
    return false;
  }

  if (scene === "olympic-hall") {
    updateDiveView();
    diveCoordsActive = true;
    handleDiveClick();
    diveCoordsActive = false;
    return false;
  }

  if (scene === "game") {
    let backR = gameBackRect();
    if (inside(backR.x, backR.y, backR.w, backR.h)) {
      backFromGameToMap();
      return false;
    }

    if (g.phase === "ready" && g.hint && g.hint.open) { closeCoachHint(g.hint); return false; }
    if (g.phase === "ready" && coachClickHit(sports[g.i].id)) {
      return false; // 點裁判什麼都不發生：只能自己走去找裁判，不能按了就自己走過去
    }
    // 每館保底：點場館地面角色會自由走過去（點畫面本身不會直接出題；
    // 桌球出題按鈕在下方先判斷，避免點按鈕變成走路）
    if (g.phase === "ready" && sports[g.i].id !== "swim" && !(sports[g.i].id === "tt" && inside(readyButtonRect().x, readyButtonRect().y - 10, readyButtonRect().w, readyButtonRect().h + 20))) {
      // 游泳只能左右鍵划水固定水道，點地面不移動；擊劍點地面只沿劍道左右走
      g.roamTarget = {
        x: constrain(mx(), 92, 1188),
        y: sports[g.i].id === "fence" ? FENCE_BOTTOM_Y : constrain(my(), 398, 664)
      };
      if (g.hint) g.hint.seek = false;
      releaseNameInputFocus();
      return false;
    }

    let readyR = readyButtonRect();
    if (g.phase === "ready" && !isJudoGame() && sports[g.i].id !== "fence" && sports[g.i].id !== "bad" && sports[g.i].id !== "swim" &&
        inside(readyR.x, readyR.y - 10, readyR.w, readyR.h + 20)) {
      attackQuiz();
      return false;
    }

    if (g.phase === "quiz") {
      if (g.hint && g.hint.open) { closeCoachHint(g.hint); return false; } // 裁判提示跳出來時點一下關閉
      // 點「去找裁判」回場館自己走去找；游泳點「裁判提示」裁判直接跳出來
      if (handleHintClick(g.hint, true)) return false;
      // 柔道題目打字中點一下，直接顯示完整題目
      if (isJudoGame() && !judoTypingDone()) {
        g.quizTypedFull = true;
        return false;
      }
      for (let i = 0; i < g.q.opts.length; i++) {
        let r = quizOptionRect(i);
        if (inside(r.x, r.y, r.w, r.h)) {
          answerQuiz(i);
          return false;
        }
      }
    }
  } else if (scene === "result") {
    for (let b of resultButtonRects(result.win)) {
      if (inside(b.x, b.y, b.w, b.h)) {
        if (b.action === "map") backFromGameToMap();
        else enter(g.i);
        break;
      }
    }
  }
  return false;
}

function mouseDragged() {
  if (syncPortraitReminder()) { resetJoystickInput(); return false; }
  if (joy.active) { updateJoystickFromPointer(); return false; }
  if (!volumeOpen) return;

  let sl = volumeSliderRect();
  let onMainSlider = settingsPage === "volume" && scene !== "intro" && scene !== "start" && mx() >= sl.x - 14 && mx() <= sl.x + sl.w + 14 && my() >= sl.y - 24 && my() <= sl.y + 34;

  if (onMainSlider) {
    setVolumeFromPointer();
  }
  return false;
}
function mouseReleased() {
  resetJoystickInput();
}
// 手機觸控：點畫面跟滑鼠點擊同一套（點地面移動、點選項／按鈕／對話推進），
// 搖桿拖動不捲動畫面；命名輸入框保留瀏覽器預設行為可打字。
function touchStarted() {
  if (syncPortraitReminder()) return false;
  if (scene === "character-select" && nameInput && document.activeElement === nameInput.elt) return true;
  let r = mousePressed();
  return r === true ? true : false;
}
function touchMoved() {
  if (syncPortraitReminder()) { resetJoystickInput(); return false; }
  if (joy.active) { updateJoystickFromPointer(); return false; }
  mouseDragged();
  return false;
}
function touchEnded() {
  resetJoystickInput();
  return false;
}

// ==============================
// 鍵盤控制
// ==============================

function keyPressed(e) {
  if (syncPortraitReminder()) return false; // 直拿提醒時按鍵不操作遊戲
  unlockMusic();
  if (scene === "character-select") {
    let typing = nameInput && document.activeElement === nameInput.elt;
    if (typing && !(e && e.key === "Enter")) return true;
    if (e && e.key === "Enter" && !e.isComposing) {
      nameError = (nameInput && nameInput.value().trim())
        ? "名字好了，點選一個角色吧！"
        : "先為你的角色命名喔！";
      nameErrorAt = gameMillis();
    }
    return true;
  }
  let k = e?.key || key;

  if (k.length === 1) {
    k = k.toLowerCase();
  }

  if (held.has(k)) {
    return false;
  }

  held.add(k);

  if (k === "m") {
    toggleMusic();
    return false;
  }

  if (k === "f") {
    toggleGameFullscreen();
    return false;
  }

  // 引導員／守護獅講話：點一下、空白鍵或鍵盤右鍵都可以繼續。
  // advanceDialogue／advanceOlympicDialogue 在是／否選擇段不會推進或誤觸選擇，
  // 右鍵到最後一段只停在是／否，仍要點是／否。長按重複事件不連續推進，
  // 推進後清掉 held，對話關閉時人物不會因為還按著右鍵就自己往右走。
  if (scene === "map" && (dialogue || olympicDialogue) && (k === " " || k === "ArrowRight")) {
    if (!(e && e.repeat)) {
      if (olympicDialogue) advanceOlympicDialogue();
      else advanceDialogue();
    }
    held.delete(k);
    return false;
  }

  if (scene === "olympic-hall" && dive) {
    if (dive.hint && dive.hint.open && (k === " " || k === "ArrowRight" || k === "Enter")) {
      closeCoachHint(dive.hint); held.delete(k); return false;
    }
    if (dive.phase === "ready" && k === " ") { diveBeginQuiz(); return false; }
    if (dive.phase === "run") {
      if (k === "ArrowLeft" || k === "a") { diveRunStep("left"); return false; }
      if (k === "ArrowRight" || k === "d") { diveRunStep("right"); return false; }
      if (k === " ") { diveJump(); return false; }
    }
    if (dive.phase === "air" && k === " ") { divePressSplash(); return false; }
    if (dive.phase === "final" && k === " ") { startDiveChallenge(); return false; }
  }

  if (scene === "game" && g && g.hint && g.hint.open &&
      (k === " " || k === "ArrowRight" || k === "Enter")) {
    closeCoachHint(g.hint);
    held.delete(k);
    return false;
  }

  if (scene === "game" && g && sports[g.i].id === "swim" &&
      (k === "ArrowLeft" || k === "ArrowRight" || k === "a" || k === "d")) {
    swimStroke((k === "ArrowLeft" || k === "a") ? "left" : "right");
    return false;
  }

  if (scene === "game" && k === " ") {
    if (isJudoGame()) {
      // 柔道館靠走近對手出題，空白鍵不出題；打字中按空白鍵顯示完整題目
      if (g.phase === "quiz" && !judoTypingDone()) g.quizTypedFull = true;
    } else if (sports[g.i].id === "fence" || sports[g.i].id === "bad" || sports[g.i].id === "swim") {
      // 擊劍走近出題、羽球跑進圈接到才出題、游泳游到浮標才出題，空白鍵都不出題
    } else {
      attackQuiz();
    }
    return false;
  }

  if ((scene === "intro" || scene === "start") && k === "Enter") {
    requestGameFullscreen();
    if (openingVideo && openingVideo.elt) {
      openingVideo.elt.pause();
    }
    scene = "fade";
    fadeAt = gameMillis();
  }

  if (k === "Escape") {
    if (backpackOpen) {
      closeBackpackToMap();
    } else if (volumeOpen && settingsConfirm) {
      settingsConfirm = "";
    } else if (volumeOpen && settingsPage !== "") {
      openSettingsPage("");
    } else if (volumeOpen) {
      volumeOpen = false;
    } else if (scene === "olympic-hall") {
      scene = "map";
      resetCameraInstant();
    } else if (
      scene === "collection" ||
      scene === "sports-guide" ||
      scene === "medals" ||
      scene === "olympic-facts"
    ) {
      scene = prevScene || "map";
    }
  }

  if (k === " " || k.startsWith("Arrow")) {
    return false;
  }
}

function keyReleased(e) {
  let k = e?.key || key;

  if (k.length === 1) {
    k = k.toLowerCase();
  }

  held.delete(k);

  if (k === " " || k.startsWith("Arrow")) {
    return false;
  }
}