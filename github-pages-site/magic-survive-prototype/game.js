const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const statsEl = document.querySelector("#stats");
const skillsEl = document.querySelector("#skills");
const followersEl = document.querySelector("#followers");
const itemsEl = document.querySelector("#items");
const levelPanel = document.querySelector("#levelPanel");
const choicesEl = document.querySelector("#choices");
const startPanel = document.querySelector("#startPanel");
const startBtn = document.querySelector("#startBtn");
const startActions = document.querySelector("#startActions");
const classPanel = document.querySelector("#classPanel");
const guidePanel = document.querySelector("#guidePanel");
const guideContent = document.querySelector("#guideContent");
const closeGuide = document.querySelector("#closeGuide");
const settingsPanel = document.querySelector("#settingsPanel");
const settingsContent = document.querySelector("#settingsContent");
const settingsTitle = document.querySelector("#settingsTitle");
const closeSettings = document.querySelector("#closeSettings");
const languageSelect = document.querySelector("#languageSelect");
const languageLabel = document.querySelector("#languageLabel");
const levelPanelTitle = document.querySelector("#levelPanelTitle");
const levelPanelClass = document.querySelector("#levelPanelClass");
const guideTitle = document.querySelector("#guideTitle");
const statsTitle = document.querySelector("#statsTitle");
const skillsTitle = document.querySelector("#skillsTitle");
const followersTitle = document.querySelector("#followersTitle");
const itemsTitle = document.querySelector("#itemsTitle");
const moveStick = document.querySelector("#moveStick");
const moveKnob = moveStick?.querySelector("span");
const pauseTouch = document.querySelector("#pauseTouch");
const pausePanel = document.querySelector("#pausePanel");
const pauseTitle = document.querySelector("#pauseTitle");
const pauseDescription = document.querySelector("#pauseDescription");
const resumeGame = document.querySelector("#resumeGame");
const pauseSettings = document.querySelector("#pauseSettings");
const restartGame = document.querySelector("#restartGame");
const returnToTitle = document.querySelector("#returnToTitle");
const onboardingHint = document.querySelector("#onboardingHint");
const onboardingTitle = document.querySelector("#onboardingTitle");
const onboardingText = document.querySelector("#onboardingText");

const W = canvas.width;
const H = canvas.height;
const TILE = 520;
const SAVE_KEY = "elemental-survival-save-v1";
const LANG_KEY = "elemental-survival-language";
const SETTINGS_KEY = "elemental-survival-settings-v1";
const ONBOARDING_KEY = "elemental-survival-onboarding-v1";
const BASE_FOLLOWER_LIMIT = 7;
const SUMMONED_UNIT_LIFETIME = 60;
const PLAYER_LEVEL_CAP = 100;
const MARKET_START_TIME = 90;
const MARKET_REFRESH_TIME = 120;
const FUSION_REFUND_RANKS = { flameTornado: 14, doom: 21, forkLightning: 14, virulentPlague: 14, absoluteZero: 14, iceAge: 14, breathOfFire: 14, dimensionalSlash: 14 };
const WORLD_BOSS_SITES = {
  chimera: { id: "chimera", name: "奇美拉巢穴", boss: "奇美拉", x: 1850, y: -980, r: 130 }
};
WORLD_BOSS_SITES.typhon = { id: "typhon", name: "Typhon Rift", boss: "Typhon", x: -2300, y: 1500, r: 170 };
const keys = new Set();
const touchMove = { x: 0, y: 0, active: false, pointerId: null };
let guideWasPaused = false;
let settingsWasPaused = false;
let settingsReturnToPause = false;
let lifecycleResumePending = false;
let onboardingTimer = 0;
let activeCodexTab = "guide";
const i18n = {
  en: {
    title: "Elemental Survival",
    language: "Language",
    levelUp: "Level Up",
    class: "Class",
    status: "Status",
    skills: "Skills",
    followers: "Followers",
    items: "Items / Artifacts",
    guideTitle: "Game Guide",
    close: "Close",
    continue: "Continue",
    newRun: "New Run",
    startNewRun: "Start New Run",
    guideButton: "Guide / Codex",
    codexGuide: "Guide",
    codexItems: "Item Codex",
    codexCreatures: "Creature Codex",
    codexFusions: "Fusion Codex",
    runComplete: "Run Complete",
    unknownClass: "Unknown Class",
    startSubtitle: "Open-world survival. Choose a class, build followers, fuse skills, and hunt bosses.",
    saveFound: "Save found: {className} - {seconds}s - Lv.{level}",
    runSummary: "{className} survived {seconds}s - Lv.{level} - {kills} kills - {gold} gold",
    chooseClass: "Choose Class",
    back: "Back",
    overwriteSave: "Starting a new run will overwrite the current save.",
    paused: "Paused",
    resumeHint: "Space to resume · G for guide",
    none: "None",
    artifactLabel: "Artifact: {name}",
    terrainLine: "{name} · {note}",
    statClass: "Class",
    statHp: "HP",
    statLevel: "Level",
    statTime: "Time",
    statGold: "Gold",
    statGrowth: "Growth",
    statFollowers: "Followers",
    statInnate: "Innate",
    statAura: "Aura",
    statMonsters: "Monsters",
    controlsGoal: "Controls and Goal",
    movement: "Movement",
    movementBody: "WASD or arrow keys. Mobile uses the left joystick.",
    pause: "Pause",
    pauseBody: "Space or the mobile pause button. Press G to open this guide.",
    blackMarket: "Black Market",
    blackMarketBody: "The camp arrives at 90s and stays available. Stock refreshes every 120s near you; follow the HUD arrow. Approach or press E to shop or retrain.",
    survivalLoop: "Survival Loop",
    survivalLoopBody: "Kill enemies, collect gems, level skills or followers, open chests, and hunt bosses for artifacts.",
    classes: "Classes",
    fusionSkills: "Fusion Skills",
    gearRarity: "Gear Rarity",
    rarity_common: "Common",
    rarity_uncommon: "Uncommon",
    rarity_rare: "Rare",
    rarity_epic: "Epic",
    rarity_legendary: "Legendary",
    skillExamples: "Skill Examples",
    dropWeight: "Drop weight {weight}. Gear is unique and will not appear twice.",
    skillFallback: "Skill"
  },
  "zh-CN": {
    title: "元素生存",
    language: "语言",
    levelUp: "升级选择",
    class: "职业",
    status: "状态",
    skills: "技能",
    followers: "随从",
    items: "装备 / 神器",
    guideTitle: "游戏指南",
    close: "关闭",
    continue: "继续游戏",
    newRun: "重新开始",
    startNewRun: "开始新游戏",
    guideButton: "指南 / 图鉴",
    codexGuide: "指南",
    codexItems: "道具图鉴",
    codexCreatures: "生物图鉴",
    codexFusions: "技能合成图鉴",
    runComplete: "生存结束",
    unknownClass: "未知职业",
    startSubtitle: "开放世界无限生存。选择职业，培养随从，合成技能，挑战首领。",
    saveFound: "发现存档：{className} - {seconds}秒 - Lv.{level}",
    runSummary: "{className} 生存 {seconds} 秒 - Lv.{level} - 击杀 {kills} - 金币 {gold}",
    chooseClass: "选择职业",
    back: "返回",
    overwriteSave: "开始新游戏会覆盖当前存档。",
    paused: "已暂停",
    resumeHint: "空格继续 · G 打开指南",
    none: "无",
    artifactLabel: "神器：{name}",
    terrainLine: "{name} · {note}",
    statClass: "职业",
    statHp: "生命",
    statLevel: "等级",
    statTime: "时间",
    statGold: "金币",
    statGrowth: "成长",
    statFollowers: "随从",
    statInnate: "先天",
    statAura: "光环",
    statMonsters: "怪物",
    controlsGoal: "操作与目标",
    movement: "移动",
    movementBody: "WASD 或方向键移动，手机使用左侧摇杆。",
    pause: "暂停",
    pauseBody: "空格或手机暂停键。按 G 打开指南。",
    blackMarket: "黑市",
    blackMarketBody: "90 秒后商人与洗点师常驻，每 120 秒在附近补货。跟随顶部方向提示；靠近或按 E 可购买随从、装备、药剂，或付费洗点。",
    survivalLoop: "生存循环",
    survivalLoopBody: "击杀敌人、收集经验、升级技能或随从、开宝箱、猎杀首领获得神器。",
    classes: "职业",
    fusionSkills: "合成技能",
    gearRarity: "装备稀有度",
    rarity_common: "普通",
    rarity_uncommon: "优秀",
    rarity_rare: "稀有",
    rarity_epic: "史诗",
    rarity_legendary: "传说",
    skillExamples: "技能示例",
    dropWeight: "掉落权重 {weight}。装备唯一，不会重复出现。",
    skillFallback: "技能"
  },
  "zh-TW": {
    title: "元素生存",
    language: "語言",
    levelUp: "升級選擇",
    class: "職業",
    status: "狀態",
    skills: "技能",
    followers: "隨從",
    items: "裝備 / 神器",
    guideTitle: "遊戲指南",
    close: "關閉",
    continue: "繼續遊戲",
    newRun: "重新開始",
    startNewRun: "開始新遊戲",
    guideButton: "指南 / 圖鑑",
    codexGuide: "指南",
    codexItems: "道具圖鑑",
    codexCreatures: "生物圖鑑",
    codexFusions: "技能合成圖鑑",
    runComplete: "生存結束",
    unknownClass: "未知職業",
    startSubtitle: "開放世界無限生存。選擇職業，培養隨從，合成技能，挑戰首領。",
    saveFound: "發現存檔：{className} - {seconds}秒 - Lv.{level}",
    runSummary: "{className} 生存 {seconds} 秒 - Lv.{level} - 擊殺 {kills} - 金幣 {gold}",
    chooseClass: "選擇職業",
    back: "返回",
    overwriteSave: "開始新遊戲會覆蓋目前存檔。",
    paused: "已暫停",
    resumeHint: "空格繼續 · G 開啟指南",
    none: "無",
    artifactLabel: "神器：{name}",
    terrainLine: "{name} · {note}",
    statClass: "職業",
    statHp: "生命",
    statLevel: "等級",
    statTime: "時間",
    statGold: "金幣",
    statGrowth: "成長",
    statFollowers: "隨從",
    statInnate: "先天",
    statAura: "光環",
    statMonsters: "怪物",
    controlsGoal: "操作與目標",
    movement: "移動",
    movementBody: "WASD 或方向鍵移動，手機使用左側搖桿。",
    pause: "暫停",
    pauseBody: "空格或手機暫停鍵。按 G 開啟指南。",
    blackMarket: "黑市",
    blackMarketBody: "90 秒後商人與洗點師常駐，每 120 秒在附近補貨。跟隨頂部方向提示；靠近或按 E 可購買隨從、裝備、藥劑，或付費洗點。",
    survivalLoop: "生存循環",
    survivalLoopBody: "擊殺敵人、收集經驗、升級技能或隨從、開寶箱、獵殺首領獲得神器。",
    classes: "職業",
    fusionSkills: "合成技能",
    gearRarity: "裝備稀有度",
    rarity_common: "普通",
    rarity_uncommon: "優秀",
    rarity_rare: "稀有",
    rarity_epic: "史詩",
    rarity_legendary: "傳說",
    skillExamples: "技能範例",
    dropWeight: "掉落權重 {weight}。裝備唯一，不會重複出現。",
    skillFallback: "技能"
  },
  ja: {
    title: "エレメンタルサバイバル",
    language: "言語",
    levelUp: "レベルアップ",
    class: "クラス",
    status: "状態",
    skills: "スキル",
    followers: "従者",
    items: "装備 / 神器",
    guideTitle: "ゲームガイド",
    close: "閉じる",
    continue: "続きから",
    newRun: "新規ラン",
    startNewRun: "新しく始める",
    guideButton: "ガイド / 図鑑",
    codexGuide: "ガイド",
    codexItems: "アイテム図鑑",
    codexCreatures: "生物図鑑",
    codexFusions: "スキル合成図鑑",
    runComplete: "ラン終了",
    unknownClass: "不明なクラス",
    startSubtitle: "オープンワールドで生き残り、従者を育て、スキルを融合し、強敵を狩ろう。",
    saveFound: "セーブあり：{className} - {seconds}秒 - Lv.{level}",
    runSummary: "{className} 生存 {seconds}秒 - Lv.{level} - 撃破 {kills} - ゴールド {gold}",
    chooseClass: "クラス選択",
    back: "戻る",
    overwriteSave: "新しく始めると現在のセーブは上書きされます。",
    paused: "一時停止",
    resumeHint: "Spaceで再開 · Gでガイド",
    none: "なし",
    artifactLabel: "神器：{name}",
    terrainLine: "{name} · {note}",
    statClass: "クラス",
    statHp: "HP",
    statLevel: "レベル",
    statTime: "時間",
    statGold: "ゴールド",
    statGrowth: "成長",
    statFollowers: "従者",
    statInnate: "固有",
    statAura: "オーラ",
    statMonsters: "敵",
    controlsGoal: "操作と目標",
    movement: "移動",
    movementBody: "WASD または矢印キー。モバイルでは左スティックを使います。",
    pause: "一時停止",
    pauseBody: "Space またはモバイルの停止ボタン。Gでガイドを開きます。",
    blackMarket: "闇市",
    blackMarketBody: "商人に近づいて E を押すと、ゴールドで従者や装備を購入できます。",
    survivalLoop: "サバイバルの流れ",
    survivalLoopBody: "敵を倒し、経験値を集め、スキルや従者を育て、宝箱を開け、強敵から神器を入手します。",
    classes: "クラス",
    fusionSkills: "融合スキル",
    gearRarity: "装備レア度",
    rarity_common: "ノーマル",
    rarity_uncommon: "アンコモン",
    rarity_rare: "レア",
    rarity_epic: "エピック",
    rarity_legendary: "レジェンド",
    skillExamples: "スキル例",
    dropWeight: "ドロップ重み {weight}。装備は一意で重複しません。",
    skillFallback: "スキル"
  },
  ko: {
    title: "엘리멘탈 서바이벌",
    language: "언어",
    levelUp: "레벨 업",
    class: "직업",
    status: "상태",
    skills: "스킬",
    followers: "추종자",
    items: "장비 / 유물",
    guideTitle: "게임 가이드",
    close: "닫기",
    continue: "이어하기",
    newRun: "새 런",
    startNewRun: "새로 시작",
    guideButton: "가이드 / 도감",
    codexGuide: "가이드",
    codexItems: "아이템 도감",
    codexCreatures: "생물 도감",
    codexFusions: "스킬 조합 도감",
    runComplete: "런 종료",
    unknownClass: "알 수 없는 직업",
    startSubtitle: "오픈 월드에서 생존하고, 추종자를 키우고, 스킬을 융합하고, 우두머리를 사냥하세요.",
    saveFound: "저장 발견: {className} - {seconds}초 - Lv.{level}",
    runSummary: "{className} 생존 {seconds}초 - Lv.{level} - 처치 {kills} - 골드 {gold}",
    chooseClass: "직업 선택",
    back: "뒤로",
    overwriteSave: "새로 시작하면 현재 저장이 덮어쓰기 됩니다.",
    paused: "일시정지",
    resumeHint: "Space 재개 · G 가이드",
    none: "없음",
    artifactLabel: "유물: {name}",
    terrainLine: "{name} · {note}",
    statClass: "직업",
    statHp: "HP",
    statLevel: "레벨",
    statTime: "시간",
    statGold: "골드",
    statGrowth: "성장",
    statFollowers: "추종자",
    statInnate: "고유",
    statAura: "오라",
    statMonsters: "몬스터",
    controlsGoal: "조작과 목표",
    movement: "이동",
    movementBody: "WASD 또는 방향키. 모바일은 왼쪽 조이스틱을 사용합니다.",
    pause: "일시정지",
    pauseBody: "Space 또는 모바일 일시정지 버튼. G로 가이드를 엽니다.",
    blackMarket: "암시장",
    blackMarketBody: "상인에게 다가가 E를 누르면 골드로 추종자와 장비를 살 수 있습니다.",
    survivalLoop: "생존 흐름",
    survivalLoopBody: "적을 처치하고 경험치를 모아 스킬 또는 추종자를 성장시키며, 상자를 열고 우두머리를 사냥해 유물을 얻습니다.",
    classes: "직업",
    fusionSkills: "융합 스킬",
    gearRarity: "장비 희귀도",
    rarity_common: "일반",
    rarity_uncommon: "고급",
    rarity_rare: "희귀",
    rarity_epic: "영웅",
    rarity_legendary: "전설",
    skillExamples: "스킬 예시",
    dropWeight: "드롭 가중치 {weight}. 장비는 고유하며 중복되지 않습니다.",
    skillFallback: "스킬"
  },
  es: {
    title: "Supervivencia Elemental",
    language: "Idioma",
    levelUp: "Subir Nivel",
    class: "Clase",
    status: "Estado",
    skills: "Habilidades",
    followers: "Seguidores",
    items: "Equipo / Artefactos",
    guideTitle: "Guia del Juego",
    close: "Cerrar",
    continue: "Continuar",
    newRun: "Nueva Partida",
    startNewRun: "Empezar",
    guideButton: "Guia / Codice",
    codexGuide: "Guia",
    codexItems: "Codice de objetos",
    codexCreatures: "Codice de criaturas",
    codexFusions: "Codice de fusiones",
    runComplete: "Partida Terminada",
    unknownClass: "Clase Desconocida",
    startSubtitle: "Supervivencia en mundo abierto. Elige una clase, crea seguidores, fusiona habilidades y caza jefes.",
    saveFound: "Guardado encontrado: {className} - {seconds}s - Nv.{level}",
    runSummary: "{className} sobrevivio {seconds}s - Nv.{level} - {kills} bajas - {gold} oro",
    chooseClass: "Elegir Clase",
    back: "Volver",
    overwriteSave: "Empezar una partida nueva sobrescribira el guardado actual.",
    paused: "Pausa",
    resumeHint: "Espacio para seguir · G para guia",
    none: "Nada",
    artifactLabel: "Artefacto: {name}",
    terrainLine: "{name} · {note}",
    statClass: "Clase",
    statHp: "Vida",
    statLevel: "Nivel",
    statTime: "Tiempo",
    statGold: "Oro",
    statGrowth: "Crecimiento",
    statFollowers: "Seguidores",
    statInnate: "Innato",
    statAura: "Aura",
    statMonsters: "Monstruos",
    controlsGoal: "Controles y Objetivo",
    movement: "Movimiento",
    movementBody: "WASD o flechas. En movil usa el joystick izquierdo.",
    pause: "Pausa",
    pauseBody: "Espacio o el boton de pausa movil. Pulsa G para abrir la guia.",
    blackMarket: "Mercado Negro",
    blackMarketBody: "Acercate al mercader y pulsa E para comprar seguidores y equipo con oro.",
    survivalLoop: "Bucle de Supervivencia",
    survivalLoopBody: "Mata enemigos, recoge gemas, mejora habilidades o seguidores, abre cofres y caza jefes para obtener artefactos.",
    classes: "Clases",
    fusionSkills: "Habilidades Fusionadas",
    gearRarity: "Rareza de Equipo",
    rarity_common: "Comun",
    rarity_uncommon: "Poco Comun",
    rarity_rare: "Raro",
    rarity_epic: "Epico",
    rarity_legendary: "Legendario",
    skillExamples: "Ejemplos de Habilidad",
    dropWeight: "Peso de botin {weight}. El equipo es unico y no aparece dos veces.",
    skillFallback: "Habilidad"
  }
};
let currentLang = loadLanguage();

const extraI18n = {
  en: {
    settlementTitle: "Run Settlement",
    settlementSurvived: "Survived",
    settlementLevel: "Level",
    settlementKills: "Kills",
    settlementGold: "Gold",
    settlementDamage: "Top Damage",
    settlementSkills: "Final Skills",
    settlementFollowers: "Followers",
    settlementItems: "Recent Gear",
    settlementArtifacts: "Artifacts",
    settlementNone: "None",
    settlementScore: "Score",
    settingsButton: "Settings",
    settingsTitle: "Settings",
    settingsAudio: "Audio",
    settingsVolume: "Volume",
    settingsQuality: "Quality",
    settingsQualityLow: "Low",
    settingsQualityMedium: "Medium",
    settingsQualityHigh: "High",
    settingsFullscreen: "Fullscreen",
    settingsEnterFullscreen: "Enter Fullscreen",
    settingsExitFullscreen: "Exit Fullscreen",
    settingsControls: "Controls",
    settingsLanguage: "Language",
    settingsResetSave: "Reset Save",
    settingsResetSaveDesc: "Delete the current run save and return to the title screen.",
    settingsResetConfirm: "Reset save?",
    settingsResetDone: "Save reset",
    settingsRebind: "Rebind",
    settingsPressKey: "Press a key...",
    settingsDefaultKeys: "Default Keys",
    settingsMoveUp: "Move Up",
    settingsMoveDown: "Move Down",
    settingsMoveLeft: "Move Left",
    settingsMoveRight: "Move Right",
    settingsInteract: "Interact",
    settingsPause: "Pause",
    settingsGuide: "Guide",
    settingsOpen: "Open Settings",
    secondsShort: "{seconds}s",
    artifactKind: "Artifact",
    creatureNormal: "Normal",
    creatureElite: "Elite",
    creatureBoss: "Boss",
    creatureWorldBoss: "World Boss",
    creatureFollower: "Follower / Summon",
    creatureLife: "HP",
    creatureSpeed: "Speed",
    creatureAttack: "Attack",
    creatureReward: "Reward",
    creatureTier: "Tier",
    creatureRange: "Range",
    creatureElement: "Element",
    sectionNormalMonsters: "Normal Monsters",
    sectionEliteBosses: "Elites and Bosses",
    sectionFollowersSummons: "Followers and Summons",
    element_fire: "Fire",
    element_wind: "Wind",
    element_ice: "Ice",
    element_earth: "Earth",
    element_lightning: "Lightning",
    element_arcane: "Arcane",
    element_poison: "Poison",
    element_physical: "Physical"
  },
  "zh-CN": {
    settlementTitle: "本局结算",
    settlementSurvived: "生存时间",
    settlementLevel: "等级",
    settlementKills: "击杀",
    settlementGold: "金币",
    settlementDamage: "主要伤害",
    settlementSkills: "最终技能",
    settlementFollowers: "随从阵容",
    settlementItems: "近期装备",
    settlementArtifacts: "神器",
    settlementNone: "无",
    settlementScore: "评分",
    settingsButton: "设置",
    settingsTitle: "设置",
    settingsAudio: "音频",
    settingsVolume: "音量",
    settingsQuality: "画质",
    settingsQualityLow: "低",
    settingsQualityMedium: "中",
    settingsQualityHigh: "高",
    settingsFullscreen: "全屏",
    settingsEnterFullscreen: "进入全屏",
    settingsExitFullscreen: "退出全屏",
    settingsControls: "按键",
    settingsLanguage: "语言",
    settingsResetSave: "重置存档",
    settingsResetSaveDesc: "删除当前生存存档并回到标题界面。",
    settingsResetConfirm: "确认重置存档？",
    settingsResetDone: "存档已重置",
    settingsRebind: "改键",
    settingsPressKey: "请按一个键...",
    settingsDefaultKeys: "恢复默认按键",
    settingsMoveUp: "向上移动",
    settingsMoveDown: "向下移动",
    settingsMoveLeft: "向左移动",
    settingsMoveRight: "向右移动",
    settingsInteract: "互动",
    settingsPause: "暂停",
    settingsGuide: "图鉴",
    settingsOpen: "打开设置",
    secondsShort: "{seconds}秒",
    artifactKind: "神器",
    creatureNormal: "普通",
    creatureElite: "精英",
    creatureBoss: "首领",
    creatureWorldBoss: "世界首领",
    creatureFollower: "随从 / 召唤物",
    creatureLife: "生命",
    creatureSpeed: "速度",
    creatureAttack: "攻击",
    creatureReward: "奖励",
    creatureTier: "阶级",
    creatureRange: "范围",
    creatureElement: "元素",
    sectionNormalMonsters: "普通怪物",
    sectionEliteBosses: "精英与首领",
    sectionFollowersSummons: "随从与召唤物",
    element_fire: "火焰",
    element_wind: "风",
    element_ice: "冰霜",
    element_earth: "大地",
    element_lightning: "闪电",
    element_arcane: "奥术",
    element_poison: "毒素",
    element_physical: "物理"
  },
  "zh-TW": {
    settlementTitle: "本局結算",
    settlementSurvived: "生存時間",
    settlementLevel: "等級",
    settlementKills: "擊殺",
    settlementGold: "金幣",
    settlementDamage: "主要傷害",
    settlementSkills: "最終技能",
    settlementFollowers: "隨從陣容",
    settlementItems: "近期裝備",
    settlementArtifacts: "神器",
    settlementNone: "無",
    settlementScore: "評分",
    settingsButton: "設定",
    settingsTitle: "設定",
    settingsAudio: "音訊",
    settingsVolume: "音量",
    settingsQuality: "畫質",
    settingsQualityLow: "低",
    settingsQualityMedium: "中",
    settingsQualityHigh: "高",
    settingsFullscreen: "全螢幕",
    settingsEnterFullscreen: "進入全螢幕",
    settingsExitFullscreen: "退出全螢幕",
    settingsControls: "按鍵",
    settingsLanguage: "語言",
    settingsResetSave: "重置存檔",
    settingsResetSaveDesc: "刪除目前生存存檔並回到標題畫面。",
    settingsResetConfirm: "確認重置存檔？",
    settingsResetDone: "存檔已重置",
    settingsRebind: "改鍵",
    settingsPressKey: "請按一個鍵...",
    settingsDefaultKeys: "恢復預設按鍵",
    settingsMoveUp: "向上移動",
    settingsMoveDown: "向下移動",
    settingsMoveLeft: "向左移動",
    settingsMoveRight: "向右移動",
    settingsInteract: "互動",
    settingsPause: "暫停",
    settingsGuide: "圖鑑",
    settingsOpen: "開啟設定",
    secondsShort: "{seconds}秒",
    artifactKind: "神器",
    creatureNormal: "普通",
    creatureElite: "精英",
    creatureBoss: "首領",
    creatureWorldBoss: "世界首領",
    creatureFollower: "隨從 / 召喚物",
    creatureLife: "生命",
    creatureSpeed: "速度",
    creatureAttack: "攻擊",
    creatureReward: "獎勵",
    creatureTier: "階級",
    creatureRange: "範圍",
    creatureElement: "元素",
    sectionNormalMonsters: "普通怪物",
    sectionEliteBosses: "精英與首領",
    sectionFollowersSummons: "隨從與召喚物",
    element_fire: "火焰",
    element_wind: "風",
    element_ice: "冰霜",
    element_earth: "大地",
    element_lightning: "閃電",
    element_arcane: "奧術",
    element_poison: "毒素",
    element_physical: "物理"
  },
  ja: {
    settlementTitle: "ラン結果",
    settlementSurvived: "生存時間",
    settlementLevel: "レベル",
    settlementKills: "撃破",
    settlementGold: "ゴールド",
    settlementDamage: "主なダメージ",
    settlementSkills: "最終スキル",
    settlementFollowers: "従者編成",
    settlementItems: "最近の装備",
    settlementArtifacts: "神器",
    settlementNone: "なし",
    settlementScore: "スコア",
    settingsButton: "設定",
    settingsTitle: "設定",
    settingsAudio: "オーディオ",
    settingsVolume: "音量",
    settingsQuality: "画質",
    settingsQualityLow: "低",
    settingsQualityMedium: "中",
    settingsQualityHigh: "高",
    settingsFullscreen: "全画面",
    settingsEnterFullscreen: "全画面にする",
    settingsExitFullscreen: "全画面を終了",
    settingsControls: "キー設定",
    settingsLanguage: "言語",
    settingsResetSave: "セーブをリセット",
    settingsResetSaveDesc: "現在のランのセーブを削除してタイトルに戻ります。",
    settingsResetConfirm: "セーブをリセットしますか？",
    settingsResetDone: "セーブをリセットしました",
    settingsRebind: "変更",
    settingsPressKey: "キーを押してください...",
    settingsDefaultKeys: "既定のキーに戻す",
    settingsMoveUp: "上へ移動",
    settingsMoveDown: "下へ移動",
    settingsMoveLeft: "左へ移動",
    settingsMoveRight: "右へ移動",
    settingsInteract: "操作",
    settingsPause: "一時停止",
    settingsGuide: "図鑑",
    settingsOpen: "設定を開く",
    secondsShort: "{seconds}秒",
    artifactKind: "神器",
    creatureNormal: "通常",
    creatureElite: "精鋭",
    creatureBoss: "強敵",
    creatureWorldBoss: "世界の強敵",
    creatureFollower: "従者 / 召喚",
    creatureLife: "生命",
    creatureSpeed: "速度",
    creatureAttack: "攻撃",
    creatureReward: "報酬",
    creatureTier: "段階",
    creatureRange: "範囲",
    creatureElement: "属性",
    sectionNormalMonsters: "通常モンスター",
    sectionEliteBosses: "精鋭と強敵",
    sectionFollowersSummons: "従者と召喚",
    element_fire: "火",
    element_wind: "風",
    element_ice: "氷",
    element_earth: "大地",
    element_lightning: "雷",
    element_arcane: "秘術",
    element_poison: "毒",
    element_physical: "物理"
  },
  ko: {
    settlementTitle: "런 결산",
    settlementSurvived: "생존 시간",
    settlementLevel: "레벨",
    settlementKills: "처치",
    settlementGold: "골드",
    settlementDamage: "주요 피해",
    settlementSkills: "최종 스킬",
    settlementFollowers: "추종자 편성",
    settlementItems: "최근 장비",
    settlementArtifacts: "유물",
    settlementNone: "없음",
    settlementScore: "점수",
    settingsButton: "설정",
    settingsTitle: "설정",
    settingsAudio: "오디오",
    settingsVolume: "음량",
    settingsQuality: "화질",
    settingsQualityLow: "낮음",
    settingsQualityMedium: "중간",
    settingsQualityHigh: "높음",
    settingsFullscreen: "전체 화면",
    settingsEnterFullscreen: "전체 화면 켜기",
    settingsExitFullscreen: "전체 화면 끄기",
    settingsControls: "키 설정",
    settingsLanguage: "언어",
    settingsResetSave: "저장 초기화",
    settingsResetSaveDesc: "현재 런 저장을 삭제하고 타이틀로 돌아갑니다.",
    settingsResetConfirm: "저장을 초기화할까요?",
    settingsResetDone: "저장이 초기화되었습니다",
    settingsRebind: "변경",
    settingsPressKey: "키를 누르세요...",
    settingsDefaultKeys: "기본 키 복원",
    settingsMoveUp: "위로 이동",
    settingsMoveDown: "아래로 이동",
    settingsMoveLeft: "왼쪽 이동",
    settingsMoveRight: "오른쪽 이동",
    settingsInteract: "상호작용",
    settingsPause: "일시정지",
    settingsGuide: "도감",
    settingsOpen: "설정 열기",
    secondsShort: "{seconds}초",
    artifactKind: "유물",
    creatureNormal: "일반",
    creatureElite: "정예",
    creatureBoss: "우두머리",
    creatureWorldBoss: "세계 우두머리",
    creatureFollower: "추종자 / 소환물",
    creatureLife: "생명력",
    creatureSpeed: "속도",
    creatureAttack: "공격",
    creatureReward: "보상",
    creatureTier: "단계",
    creatureRange: "범위",
    creatureElement: "속성",
    sectionNormalMonsters: "일반 몬스터",
    sectionEliteBosses: "정예와 우두머리",
    sectionFollowersSummons: "추종자와 소환물",
    element_fire: "화염",
    element_wind: "바람",
    element_ice: "얼음",
    element_earth: "대지",
    element_lightning: "번개",
    element_arcane: "비전",
    element_poison: "독",
    element_physical: "물리"
  },
  es: {
    settlementTitle: "Resumen de partida",
    settlementSurvived: "Supervivencia",
    settlementLevel: "Nivel",
    settlementKills: "Bajas",
    settlementGold: "Oro",
    settlementDamage: "Daño principal",
    settlementSkills: "Habilidades finales",
    settlementFollowers: "Seguidores",
    settlementItems: "Equipo reciente",
    settlementArtifacts: "Artefactos",
    settlementNone: "Nada",
    settlementScore: "Puntuacion",
    settingsButton: "Ajustes",
    settingsTitle: "Ajustes",
    settingsAudio: "Audio",
    settingsVolume: "Volumen",
    settingsQuality: "Calidad",
    settingsQualityLow: "Baja",
    settingsQualityMedium: "Media",
    settingsQualityHigh: "Alta",
    settingsFullscreen: "Pantalla completa",
    settingsEnterFullscreen: "Entrar",
    settingsExitFullscreen: "Salir",
    settingsControls: "Teclas",
    settingsLanguage: "Idioma",
    settingsResetSave: "Reiniciar guardado",
    settingsResetSaveDesc: "Borra la partida guardada actual y vuelve al titulo.",
    settingsResetConfirm: "Reiniciar guardado?",
    settingsResetDone: "Guardado reiniciado",
    settingsRebind: "Cambiar",
    settingsPressKey: "Pulsa una tecla...",
    settingsDefaultKeys: "Teclas por defecto",
    settingsMoveUp: "Mover arriba",
    settingsMoveDown: "Mover abajo",
    settingsMoveLeft: "Mover izquierda",
    settingsMoveRight: "Mover derecha",
    settingsInteract: "Interactuar",
    settingsPause: "Pausa",
    settingsGuide: "Codice",
    settingsOpen: "Abrir ajustes",
    secondsShort: "{seconds}s",
    artifactKind: "Artefacto",
    creatureNormal: "Normal",
    creatureElite: "Elite",
    creatureBoss: "Jefe",
    creatureWorldBoss: "Jefe mundial",
    creatureFollower: "Seguidor / invocacion",
    creatureLife: "Vida",
    creatureSpeed: "Velocidad",
    creatureAttack: "Ataque",
    creatureReward: "Recompensa",
    creatureTier: "Grado",
    creatureRange: "Alcance",
    creatureElement: "Elemento",
    sectionNormalMonsters: "Monstruos normales",
    sectionEliteBosses: "Elites y jefes",
    sectionFollowersSummons: "Seguidores e invocaciones",
    element_fire: "Fuego",
    element_wind: "Viento",
    element_ice: "Hielo",
    element_earth: "Tierra",
    element_lightning: "Rayo",
    element_arcane: "Arcano",
    element_poison: "Veneno",
    element_physical: "Fisico"
  }
};
for (const [lang, entries] of Object.entries(extraI18n)) Object.assign(i18n[lang], entries);
const menuI18n = {
  en: { menuStart: "Start Game", menuCodex: "Codex", menuExit: "Exit", menuExitConfirm: "Exit the game?", menuExitNotice: "The game has been closed. You can close this page." },
  "zh-CN": { menuStart: "开始游戏", menuCodex: "图鉴", menuExit: "退出", menuExitConfirm: "确认退出游戏？", menuExitNotice: "游戏已结束，你可以关闭此页面。" },
  "zh-TW": { menuStart: "開始遊戲", menuCodex: "圖鑑", menuExit: "退出", menuExitConfirm: "確定退出遊戲？", menuExitNotice: "遊戲已結束，你可以關閉此頁面。" },
  ja: { menuStart: "ゲーム開始", menuCodex: "図鑑", menuExit: "終了", menuExitConfirm: "ゲームを終了しますか？", menuExitNotice: "ゲームを終了しました。このページを閉じてください。" },
  ko: { menuStart: "게임 시작", menuCodex: "도감", menuExit: "종료", menuExitConfirm: "게임을 종료할까요?", menuExitNotice: "게임을 종료했습니다. 이 페이지를 닫아 주세요." },
  es: { menuStart: "Iniciar juego", menuCodex: "Codice", menuExit: "Salir", menuExitConfirm: "Salir del juego?", menuExitNotice: "El juego ha terminado. Puedes cerrar esta pagina." }
};
for (const [lang, entries] of Object.entries(menuI18n)) Object.assign(i18n[lang], entries);
const pauseI18n = {
  en: { pauseSaved: "Your progress has been saved.", pauseResume: "Resume", pauseRestart: "Restart", pauseTitleReturn: "Return to Title", onboardingTitle: "Move to survive", onboardingTouch: "Use the left joystick. You are protected for the first 8 seconds.", onboardingKeyboard: "Use WASD or arrow keys. You are protected for the first 8 seconds." },
  "zh-CN": { pauseSaved: "进度已保存。", pauseResume: "继续游戏", pauseRestart: "重新开始", pauseTitleReturn: "返回标题", onboardingTitle: "移动才能生存", onboardingTouch: "拖动左侧摇杆移动，开局前 8 秒免受伤害。", onboardingKeyboard: "使用 WASD 或方向键移动，开局前 8 秒免受伤害。" },
  "zh-TW": { pauseSaved: "進度已儲存。", pauseResume: "繼續遊戲", pauseRestart: "重新開始", pauseTitleReturn: "返回標題", onboardingTitle: "移動才能生存", onboardingTouch: "拖動左側搖桿移動，開局前 8 秒免受傷害。", onboardingKeyboard: "使用 WASD 或方向鍵移動，開局前 8 秒免受傷害。" },
  ja: { pauseSaved: "進行状況を保存しました。", pauseResume: "再開", pauseRestart: "最初から", pauseTitleReturn: "タイトルへ", onboardingTitle: "移動して生き残ろう", onboardingTouch: "左のスティックで移動。最初の8秒間は無敵です。", onboardingKeyboard: "WASDまたは矢印キーで移動。最初の8秒間は無敵です。" },
  ko: { pauseSaved: "진행 상황을 저장했습니다.", pauseResume: "계속", pauseRestart: "다시 시작", pauseTitleReturn: "타이틀로", onboardingTitle: "움직이며 생존하세요", onboardingTouch: "왼쪽 조이스틱으로 이동하세요. 처음 8초 동안 무적입니다.", onboardingKeyboard: "WASD 또는 방향키로 이동하세요. 처음 8초 동안 무적입니다." },
  es: { pauseSaved: "Progreso guardado.", pauseResume: "Continuar", pauseRestart: "Reiniciar", pauseTitleReturn: "Volver al título", onboardingTitle: "Muévete para sobrevivir", onboardingTouch: "Usa el joystick izquierdo. Tienes protección durante 8 segundos.", onboardingKeyboard: "Usa WASD o las flechas. Tienes protección durante 8 segundos." }
};
for (const [lang, entries] of Object.entries(pauseI18n)) Object.assign(i18n[lang], entries);
const classSelectI18n = {
  en: { classConfirm: "Begin Adventure", classPreview: "Selected Class" },
  "zh-CN": { classConfirm: "开始冒险", classPreview: "已选职业" },
  "zh-TW": { classConfirm: "開始冒險", classPreview: "已選職業" },
  ja: { classConfirm: "冒険を始める", classPreview: "選択中のクラス" },
  ko: { classConfirm: "모험 시작", classPreview: "선택한 직업" },
  es: { classConfirm: "Comenzar aventura", classPreview: "Clase seleccionada" }
};
for (const [lang, entries] of Object.entries(classSelectI18n)) Object.assign(i18n[lang], entries);
const DEFAULT_SETTINGS = {
  volume: 80,
  quality: "medium",
  keys: {
    up: "KeyW",
    down: "KeyS",
    left: "KeyA",
    right: "KeyD",
    interact: "KeyE",
    pause: "Space",
    guide: "KeyG",
    settings: "Escape"
  }
};
let settings = loadSettings();
let rebindingAction = null;
const audioState = { context: null, master: null, nextMusicAt: 0, musicStep: 0, lastSfxAt: {} };

function ensureAudio() {
  if (audioState.context) return audioState.context;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  const context = new AudioContextClass();
  const master = context.createGain();
  master.connect(context.destination);
  audioState.context = context;
  audioState.master = master;
  updateAudioVolume();
  return context;
}

function updateAudioVolume() {
  const context = audioState.context;
  if (!context || !audioState.master) return;
  const volume = Math.max(0, Math.min(1, Number(settings?.volume ?? 0) / 100));
  audioState.master.gain.setTargetAtTime(volume * 0.28, context.currentTime, 0.035);
}

function unlockAudio() {
  const context = ensureAudio();
  if (context?.state === "suspended") context.resume().catch(() => {});
  return context;
}

function playTone(frequency, duration, type = "sine", volume = 0.05, when = null, slideTo = null) {
  const context = audioState.context;
  if (!context || context.state !== "running" || !audioState.master) return;
  const start = when ?? context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(Math.max(24, frequency), start);
  if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(Math.max(24, slideTo), start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume), start + Math.min(0.025, duration * 0.22));
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(audioState.master);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
}

function playSfx(kind, element = "arcane") {
  const context = audioState.context;
  if (!context || context.state !== "running") return;
  const now = context.currentTime;
  const cooldown = kind === "pickup" ? 0.07 : kind === "cast" ? 0.1 : 0.16;
  if (now - (audioState.lastSfxAt[kind] || -Infinity) < cooldown) return;
  audioState.lastSfxAt[kind] = now;
  if (kind === "menu") playTone(440, 0.09, "triangle", 0.045, now, 660);
  else if (kind === "pickup") playTone(740, 0.075, "sine", 0.032, now, 1040);
  else if (kind === "level") {
    playTone(523.25, 0.16, "triangle", 0.055, now, 659.25);
    playTone(783.99, 0.24, "sine", 0.04, now + 0.08, 1046.5);
  } else if (kind === "chest") {
    playTone(330, 0.13, "triangle", 0.052, now, 495);
    playTone(660, 0.28, "sine", 0.042, now + 0.05, 990);
  } else if (kind === "hurt") playTone(150, 0.14, "sawtooth", 0.045, now, 92);
  else if (kind === "defeat") {
    playTone(220, 0.32, "sawtooth", 0.052, now, 72);
    playTone(146.83, 0.5, "triangle", 0.038, now + 0.12, 55);
  } else if (kind === "cast") {
    const frequencies = { fire: 220, wind: 460, ice: 620, earth: 150, lightning: 760, poison: 310, physical: 180, arcane: 520 };
    const frequency = frequencies[element] || frequencies.arcane;
    playTone(frequency, 0.09, element === "earth" ? "square" : "triangle", 0.035, now, frequency * 1.32);
  }
}

function updateMusic() {
  const context = audioState.context;
  if (!context || context.state !== "running" || !state?.running || state.paused) return;
  const now = context.currentTime;
  if (!audioState.nextMusicAt || audioState.nextMusicAt < now - 0.5) audioState.nextMusicAt = now + 0.04;
  const melody = [0, 3, 7, 10, 7, 3, 5, 10, 12, 10, 7, 3, 5, 7, 3, 0];
  const root = 220;
  while (audioState.nextMusicAt < now + 0.18) {
    const step = audioState.musicStep++;
    const note = root * Math.pow(2, melody[step % melody.length] / 12);
    playTone(note, 0.33, "triangle", 0.024, audioState.nextMusicAt, note * 1.008);
    if (step % 4 === 0) playTone(root / (step % 16 === 0 ? 2 : 1), 0.5, "sine", 0.035, audioState.nextMusicAt);
    audioState.nextMusicAt += 0.36;
  }
}

function loadLanguage() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && i18n[saved]) return saved;
  } catch {}
  const browserLang = (typeof navigator !== "undefined" && navigator.language) || "en";
  if (browserLang.startsWith("zh-TW") || browserLang.startsWith("zh-HK")) return "zh-TW";
  if (browserLang.startsWith("zh")) return "zh-CN";
  if (browserLang.startsWith("ja")) return "ja";
  if (browserLang.startsWith("ko")) return "ko";
  if (browserLang.startsWith("es")) return "es";
  return "en";
}

function t(key, vars = {}) {
  const table = i18n[currentLang] || i18n.en;
  const raw = table[key] ?? i18n.en[key] ?? key;
  return raw.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
}

function applyStaticLanguage() {
  if (document.documentElement) document.documentElement.lang = currentLang;
  if (languageSelect) languageSelect.value = currentLang;
  if (languageLabel) languageLabel.textContent = t("language");
  if (levelPanelTitle) levelPanelTitle.textContent = state?.choiceTitle || t("levelUp");
  if (levelPanelClass) levelPanelClass.textContent = state?.choiceSubtitle || (state?.classId ? localizeClassName(state.classId) : t("class"));
  if (guideTitle) guideTitle.textContent = t("guideTitle");
  if (closeGuide) closeGuide.textContent = t("close");
  if (settingsTitle) settingsTitle.textContent = t("settingsTitle");
  if (closeSettings) closeSettings.textContent = t("close");
  if (statsTitle) statsTitle.textContent = t("status");
  if (skillsTitle) skillsTitle.textContent = t("skills");
  if (followersTitle) followersTitle.textContent = t("followers");
  if (itemsTitle) itemsTitle.textContent = t("items");
  if (pauseTouch) pauseTouch.textContent = "II";
  if (pauseTitle) pauseTitle.textContent = t("paused");
  if (pauseDescription) pauseDescription.textContent = t("pauseSaved");
  if (resumeGame) resumeGame.textContent = t("pauseResume");
  if (pauseSettings) pauseSettings.textContent = t("settingsButton");
  if (restartGame) restartGame.textContent = t("pauseRestart");
  if (returnToTitle) returnToTitle.textContent = t("pauseTitleReturn");
  if (onboardingTitle) onboardingTitle.textContent = t("onboardingTitle");
  if (onboardingText) onboardingText.textContent = matchMedia("(pointer: coarse)").matches ? t("onboardingTouch") : t("onboardingKeyboard");
}

function setLanguage(lang) {
  if (!i18n[lang]) return;
  currentLang = lang;
  try { localStorage.setItem(LANG_KEY, lang); } catch {}
  applyStaticLanguage();
  if (startPanel && !startPanel.classList.contains("hidden")) renderStartMenu();
  if (guidePanel && !guidePanel.classList.contains("hidden")) renderGuideContent();
  if (settingsPanel && !settingsPanel.classList.contains("hidden")) renderSettingsContent();
  if (statsEl && state?.player) syncHud();
}

function normalizeSettings(raw = {}) {
  const merged = {
    ...DEFAULT_SETTINGS,
    ...raw,
    keys: { ...DEFAULT_SETTINGS.keys, ...(raw.keys || {}) }
  };
  const volume = Number(merged.volume);
  merged.volume = Number.isFinite(volume) ? Math.max(0, Math.min(100, volume)) : DEFAULT_SETTINGS.volume;
  if (!["low", "medium", "high"].includes(merged.quality)) merged.quality = DEFAULT_SETTINGS.quality;
  for (const [action, code] of Object.entries(DEFAULT_SETTINGS.keys)) {
    if (typeof merged.keys[action] !== "string" || !merged.keys[action]) merged.keys[action] = code;
  }
  return merged;
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return normalizeSettings(raw ? JSON.parse(raw) : {});
  } catch {
    return normalizeSettings();
  }
}

function saveSettings() {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch {}
}

function qualityFloor() {
  return settings.quality === "low" ? 2 : settings.quality === "medium" ? 1 : 0;
}

function applySettings() {
  document.body.dataset.quality = settings.quality;
  updateAudioVolume();
  if (state) state.perfLevel = Math.max(state.perfLevel || 0, qualityFloor());
}

function setSetting(key, value) {
  settings = normalizeSettings({ ...settings, [key]: value });
  saveSettings();
  applySettings();
  renderSettingsContent();
}

function setKeyBinding(action, code) {
  settings = normalizeSettings({ ...settings, keys: { ...settings.keys, [action]: code } });
  rebindingAction = null;
  saveSettings();
  renderSettingsContent();
}

function keyFor(action) {
  return settings.keys[action] || DEFAULT_SETTINGS.keys[action];
}

function isKeyAction(code, action) {
  if (code === keyFor(action)) return true;
  if (action === "up") return code === "ArrowUp";
  if (action === "down") return code === "ArrowDown";
  if (action === "left") return code === "ArrowLeft";
  if (action === "right") return code === "ArrowRight";
  return false;
}

function isActionHeld(action) {
  if (keys.has(keyFor(action))) return true;
  if (action === "up") return keys.has("ArrowUp");
  if (action === "down") return keys.has("ArrowDown");
  if (action === "left") return keys.has("ArrowLeft");
  if (action === "right") return keys.has("ArrowRight");
  return false;
}

function keyLabel(code) {
  if (!code) return "-";
  const labels = { Space: "Space", Escape: "Esc", ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→" };
  if (labels[code]) return labels[code];
  if (code.startsWith("Key")) return code.slice(3);
  if (code.startsWith("Digit")) return code.slice(5);
  return code.replace(/^Numpad/, "Num ");
}

function resetKeyBindings() {
  settings = normalizeSettings({ ...settings, keys: { ...DEFAULT_SETTINGS.keys } });
  rebindingAction = null;
  saveSettings();
  renderSettingsContent();
}

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen?.();
  else document.documentElement.requestFullscreen?.();
}

function resetSaveFromSettings() {
  if (!confirm(t("settingsResetConfirm"))) return;
  clearSave();
  if (state) {
    state.running = false;
    state.paused = false;
  }
  startPanel?.classList.remove("hidden");
  levelPanel?.classList.add("hidden");
  guidePanel?.classList.add("hidden");
  closeSettingsPanel();
  renderStartMenu();
  addText(t("settingsResetDone"), W / 2 - 46, 120, "#ffd36b");
}

function renderSettingsContent() {
  if (!settingsContent) return;
  const keyRows = [
    ["up", t("settingsMoveUp")],
    ["down", t("settingsMoveDown")],
    ["left", t("settingsMoveLeft")],
    ["right", t("settingsMoveRight")],
    ["interact", t("settingsInteract")],
    ["pause", t("settingsPause")],
    ["guide", t("settingsGuide")],
    ["settings", t("settingsOpen")]
  ].map(([action, label]) => `
    <div class="settings-key-row">
      <span>${esc(label)}</span>
      <button type="button" data-rebind="${esc(action)}" class="${rebindingAction === action ? "active" : ""}">
        ${rebindingAction === action ? esc(t("settingsPressKey")) : `${esc(keyLabel(keyFor(action)))} · ${esc(t("settingsRebind"))}`}
      </button>
    </div>`).join("");
  settingsContent.innerHTML = `
    <section class="settings-section">
      <h3>${esc(t("settingsAudio"))}</h3>
      <label class="settings-slider">
        <span>${esc(t("settingsVolume"))}</span>
        <input id="settingVolume" type="range" min="0" max="100" step="1" value="${settings.volume}">
        <b>${settings.volume}%</b>
      </label>
    </section>
    <section class="settings-section">
      <h3>${esc(t("settingsQuality"))}</h3>
      <div class="settings-segment" role="group" aria-label="${esc(t("settingsQuality"))}">
        ${["low", "medium", "high"].map(q => `<button type="button" data-quality="${q}" class="${settings.quality === q ? "active" : ""}">${esc(t(`settingsQuality${q[0].toUpperCase() + q.slice(1)}`))}</button>`).join("")}
      </div>
    </section>
    <section class="settings-section">
      <h3>${esc(t("settingsFullscreen"))}</h3>
      <button type="button" id="settingsFullscreenBtn">${esc(document.fullscreenElement ? t("settingsExitFullscreen") : t("settingsEnterFullscreen"))}</button>
    </section>
    <section class="settings-section">
      <h3>${esc(t("settingsLanguage"))}</h3>
      <select id="settingsLanguageSelect" aria-label="${esc(t("settingsLanguage"))}">
        ${Object.keys(i18n).map(lang => `<option value="${lang}" ${lang === currentLang ? "selected" : ""}>${esc(languageName(lang))}</option>`).join("")}
      </select>
    </section>
    <section class="settings-section">
      <h3>${esc(t("settingsControls"))}</h3>
      <div class="settings-keys">${keyRows}</div>
      <button type="button" class="secondary" id="settingsDefaultKeys">${esc(t("settingsDefaultKeys"))}</button>
    </section>
    <section class="settings-section danger">
      <h3>${esc(t("settingsResetSave"))}</h3>
      <p>${esc(t("settingsResetSaveDesc"))}</p>
      <button type="button" id="settingsResetSave">${esc(t("settingsResetSave"))}</button>
    </section>`;
  settingsContent.querySelector("#settingVolume")?.addEventListener("input", e => setSetting("volume", e.target.value));
  settingsContent.querySelectorAll("[data-quality]").forEach(button => button.addEventListener("click", () => setSetting("quality", button.dataset.quality)));
  settingsContent.querySelector("#settingsFullscreenBtn")?.addEventListener("click", toggleFullscreen);
  settingsContent.querySelector("#settingsLanguageSelect")?.addEventListener("change", e => setLanguage(e.target.value));
  settingsContent.querySelectorAll("[data-rebind]").forEach(button => button.addEventListener("click", () => {
    rebindingAction = button.dataset.rebind;
    renderSettingsContent();
  }));
  settingsContent.querySelector("#settingsDefaultKeys")?.addEventListener("click", resetKeyBindings);
  settingsContent.querySelector("#settingsResetSave")?.addEventListener("click", resetSaveFromSettings);
}

function languageName(lang) {
  return { en: "English", "zh-CN": "简体中文", "zh-TW": "繁體中文", ja: "日本語", ko: "한국어", es: "Español" }[lang] || lang;
}

function openPauseMenu({ save = true } = {}) {
  if (!state?.running || !pausePanel || !levelPanel?.classList.contains("hidden")) return;
  if (save) saveGame();
  state.paused = true;
  guidePanel?.classList.add("hidden");
  settingsPanel?.classList.add("hidden");
  applyStaticLanguage();
  pausePanel.classList.remove("hidden");
}

function closePauseMenu() {
  pausePanel?.classList.add("hidden");
  if (state?.running) {
    state.paused = false;
    state.last = performance.now();
  }
}

function returnCurrentRunToTitle() {
  if (!state?.running) return;
  saveGame();
  state.running = false;
  state.paused = false;
  pausePanel?.classList.add("hidden");
  onboardingHint?.classList.add("hidden");
  startPanel?.classList.remove("hidden");
  renderStartMenu();
}

async function restartCurrentRun() {
  const classId = state?.classId || "elementMage";
  pausePanel?.classList.add("hidden");
  await startWithClass(classId);
}

function openSettings(fromPause = false) {
  if (!settingsPanel) return;
  fromPause = fromPause === true;
  renderSettingsContent();
  settingsWasPaused = !!state?.paused;
  settingsReturnToPause = fromPause || (pausePanel && !pausePanel.classList.contains("hidden"));
  if (state?.running) state.paused = true;
  guidePanel?.classList.add("hidden");
  pausePanel?.classList.add("hidden");
  settingsPanel.classList.remove("hidden");
}

function closeSettingsPanel() {
  if (!settingsPanel) return;
  rebindingAction = null;
  settingsPanel.classList.add("hidden");
  if (state?.running && settingsReturnToPause) {
    settingsReturnToPause = false;
    openPauseMenu({ save: false });
  } else if (state?.running && !settingsWasPaused) {
    state.paused = false;
    state.last = performance.now();
  }
}
const rand = (a, b) => a + Math.random() * (b - a);
const pick = list => list[Math.floor(Math.random() * list.length)];
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const monsterAssetByName = {
  "史莱姆": "Slime.png",
  "骷髅兵": "Skeleton.png",
  "骷髅射手": "SkeletonArcher.png",
  "僵尸": "Zombie.png",
  "鬼魂": "Ghost.png",
  "野蛮人": "Barbarian.png",
  "Imps": "Imp.png",
  "Typhon": "Typhon.png",
  "树人": "Treant.png",
  "强盗": "Bandit.png",
  "暗精灵": "DarkElf.png",
  "独眼巨人": "Cyclops.png",
  "死亡骑士": "DeathKnight.png",
  "蝎狮": "Manticore.png",
  "比蒙巨兽": "Behemoth.png",
  "奇美拉": "Chimera.png",
  "海德拉": "Hydra.png",
  "耶梦加得": "Hydra.png",
  "芬里厄": "Behemoth.png",
  "克苏鲁随从": "Hydra.png",
  "Small Spider": "SmallSpider.png",
  "Big Spider": "BigSpider.png",
  "Jorogumo": "Jorogumo.png"
};
const assetMetrics = { created: 0, requested: 0, loaded: 0, failed: 0 };
window.ElementalSurvivalAssetMetrics = assetMetrics;

function requestAssetImage(img) {
  if (!img?._assetSrc) return Promise.resolve(img);
  if (img._assetPromise) return img._assetPromise;
  assetMetrics.requested += 1;
  // Canvas images never enter the DOM; the map already requests them on demand.
  // Native lazy loading would wait forever for a viewport intersection.
  img.decoding = "async";
  img._assetPromise = new Promise(resolve => {
    let settled = false;
    const finish = status => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      if (status === "load") assetMetrics.loaded += 1;
      if (status === "error") assetMetrics.failed += 1;
      resolve();
    };
    const timeout = window.setTimeout(() => finish("timeout"), 3500);
    img.addEventListener("load", () => finish("load"), { once: true });
    img.addEventListener("error", () => finish("error"), { once: true });
  }).then(() => {
    if (img.decode) img.decode().catch(() => {});
    return img;
  });
  img.src = img._assetSrc;
  return img._assetPromise;
}

function createAssetImage(src) {
  const img = new Image();
  img._assetSrc = src;
  assetMetrics.created += 1;
  return img;
}

function createLazyImageMap() {
  return new Proxy({}, {
    get(target, property, receiver) {
      const value = Reflect.get(target, property, receiver);
      if (value?._assetSrc) requestAssetImage(value);
      return value;
    }
  });
}

const monsterImages = createLazyImageMap();

for (const file of new Set(Object.values(monsterAssetByName))) {
  monsterImages[file] = createAssetImage(`./assets/monsters/${file}`);
}
const arrowImage = createAssetImage("./assets/monsters/Arrow.png");
const stoneImage = createAssetImage("./assets/monsters/StoneProjectile.png");
const effectImages = createLazyImageMap();
for (const [id, file] of Object.entries({ fireBreath: "FireBreath.png", breathOfFire: "BreathOfFire.png", blizzard: "Blizzard.png", absoluteZero: "AbsoluteZero.png", poisonCloud: "PoisonCloud.png", sandstorm: "Sandstorm.png", spiritTaming: "SpiritOrbit.png", blackPlague: "BlackPlague.png", virulentPlague: "VirulentPlague.png", chainLightning: "ChainLightning.png", thunderCloud: "ThunderCloud.png", forkLightning: "ForkLightning.png", fireball: "Fireball.png", slash: "Slash.png", dimensionalSlash: "DimensionalSlash.png", tornado: "Tornado.png", flameTornado: "FlameTornado.png", doom: "Doomsday.png", meteor: "Meteor.png", meteorExplosion: "MeteorExplosion.png", earthquake: "Earthquake.png", frostNova: "FrostNova.png", iceAge: "IceAge.png", lavaField: "LavaField.png", arrowRain: "ArrowRain.png", surge: "Surge.png", bloodSpear: "BloodSpear.png", painScream: "PainScream.png" })) {
  effectImages[id] = createAssetImage(`./assets/effects/${file.replace(/\.png$/i, ".webp")}`);
}
const terrainImages = createLazyImageMap();
for (const [id, file] of Object.entries({ forest: "ForestRealistic.png", pond: "SwampRealistic.png", desert: "DesertRealistic.png", grassland: "GrasslandRealistic.png", graveyard: "GraveyardRealistic.png", hell: "HellRealistic.png", snowfield: "SnowfieldRealistic.png" })) {
  const img = createAssetImage(`./assets/terrains/${file.replace(/\.png$/i, ".webp")}`);
  img.addEventListener("load", () => { worldMapCanvas = null; });
  terrainImages[id] = img;
}
const npcImages = createLazyImageMap();
for (const [id, file] of Object.entries({ blackMarket: "BlackMarketMerchant.png", altar: "SacrificeAltar.png" })) {
  npcImages[id] = createAssetImage(`./assets/npcs/${file.replace(/\.png$/i, ".webp")}`);
}
const followerAssetById = { furnace: "FurnaceSpirit.png", balrog: "Balrog.png", lotus: "RedLotusBeast.png", rock: "RockSpirit.png", golem: "Golem.png", giant: "MountainGiant.png", skeleton: "SkeletonFollower.png", skeletonWarrior: "SkeletonWarrior.png", reaper: "DeathReaper.png", militia: "Militia.png", swordsman: "Swordsman.png", knight: "Knight.png", rogueGirl: "RogueGirl.png", assassinGirl: "AssassinGirl.png", ninjaGirl: "NinjaGirl.png", pixie: "Pixie.png", flowerFairy: "FlowerFairy.png", fairyPrincess: "FairyPrincess.png", ghostFollower: "GhostFollower.png", wraith: "Wraith.png", banshee: "Banshee.png", littleDemon: "LittleDemon.png", demonFollower: "DemonFollower.png", hellKing: "HellKing.png", ghoul: "Ghoul.png", abomination: "Abomination.png", abominationGiant: "AbominationGiant.png", spider: "SmallSpider.png", bigSpider: "BigSpider.png", jorogumo: "Jorogumo.png", treantGuardian: "TreantGuardian.png" };
const followerImages = createLazyImageMap();
for (const file of new Set(Object.values(followerAssetById))) {
  followerImages[file] = createAssetImage(`./assets/followers/${file.replace(/\.png$/i, ".webp")}`);
}
const classAssetById = {
  elementMage: "GrandWitch.png",
  necromancer: "Necromancer.png",
  roundTableKnight: "RoundTableKnight.png",
  elf: "Elf.png",
  vampirePrincess: "VampirePrincess.png",
  hellLord: "HellLord.png",
  iceDragonDaughter: "IceDragonDaughter.png"
};
const classCastAssetById = {
  elementMage: "GrandWitchCast.png"
};
const classImages = createLazyImageMap();
for (const file of new Set([...Object.values(classAssetById), ...Object.values(classCastAssetById)])) {
  classImages[file] = createAssetImage(`./assets/classes/${file.replace(/\.png$/i, ".webp")}`);
}
// Character portraits stay on the class-select screen; combat uses compact pixel-art sprites.
const classBattleSpriteById = {
  elementMage: "ElementMagePixel.png",
  necromancer: "NecromancerPixel.png",
  roundTableKnight: "RoundTableKnightPixel.png",
  elf: "ElfPixel.png",
  vampirePrincess: "VampirePrincessPixel.png",
  hellLord: "HellLordPixel.png",
  iceDragonDaughter: "IceDragonDaughterPixel.png"
};
const classBattleSprites = createLazyImageMap();
for (const file of new Set(Object.values(classBattleSpriteById))) {
  classBattleSprites[file] = createAssetImage(`./assets/player-pixels/${file.replace(/\.png$/i, ".webp")}`);
}

function ensureRunAssets(classId) {
  const classFile = classBattleSpriteById[classId] || classBattleSpriteById.elementMage;
  return Promise.all([
    requestAssetImage(classBattleSprites[classFile]),
    requestAssetImage(arrowImage),
    ...Object.keys(terrainImages).map(id => requestAssetImage(terrainImages[id]))
  ]);
}

const terrains = [
  { id: "forest", name: "森林", tint: "#26351f", note: "火系蔓延+35%，风系伤害-20%", mod: { fireArea: 1.35, windDamage: 0.8 } },
  { id: "pond", name: "池塘", tint: "#19323a", note: "火系范围-25%，冰系伤害+35%", mod: { fireArea: 0.75, iceDamage: 1.35 } },
  { id: "desert", name: "沙漠", tint: "#5b4524", note: "风系伤害+35%", mod: { windDamage: 1.35 } },
  { id: "grassland", name: "草原", tint: "#3a4825", note: "均衡地形", mod: {} },
  { id: "graveyard", name: "墓地", tint: "#2c2e35", note: "亡灵更密集", mod: { undeadRate: 1.4 } },
  { id: "hell", name: "地狱", tint: "#3d1812", note: "火系伤害+25%，怪物更快", mod: { fireDamage: 1.25, monsterSpeed: 1.18 } },
  { id: "snowfield", name: "雪原", tint: "#aebfba", note: "冰系范围+25%，火系伤害-15%", mod: { iceArea: 1.25, fireDamage: 0.85 } }
];

const terrainById = Object.fromEntries(terrains.map(t => [t.id, t]));
// 2048² keeps the cached world texture near 16 MB instead of ~64 MB on mobile GPUs.
const WORLD_MAP_SIZE = 2048;
const WORLD_MAP_SAMPLE = 8;
let worldMapCanvas = null;

const biomeProfiles = [
  { id: "grassland", x: 0.48, y: 0.52, sx: 0.48, sy: 0.38, base: 0.22, color: [82, 96, 58] },
  { id: "forest", x: 0.22, y: 0.25, sx: 0.25, sy: 0.24, base: 0.02, color: [34, 54, 38] },
  { id: "desert", x: 0.79, y: 0.66, sx: 0.28, sy: 0.25, base: 0.01, color: [137, 108, 68] },
  { id: "snowfield", x: 0.62, y: 0.17, sx: 0.27, sy: 0.22, base: 0.01, color: [153, 168, 174] },
  { id: "pond", x: 0.23, y: 0.72, sx: 0.27, sy: 0.22, base: 0.01, color: [35, 49, 43] },
  { id: "graveyard", x: 0.43, y: 0.82, sx: 0.24, sy: 0.18, base: 0.01, color: [57, 57, 53] },
  { id: "hell", x: 0.83, y: 0.27, sx: 0.24, sy: 0.2, base: 0.01, color: [47, 29, 25] }
];

function terrainAt(x, y) {
  return terrainById[dominantBiomeAt(x, y).id] || terrainById.grassland;
}

function hash2(x, y) {
  let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ 0x5f3759df;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return n ^ (n >>> 16);
}

function hashUnit(seed, salt) {
  let n = Math.imul(seed ^ Math.imul(salt, 1597334677), 1274126177);
  n = (n ^ (n >>> 16)) >>> 0;
  return n / 4294967295;
}

function wrappedDelta(a, b) {
  let d = a - b;
  if (d > 0.5) d -= 1;
  if (d < -0.5) d += 1;
  return d;
}

function smoothstep(t) {
  t = clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
}

function mapNoise(x, y, scale, salt = 0) {
  const sx = x * scale;
  const sy = y * scale;
  const ix = Math.floor(sx);
  const iy = Math.floor(sy);
  const fx = smoothstep(sx - ix);
  const fy = smoothstep(sy - iy);
  const a = hashUnit(hash2(ix, iy), salt);
  const b = hashUnit(hash2(ix + 1, iy), salt);
  const c = hashUnit(hash2(ix, iy + 1), salt);
  const d = hashUnit(hash2(ix + 1, iy + 1), salt);
  const top = a + (b - a) * fx;
  const bottom = c + (d - c) * fx;
  return top + (bottom - top) * fy;
}

function biomeBlendAt(x, y) {
  const u = positiveMod(x, WORLD_MAP_SIZE) / WORLD_MAP_SIZE;
  const v = positiveMod(y, WORLD_MAP_SIZE) / WORLD_MAP_SIZE;
  const warpX = Math.sin(v * Math.PI * 4.1 + mapNoise(u, v, 7, 3) * 5.8) * 0.035 + (mapNoise(u, v, 4, 11) - 0.5) * 0.065;
  const warpY = Math.cos(u * Math.PI * 3.7 + mapNoise(u, v, 6, 5) * 5.4) * 0.03 + (mapNoise(u, v, 4, 19) - 0.5) * 0.06;
  const samples = biomeProfiles.map(biome => {
    const dx = wrappedDelta(u + warpX, biome.x);
    const dy = wrappedDelta(v + warpY, biome.y);
    const d = (dx * dx) / (biome.sx * biome.sx) + (dy * dy) / (biome.sy * biome.sy);
    const edgeNoise = (mapNoise(u + biome.x, v + biome.y, 9, biome.id.length * 17) - 0.5) * 0.16;
    const ridge = Math.sin((u * 5.7 + v * 4.8 + biome.x * 9.1) * Math.PI * 2) * 0.04;
    return { ...biome, weight: Math.max(0.001, biome.base + Math.exp(-d * 1.42) + edgeNoise + ridge) };
  });
  let total = 0;
  let dominant = samples[0];
  for (const sample of samples) {
    total += sample.weight;
    if (sample.weight > dominant.weight) dominant = sample;
  }
  const color = [0, 0, 0];
  for (const sample of samples) {
    const w = sample.weight / total;
    color[0] += sample.color[0] * w;
    color[1] += sample.color[1] * w;
    color[2] += sample.color[2] * w;
  }
  samples.sort((a, b) => b.weight - a.weight);
  return { dominant, second: samples[1], samples, color };
}

function dominantBiomeAt(x, y) {
  return biomeBlendAt(x, y).dominant;
}

function timeGrowth() {
  return 1 + Math.floor((state?.time || 0) / 60) * 0.1;
}

function experienceRequired(level) {
  const safeLevel = clamp(Math.floor(level || 1), 1, PLAYER_LEVEL_CAP);
  let early = 32;
  for (let i = 1; i < Math.min(safeLevel, 10); i++) early = Math.floor(early * 1.22 + 12);
  const late = Math.max(0, safeLevel - 10);
  return early + 22 * late + 2 * late * late;
}

function lateMonsterGrowth() {
  return 1 + Math.min(1.6, Math.max(0, classLevel() - 20) * 0.02);
}

function monsterExperienceValue(m) {
  const base = Number.isFinite(m.xp) ? Math.max(0, m.xp) : 0;
  const levelBonus = 1 + Math.min(3, Math.max(0, classLevel() - 20) * 0.08);
  return Math.round(base * Math.min(6, timeGrowth()) * levelBonus);
}

function followerLimit() {
  return BASE_FOLLOWER_LIMIT + (state?.player?.followerLimitBonus || 0);
}

function permanentFollowerCount() {
  return (state?.followers || []).filter(f => !f.summoned).length;
}

function classLevel() {
  return state?.player?.level || 1;
}

function isElementMagic(element) {
  return ["fire", "ice", "wind", "earth", "lightning", "arcane", "poison"].includes(element);
}

const SKILL_POWER_MULT = 1.25;
const FUSION_DAMAGE_MULT = 1.35;
const FUSION_AREA_MULT = 1.25;
const ENEMY_DAMAGE_MULT = 3;
const PLAYER_SIZE_MULT = 1.22;
const MONSTER_SIZE_MULT = 1.2;
const MOBILE_PERFORMANCE_MODE = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
const MAX_MONSTERS = MOBILE_PERFORMANCE_MODE ? 92 : 150;
const MAX_EFFECTS = MOBILE_PERFORMANCE_MODE ? 90 : 145;
const MAX_ZONES = MOBILE_PERFORMANCE_MODE ? 46 : 68;

function isFusionSkill(id) {
  return ["flameTornado", "doom", "absoluteZero", "lightningStorm", "iceRing", "forkLightning", "virulentPlague", "iceAge", "breathOfFire", "dimensionalSlash"].includes(id);
}

const skillBook = {
  fireBreath: { name: "喷火", element: "fire", cd: 0.62, damage: 16, area: 165, type: "cone", desc: "持续喷出锥形火焰并附加烧伤" },
  tornado: { name: "龙卷风", element: "wind", cd: 2.6, damage: 18, area: 95, type: "orb", desc: "移动的旋转风暴" },
  meteor: { name: "陨石坠落", element: "fire", cd: 5.2, damage: 70, area: 120, type: "meteor", desc: "大范围冲击伤害" },
  lavaField: { name: "熔岩地带", element: "fire", cd: 5.0, damage: 18, area: 155, type: "cloud", desc: "燃烧的熔岩地面" },
  blizzard: { name: "暴风雪", element: "ice", cd: 4.6, damage: 15, area: 170, type: "aura", desc: "冰系伤害并减速" },
  frostNova: { name: "霜冻新星", element: "ice", cd: 4.8, damage: 35, area: 160, type: "nova", desc: "冻结附近敌人" },
  thunderCloud: { name: "雷击", element: "lightning", cd: 2.1, damage: 34, area: 260, type: "strike", desc: "随机打击范围内 2 x 技能等级个敌人" },
  earthquake: { name: "地震", element: "earth", cd: 5.4, damage: 48, area: 220, type: "quake", desc: "施法者周围地震波" },
  fireball: { name: "火球术", element: "fire", cd: 2.4, damage: 32, area: 0, type: "fireball", desc: "沿直线穿透敌人，数量随等级增加" },
  arrowRain: { name: "箭雨", element: "physical", cd: 4.9, damage: 38, area: 155, type: "arrowRain", desc: "在区域内召唤箭雨" },
  spiritTaming: { name: "驭灵术", element: "arcane", cd: 0, damage: 60, area: 92, type: "spiritOrbit", desc: "幽灵环绕英雄，冲向附近敌人后返回" },
  chainLightning: { name: "连锁闪电", element: "lightning", cd: 2.8, damage: 29, area: 250, type: "chain", desc: "在附近敌人之间跳跃，最多 2 x 等级次" },
  poisonCloud: { name: "毒气云", element: "poison", cd: 4.1, damage: 13, area: 145, type: "cloud", desc: "逐渐扩大的毒雾区域" },
  blackPlague: { name: "黑死病", element: "poison", cd: 5.6, damage: 56, area: 150, type: "plagueBolt", desc: "瘟疫弹道命中后爆发为疾病云" },
  virulentPlague: { name: "恶性瘟疫", element: "poison", cd: 5.2, damage: 62, area: 175, type: "virulentPlague", desc: "分裂为六团扩散瘟疫，造成持续伤害和减速" },
  sandstorm: { name: "沙尘暴", element: "wind", cd: 4.4, damage: 20, area: 185, type: "aura", desc: "跟随玩家并致盲敌人" },
  cleave: { name: "劈砍", element: "physical", cd: 2.1, damage: 45, area: 155, type: "cleave", desc: "向前方横扫近战斩击" },
  bloodSpear: { name: "鲜血之矛", element: "physical", cd: 2.1, damage: 64, area: 220, type: "bloodRect", desc: "从脚下扩散 45 度扇形鲜血之矛" },
  painScream: { name: "痛苦尖叫", element: "arcane", cd: 5.1, damage: 34, area: 210, type: "fearCone", desc: "恐惧敌人并迫使他们逃离" },
  ward: { name: "防御结界", element: "arcane", cd: 12, damage: 0, area: 0, type: "ward", desc: "短时间格挡远程伤害" },
  flameTornado: { name: "火龙卷", element: "fire", cd: 2.0, damage: 42, area: 165, type: "orb", desc: "大范围牵引火龙卷并附加烧伤" },
  doom: { name: "末日审判", element: "fire", cd: 10.5, damage: 185, area: 760, type: "doom", desc: "终极全屏火焰冲击波" },
  absoluteZero: { name: "绝对零度", element: "ice", cd: 0, damage: 44, area: 245, type: "absoluteZero", desc: "跟随角色的永久冰霜光环，首次命中冻结敌人" },
  lightningStorm: { name: "闪电风暴", element: "lightning", cd: 1.55, damage: 48, area: 330, type: "strike", desc: "强化雷云" },
  forkLightning: { name: "叉状闪电", element: "lightning", cd: 2.35, damage: 86, area: 420, type: "forkLightning", desc: "由 7 级喷火与连锁闪电合成的分叉闪电" },
  iceRing: { name: "冰暴之环", element: "ice", cd: 3.6, damage: 58, area: 180, type: "nova", desc: "环形冰爆" },
  iceAge: { name: "冰河期", element: "ice", cd: 6.2, damage: 86, area: 260, type: "iceAge", desc: "冰箭雨落下并触发多个冻结霜冻新星" },
  breathOfFire: { name: "火之呼吸", element: "fire", cd: 2.45, damage: 64, area: 245, type: "fireBreathBarrage", desc: "由 7 级痛苦尖叫与喷火合成的多段大范围喷火" },
  dimensionalSlash: { name: "次元斩", element: "arcane", cd: 6.8, damage: 165, area: 760, type: "dimensionalSlash", desc: "由 7 级地震与劈砍合成的全屏空间斩击" }
};

const followersBook = [
  { id: "furnace", name: "Furnace Spirit", tier: 1, element: "fire", damage: 13, range: 190 },
  { id: "balrog", name: "Balrog", tier: 2, element: "fire", damage: 24, range: 150 },
  { id: "lotus", name: "Red Lotus Beast", tier: 3, element: "fire", damage: 55, range: 240 },
  { id: "rock", name: "Rock Spirit", tier: 1, element: "earth", damage: 12, range: 120 },
  { id: "golem", name: "Golem", tier: 2, element: "earth", damage: 22, range: 230 },
  { id: "giant", name: "Mountain Giant", tier: 3, element: "earth", damage: 43, range: 260 },
  { id: "skeleton", name: "Skeleton", tier: 1, element: "physical", damage: 16, range: 86 },
  { id: "skeletonWarrior", name: "Skeleton Warrior", tier: 2, element: "physical", damage: 28, range: 104 },
  { id: "reaper", name: "Reaper", tier: 3, element: "arcane", damage: 46, range: 128 },
  { id: "militia", name: "Militia", tier: 1, element: "physical", damage: 15, range: 92 },
  { id: "swordsman", name: "Swordsman", tier: 2, element: "physical", damage: 29, range: 112 },
  { id: "knight", name: "Knight", tier: 3, element: "physical", damage: 48, range: 132 },
  { id: "rogueGirl", name: "Rogue Girl", tier: 1, element: "physical", damage: 18, range: 96 },
  { id: "assassinGirl", name: "Assassin Girl", tier: 2, element: "poison", damage: 34, range: 112 },
  { id: "ninjaGirl", name: "Ninja Girl", tier: 3, element: "poison", damage: 54, range: 138 },
  { id: "pixie", name: "Pixie", tier: 1, element: "poison", damage: 14, range: 230 },
  { id: "flowerFairy", name: "Flower Fairy", tier: 2, element: "poison", damage: 26, range: 250 },
  { id: "fairyPrincess", name: "Fairy Princess", tier: 3, element: "poison", damage: 40, range: 270 },
  { id: "ghostFollower", name: "Ghost", tier: 1, element: "arcane", damage: 17, range: 120 },
  { id: "wraith", name: "Wraith", tier: 2, element: "arcane", damage: 31, range: 145 },
  { id: "banshee", name: "Banshee", tier: 3, element: "arcane", damage: 46, range: 220 },
  { id: "littleDemon", name: "Little Demon", tier: 1, element: "fire", damage: 18, range: 92 },
  { id: "demonFollower", name: "Demon", tier: 2, element: "fire", damage: 34, range: 245 },
  { id: "hellKing", name: "Hell King", tier: 3, element: "fire", damage: 56, range: 275 },
  { id: "ghoul", name: "Ghoul", tier: 1, element: "physical", damage: 20, range: 92 },
  { id: "abomination", name: "Abomination", tier: 2, element: "poison", damage: 38, range: 116, regen: 10 },
  { id: "abominationGiant", name: "Abomination Giant", tier: 3, element: "poison", damage: 62, range: 260, regen: 20 },
  { id: "spider", name: "Small Spider", tier: 1, element: "poison", damage: 16, range: 94 },
  { id: "bigSpider", name: "Big Spider", tier: 2, element: "poison", damage: 31, range: 112 },
  { id: "jorogumo", name: "Jorogumo", tier: 3, element: "poison", damage: 54, range: 156 }
];

const followerById = Object.fromEntries(followersBook.map(f => [f.id, f]));
const followerByName = Object.fromEntries(followersBook.map(f => [f.name, f]));
const followerEvolvesTo = { furnace: "balrog", balrog: "lotus", rock: "golem", golem: "giant", skeleton: "skeletonWarrior", skeletonWarrior: "reaper", militia: "swordsman", swordsman: "knight", rogueGirl: "assassinGirl", assassinGirl: "ninjaGirl", pixie: "flowerFairy", flowerFairy: "fairyPrincess", ghostFollower: "wraith", wraith: "banshee", littleDemon: "demonFollower", demonFollower: "hellKing", ghoul: "abomination", abomination: "abominationGiant", spider: "bigSpider", bigSpider: "jorogumo" };
const followerChoices = followersBook.filter(f => f.tier === 1);

const gearBook = [
  { name: "星火法杖", rarity: "uncommon", desc: "攻击力+12%", apply: s => s.damage *= 1.12 },
  { name: "扩散棱镜", rarity: "rare", desc: "范围+14%，攻击力+6%", apply: s => { s.area *= 1.14; s.damage *= 1.06; } },
  { name: "疾咏指环", rarity: "epic", desc: "攻速+12%，范围+6%", apply: s => { s.cooldown *= 0.88; s.area *= 1.06; } },
  { name: "冷月沙漏", rarity: "rare", desc: "冷却-12%，范围-4%", apply: s => { s.cooldown *= 0.88; s.area *= 0.96; } },
  { name: "符文胸甲", rarity: "common", desc: "防御力+3", apply: s => s.defense += 3 },
  { name: "守望军旗", rarity: "uncommon", desc: "群体减伤+8%", apply: s => s.groupReduce += 0.08 },
  { name: "踏风靴", rarity: "common", desc: "移速+10%", apply: s => s.speed *= 1.1 },
  { name: "女巫扫帚", rarity: "common", desc: "移速+10%", apply: s => { s.speed *= 1.1; } },
  { name: "喷气式背包", rarity: "rare", desc: "移速+15%", apply: s => { s.speed *= 1.15; } },
  { name: "焰纹宝珠", rarity: "rare", desc: "火伤+18%", apply: s => s.fire *= 1.18 },
  { name: "霜银吊坠", rarity: "rare", desc: "冰伤+18%", apply: s => s.ice *= 1.18 },
  { name: "复苏藤环", rarity: "common", desc: "生命恢复+0.8/秒", apply: s => s.regen += 0.8 },
  { name: "Chronos Amulet", rarity: "epic", icon: "ChronosAmulet.png", desc: "Cooldown -10%", apply: s => { s.cooldown *= 0.9; } },
  { name: "Time Pocket Watch", rarity: "rare", icon: "TimePocketWatch.png", desc: "Cooldown -6%", apply: s => { s.cooldown *= 0.94; } },
  { name: "Time Sand", rarity: "common", icon: "TimeSand.png", desc: "Cooldown -3%", apply: s => { s.cooldown *= 0.97; } },
  { name: "Mana Source", rarity: "rare", icon: "ManaSource.png", desc: "All friendly skill cooldown -3%", apply: s => { s.cooldown *= 0.97; s.followerCooldown = (s.followerCooldown || 1) * 0.97; } },
  { name: "War Horn", rarity: "rare", icon: "WarHorn.png", desc: "Follower attack aura +12%", apply: s => { s.followerAttackAuraGear = (s.followerAttackAuraGear || 0) + 0.12; } },
  { name: "War Drum", rarity: "common", icon: "WarDrum.png", desc: "Follower move speed aura +10%", apply: s => { s.followerMoveAura = (s.followerMoveAura || 0) + 0.1; } },
  { name: "The Art of War", rarity: "rare", desc: "Follower limit +1", apply: s => { s.followerLimitBonus = (s.followerLimitBonus || 0) + 1; } },
  { name: "Arcane Ring", rarity: "common", desc: "Magic damage +10%", apply: s => { s.damage *= 1.1; } },
  { name: "Fire Spirit Orb", rarity: "rare", desc: "Fire magic damage +20%", apply: s => { s.fire *= 1.2; } },
  { name: "Ice Crystal", rarity: "rare", desc: "Ice magic damage +20%", apply: s => { s.ice *= 1.2; } },
  { name: "牧灵之笛", rarity: "common", desc: "驭灵术幽灵数量 +4", apply: s => { s.spiritBonus = (s.spiritBonus || 0) + 4; } },
  { name: "回春法杖", rarity: "rare", desc: "Area healing +2 HP/sec", apply: s => { s.healAura = (s.healAura || 0) + 2; s.healAuraRange = Math.max(s.healAuraRange || 0, 190); } },
  { name: "蝎狮尾针", rarity: "legendary", desc: "Dead enemies have 75% chance to explode", apply: s => { s.deathExplosionChance = Math.min(1, (s.deathExplosionChance || 0) + 0.75); } },
  { name: "增幅器", rarity: "rare", desc: "Magic area +10%", apply: s => { s.area *= 1.1; } },
  { name: "火药", rarity: "common", desc: "Magic area +5%", apply: s => { s.area *= 1.05; } },
  { name: "放射元素", rarity: "epic", desc: "Magic area +15%, duration +10%", apply: s => { s.area *= 1.15; s.duration = (s.duration || 1) * 1.1; } },
  { name: "太阳镜", rarity: "common", desc: "Crit chance +3%", apply: s => { s.crit += 0.03; } },
  { name: "彩虹挂饰", rarity: "rare", desc: "Crit chance +10%", apply: s => { s.crit += 0.10; } },
  { name: "袖箭", rarity: "epic", desc: "Crit chance +15%", apply: s => { s.crit += 0.15; } },
  { name: "处刑者之斧", rarity: "epic", desc: "Crit damage +100%", apply: s => { s.critMul += 1.0; } },
  { name: "影子风衣", rarity: "rare", desc: "Ranged attack dodge +50%", apply: s => { s.rangedDodgeChance = Math.max(s.rangedDodgeChance || 0, 0.5); } },
  { name: "三尖两刃刀", rarity: "common", desc: "Crit damage +30%", apply: s => { s.critMul += 0.3; } },
  { name: "盗贼匕首", rarity: "rare", desc: "Crit chance +6%, crit damage +20%", apply: s => { s.crit += 0.06; s.critMul += 0.2; } },
  { name: "奥数指环", rarity: "common", desc: "攻击力+10%", apply: s => { s.damage *= 1.1; } },
  { name: "紧急医疗包", rarity: "common", desc: "生命恢复+3/秒", apply: s => { s.regen += 3; } },
  { name: "比蒙之心", rarity: "epic", desc: "最大生命+40%，生命恢复+10/秒", apply: s => { const gain = Math.round(s.maxHp * 0.4); s.maxHp += gain; s.hp += gain; s.regen += 10; } },
  { name: "便携铁匠铺", rarity: "rare", desc: "全部友方单位减伤+10%", apply: s => { s.groupReduce += 0.10; } },
  { name: "血袋", rarity: "common", desc: "最大生命+40", apply: s => { s.maxHp += 40; s.hp += 40; } },
  { name: "混乱之雨", rarity: "epic", desc: "陨石坠落分两轮降落，每块威力降低", apply: s => { s.chaosRain = true; } },
  { name: "空间扭曲外套", rarity: "epic", desc: "50% chance to reflect ranged attacks", apply: s => { s.rangedReflectChance = Math.max(s.rangedReflectChance || 0, 0.5); } },
  { name: "招财猫", rarity: "common", desc: "Gold gain +10%", apply: s => { s.goldGainBonus = (s.goldGainBonus || 0) + 0.10; } },
  { name: "优惠券", rarity: "rare", desc: "每次访问黑市时随机一个商品五折。", apply: s => { s.marketCoupon = true; } },
  { name: "苍风羽饰", rarity: "uncommon", desc: "风伤+15%，移速+5%", apply: s => { s.wind *= 1.15; s.speed *= 1.05; } },
  { name: "雷鸣护符", rarity: "rare", desc: "雷伤+18%，冷却-4%", apply: s => { s.lightning *= 1.18; s.cooldown *= 0.96; } },
  { name: "石肤护符", rarity: "common", desc: "最大生命+25，防御力+2", apply: s => { s.maxHp += 25; s.hp += 25; s.defense += 2; } },
  { name: "战地绷带", rarity: "common", desc: "最大生命+20，生命恢复+1.2/秒", apply: s => { s.maxHp += 20; s.hp += 20; s.regen += 1.2; } },
  { name: "召唤师徽章", rarity: "rare", desc: "随从攻速+10%，随从攻击光环+8%", apply: s => { s.followerCooldown *= 0.9; s.followerAttackAuraGear = (s.followerAttackAuraGear || 0) + 0.08; } },
  { name: "聚焦透镜", rarity: "uncommon", desc: "攻击力+9%，范围-4%", apply: s => { s.damage *= 1.09; s.area *= 0.96; } },
  { name: "贪婪钱袋", rarity: "uncommon", desc: "金币获取+20%", apply: s => { s.goldGainBonus = (s.goldGainBonus || 0) + 0.20; } },
  { name: "星尘法典", rarity: "epic", desc: "攻击力+10%，技能持续时间+15%", apply: s => { s.damage *= 1.10; s.duration *= 1.15; } },
  { name: "备用心脏", rarity: "epic", desc: "最大生命+100，死亡时重生一次", apply: s => { s.maxHp += 100; s.hp += 100; s.reviveCharges = (s.reviveCharges || 0) + 1; } }
];

const gearRarityInfo = {
  common: { label: "普通", weight: 56, color: "#e5e7eb" },
  uncommon: { label: "优秀", weight: 30, color: "#8df29f" },
  rare: { label: "稀有", weight: 11, color: "#83c7ff" },
  epic: { label: "史诗", weight: 3, color: "#d58cff" },
  legendary: { label: "传说", weight: 1, color: "#ffb84d" }
};

function rarityLabel(id) {
  return t(`rarity_${id}`) || gearRarityInfo[id]?.label || id;
}

function ownedGearNames() {
  const gear = new Set(state?.gear || []);
  for (const item of state?.items || []) {
    for (const entry of gearBook) {
      if (item === entry.name || item.includes(entry.name)) gear.add(entry.name);
    }
  }
  return gear;
}

function pickGearByRarity(excluded = new Set()) {
  const owned = ownedGearNames();
  const pool = gearBook.filter(gear => !owned.has(gear.name) && !excluded.has(gear.name));
  if (!pool.length) return null;
  const total = pool.reduce((sum, gear) => sum + (gearRarityInfo[gear.rarity]?.weight || 1), 0);
  let roll = Math.random() * total;
  for (const gear of pool) {
    roll -= gearRarityInfo[gear.rarity]?.weight || 1;
    if (roll <= 0) return gear;
  }
  return pool[pool.length - 1];
}

function gearTitle(gear) {
  const rarity = gearRarityInfo[gear.rarity] || gearRarityInfo.common;
  return `[${rarityLabel(gear.rarity)}] ${gear.name}`;
}

function applyUniqueGear(gear, source = "") {
  if (!gear) return false;
  state.gear = state.gear || [];
  if (state.gear.includes(gear.name)) return false;
  gear.apply(state.player);
  state.gear.push(gear.name);
  state.items.push(source ? `${source}: ${gearTitle(gear)}` : gearTitle(gear));
  return true;
}

const artifactBook = [
  { name: "荆棘王冠", desc: "群体反伤", apply: s => s.thorns += 10 },
  { name: "永恒沙漏", desc: "大幅减冷却", apply: s => s.cooldown *= 0.72 },
  { name: "Chronos Clock", desc: "Cooldown -15%, skill duration +10%", apply: s => { s.cooldown *= 0.85; s.duration = (s.duration || 1) * 1.1; } },
  { name: "审判之眼", desc: "暴击+15%，爆伤+50%", apply: s => { s.crit += 0.15; s.critMul += 0.5; } },
  { name: "泰坦心脏", desc: "最大生命+150", apply: s => { s.maxHp += 150; s.hp += 150; } },
  { name: "星界罗盘", desc: "魔法范围+28%", apply: s => s.area *= 1.28 },
  { name: "圣泉圣杯", desc: "周期群体治疗", apply: s => s.healPulse = true },
  { name: "民心所向", desc: "随从上限+3", apply: s => s.followerLimitBonus = (s.followerLimitBonus || 0) + 3 }
];

const monsterBook = [
  ["史莱姆", "#73d56c", 18, 28, 7, "normal"],
  ["骷髅兵", "#d6d0bd", 28, 36, 9, "undead"],
  ["骷髅射手", "#e7ddb2", 16, 34, 8, "ranged"],
  ["僵尸", "#8fa86b", 45, 22, 10, "undead"],
  ["鬼魂", "#b8d7ff", 24, 44, 9, "ghost"],
  ["野蛮人", "#d09062", 42, 42, 12, "normal"],
  ["Imps", "#ff7051", 14, 88, 10, "demon"],
  ["树人", "#577a45", 95, 18, 19, "normal"],
  ["强盗", "#92816d", 36, 42, 11, "normal"],
  ["暗精灵", "#8e79d6", 28, 82, 14, "ranged"]
];

const eliteBook = [
  ["独眼巨人", "#c98c5b", 310, 28, 80, "elite"],
  ["死亡骑士", "#526070", 260, 42, 88, "elite"],
  ["蝎狮", "#a86b45", 210, 76, 92, "poisonElite"]
];

const bossBook = [
  ["比蒙巨兽", "#9a7252", 900, 24, 250],
  ["海德拉", "#577f42", 1100, 26, 280],
  ["耶梦加得", "#4d8b66", 1800, 30, 500],
  ["芬里厄", "#cfd6df", 1500, 52, 500],
  ["克苏鲁随从", "#446b69", 1650, 34, 500]
];

const classBook = {
  elementMage: {
    name: "大魔女",
    icon: "GrandWitch.png",
    innate: "元素精通",
    desc: "先天：元素魔法伤害每级 +1%。初始技能：连锁闪电。",
    skills: ["chainLightning"],
    apply(player) {
      player.fire *= 1.08;
      player.arcane *= 1.06;
    }
  },
  necromancer: {
    name: "死灵法师",
    icon: "Necromancer.png",
    innate: "亡者复生",
    desc: "先天：击杀敌人最高 5% 几率转化为骷髅兵随从。初始技能：驭灵术。",
    skills: ["spiritTaming"],
    apply(player) {
      player.arcane *= 1.12;
      player.poison *= 1.06;
      player.maxHp += 20;
      player.hp += 20;
    }
  },
  roundTableKnight: {
    name: "元帅",
    icon: "RoundTableKnight.png",
    innate: "圆桌光环",
    desc: "先天：每级提供 +1% 攻击光环和 1% 群体减伤。初始技能：劈砍。",
    skills: ["cleave"],
    apply(player) {
      player.maxHp += 55;
      player.hp += 55;
      player.defense += 8;
      player.damage *= 1.05;
    }
  },
  elf: {
    name: "精灵",
    icon: "Elf.png",
    innate: "森林回春",
    desc: "先天：附近友方每秒恢复等级 / 3 生命。初始技能：箭雨。",
    skills: ["arrowRain"],
    apply(player) {
      player.speed += 28;
      player.physical = (player.physical || 1) * 1.16;
      player.area *= 1.05;
    }
  },
  vampirePrincess: {
    name: "吸血鬼公主",
    icon: "VampirePrincess.png",
    innate: "鲜血光环",
    desc: "先天：攻击造成伤害时吸血。初始技能：鲜血之矛。",
    skills: ["bloodSpear"],
    apply(player) {
      player.maxHp += 35;
      player.hp += 35;
      player.regen += 1.15;
      player.poison *= 1.15;
      player.crit += 0.04;
    }
  },
  hellLord: {
    name: "地狱领主",
    icon: "HellLord.png",
    innate: "地狱之息",
    desc: "先天：附近敌人每秒受到 2 x 等级的火焰伤害。初始技能：熔岩地带。",
    skills: ["lavaField"],
    apply(player) {
      player.fire *= 1.24;
      player.damage *= 1.1;
      player.maxHp += 30;
      player.hp += 30;
    }
  },
  iceDragonDaughter: {
    name: "冰龙之女",
    icon: "IceDragonDaughter.png",
    innate: "极寒领域",
    desc: "先天：暴风雪范围内的敌人随等级降低移速、攻速和弹道速度。初始技能：暴风雪。",
    skills: ["blizzard"],
    apply(player) {
      player.ice *= 1.24;
      player.area *= 1.08;
      player.maxHp += 24;
      player.hp += 24;
    }
  }
};

const fusionRecipes = [
  ["火龙卷", "龙卷风 Lv.7 + 喷火 Lv.7", "大范围牵引并造成烧伤。"],
  ["末日审判", "熔岩地带 Lv.7 + 陨石坠落 Lv.7 + 地震 Lv.7 + 献祭红莲星兽", "全屏火系冲击波。"],
  ["叉状闪电", "喷火 Lv.7 + 连锁闪电 Lv.7", "高伤害分叉闪电合成魔法。"],
  ["恶性瘟疫", "毒气云 Lv.7 + 黑死病 Lv.7", "分裂成 6 团向外扩散的瘟疫云。"],
  ["绝对零度", "暴风雪 Lv.7 + 霜冻新星 Lv.7", "持续跟随角色，冻结第一次受伤敌人。"],
  ["冰河期", "箭雨 Lv.7 + 霜冻新星 Lv.7", "冰箭坠落并在落点触发霜冻新星。"],
  ["火之呼吸", "痛苦尖叫 Lv.7 + 喷火 Lv.7", "更宽的喷火连续释放多波。"],
  ["次元斩", "地震 Lv.7 + 劈砍 Lv.7", "全屏次元斩击。"]
];

const localizedData = {
  en: {
    text: {
      "奇美拉巢穴": "Chimera Nest",
      "提丰裂隙": "Typhon Rift",
      "提丰": "Typhon",
      "冲锋": "Charge",
      "合成": "Fusion",
      "学习": "Learn",
      "棋子": "Piece",
      "宝箱": "Chest",
      "黑市": "Black Market",
      "献祭": "Sacrifice",
      "已购买": "Purchased",
      "靠近并按 E 购买随从和装备": "Approach and press E to buy followers and gear",
      "献祭祭坛": "Sacrifice Altar",
      "按 E 献祭一名随从": "Press E to sacrifice a follower",
      "金币不足": "Not enough gold",
      "随从已满": "Follower limit reached",
      "已拥有": "Already owned",
      "离开": "Leave",
      "反射": "Reflect",
      "未命中": "Miss",
      "冻结": "Frozen",
      "燃烧": "Burn",
      "疾病": "Disease",
      "闪避": "Dodge",
      "蛛网": "Web",
      "召唤小蜘蛛": "Summon Spider",
      "召唤恶魔": "Summon Demon",
      "树人守卫": "Treant Guardian",
      "苏醒": "awakens",
      "已苏醒": "awakened",
      "召唤倒计时": "summoning",
      "正在苏醒，立刻撤离！": "is awakening - retreat!",
      "降临倒计时": "arrives in",
      "秒": "seconds",
      "被唤醒": "awakened",
      "倒下": "fell",
      "消散": "fades",
      "神器重复": "Duplicate artifact",
      "优惠券已生效。": "Coupon applied.",
      "装备已售罄": "Gear sold out",
      "你已经拥有全部不可重复道具。": "You already own every unique item.",
      "离开黑市": "Leave Black Market",
      "关闭商人面板。": "Close the merchant panel.",
      "更高阶": "higher tier",
      "无可献祭随从": "No permanent follower available",
      "召唤物不能献祭。": "Summoned units cannot be sacrificed.",
      "召唤物和亡灵生物不能献祭。": "Summoned units and undead creatures cannot be sacrificed.",
      "治疗补给": "Healing Supplies",
      "经验结晶": "Experience Crystal",
      "英雄等级+1，并随机升级一个已学习技能。": "Gain 1 hero level and upgrade one learned skill.",
      "离开祭坛": "Leave Altar",
      "保留所有随从。": "Keep every follower.",
      "随从碎片": "Follower piece",
      "自走棋随从": "Auto-chess follower",
      "集齐": "Collect",
      "个": "",
      "可合成为": " to evolve into ",
      "消耗": "Requires",
      "级": "Lv.",
      "和": "and",
      "并献祭": "and sacrifice",
      "森林": "Forest",
      "池塘": "Swamp",
      "沙漠": "Desert",
      "草原": "Grassland",
      "墓地": "Graveyard",
      "地狱": "Hell",
      "雪原": "Snowfield",
      "火系蔓延+35%，风系伤害-20%": "Fire area +35%, wind damage -20%",
      "火系范围-25%，冰系伤害+35%": "Fire area -25%, ice damage +35%",
      "风系伤害+35%": "Wind damage +35%",
      "均衡地形": "Balanced terrain",
      "亡灵更密集": "More undead spawn here",
      "火系伤害+25%，怪物更快": "Fire damage +25%, monsters move faster",
      "冰系范围+25%，火系伤害-15%": "Ice area +25%, fire damage -15%",
      "大魔女": "Grand Witch",
      "元素精通": "Elemental Mastery",
      "先天：元素魔法伤害每级 +1%。初始技能：连锁闪电。": "Innate: elemental magic damage +1% per hero level. Starting skill: Chain Lightning.",
      "死灵法师": "Necromancer",
      "亡者复生": "Rise of the Dead",
      "先天：击杀敌人最高 5% 几率转化为骷髅兵随从。初始技能：驭灵术。": "Innate: kills have up to 5% chance to become Skeleton followers. Starting skill: Spirit Taming.",
      "元帅": "Marshal",
      "圆桌光环": "Round Table Aura",
      "先天：每级提供 +1% 攻击光环和 1% 群体减伤。初始技能：劈砍。": "Innate: +1% attack aura and 1% group damage reduction per hero level. Starting skill: Cleave.",
      "精灵": "Elf",
      "森林回春": "Forest Renewal",
      "先天：附近友方每秒恢复等级 / 3 生命。初始技能：箭雨。": "Innate: nearby allies recover level / 3 HP per second. Starting skill: Arrow Rain.",
      "吸血鬼公主": "Vampire Princess",
      "鲜血光环": "Blood Aura",
      "先天：攻击造成伤害时吸血。初始技能：鲜血之矛。": "Innate: attacks steal life when dealing damage. Starting skill: Blood Spear.",
      "地狱领主": "Hell Lord",
      "地狱之息": "Hell Breath",
      "先天：附近敌人每秒受到 2 x 等级的火焰伤害。初始技能：熔岩地带。": "Innate: nearby enemies take 2 x level fire damage per second. Starting skill: Lava Field.",
      "冰龙之女": "Ice Dragon Daughter",
      "极寒领域": "Extreme Cold Domain",
      "先天：暴风雪范围内的敌人随等级降低移速、攻速和弹道速度。初始技能：暴风雪。": "Innate: enemies inside the blizzard range lose movement, attack, and projectile speed based on hero level. Starting skill: Blizzard.",
      "喷火": "Fire Breath",
      "持续喷出锥形火焰并附加烧伤": "Sustained cone fire that applies burn",
      "锥形火焰伤害并附加烧伤": "Cone fire damage that applies burn",
      "龙卷风": "Tornado",
      "移动的旋转风暴": "A moving spinning storm",
      "陨石坠落": "Meteor Fall",
      "大范围冲击伤害": "Large impact damage",
      "熔岩地带": "Lava Field",
      "燃烧的熔岩地面": "Burning lava ground",
      "暴风雪": "Blizzard",
      "冰系伤害并减速": "Ice damage and slow",
      "霜冻新星": "Frost Nova",
      "冻结附近敌人": "Freezes nearby enemies",
      "雷云": "Thunder Cloud",
      "攻击范围内 N 个敌人，N 等于技能等级": "Strikes enemies in range; target count equals skill level",
      "雷击": "Lightning Strike",
      "随机打击范围内 2 x 技能等级个敌人": "Randomly strikes 2 x skill level enemies in range",
      "地震": "Earthquake",
      "施法者周围地震波": "Shockwaves around the caster",
      "火球术": "Fireball",
      "沿直线穿透敌人，数量随等级增加": "Pierces enemies in a line; count scales with level",
      "箭雨": "Arrow Rain",
      "在区域内召唤箭雨": "Summons arrow rain in an area",
      "驭灵术": "Spirit Taming",
      "幽灵环绕英雄，冲向附近敌人后返回": "Spirits orbit the hero, strike nearby enemies, then return",
      "连锁闪电": "Chain Lightning",
      "在附近敌人之间跳跃，最多 2 x 等级次": "Jumps between nearby enemies up to 2 x level times",
      "毒气云": "Poison Cloud",
      "逐渐扩大的毒雾区域": "A poison cloud that expands over time",
      "黑死病": "Black Plague",
      "瘟疫弹道命中后爆发为疾病云": "A plague projectile that bursts into a disease cloud",
      "恶性瘟疫": "Virulent Plague",
      "分裂为六团扩散瘟疫，造成持续伤害和减速": "Splits into six spreading plague clouds for damage over time and slow",
      "沙尘暴": "Sandstorm",
      "跟随玩家并致盲敌人": "Follows the player and blinds enemies",
      "劈砍": "Cleave",
      "向前方横扫近战斩击": "Sweeping melee slash in front",
      "鲜血之矛": "Blood Spear",
      "从脚下扩散 45 度扇形鲜血之矛": "A 45-degree fan of blood spears rapidly spreads from the caster's feet",
      "在施法者前方造成矩形鲜血伤害": "Deals rectangular blood damage in front of the caster",
      "痛苦尖叫": "Pain Scream",
      "恐惧敌人并迫使他们逃离": "Fears enemies and forces them away",
      "防御结界": "Defensive Ward",
      "短时间格挡远程伤害": "Blocks ranged damage briefly",
      "火龙卷": "Flame Tornado",
      "大范围牵引火龙卷并附加烧伤": "Large pulling flame tornado that applies burn",
      "末日审判": "Doomsday",
      "终极全屏火焰冲击波": "Ultimate full-screen fire shockwave",
      "绝对零度": "Absolute Zero",
      "跟随角色的永久冰霜光环，首次命中冻结敌人": "Permanent frost aura that follows the hero and freezes on first hit",
      "闪电风暴": "Lightning Storm",
      "强化雷云": "Empowered thunder cloud",
      "叉状闪电": "Fork Lightning",
      "由 7 级喷火与连锁闪电合成的分叉闪电": "Forked lightning fused from level 7 Fire Breath and Chain Lightning",
      "冰暴之环": "Ice Ring",
      "环形冰爆": "Ring-shaped ice burst",
      "冰河期": "Ice Age",
      "冰箭雨落下并触发多个冻结霜冻新星": "Ice arrows fall and trigger multiple freezing frost novas",
      "火之呼吸": "Breath of Fire",
      "由 7 级痛苦尖叫与喷火合成的多段大范围喷火": "Multi-wave wide fire breath fused from level 7 Pain Scream and Fire Breath",
      "次元斩": "Dimensional Slash",
      "由 7 级地震与劈砍合成的全屏空间斩击": "Full-screen space slash fused from level 7 Earthquake and Cleave",
      "龙卷风 Lv.7 + 喷火 Lv.7": "Tornado Lv.7 + Fire Breath Lv.7",
      "熔岩地带 Lv.7 + 陨石坠落 Lv.7 + 地震 Lv.7 + 献祭红莲星兽": "Lava Field Lv.7 + Meteor Fall Lv.7 + Earthquake Lv.7 + sacrifice Red Lotus Beast",
      "喷火 Lv.7 + 连锁闪电 Lv.7": "Fire Breath Lv.7 + Chain Lightning Lv.7",
      "毒气云 Lv.7 + 黑死病 Lv.7": "Poison Cloud Lv.7 + Black Plague Lv.7",
      "暴风雪 Lv.7 + 霜冻新星 Lv.7": "Blizzard Lv.7 + Frost Nova Lv.7",
      "箭雨 Lv.7 + 霜冻新星 Lv.7": "Arrow Rain Lv.7 + Frost Nova Lv.7",
      "痛苦尖叫 Lv.7 + 喷火 Lv.7": "Pain Scream Lv.7 + Fire Breath Lv.7",
      "地震 Lv.7 + 劈砍 Lv.7": "Earthquake Lv.7 + Cleave Lv.7",
      "大范围牵引并造成烧伤。": "Large pull that applies burn.",
      "全屏火系冲击波。": "Full-screen fire shockwave.",
      "高伤害分叉闪电合成魔法。": "High-damage forked lightning fusion.",
      "分裂成 6 团向外扩散的瘟疫云。": "Splits into six spreading plague clouds.",
      "持续跟随角色，冻结第一次受伤敌人。": "Follows the hero and freezes enemies on first hit.",
      "冰箭坠落并在落点触发霜冻新星。": "Ice arrows fall and trigger Frost Nova at impact.",
      "更宽的喷火连续释放多波。": "Wider fire breath released in multiple waves.",
      "全屏次元斩击。": "Full-screen dimensional slash.",
      "星火法杖": "Spark Staff",
      "攻击力+12%": "Attack +12%",
      "扩散棱镜": "Diffusion Prism",
      "范围+14%，攻击力+6%": "Area +14%, attack +6%",
      "疾咏指环": "Swift Chant Ring",
      "攻速+12%，范围+6%": "Attack speed +12%, area +6%",
      "冷月沙漏": "Cold Moon Hourglass",
      "冷却-12%，范围-4%": "Cooldown -12%, area -4%",
      "符文胸甲": "Rune Breastplate",
      "防御力+3": "Defense +3",
      "守望军旗": "Watch Banner",
      "群体减伤+8%": "Group damage reduction +8%",
      "踏风靴": "Windstep Boots",
      "移速+10%": "Move speed +10%",
      "女巫扫帚": "Witch Broom",
      "喷气式背包": "Jetpack",
      "移速+15%": "Move speed +15%",
      "焰纹宝珠": "Flame Orb",
      "火伤+18%": "Fire damage +18%",
      "霜银吊坠": "Frostsilver Pendant",
      "冰伤+18%": "Ice damage +18%",
      "复苏藤环": "Revival Vine Ring",
      "生命恢复+0.8/秒": "HP regen +0.8/sec",
      "牧灵之笛": "Spirit Herding Flute",
      "驭灵术幽灵数量 +4": "Spirit Taming spirit count +4",
      "回春法杖": "Rejuvenation Staff",
      "蝎狮尾针": "Manticore Tail Needle",
      "增幅器": "Amplifier",
      "火药": "Gunpowder",
      "放射元素": "Radiant Element",
      "太阳镜": "Sunglasses",
      "彩虹挂饰": "Rainbow Charm",
      "袖箭": "Sleeve Dart",
      "处刑者之斧": "Executioner's Axe",
      "影子风衣": "Shadow Coat",
      "三尖两刃刀": "Triple-Edged Blade",
      "盗贼匕首": "Rogue Dagger",
      "奥数指环": "Arcane Ring",
      "攻击力+10%": "Attack +10%",
      "紧急医疗包": "Emergency Medkit",
      "生命恢复+3/秒": "HP regen +3/sec",
      "比蒙之心": "Behemoth Heart",
      "最大生命+40%，生命恢复+10/秒": "Max HP +40%, HP regen +10/sec",
      "便携铁匠铺": "Portable Smithy",
      "全部友方单位减伤+10%": "All allied units take 10% less damage",
      "血袋": "Blood Bag",
      "最大生命+40": "Max HP +40",
      "混乱之雨": "Chaos Rain",
      "陨石坠落分两轮降落，每块威力降低": "Meteor Fall drops in two waves with reduced damage per meteor",
      "空间扭曲外套": "Spacewarp Coat",
      "招财猫": "Lucky Cat",
      "优惠券": "Coupon",
      "每次访问黑市时随机一个商品五折。": "One random offer is half price each time you visit the Black Market.",
      "苍风羽饰": "Gale Feather",
      "风伤+15%，移速+5%": "Wind damage +15%, move speed +5%",
      "雷鸣护符": "Thunder Talisman",
      "雷伤+18%，冷却-4%": "Lightning damage +18%, cooldown -4%",
      "石肤护符": "Stoneskin Talisman",
      "最大生命+25，防御力+2": "Max HP +25, defense +2",
      "战地绷带": "Field Bandage",
      "最大生命+20，生命恢复+1.2/秒": "Max HP +20, HP regen +1.2/sec",
      "召唤师徽章": "Summoner Emblem",
      "随从攻速+10%，随从攻击光环+8%": "Follower attack speed +10%, follower attack aura +8%",
      "聚焦透镜": "Focusing Lens",
      "攻击力+9%，范围-4%": "Attack +9%, area -4%",
      "贪婪钱袋": "Greedy Coin Purse",
      "金币获取+20%": "Gold gain +20%",
      "星尘法典": "Stardust Codex",
      "攻击力+10%，技能持续时间+15%": "Attack +10%, skill duration +15%",
      "备用心脏": "Spare Heart",
      "最大生命+100，死亡时重生一次": "Max HP +100 and revive once on death",
      "荆棘王冠": "Thorn Crown",
      "永恒沙漏": "Eternal Hourglass",
      "审判之眼": "Eye of Judgment",
      "泰坦心脏": "Titan Heart",
      "星界罗盘": "Astral Compass",
      "圣泉圣杯": "Holy Spring Chalice",
      "民心所向": "People's Mandate",
      "群体反伤": "Group thorns damage",
      "大幅减冷却": "Greatly reduces cooldowns",
      "暴击+15%，爆伤+50%": "Crit chance +15%, crit damage +50%",
      "最大生命+150": "Max HP +150",
      "魔法范围+28%": "Magic area +28%",
      "周期群体治疗": "Periodic group healing",
      "随从上限+3": "Follower limit +3",
      "史莱姆": "Slime",
      "骷髅兵": "Skeleton",
      "骷髅射手": "Skeleton Archer",
      "僵尸": "Zombie",
      "鬼魂": "Ghost",
      "野蛮人": "Barbarian",
      "树人": "Treant",
      "强盗": "Bandit",
      "暗精灵": "Dark Elf",
      "独眼巨人": "Cyclops",
      "死亡骑士": "Death Knight",
      "蝎狮": "Manticore",
      "比蒙巨兽": "Behemoth",
      "海德拉": "Hydra",
      "耶梦加得": "Jormungandr",
      "芬里厄": "Fenrir",
      "克苏鲁随从": "Cthulhu Follower",
      "奇美拉": "Chimera"
    },
    source: {
      "Arcane": "Arcane",
      "Burn": "Burn",
      "Disease": "Disease",
      "Earth": "Earth",
      "Fire": "Fire",
      "Follower": "Follower",
      "Ice": "Ice",
      "Lightning": "Lightning",
      "Physical": "Physical",
      "Poison": "Poison",
      "Spirit": "Spirit",
      "Wind": "Wind",
      "Other": "Other"
    }
  },
  "zh-CN": {
    text: {
      "Typhon Rift": "提丰裂隙",
      "Typhon": "提丰",
      "Charge": "冲锋",
      "Chest": "宝箱",
      "Gold": "金币",
      "Sacrificed": "已献祭",
      "Piece": "棋子",
      "Auto-chess follower": "自走棋随从",
      "Collect 3": "集齐 3 个",
      "to evolve into": "可合成为",
      "Advanced follower": "更高阶随从",
      "50% off": "五折",
      "Reflect": "反射",
      "MISS": "未命中",
      "FROZEN": "冻结",
      "Burn": "燃烧",
      "Disease": "疾病",
      "DODGE": "闪避",
      "Web": "蛛网",
      "Summon Spider": "召唤小蜘蛛",
      "Summon Demon": "召唤恶魔",
      "Treant": "树人守卫",
      "No permanent follower available": "无可献祭随从",
      "Summoned units cannot be sacrificed.": "召唤物不能献祭。",
      "Gain 1 hero level and upgrade one learned skill.": "英雄等级+1，并随机升级一个已学习技能。",
      "Leave Altar": "离开祭坛",
      "Keep every follower.": "保留所有随从。",
      "Requires": "消耗",
      "and": "和",
      "and sacrifice": "并献祭",
      "Furnace Spirit": "熔炉精灵",
      "Balrog": "炎魔",
      "Red Lotus Beast": "红莲星兽",
      "Rock Spirit": "岩石精灵",
      "Golem": "石巨人",
      "Mountain Giant": "山岭巨人",
      "Skeleton": "骷髅兵",
      "Skeleton Warrior": "骷髅战士",
      "Reaper": "死神",
      "Militia": "民兵",
      "Swordsman": "剑士",
      "Knight": "骑士",
      "Rogue Girl": "盗贼少女",
      "Assassin Girl": "刺客少女",
      "Ninja Girl": "忍者少女",
      "Pixie": "小精灵",
      "Flower Fairy": "花之妖精",
      "Fairy Princess": "妖精公主",
      "Ghost": "幽灵",
      "Wraith": "怨灵",
      "Banshee": "女妖",
      "Little Demon": "小恶魔",
      "Demon": "恶魔",
      "Hell King": "地狱之王",
      "Ghoul": "食尸鬼",
      "Abomination": "憎恶",
      "Abomination Giant": "巨型憎恶",
      "Small Spider": "小蜘蛛",
      "Big Spider": "巨蛛",
      "Jorogumo": "络新妇",
      "Treant Guardian": "树人守卫",
      "Imps": "小恶魔",
      "Chronos Amulet": "时序护符",
      "Time Pocket Watch": "时光怀表",
      "Time Sand": "时之砂",
      "Mana Source": "魔力源泉",
      "War Horn": "战争号角",
      "War Drum": "战鼓",
      "The Art of War": "兵法书",
      "Arcane Ring": "奥术指环",
      "Fire Spirit Orb": "火灵宝珠",
      "Ice Crystal": "寒冰水晶",
      "Chronos Clock": "时序之钟",
      "Cooldown -10%": "冷却-10%",
      "Cooldown -6%": "冷却-6%",
      "Cooldown -3%": "冷却-3%",
      "All friendly skill cooldown -3%": "全部友方技能冷却-3%",
      "Follower attack aura +12%": "随从攻击光环+12%",
      "Follower move speed aura +10%": "随从移动速度光环+10%",
      "Follower limit +1": "随从上限+1",
      "Magic damage +10%": "魔法伤害+10%",
      "Fire magic damage +20%": "火焰魔法伤害+20%",
      "Ice magic damage +20%": "冰霜魔法伤害+20%",
      "Area healing +2 HP/sec": "区域治疗+2生命/秒",
      "Dead enemies have 75% chance to explode": "死亡敌人有75%几率爆炸",
      "Magic area +10%": "魔法范围+10%",
      "Magic area +5%": "魔法范围+5%",
      "Magic area +15%, duration +10%": "魔法范围+15%，持续时间+10%",
      "Crit chance +3%": "暴击率+3%",
      "Crit chance +10%": "暴击率+10%",
      "Crit chance +15%": "暴击率+15%",
      "Crit damage +100%": "暴击伤害+100%",
      "Ranged attack dodge +50%": "远程攻击闪避+50%",
      "Crit damage +30%": "暴击伤害+30%",
      "Crit chance +6%, crit damage +20%": "暴击率+6%，暴击伤害+20%",
      "50% chance to reflect ranged attacks": "50%几率反射远程攻击",
      "Gold gain +10%": "金币获取+10%",
      "Cooldown -15%, skill duration +10%": "冷却-15%，技能持续时间+10%",
      "Arcane": "奥术",
      "Burn": "燃烧",
      "Disease": "疾病",
      "Earth": "大地",
      "Fire": "火焰",
      "Follower": "随从",
      "Ice": "冰霜",
      "Lightning": "闪电",
      "Physical": "物理",
      "Poison": "毒素",
      "Spirit": "幽灵",
      "Wind": "风",
      "Other": "其他"
    }
  }
};

const traditionalTextMap = {
  "提丰裂隙": "提豐裂隙",
  "提丰": "提豐",
  "熔炉精灵": "熔爐精靈",
  "红莲星兽": "紅蓮星獸",
  "岩石精灵": "岩石精靈",
  "山岭巨人": "山嶺巨人",
  "骷髅兵": "骷髏兵",
  "骷髅战士": "骷髏戰士",
  "盗贼少女": "盜賊少女",
  "刺客少女": "刺客少女",
  "忍者少女": "忍者少女",
  "小精灵": "小精靈",
  "花之妖精": "花之妖精",
  "妖精公主": "妖精公主",
  "幽灵": "幽靈",
  "地狱之王": "地獄之王",
  "食尸鬼": "食屍鬼",
  "巨型憎恶": "巨型憎惡",
  "时序护符": "時序護符",
  "时光怀表": "時光懷錶",
  "时之砂": "時之砂",
  "魔力源泉": "魔力源泉",
  "战争号角": "戰爭號角",
  "战鼓": "戰鼓",
  "兵法书": "兵法書",
  "奥术指环": "奧術指環",
  "火灵宝珠": "火靈寶珠",
  "寒冰水晶": "寒冰水晶",
  "时序之钟": "時序之鐘",
  "冷却": "冷卻",
  "随从": "隨從",
  "移动速度": "移動速度",
  "全部友方技能": "全部友方技能",
  "生命": "生命",
  "死亡敌人": "死亡敵人",
  "几率": "機率",
  "爆炸": "爆炸",
  "魔法范围": "魔法範圍",
  "持续时间": "持續時間",
  "暴击": "暴擊",
  "远程攻击": "遠程攻擊",
  "金币": "金幣",
  "技能": "技能",
  "疾病": "疾病",
  "燃烧": "燃燒",
  "大地": "大地",
  "火焰": "火焰",
  "冰霜": "冰霜",
  "闪电": "閃電",
  "奥术": "奧術",
  "毒素": "毒素",
  "其他": "其他"
};

function toTraditionalText(text) {
  let out = String(text ?? "");
  for (const [from, to] of Object.entries(traditionalTextMap)) out = out.split(from).join(to);
  return out;
}

function localizeText(text) {
  const raw = String(text ?? "");
  if (!raw) return raw;
  if (currentLang === "en") return localizedData.en.text[raw] || raw;
  const zh = localizedData["zh-CN"].text[raw] || raw;
  return currentLang === "zh-TW" ? toTraditionalText(zh) : zh;
}

function localizeElement(element) {
  return t(`element_${element}`) || localizeText(element);
}

function localizeSkillName(id) {
  return localizeText(skillBook[id]?.name || id);
}

function localizeSkillDesc(id) {
  return localizeText(skillBook[id]?.desc || skillBook[id]?.type || t("skillFallback"));
}

function localizeClassName(id) {
  return localizeText(classBook[id]?.name || t("unknownClass"));
}

function localizeClassInnate(id) {
  return localizeText(classBook[id]?.innate || "-");
}

function localizeClassDesc(id) {
  return localizeText(classBook[id]?.desc || "");
}

function localizeCreatureName(name) {
  return localizeText(name);
}

function localizeGearName(gear) {
  return localizeText(typeof gear === "string" ? gear : gear?.name);
}

function localizeGearDesc(gear) {
  return localizeText(gear?.desc || "");
}

function localizeItemLine(line) {
  let out = String(line ?? "");
  const replacements = [
    ...gearBook.map(gear => gear.name),
    ...artifactBook.map(item => item.name),
    ...Object.keys(localizedData["zh-CN"].text),
    ...Object.keys(localizedData.en.text)
  ].sort((a, b) => b.length - a.length);
  for (const source of replacements) {
    const target = localizeText(source);
    if (target !== source) out = out.split(source).join(target);
  }
  return currentLang === "zh-TW" ? toTraditionalText(out) : out;
}

let state;

function newState(classId = "elementMage") {
  const selectedClass = classBook[classId] || classBook.elementMage;
  const nextState = {
    running: false,
    paused: false,
    classId,
    className: selectedClass.name,
    time: 0,
    spawn: 0,
    gold: 0,
    saveClock: 0,
    pendingLevelChoices: 0,
    skillPoints: 0,
    respecCount: 0,
    upgradeRerolls: 0,
    choiceMode: null,
    projectiles: [],
    spiritWisps: [],
    enemyShots: [],
    warnings: [],
    zones: [],
    effects: [],
    monsters: [],
    gems: [],
    chests: [],
    heals: [],
    texts: [],
    terrain: terrainAt(W / 2, H / 2),
    damageStats: {},
    damageStatsTotal: 0,
    player: {
      x: W / 2, y: H / 2, r: Math.round(16 * PLAYER_SIZE_MULT), hp: 180, maxHp: 180, xp: 0, next: 32, level: 1,
      speed: 205, damage: 1, area: 1, cooldown: 1, followerCooldown: 1, duration: 1, defense: 0, groupReduce: 0,
      fire: 1, ice: 1, wind: 1, earth: 1, lightning: 1, arcane: 1, poison: 1,
      regen: 0.7, crit: 0.10, critMul: 1.5, thorns: 0, healPulse: false, followerLimitBonus: 0, spiritBonus: 0, healAura: 0, healAuraRange: 0, deathExplosionChance: 0, rangedReflectChance: 0, rangedDodgeChance: 0, chaosRain: false, goldGainBonus: 0, marketCoupon: false, reviveCharges: 0, ward: 0, hitGrace: 8
    },
    skills: Object.fromEntries(selectedClass.skills.map(id => [id, skillState(id)])),
    followers: [],
    items: [],
    gear: [],
    artifacts: [],
    blackMarket: { x: W / 2 + 280, y: H / 2 - 150, r: 88, wasNear: false, cycle: -1, stock: null },
    respecNpc: { x: W / 2 + 400, y: H / 2 - 150, r: 64, wasNear: false },
    sacrificeAltar: { x: W / 2 - 520, y: H / 2 + 360, r: 112, wasNear: false },
    worldBosses: Object.fromEntries(Object.entries(WORLD_BOSS_SITES).map(([id, site]) => [id, { ...site, spawned: false, defeated: false }])),
    last: performance.now()
  };
  selectedClass.apply(nextState.player);
  return nextState;
}

function skillState(id) {
  return { id, level: 1, t: rand(0, skillBook[id].cd || 1) };
}

function storageAvailable() {
  try {
    return typeof localStorage !== "undefined";
  } catch {
    return false;
  }
}

function saveGame() {
  if (!storageAvailable() || !state?.running || state.player.hp <= 0) return;
  const cleanMonster = m => ({
    x: m.x, y: m.y, r: m.r, name: m.name, color: m.color,
    hp: m.hp, maxHp: m.maxHp, baseMaxHp: m.baseMaxHp || m.maxHp || m.hp, speed: m.speed, xp: m.xp,
    tag: m.tag, kind: m.kind, worldBoss: !!m.worldBoss,
    followerId: m.followerId || null, followerTier: m.followerTier || 0, followerElement: m.followerElement || null,
    hit: 0, shoot: m.shoot || 0, attackMul: m.attackMul || 1,
    attackCd: m.attackCd || 0, specialCd: m.specialCd || 0,
    slow: m.slow || 0, poisonStatus: m.poisonStatus || null, disease: m.disease || null, burn: m.burn || null, blind: m.blind || 0, fear: m.fear || 0, disarm: m.disarm || 0,
    awaken: m.awaken || 0
  });
  const save = {
    version: 2,
    savedAt: Date.now(),
    classId: state.classId,
    className: state.className,
    time: state.time,
    spawn: state.spawn,
    gold: state.gold || 0,
    pendingLevelChoices: state.pendingLevelChoices || 0,
    skillPoints: state.skillPoints || 0,
    respecCount: state.respecCount || 0,
    upgradeRerolls: state.upgradeRerolls || 0,
    upgradeOfferIds: state.upgradeOfferIds || [],
    player: state.player,
    skills: state.skills,
    followers: state.followers,
    items: state.items,
    gear: state.gear || [],
    artifacts: state.artifacts,
    worldBosses: state.worldBosses,
    blackMarket: state.blackMarket,
    respecNpc: state.respecNpc,
    sacrificeAltar: state.sacrificeAltar,
    monsters: state.monsters.map(cleanMonster),
    gems: state.gems,
    chests: state.chests,
    heals: state.heals
  };
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // Local storage can be unavailable in some browser modes.
  }
}

function loadSavedGame() {
  if (!storageAvailable()) return null;
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const save = JSON.parse(raw);
    if (!save || ![1, 2].includes(save.version) || !save.player || save.player.hp <= 0) return null;
    return save;
  } catch {
    return null;
  }
}

function clearSave() {
  if (!storageAvailable()) return;
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // Ignore storage failures.
  }
}

function restoreState(save) {
  const restored = newState(save.classId || "elementMage");
  const playerDefaults = { ...restored.player };
  restored.running = true;
  restored.paused = false;
  restored.time = save.time || 0;
  restored.spawn = save.spawn || 0;
  restored.gold = save.gold || 0;
  for (const key of ["pendingLevelChoices", "skillPoints", "respecCount", "upgradeRerolls"]) {
    restored[key] = Number.isFinite(save[key]) ? Math.max(0, Math.floor(save[key])) : 0;
  }
  restored.upgradeOfferIds = Array.isArray(save.upgradeOfferIds) ? save.upgradeOfferIds.filter(id => typeof id === "string") : [];
  restored.className = classBook[save.classId]?.name || save.className || restored.className;
  restored.player = { ...restored.player, ...save.player, hitGrace: 1.25 };
  migratePoisonStatus(restored.player);
  // JSON writes NaN/Infinity as null. Recover damaged legacy stats without
  // resetting valid progression or deleting the user's save.
  for (const [key, fallback] of Object.entries(playerDefaults)) {
    if (typeof fallback === "number" && !Number.isFinite(restored.player[key])) restored.player[key] = fallback;
  }
  restored.player.r = Math.max(restored.player.r || 0, Math.round(16 * PLAYER_SIZE_MULT));
  const oldNext = restored.player.next;
  restored.player.next = experienceRequired(restored.player.level);
  // Keep the same progress percentage when migrating the old exponential curve.
  restored.player.xp = Math.max(0, restored.player.xp * restored.player.next / Math.max(1, oldNext));
  restored.skills = save.skills || restored.skills;
  restored.followers = (save.followers || []).map(f => ({ ...f, hitGrace: 0, t: f.t || rand(0, 1) }));
  restored.followers.forEach(migratePoisonStatus);
  restored.items = save.items || [];
  restored.gear = save.gear || [];
  restored.artifacts = save.artifacts || [];
  restored.blackMarket = { ...restored.blackMarket, ...(save.blackMarket || {}), wasNear: false };
  restored.respecNpc = { ...restored.respecNpc, ...(save.respecNpc || {}), wasNear: false };
  restored.sacrificeAltar = { ...restored.sacrificeAltar, ...(save.sacrificeAltar || {}), wasNear: false };
  restored.worldBosses = { ...restored.worldBosses, ...(save.worldBosses || {}) };
  restored.monsters = (save.monsters || []).map(m => ({
    ...m,
    r: save.version < 2 ? Math.round((m.r || 16) * MONSTER_SIZE_MULT) : (m.r || 16),
    baseMaxHp: m.baseMaxHp || (m.maxHp || m.hp || 1) / (1 + Math.floor(restored.time / 60) * 0.1),
    hit: 0,
    charge: null
  }));
  restored.monsters.forEach(migratePoisonStatus);
  restored.gems = save.gems || [];
  restored.chests = save.chests || [];
  restored.heals = save.heals || [];
  restored.spiritWisps = [];
  restored.terrain = terrainAt(restored.player.x, restored.player.y);
  restored.last = performance.now();
  return restored;
}

function terrainMod(key, fallback = 1) {
  return state.terrain.mod[key] || fallback;
}

function elementMult(element) {
  const p = state.player;
  let v = p[element] || 1;
  if (state.classId === "elementMage" && isElementMagic(element)) v *= 1 + classLevel() * 0.01;
  if (element === "fire") v *= terrainMod("fireDamage") * terrainMod("fireArea", 1);
  if (element === "ice") v *= terrainMod("iceDamage");
  if (element === "wind") v *= terrainMod("windDamage");
  return v;
}

function effectiveDefense() {
  return state.player.defense + (state.player.followerDefense || 0);
}

function effectiveGroupReduce() {
  const p = state.player;
  return Math.min(0.8, (p.groupReduce || 0) + (p.classGroupReduce || 0));
}

function tryPlayerRevive() {
  const p = state.player;
  if (!p || p.hp > 0 || (p.reviveCharges || 0) <= 0) return false;
  p.reviveCharges -= 1;
  p.hp = Math.max(1, Math.round(p.maxHp * 0.55));
  p.hitGrace = Math.max(p.hitGrace || 0, 2.5);
  state.enemyShots.length = 0;
  addRing(p.x, p.y, 96, "rgba(255,82,130,.9)", 0.65);
  addParticles(p.x, p.y, "rgba(255,120,170,.72)", 36, 92, 0.9);
  addText("备用心脏: 重生", p.x - 48, p.y - 46, "#ff8fb4");
  return true;
}

function areaMult(element) {
  let v = state.player.area;
  if (element === "fire") v *= terrainMod("fireArea");
  if (element === "ice") v *= terrainMod("iceArea");
  return v;
}

function skillDamageMultiplier(level) {
  return 1 + (level - 1) * 0.35;
}

function skillAreaMultiplier(level) {
  return 1 + (level - 1) * 0.12;
}

function skillCooldownMultiplier(level) {
  return 1;
}

function skillDurationMultiplier() {
  return state?.player?.duration || 1;
}

function scaleSkillDuration(zone) {
  const mult = skillDurationMultiplier();
  if (zone.life) zone.life *= mult;
  if (zone.maxLife) zone.maxLife *= mult;
  return zone;
}

function addText(text, x, y, color = "#fff") {
  state.texts.push({ text, x, y, color, life: 1 });
}

function addGold(amount, x = state.player.x, y = state.player.y) {
  const gain = Math.max(0, Math.floor(amount * (1 + (state.player.goldGainBonus || 0))));
  if (!gain) return;
  state.gold = (state.gold || 0) + gain;
  addText(`+${gain}G`, x - 12, y - 34, "#ffd35a");
}

function monsterGoldValue(m) {
  const base = m.kind === "boss" ? 90 : m.kind === "elite" ? 28 : 5;
  const timeBonus = 1 + Math.floor(state.time / 300) * 0.18;
  const sizeBonus = m.tag === "typhon" ? 2.2 : m.worldBoss ? 1.7 : 1;
  return base * timeBonus * sizeBonus;
}

function followerEnemySource(f) {
  const hp = 34 + f.tier * 42 + (f.regen || 0) * 2.5;
  const speed = f.id === "ninjaGirl" ? 68 : f.id === "rogueGirl" || f.id === "assassinGirl" ? 62 : f.id === "spider" || f.id === "bigSpider" ? 56 : f.tier === 3 ? 44 : 50;
  const xp = 6 + f.tier * 7;
  const tag = f.range >= 180 ? "ranged" : "follower";
  const src = [f.name, f.element === "fire" ? "#e45b34" : f.element === "poison" ? "#91d34a" : f.element === "arcane" ? "#b6d8ff" : "#c8a26a", hp, speed, xp, tag];
  src.followerId = f.id;
  src.followerTier = f.tier;
  src.followerElement = f.element;
  src.followerDamage = f.damage;
  return src;
}

function followerEnemyPool() {
  const maxTier = state.time >= 600 ? 3 : state.time >= 300 ? 2 : 1;
  return followersBook.filter(f => f.tier <= maxTier).map(followerEnemySource);
}

function spawnMonster(kind = "normal") {
  const cap = state.time > 180 ? 145 : state.time > 90 ? 120 : 90;
  if (kind === "normal" && state.monsters.length >= cap) return;
  const wave = 1 + state.time / 85;
  const edge = Math.floor(rand(0, 4));
  const p = state.player;
  const camX = p.x - W / 2;
  const camY = p.y - H / 2;
  const margin = 90;
  const pos = edge === 0 ? { x: camX + rand(0, W), y: camY - margin } : edge === 1 ? { x: camX + W + margin, y: camY + rand(0, H) } : edge === 2 ? { x: camX + rand(0, W), y: camY + H + margin } : { x: camX - margin, y: camY + rand(0, H) };
  const src = kind === "boss" ? pick(bossBook) : kind === "elite" ? pick(eliteBook) : pickMonster();
  const growth = timeGrowth();
  const baseScale = (kind === "boss" ? 1 + state.time / 260 : kind === "elite" ? 1.8 : wave) * lateMonsterGrowth();
  const scale = baseScale * growth;
  const followerRadius = src.followerTier ? (src.followerTier === 3 ? 28 : src.followerTier === 2 ? 23 : 18) : 0;
  const radius = Math.round((src[0] === "比蒙巨兽" ? 58 : src[0] === "海德拉" ? 54 : kind === "boss" ? 38 : src[0] === "独眼巨人" ? 42 : kind === "elite" ? 28 : followerRadius || 16) * MONSTER_SIZE_MULT);
  state.monsters.push({
    x: pos.x, y: pos.y, r: radius,
    name: src[0], color: src[1], hp: src[2] * scale, maxHp: src[2] * scale, baseMaxHp: src[2] * baseScale,
    speed: src[3] * terrainMod("monsterSpeed") * (kind === "boss" ? 0.65 : 1) * (1 + Math.min(0.2, Math.max(0, p.level - 20) * 0.005)),
    xp: src[4], tag: src[5], kind, hit: 0, shoot: rand(1, 3), attackMul: 1,
    followerId: src.followerId || null, followerTier: src.followerTier || 0, followerElement: src.followerElement || null
  });
  if (kind === "boss") addText(`${src[0]} 降临`, W / 2 - 60, 88, "#ffd36b");
}

function spawnBossAt(name, x, y, worldBoss = false) {
  if (name === "Typhon") {
    const src = ["Typhon", "#4e315f", 3600, 38, 1200, "typhon"];
    const growth = timeGrowth();
    const baseScale = (1.75 + state.time / 330) * lateMonsterGrowth();
    const scale = baseScale * growth;
    const radius = Math.round(82 * MONSTER_SIZE_MULT);
    const m = {
      x, y, r: radius,
      name: src[0], color: src[1], hp: src[2] * scale, maxHp: src[2] * scale, baseMaxHp: src[2] * baseScale,
      speed: src[3] * terrainMod("monsterSpeed") * 0.62,
      xp: src[4], tag: src[5], kind: "boss", worldBoss,
      hit: 0, shoot: rand(1, 3), attackMul: 1.25, specialCd: 5.5, awaken: 4.5
    };
    state.monsters.push(m);
    addText(`${localizeCreatureName("Typhon")} ${localizeText("苏醒")}`, x - 70, y - radius - 42, "#ff9a46");
    addRing(x, y, radius * 2.8, "rgba(255,88,32,.9)", 1.0);
    return m;
  }
  const src = bossBook.find(b => b[0] === name) || (name === "奇美拉" ? ["奇美拉", "#a777ba", 1350, 46, 420] : null);
  if (!src) return null;
  const growth = timeGrowth();
  const baseScale = (1.25 + state.time / 420) * lateMonsterGrowth();
  const scale = baseScale * growth;
  const radius = Math.round((name === "奇美拉" ? 60 : name === "比蒙巨兽" ? 58 : name === "海德拉" ? 54 : 38) * MONSTER_SIZE_MULT);
  const m = {
    x, y, r: radius,
    name: src[0], color: src[1], hp: src[2] * scale, maxHp: src[2] * scale, baseMaxHp: src[2] * baseScale,
    speed: src[3] * terrainMod("monsterSpeed") * 0.72,
    xp: src[4], tag: src[5] || "boss", kind: "boss", worldBoss,
    hit: 0, shoot: rand(1, 3), attackMul: 1, specialCd: rand(1.2, 2.4)
  };
  state.monsters.push(m);
  addText(`${name} 苏醒`, x - 52, y - radius - 36, "#ffd36b");
  addRing(x, y, radius * 2.2, "rgba(210,90,255,.85)", 0.8);
  return m;
}

function pickMonster() {
  const weighted = [];
  for (const m of monsterBook) {
    const weight = m[5] === "ranged" ? 0.35 : 1;
    for (let i = 0; i < Math.round(weight * 20); i++) weighted.push(m);
  }
  for (const f of followerEnemyPool()) {
    const weight = f.followerTier === 1 ? 0.32 : f.followerTier === 2 ? 0.22 : 0.14;
    for (let i = 0; i < Math.round(weight * 20); i++) weighted.push(f);
  }
  return pick(weighted);
}

function nearestEnemy(from, range = 9999) {
  let best = null;
  let bd = range;
  for (const m of state.monsters) {
    const d = dist(from, m);
    if (d < bd) {
      best = m;
      bd = d;
    }
  }
  return best;
}

function nearestEnemyExcluding(from, range = 9999, excluded = new Set()) {
  let best = null;
  let bd = range;
  for (const m of state.monsters) {
    if (excluded.has(m)) continue;
    const d = dist(from, m);
    if (d < bd) {
      best = m;
      bd = d;
    }
  }
  return best;
}

function castSkill(s) {
  const b = skillBook[s.id];
  const p = state.player;
  const lvl = s.level;
  const fusionDamage = isFusionSkill(s.id) ? FUSION_DAMAGE_MULT : 1;
  const fusionArea = isFusionSkill(s.id) ? FUSION_AREA_MULT : 1;
  const dmg = b.damage * SKILL_POWER_MULT * fusionDamage * skillDamageMultiplier(lvl) * p.damage * (1 + (p.classDamageAura || 0)) * diseaseAttackMult(p) * elementMult(b.element);
  const area = b.area * fusionArea * skillAreaMultiplier(lvl) * areaMult(b.element);
    p.castAnim = state.classId === "necromancer" ? 0.46 : state.classId === "vampirePrincess" ? 0.42 : state.classId === "hellLord" ? 0.52 : state.classId === "elf" ? 0.46 : state.classId === "roundTableKnight" ? 0.44 : 0.24;
  if (state.classId === "vampirePrincess" || state.classId === "hellLord" || state.classId === "elf") {
    const castTarget = nearestEnemy(p);
    if (castTarget) {
      p.castAngle = Math.atan2(castTarget.y - p.y, castTarget.x - p.x);
      p.face = p.castAngle;
    }
  }
  playSfx("cast", b.element);

  if (b.type === "bolt") {
    const target = nearestEnemy(p);
    if (!target) return;
    fireProjectile(p.x, p.y, target.x, target.y, 430, dmg, 6, b.element, "#d9b8ff");
  } else if (b.type === "fireball") {
    const target = nearestEnemy(p) || { x: p.x + 1, y: p.y };
    castFireballVolley(p, target, lvl, dmg);
  } else if (b.type === "arrowRain") {
    const target = nearestEnemy(p, 620) || { x: p.x + 140, y: p.y };
    castArrowRain(target.x, target.y, area, dmg, lvl);
  } else if (b.type === "cleave") {
    const target = nearestEnemy(p) || { x: p.x + 1, y: p.y };
    castPlayerCleave(p, target, area, dmg, lvl);
  } else if (b.type === "bloodRect") {
    const target = nearestEnemy(p) || { x: p.x + 1, y: p.y };
    castBloodRectangle(p, target, area, dmg, lvl);
  } else if (b.type === "fearCone") {
    const target = nearestEnemy(p) || { x: p.x + 1, y: p.y };
    castPainScream(p, target, area, dmg, lvl);
  } else if (b.type === "fireBreathBarrage") {
    const target = nearestEnemy(p) || { x: p.x + 1, y: p.y };
    castFireBreathBarrage(p, target, area, dmg, lvl);
  } else if (b.type === "bloodSpear") {
    const target = nearestEnemy(p) || { x: p.x + 1, y: p.y };
    castBloodRectangle(p, target, area, dmg, lvl);
  } else if (b.type === "forkLightning") {
    const target = nearestEnemy(p, area) || { x: p.x + 1, y: p.y };
    castForkLightning(p, target, lvl, area, dmg);
  } else if (b.type === "virulentPlague") {
    const target = nearestEnemy(p, 620) || { x: p.x + 140, y: p.y };
    castVirulentPlague(target.x, target.y, lvl, area, dmg);
  } else if (b.type === "iceAge") {
    const target = nearestEnemy(p, 680) || { x: p.x + 160, y: p.y };
    castIceAge(target.x, target.y, lvl, area, dmg);
  } else if (b.type === "dimensionalSlash") {
    castDimensionalSlash(p, area, dmg, lvl);
  } else if (b.type === "line") {
    const target = nearestEnemy(p);
    if (!target) return;
    fireProjectile(p.x, p.y, target.x, target.y, 720, dmg, 4, b.element, "#fcf0aa", true);
    addLine(p.x, p.y, target.x, target.y, "rgba(255,246,170,.9)", 7, 0.2, false);
  } else if (b.type === "cone") {
    const target = nearestEnemy(p) || { x: p.x + 1, y: p.y };
    const ang = Math.atan2(target.y - p.y, target.x - p.x);
    const isFireBreath = s.id === "fireBreath";
    state.zones.push(scaleSkillDuration({ x: p.x, y: p.y, a: ang, arc: isFireBreath ? 0.72 : 0.55, r: area, life: isFireBreath ? 1.15 : 0.34, maxLife: isFireBreath ? 1.15 : 0.34, damage: isFireBreath ? dmg * 0.045 : dmg * 0.15, element: b.element, type: isFireBreath ? "fireBreathFx" : "cone", color: "rgba(255,111,49,.28)", grow: isFireBreath ? 0.34 : 1.2, burnDamage: isFireBreath ? dmg * 0.05 : 0, burnVulnerable: isFireBreath ? 0.12 + lvl * 0.012 : 0 }));
    addParticles(p.x + Math.cos(ang) * 45, p.y + Math.sin(ang) * 45, "rgba(255,180,84,.9)", 12, 55, 0.35);
  } else if (b.type === "meteor") {
    const target = nearestEnemy(p) || { x: rand(120, W - 120), y: rand(90, H - 90) };
    const x = target.x + rand(-60, 60);
    const y = target.y + rand(-60, 60);
    if (p.chaosRain) {
      spawnMeteorProjectile(x, y, area * 0.92, dmg * 0.62, "playerMeteor");
      spawnMeteorProjectile(x + rand(-90, 90), y + rand(-90, 90), area * 0.88, dmg * 0.54, "playerMeteor", 0.55);
    } else {
      spawnMeteorProjectile(x, y, area, dmg, "playerMeteor");
    }
  } else if (b.type === "aura" || b.type === "cloud") {
    const target = nearestEnemy(p, 500) || p;
    state.zones.push(scaleSkillDuration({ x: s.id === "sandstorm" ? p.x : target.x, y: s.id === "sandstorm" ? p.y : target.y, followPlayer: s.id === "sandstorm", r: s.id === "poisonCloud" ? area * 0.58 : s.id === "lavaField" ? area * 0.42 : area, maxR: s.id === "lavaField" ? area * 1.35 : area, life: s.id === "poisonCloud" ? 4.2 : s.id === "lavaField" ? 5.6 : 3.2, maxLife: s.id === "poisonCloud" ? 4.2 : s.id === "lavaField" ? 5.6 : 3.2, damage: dmg * (s.id === "lavaField" ? 0.28 : 0.22), element: b.element, type: s.id === "blizzard" ? "blizzardFx" : s.id === "poisonCloud" ? "poisonCloudFx" : s.id === "sandstorm" ? "sandstormFx" : s.id === "lavaField" ? "lavaFieldFx" : b.element === "wind" ? "spiral" : "dot", color: b.element === "ice" ? "rgba(150,220,255,.22)" : b.element === "poison" ? "rgba(103,212,95,.20)" : b.element === "fire" ? "rgba(255,94,28,.22)" : "rgba(214,190,92,.20)", spin: s.id === "blizzard" ? 2.2 : s.id === "poisonCloud" ? 1.6 : s.id === "sandstorm" ? 2.8 : s.id === "lavaField" ? 0 : b.element === "wind" ? 5 : -1, grow: s.id === "poisonCloud" ? 1.5 : s.id === "lavaField" ? 0.85 : 0.05, poisonDamage: b.element === "poison" ? dmg * 0.16 : 0, burnVulnerable: s.id === "lavaField" ? 0.14 + lvl * 0.015 : 0, blind: s.id === "sandstorm", damageTick: s.id === "sandstorm" ? 0.18 : 0 }));
    if (b.element === "poison") addParticles(target.x, target.y, "rgba(128,255,105,.65)", 18, area * 0.45, 2.4);
  } else if (b.type === "nova") {
    damageCircle(p.x, p.y, area, dmg, b.element, true);
    state.zones.push(scaleSkillDuration({ x: p.x, y: p.y, r: area, life: 0.48, maxLife: 0.48, damage: 0, element: b.element, type: "frostNovaFx", color: "rgba(165,230,255,.25)", grow: 1.65, spin: rand(0, Math.PI * 2) }));
    addParticles(p.x, p.y, "rgba(190,245,255,.85)", 20, area * 0.48, 0.55);
  } else if (b.type === "strike" || b.type === "chain") {
    if (b.type === "chain") castChainLightning(p, lvl, area, dmg, b.element);
    else {
      const isThunderStrike = s.id === "thunderCloud";
      const hits = isThunderStrike ? lvl * 2 : 2 + Math.floor(lvl / 2);
      const used = new Set();
      const candidates = isThunderStrike ? state.monsters.filter(monster => monster.hp > 0 && (monster.awaken || 0) <= 0 && Math.hypot(monster.x - p.x, monster.y - p.y) <= area + monster.r) : null;
      for (let i = 0; i < hits; i++) {
        const target = isThunderStrike ? candidates.splice(Math.floor(Math.random() * candidates.length), 1)[0] : nearestEnemyExcluding(p, area, used);
        if (!target) break;
        used.add(target);
        hitMonster(target, dmg, b.element);
        addLightning(target.x + rand(-35, 35), target.y - rand(80, 130), target.x, target.y);
        state.zones.push({ x: target.x, y: target.y, r: 28, life: 0.18, maxLife: 0.18, damage: 0, element: b.element, type: "visual", color: "rgba(255,245,136,.45)", grow: 1.8 });
      }
    }
  } else if (b.type === "quake") {
    const waves = 1 + Math.floor((lvl - 1) / 2);
    for (let w = 0; w < waves; w++) {
      const waveArea = area * (0.72 + w * 0.28);
      damageCircle(p.x, p.y, waveArea, dmg * (1 - w * 0.12), b.element, true, { falloff: true, minMultiplier: 0.28 });
      state.zones.push({ x: p.x, y: p.y, r: waveArea, life: 0.55 + w * 0.12, maxLife: 0.55 + w * 0.12, delay: w * 0.09, damage: dmg * (1 - w * 0.12) * 0.34, impactDamage: dmg * (1 - w * 0.12) * 0.95, element: b.element, type: "earthquakeFx", color: "rgba(180,128,84,.24)", grow: 1.45 + w * 0.22, spin: rand(-0.25, 0.25), falloff: true });
    }
    for (let i = 0; i < 5 + lvl * 2; i++) {
      const a = rand(0, Math.PI * 2);
      const r1 = rand(25, area * 0.35);
      const r2 = rand(area * 0.45, area * (0.9 + lvl * 0.08));
      addLine(p.x + Math.cos(a) * r1, p.y + Math.sin(a) * r1, p.x + Math.cos(a + rand(-0.25, 0.25)) * r2, p.y + Math.sin(a + rand(-0.25, 0.25)) * r2, "rgba(255,196,110,.72)", 4, 0.5, true);
    }
  } else if (b.type === "orb") {
    const target = nearestEnemy(p) || p;
    const a = Math.atan2(target.y - p.y, target.x - p.x);
    state.zones.push(scaleSkillDuration({
      x: p.x + Math.cos(a) * 45,
      y: p.y + Math.sin(a) * 45,
      vx: Math.cos(a) * 170,
      vy: Math.sin(a) * 170,
      r: area,
      life: 2.6,
      maxLife: 2.6,
      damage: dmg * 0.28,
      element: b.element,
      type: "movingSpiral",
      color: s.id === "flameTornado" ? "rgba(255,95,42,.30)" : "rgba(190,220,220,.22)",
      spin: s.id === "flameTornado" ? 8 : 5,
      seek: s.id === "flameTornado" ? 380 : 250,
      pullMul: s.id === "flameTornado" ? 1.85 : 1,
      burnDamage: s.id === "flameTornado" ? dmg * 0.18 : 0,
      burnVulnerable: s.id === "flameTornado" ? 0.18 + lvl * 0.018 : 0
    }));
    addRing(target.x, target.y, area * 0.45, s.id === "flameTornado" ? "rgba(255,160,78,.65)" : "rgba(220,255,245,.55)", 0.6);
  } else if (b.type === "ward") {
    p.ward = 4 + lvl * 0.4;
    addText("防御结界", p.x - 28, p.y - 32, "#9fd2ff");
    addRing(p.x, p.y, 70, "rgba(145,210,255,.95)", 0.75);
  } else if (b.type === "doom") {
    const shockArea = Math.max(area, Math.max(W, H) * 0.78);
    damageCircle(p.x, p.y, shockArea, dmg * 1.35, b.element, true);
    state.zones.push({ x: p.x, y: p.y, r: shockArea * 0.62, life: 1.15, maxLife: 1.15, damage: 0, element: b.element, type: "doomFx", color: "rgba(255,74,40,.35)", spin: -2.4, grow: 2.6 });
    for (let wave = 0; wave < 3; wave++) {
      state.zones.push({ x: p.x, y: p.y, r: shockArea * (0.28 + wave * 0.22), life: 0.6 + wave * 0.22, maxLife: 0.6 + wave * 0.22, delay: wave * 0.12, damage: 0, element: b.element, type: "visual", color: "rgba(255,92,28,.30)", spin: -4 + wave, grow: 4.2 });
    }
    addRing(p.x, p.y, shockArea, "rgba(255,70,35,.95)", 1.05);
    for (let i = 0; i < 14; i++) {
      const a = rand(0, Math.PI * 2);
      addLine(p.x, p.y, p.x + Math.cos(a) * shockArea, p.y + Math.sin(a) * shockArea, "rgba(255,210,80,.75)", 7, 0.75, true);
    }
  } else if (b.type === "plagueBolt") {
    const target = nearestEnemy(p) || { x: p.x + 1, y: p.y };
    firePlagueBolt(p.x, p.y, target.x, target.y, dmg, area, lvl);
  }
}

function fireProjectile(x, y, tx, ty, speed, damage, r, element, color, pierce = false) {
  const a = Math.atan2(ty - y, tx - x);
  state.projectiles.push({ x, y, px: x, py: y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, damage, r, element, color, life: 2.2, pierce, hit: new Set(), angle: a });
}

function castFireballVolley(origin, target, level, damage) {
  const base = Math.atan2(target.y - origin.y, target.x - origin.x);
  const count = Math.min(7, 1 + Math.floor((level - 1) / 1));
  const spread = Math.min(0.58, 0.11 * (count - 1));
  for (let i = 0; i < count; i++) {
    const offset = count === 1 ? 0 : -spread * 0.5 + spread * (i / (count - 1));
    const a = base + offset;
    const x = origin.x + Math.cos(a) * 26;
    const y = origin.y + Math.sin(a) * 26;
    state.projectiles.push({
      kind: "fireballSkill",
      x,
      y,
      px: origin.x,
      py: origin.y,
      vx: Math.cos(a) * 520,
      vy: Math.sin(a) * 520,
      damage: damage * 0.86,
      r: 12,
      element: "fire",
      color: "rgba(255,128,34,.95)",
      life: 1.55,
      maxLife: 1.55,
      pierce: true,
      hit: new Set(),
      angle: a,
      spin: rand(0, Math.PI * 2)
    });
  }
}

function castArrowRain(x, y, area, damage, level) {
  damageCircle(x, y, area, damage, "physical", false);
  state.zones.push(scaleSkillDuration({
    x,
    y,
    r: area,
    life: 0.72,
    maxLife: 0.72,
    damage: damage * 0.04,
    element: "physical",
    type: "arrowRainFx",
    color: "rgba(255,170,56,.22)",
    grow: 0.35,
    spin: rand(-0.2, 0.2)
  }));
  const drops = 7 + level * 3;
  for (let i = 0; i < drops; i++) {
    const a = rand(0, Math.PI * 2);
    const rr = Math.sqrt(Math.random()) * area * 0.82;
    const tx = x + Math.cos(a) * rr;
    const ty = y + Math.sin(a) * rr * 0.55;
    addLine(tx - 12, ty - rand(110, 180), tx, ty, "rgba(255,180,56,.75)", rand(3, 6), 0.32, true);
  }
}

function castIceAge(x, y, level, area, damage) {
  const drops = 10 + level * 5;
  state.zones.push(scaleSkillDuration({
    x,
    y,
    r: area * 1.05,
    life: 1.05,
    maxLife: 1.05,
    damage: damage * 0.02,
    element: "ice",
    type: "iceAgeFx",
    color: "rgba(150,220,255,.26)",
    grow: 0.18,
    spin: rand(-0.1, 0.1)
  }));
  for (let i = 0; i < drops; i++) {
    const a = rand(0, Math.PI * 2);
    const rr = Math.sqrt(Math.random()) * area;
    const tx = x + Math.cos(a) * rr;
    const ty = y + Math.sin(a) * rr * 0.68;
    const delay = i * 0.035 + rand(0, 0.22);
    addLine(tx - rand(8, 22), ty - rand(180, 280), tx, ty, "rgba(158,220,255,.86)", rand(4, 8), 0.36 + delay, true);
    state.zones.push(scaleSkillDuration({
      x: tx,
      y: ty,
      r: area * rand(0.18, 0.3),
      life: 0.42,
      maxLife: 0.42,
      delay,
      damage: damage * 0.24,
      element: "ice",
      type: "frostNovaFx",
      color: "rgba(165,230,255,.28)",
      grow: 1.85,
      spin: rand(0, Math.PI * 2)
    }));
    if (i % 3 === 0) addParticles(tx, ty, "rgba(190,245,255,.78)", 4, 22, 0.65 + delay);
  }
  addRing(x, y, area * 1.05, "rgba(145,220,255,.75)", 0.95);
}

function castDimensionalSlash(origin, area, damage, level) {
  const radius = Math.max(area, Math.max(W, H) * 0.86);
  const slashDamage = damage * (1.08 + level * 0.08);
  for (const m of state.monsters) {
    hitMonster(m, slashDamage, "arcane");
  }
  state.zones.push(scaleSkillDuration({
    x: origin.x,
    y: origin.y,
    r: radius,
    life: 0.95,
    maxLife: 0.95,
    damage: 0,
    element: "arcane",
    type: "dimensionalSlashFx",
    color: "rgba(181,82,255,.35)",
    angle: -0.58 + rand(-0.12, 0.12),
    grow: 0.15,
    spin: 0.05
  }));
  addRing(origin.x, origin.y, radius * 0.72, "rgba(185,92,255,.78)", 0.9);
  for (let i = 0; i < 10 + level * 2; i++) {
    const a = -0.58 + rand(-0.55, 0.55);
    const ox = Math.cos(a + Math.PI / 2) * rand(-radius * 0.45, radius * 0.45);
    const oy = Math.sin(a + Math.PI / 2) * rand(-radius * 0.45, radius * 0.45);
    const sx = origin.x + ox - Math.cos(a) * radius * rand(0.25, 0.85);
    const sy = origin.y + oy - Math.sin(a) * radius * rand(0.25, 0.85);
    const ex = origin.x + ox + Math.cos(a) * radius * rand(0.35, 0.95);
    const ey = origin.y + oy + Math.sin(a) * radius * rand(0.35, 0.95);
    addLine(sx, sy, ex, ey, "rgba(196,96,255,.76)", rand(4, 10), 0.52, true);
  }
  addParticles(origin.x, origin.y, "rgba(190,96,255,.62)", 34, radius * 0.38, 0.85);
}

function castPlayerCleave(origin, target, area, damage, level) {
  const angle = Math.atan2(target.y - origin.y, target.x - origin.x);
  const arc = Math.PI * (0.82 + level * 0.035);
  for (const m of state.monsters) {
    const dx = m.x - origin.x;
    const dy = m.y - origin.y;
    const d = Math.hypot(dx, dy);
    const diff = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - angle), Math.cos(Math.atan2(dy, dx) - angle)));
    if (d < area + m.r && diff < arc * 0.5) hitMonster(m, damage, "physical");
  }
  const cx = origin.x + Math.cos(angle) * area * 0.44;
  const cy = origin.y + Math.sin(angle) * area * 0.44;
  addLine(origin.x, origin.y, cx + Math.cos(angle) * area * 0.42, cy + Math.sin(angle) * area * 0.42, "rgba(255,226,132,.58)", 7, 0.14, true);
}

function castBloodRectangle(origin, target, area, damage, level) {
  const angle = Math.atan2(target.y - origin.y, target.x - origin.x);
  const footY = origin.y + (origin.r || 28) * 0.55;
  const range = area * (1.02 + level * 0.055);
  const arc = Math.PI / 4;
  const duration = 0.34;
  state.zones.push(scaleSkillDuration({
    x: origin.x,
    y: footY,
    r: 16,
    maxR: range,
    life: duration,
    maxLife: duration,
    damage,
    element: "physical",
    type: "bloodFanFx",
    color: "rgba(220,20,64,.34)",
    angle,
    arc,
    grow: (range - 16) / (duration * 45),
    hit: new Set()
  }));
  addParticles(origin.x, footY, "rgba(255,54,92,.78)", 12 + level * 2, 32, 0.38);
}

function applyFear(target, seconds) {
  target.fear = Math.max(target.fear || 0, seconds);
  target.slow = Math.max(target.slow || 0, seconds * 0.35);
}

function castPainScream(origin, target, area, damage, level) {
  const angle = Math.atan2(target.y - origin.y, target.x - origin.x);
  const forwardX = Math.cos(angle);
  const forwardY = Math.sin(angle);
  const sideX = -forwardY;
  const sideY = forwardX;
  const length = area * (1.25 + level * 0.08);
  const width = area * (0.72 + level * 0.04);
  for (const m of state.monsters) {
    const dx = m.x - origin.x;
    const dy = m.y - origin.y;
    const forward = dx * forwardX + dy * forwardY;
    const side = Math.abs(dx * sideX + dy * sideY);
    const maxSide = (width * 0.22) + (forward / length) * width * 0.48;
    if (forward > -m.r && forward < length + m.r && side < maxSide + m.r) {
      hitMonster(m, damage * 0.78, "arcane");
      applyFear(m, 1.35 + level * 0.24);
    }
  }
  state.zones.push(scaleSkillDuration({
    x: origin.x + forwardX * length * 0.5,
    y: origin.y + forwardY * length * 0.5,
    r: width,
    length,
    width,
    life: 0.58,
    maxLife: 0.58,
    damage: 0,
    element: "arcane",
    type: "painScreamFx",
    color: "rgba(224,67,255,.30)",
    angle,
    grow: 0.9
  }));
  addParticles(origin.x + forwardX * 58, origin.y + forwardY * 58, "rgba(238,86,255,.78)", 16, area * 0.32, 0.55);
}

function castFireBreathBarrage(origin, target, area, damage, level) {
  const baseAngle = Math.atan2(target.y - origin.y, target.x - origin.x);
  const waves = 3 + Math.floor(level / 2);
  for (let i = 0; i < waves; i++) {
    const waveAngle = baseAngle + (i - (waves - 1) * 0.5) * 0.08;
    const waveArea = area * (1.02 + i * 0.06);
    const delay = i * 0.16;
    state.zones.push(scaleSkillDuration({
      x: origin.x,
      y: origin.y,
      a: waveAngle,
      arc: 0.9,
      r: waveArea,
      life: 0.38,
      maxLife: 0.38,
      delay,
      damage: damage * 0.18,
      element: "fire",
      type: "fireBreathFx",
      effect: "breathOfFire",
      color: "rgba(255,96,36,.32)",
      grow: 1.45,
      burnDamage: damage * 0.16,
      burnVulnerable: 0.18 + level * 0.016,
      widthMul: 1.72,
      heightMul: 1.18,
      alphaMul: 0.76
    }));
    addParticles(
      origin.x + Math.cos(waveAngle) * (58 + i * 8),
      origin.y + Math.sin(waveAngle) * (58 + i * 8),
      "rgba(255,174,72,.72)",
      10 + level,
      waveArea * 0.18,
      0.42 + delay
    );
  }
  addText("火之呼吸", origin.x - 54, origin.y - 58, "#ffb35a");
}

function fireBloodSpear(x, y, tx, ty, damage, level) {
  const a = Math.atan2(ty - y, tx - x);
  state.projectiles.push({
    kind: "bloodSpear",
    x: x + Math.cos(a) * 28,
    y: y + Math.sin(a) * 28,
    px: x,
    py: y,
    vx: Math.cos(a) * (560 + level * 18),
    vy: Math.sin(a) * (560 + level * 18),
    damage: damage * 0.95,
    r: 20,
    element: "physical",
    color: "rgba(255,42,60,.9)",
    life: 1.25,
    maxLife: 1.25,
    pierce: true,
    hit: new Set(),
    angle: a,
    spin: rand(-0.16, 0.16)
  });
}

function firePlagueBolt(x, y, tx, ty, damage, area, level) {
  const a = Math.atan2(ty - y, tx - x);
  const maxDist = 360 + level * 42;
  const targetDist = Math.hypot(tx - x, ty - y);
  const travel = Math.min(maxDist, Math.max(160, targetDist));
  const endX = x + Math.cos(a) * travel;
  const endY = y + Math.sin(a) * travel;
  state.projectiles.push({
    kind: "blackPlague",
    x: x + Math.cos(a) * 24,
    y: y + Math.sin(a) * 24,
    px: x,
    py: y,
    vx: Math.cos(a) * 390,
    vy: Math.sin(a) * 390,
    tx: endX,
    ty: endY,
    damage,
    area,
    r: 12,
    element: "poison",
    color: "rgba(188,86,255,.95)",
    life: travel / 390 + 0.12,
    maxLife: travel / 390 + 0.12,
    pierce: false,
    hit: new Set(),
    angle: a,
    spin: rand(0, Math.PI * 2)
  });
  addLine(x, y, x + Math.cos(a) * 44, y + Math.sin(a) * 44, "rgba(194,88,255,.48)", 6, 0.2, true);
}

function explodeBlackPlague(pr) {
  damageCircle(pr.x, pr.y, pr.area, pr.damage, "poison", true);
  for (const m of state.monsters) {
    if (Math.hypot(m.x - pr.x, m.y - pr.y) < pr.area + m.r) {
      applyPoison(m, pr.damage * 0.12, 6);
      applyDisease(m, pr.damage * 0.05, 8);
    }
  }
  state.zones.push({
    x: pr.x,
    y: pr.y,
    r: pr.area * 0.7,
    maxR: pr.area * 1.08,
    life: 2.2,
    maxLife: 2.2,
    damage: pr.damage * 0.13,
    element: "poison",
    type: "blackPlagueFx",
    color: "rgba(142,62,220,.22)",
    spin: 2.4,
    grow: 1.4,
    poisonDamage: pr.damage * 0.08
  });
  addRing(pr.x, pr.y, pr.area, "rgba(205,92,255,.84)", 0.52);
}

function castVirulentPlague(x, y, level, area, damage) {
  damageCircle(x, y, area * 0.82, damage * 0.75, "poison", true);
  addRing(x, y, area * 0.95, "rgba(145,255,72,.82)", 0.58);
  addParticles(x, y, "rgba(172,255,74,.74)", 18 + level * 3, area * 0.42, 0.7);
  const pieces = 6;
  const base = rand(0, Math.PI * 2);
  for (let i = 0; i < pieces; i++) {
    const a = base + i * Math.PI * 2 / pieces;
    const speed = 58 + level * 8;
    const r = area * (0.46 + level * 0.035);
    state.zones.push(scaleSkillDuration({
      x: x + Math.cos(a) * area * 0.18,
      y: y + Math.sin(a) * area * 0.18,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed,
      r,
      maxR: r * 1.36,
      life: 4.2 + level * 0.22,
      maxLife: 4.2 + level * 0.22,
      damage: damage * 0.28,
      element: "poison",
      type: "virulentPlagueFx",
      color: "rgba(140,255,62,.22)",
      spin: (i % 2 ? 1 : -1) * (1.8 + level * 0.1),
      grow: 0.38,
      poisonDamage: damage * 0.18,
      slow: 0.38,
      diseaseDamage: damage * 0.035
    }));
  }
  addText("恶性瘟疫", x - 54, y - 42, "#b7ff62");
}

function castChainLightning(origin, level, range, damage, element) {
  let current = nearestEnemy(origin, range);
  if (!current) return;
  const hit = new Set();
  let from = origin;
  const jumps = level * 2;
  for (let i = 0; i < jumps && current; i++) {
    hit.add(current);
    hitMonster(current, damage * (1 - i * 0.04), element);
    addLightning(from.x + rand(-8, 8), from.y + rand(-8, 8), current.x, current.y);
    addChainLightningSprite(from.x, from.y, current.x, current.y);
    state.zones.push({ x: current.x, y: current.y, r: 28, life: 0.18, maxLife: 0.18, damage: 0, element, type: "visual", color: "rgba(255,245,136,.45)", grow: 1.8 });
    from = current;
    let next = null;
    let bd = Math.min(170 + level * 18, range);
    for (const m of state.monsters) {
      if (hit.has(m)) continue;
      const d = Math.hypot(m.x - current.x, m.y - current.y);
      if (d < bd) {
        bd = d;
        next = m;
      }
    }
    current = next;
  }
}

function castForkLightning(origin, target, level, range, damage) {
  const angle = Math.atan2(target.y - origin.y, target.x - origin.x);
  const length = range * (0.95 + level * 0.04);
  const width = range * (0.55 + level * 0.035);
  const branches = 3 + Math.floor(level / 2);
  const hit = new Set();
  const ox = origin.x + Math.cos(angle) * length * 0.42;
  const oy = origin.y + Math.sin(angle) * length * 0.42;

  for (const m of state.monsters) {
    const dx = m.x - origin.x;
    const dy = m.y - origin.y;
    const forward = Math.cos(angle) * dx + Math.sin(angle) * dy;
    const side = Math.abs(-Math.sin(angle) * dx + Math.cos(angle) * dy);
    const taper = 0.25 + clamp(forward / Math.max(1, length), 0, 1) * 0.75;
    if (forward > -m.r && forward < length + m.r && side < width * taper + m.r) {
      hit.add(m);
    }
  }
  for (const m of hit) {
    hitMonster(m, damage * 1.16, "lightning");
    m.slow = Math.max(m.slow || 0, 0.18);
  }

  state.zones.push({
    x: ox,
    y: oy,
    r: width,
    length,
    width,
    angle,
    life: 0.42,
    maxLife: 0.42,
    damage: 0,
    element: "lightning",
    type: "forkLightningFx",
    color: "rgba(94,174,255,.35)",
    grow: 0.2
  });
  addLightning(origin.x, origin.y, target.x, target.y);
  for (let i = 0; i < branches; i++) {
    const t = 0.25 + i / Math.max(1, branches - 1) * 0.62;
    const baseX = origin.x + Math.cos(angle) * length * t;
    const baseY = origin.y + Math.sin(angle) * length * t;
    const side = (i % 2 ? 1 : -1) * rand(width * 0.35, width * 0.9);
    const endX = baseX + Math.cos(angle) * rand(length * 0.08, length * 0.18) - Math.sin(angle) * side;
    const endY = baseY + Math.sin(angle) * rand(length * 0.08, length * 0.18) + Math.cos(angle) * side;
    addLightning(baseX, baseY, endX, endY);
    addLine(baseX, baseY, endX, endY, "rgba(100,205,255,.9)", 6, 0.24, true);
  }
  addParticles(target.x, target.y, "rgba(110,210,255,.88)", 12 + level * 2, width * 0.45, 0.38);
}

function fireEnemyShot(m, p) {
  const a = Math.atan2(p.y - m.y, p.x - m.x);
  const speed = m.name === "暗精灵" ? 300 : 245;
  state.enemyShots.push({
    x: m.x,
    y: m.y,
    px: m.x,
    py: m.y,
    vx: Math.cos(a) * speed,
    vy: Math.sin(a) * speed,
    r: 5,
    damage: Math.max(1, 10 * ENEMY_DAMAGE_MULT * timeGrowth() * diseaseAttackMult(m) - effectiveDefense()) * (1 - effectiveGroupReduce()),
    color: m.name === "暗精灵" ? "rgba(196,150,255,.95)" : "rgba(255,218,126,.95)",
    life: 3.2,
    angle: a,
    source: m
  });
  addLine(m.x, m.y, m.x + Math.cos(a) * 38, m.y + Math.sin(a) * 38, "rgba(255,230,150,.65)", 3, 0.18, false);
}

function fireEnemyBoulder(m, target) {
  const a = Math.atan2(target.y - m.y, target.x - m.x);
  const startX = m.x + Math.cos(a) * (m.r * 0.8);
  const startY = m.y + Math.sin(a) * (m.r * 0.8) - 10;
  state.enemyShots.push({
    kind: "rock",
    x: startX,
    y: startY,
    px: startX,
    py: startY,
    vx: Math.cos(a) * 285,
    vy: Math.sin(a) * 285,
    r: 13,
    damage: Math.max(3, 18 * ENEMY_DAMAGE_MULT * timeGrowth() * diseaseAttackMult(m) - effectiveDefense() * 0.5) * (1 - effectiveGroupReduce()),
    color: "rgba(164,126,82,.95)",
    life: 3.4,
    angle: a,
    spin: rand(0, Math.PI * 2),
    source: m
  });
  addLine(m.x, m.y - 10, startX, startY, "rgba(92,66,42,.62)", 8, 0.16, false);
}

function reflectEnemyShot(s) {
  const p = state.player;
  const target = nearestEnemy(p, 760);
  const fallback = Math.atan2(-(s.vy || 0), -(s.vx || 0));
  const a = target ? Math.atan2(target.y - s.y, target.x - s.x) : fallback;
  const speed = Math.max(260, Math.hypot(s.vx || 0, s.vy || 0) * 1.12);
  state.projectiles.push({
    kind: s.kind === "rock" ? "reflectedBoulder" : "reflectedShot",
    x: s.x,
    y: s.y,
    px: s.px ?? s.x,
    py: s.py ?? s.y,
    vx: Math.cos(a) * speed,
    vy: Math.sin(a) * speed,
    damage: Math.max(8, (s.damage || 8) * 1.15),
    r: Math.max(7, s.r || 6),
    element: s.kind === "rock" ? "earth" : "physical",
    color: "rgba(170,205,255,.95)",
    life: 1.9,
    pierce: false,
    hit: new Set(),
    angle: a,
    spin: s.spin || 0
  });
        addText(localizeText("反射"), p.x - 26, p.y - 44, "#b8d8ff");
  addRing(p.x, p.y, 48, "rgba(155,200,255,.85)", 0.34);
}

function cyclopsAreaAttack(m) {
  const p = state.player;
  const radius = 118;
  const damage = Math.max(4, 19 * ENEMY_DAMAGE_MULT * timeGrowth() - effectiveDefense() * 0.45) * (1 - effectiveGroupReduce());
  if (Math.hypot(p.x - m.x, p.y - m.y) < radius + p.r && p.hitGrace <= 0) {
    p.hp -= damage;
    p.hitGrace = 0.48;
    addText(`-${Math.ceil(damage)}`, p.x - 10, p.y - 28, "#ff7a66");
  }
  for (const f of state.followers) {
    if (f.hp > 0 && Math.hypot(f.x - m.x, f.y - m.y) < radius + 16) damageFollower(f, damage * 0.85);
  }
  addRing(m.x, m.y, radius * 0.62, "rgba(255,156,70,.82)", 0.28);
  addRing(m.x, m.y, radius, "rgba(132,96,63,.85)", 0.5);
  state.zones.push({ x: m.x, y: m.y, r: radius, life: 0.4, maxLife: 0.4, damage: 0, element: "earth", type: "visual", color: "rgba(142,95,48,.25)", grow: 2.1 });
  for (let i = 0; i < 8; i++) {
    const a = rand(0, Math.PI * 2);
    addLine(m.x + Math.cos(a) * 20, m.y + Math.sin(a) * 20, m.x + Math.cos(a + rand(-0.22, 0.22)) * rand(72, radius), m.y + Math.sin(a + rand(-0.22, 0.22)) * rand(72, radius), "rgba(96,68,42,.72)", rand(3, 6), 0.36, true);
  }
}

function startDeathKnightCharge(m, target) {
  const a = Math.atan2(target.y - m.y, target.x - m.x);
  m.charge = {
    phase: "windup",
    t: 0.58,
    angle: a,
    hitFollowers: new Set(),
    hitPlayer: false,
    fx: 0
  };
  m.specialCd = rand(4.6, 6.2);
  addText("冲锋", m.x - 18, m.y - m.r - 24, "#ff6a4c");
}

function updateDeathKnightCharge(m, target, dt) {
  if (!m.charge) return false;
  const c = m.charge;
  c.t -= dt;
  c.fx -= dt;
  if (c.phase === "windup") {
    const a = Math.atan2(target.y - m.y, target.x - m.x);
    c.angle = c.angle * 0.86 + a * 0.14;
    if (c.fx <= 0) {
      c.fx = 0.08;
      addLine(m.x, m.y, m.x + Math.cos(c.angle) * 230, m.y + Math.sin(c.angle) * 230, "rgba(255,70,45,.62)", 5, 0.14, false);
    }
    if (c.t <= 0) {
      c.phase = "lunge";
      c.t = 0.34;
      addLine(m.x, m.y, m.x + Math.cos(c.angle) * 260, m.y + Math.sin(c.angle) * 260, "rgba(255,150,72,.8)", 8, 0.22, false);
    }
    return true;
  }

  const speed = 780;
  const oldX = m.x;
  const oldY = m.y;
  m.x += Math.cos(c.angle) * speed * dt;
  m.y += Math.sin(c.angle) * speed * dt;
  m.hit = Math.max(m.hit, 0.08);
  if (c.fx <= 0) {
    c.fx = 0.045;
    addLine(oldX, oldY, m.x, m.y, "rgba(255,88,54,.55)", 9, 0.16, false);
  }

  const p = state.player;
  const chargeDamage = Math.max(6, 28 * ENEMY_DAMAGE_MULT * timeGrowth() - effectiveDefense() * 0.5) * (1 - effectiveGroupReduce());
  if (!c.hitPlayer && Math.hypot(p.x - m.x, p.y - m.y) < p.r + m.r + 12 && p.hitGrace <= 0) {
    p.hp -= chargeDamage;
    p.hitGrace = 0.5;
    c.hitPlayer = true;
    addText(`-${Math.ceil(chargeDamage)}`, p.x - 10, p.y - 28, "#ff7a66");
  }
  for (const f of state.followers) {
    if (f.hp <= 0 || c.hitFollowers.has(f)) continue;
    if (Math.hypot(f.x - m.x, f.y - m.y) < m.r + 18) {
      damageFollower(f, chargeDamage * 0.82);
      c.hitFollowers.add(f);
    }
  }
  if (c.t <= 0) m.charge = null;
  return true;
}

function behemothEarthquake(m) {
  const p = state.player;
  const radius = 185;
  const damage = Math.max(8, 34 * ENEMY_DAMAGE_MULT * timeGrowth() - effectiveDefense() * 0.45) * (1 - effectiveGroupReduce());
  const playerDistance = Math.hypot(p.x - m.x, p.y - m.y);
  if (playerDistance < radius + p.r && p.hitGrace <= 0) {
    const taken = damage * distanceDamageMultiplier(playerDistance, radius, 0.3);
    p.hp -= taken;
    p.hitGrace = 0.58;
    addText(`-${Math.ceil(taken)}`, p.x - 10, p.y - 28, "#ff7a66");
  }
  for (const f of state.followers) {
    const followerDistance = Math.hypot(f.x - m.x, f.y - m.y);
    if (f.hp > 0 && followerDistance < radius + 18) damageFollower(f, damage * 0.82 * distanceDamageMultiplier(followerDistance, radius, 0.3));
  }
  state.zones.push({ x: m.x, y: m.y, r: radius, life: 0.58, maxLife: 0.58, damage: 0, element: "earth", type: "visual", color: "rgba(118,72,42,.30)", grow: 2.8 });
  addRing(m.x, m.y, radius * 0.58, "rgba(255,150,74,.78)", 0.36);
  addRing(m.x, m.y, radius, "rgba(126,88,54,.92)", 0.62);
  for (let i = 0; i < 14; i++) {
    const a = rand(0, Math.PI * 2);
    const inner = rand(26, 64);
    const outer = rand(radius * 0.58, radius);
    addLine(m.x + Math.cos(a) * inner, m.y + Math.sin(a) * inner, m.x + Math.cos(a + rand(-0.25, 0.25)) * outer, m.y + Math.sin(a + rand(-0.25, 0.25)) * outer, i % 2 ? "rgba(78,52,34,.78)" : "rgba(255,118,42,.55)", rand(4, 8), 0.48, true);
  }
}

function startBehemothCharge(m, target) {
  const a = Math.atan2(target.y - m.y, target.x - m.x);
  m.charge = { phase: "windup", t: 0.72, angle: a, hitFollowers: new Set(), hitPlayer: false, fx: 0, behemoth: true };
  m.specialCd = rand(5.6, 7.2);
  addText("比蒙突刺", m.x - 34, m.y - m.r - 28, "#ffb06b");
}

function updateBehemothCharge(m, target, dt) {
  if (!m.charge?.behemoth) return false;
  const c = m.charge;
  c.t -= dt;
  c.fx -= dt;
  if (c.phase === "windup") {
    const a = Math.atan2(target.y - m.y, target.x - m.x);
    c.angle = c.angle * 0.9 + a * 0.1;
    if (c.fx <= 0) {
      c.fx = 0.09;
      addLine(m.x, m.y, m.x + Math.cos(c.angle) * 300, m.y + Math.sin(c.angle) * 300, "rgba(255,150,74,.72)", 9, 0.16, false);
    }
    if (c.t <= 0) {
      c.phase = "lunge";
      c.t = 0.42;
      addLine(m.x, m.y, m.x + Math.cos(c.angle) * 340, m.y + Math.sin(c.angle) * 340, "rgba(255,205,98,.85)", 12, 0.25, false);
    }
    return true;
  }
  const oldX = m.x;
  const oldY = m.y;
  const speed = 680;
  m.x += Math.cos(c.angle) * speed * dt;
  m.y += Math.sin(c.angle) * speed * dt;
  m.hit = Math.max(m.hit, 0.1);
  if (c.fx <= 0) {
    c.fx = 0.05;
    addLine(oldX, oldY, m.x, m.y, "rgba(156,98,58,.62)", 14, 0.18, false);
  }
  const p = state.player;
  const damage = Math.max(10, 42 * ENEMY_DAMAGE_MULT * timeGrowth() - effectiveDefense() * 0.5) * (1 - effectiveGroupReduce());
  if (!c.hitPlayer && Math.hypot(p.x - m.x, p.y - m.y) < p.r + m.r + 10 && p.hitGrace <= 0) {
    p.hp -= damage;
    p.hitGrace = 0.6;
    c.hitPlayer = true;
    addText(`-${Math.ceil(damage)}`, p.x - 10, p.y - 28, "#ff7a66");
  }
  for (const f of state.followers) {
    if (f.hp <= 0 || c.hitFollowers.has(f)) continue;
    if (Math.hypot(f.x - m.x, f.y - m.y) < m.r + 20) {
      damageFollower(f, damage * 0.78);
      c.hitFollowers.add(f);
    }
  }
  if (c.t <= 0) {
    m.charge = null;
    behemothEarthquake(m);
  }
  return true;
}

function distanceDamageMultiplier(distance, radius, minMultiplier = 0.3) {
  const t = Math.min(1, Math.max(0, distance / Math.max(1, radius)));
  return minMultiplier + (1 - minMultiplier) * (1 - t);
}

function damageStatName(source) {
  if (!source) return localizeText("Other");
  if (skillBook?.[source]?.name) return localizeSkillName(source);
  const labels = {
    arcane: "Arcane",
    burn: "Burn",
    disease: "Disease",
    earth: "Earth",
    fire: "Fire",
    follower: "Follower",
    ice: "Ice",
    lightning: "Lightning",
    physical: "Physical",
    poison: "Poison",
    spirit: "Spirit",
    wind: "Wind"
  };
  return localizeText(labels[source] || String(source));
}

function recordDamage(source, amount) {
  if (!state?.damageStats || !Number.isFinite(amount) || amount <= 0) return;
  const key = damageStatName(source);
  state.damageStats[key] = (state.damageStats[key] || 0) + amount;
  state.damageStatsTotal = (state.damageStatsTotal || 0) + amount;
}

function formatDamageAmount(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 10000) return `${Math.round(value / 1000)}K`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return `${Math.round(value)}`;
}

function addSkillWarning(shape, x, y, opts = {}) {
  if (!state?.warnings || !Number.isFinite(x) || !Number.isFinite(y)) return;
  const duration = opts.duration ?? 0.5;
  state.warnings.push({
    shape,
    x,
    y,
    radius: opts.radius || 80,
    angle: opts.angle || 0,
    length: opts.length || 120,
    width: opts.width || 60,
    arc: opts.arc || Math.PI / 3,
    color: opts.color || "#ff6a5a",
    life: duration,
    maxLife: duration
  });
  if (state.warnings.length > 70) {
    state.warnings.splice(0, state.warnings.length - 70);
  }
}

function updateSkillWarnings(dt) {
  if (!state?.warnings) return;
  for (let i = state.warnings.length - 1; i >= 0; i--) {
    state.warnings[i].life -= dt;
    if (state.warnings[i].life <= 0) state.warnings.splice(i, 1);
  }
}

function damagePlayerAndFollowersCircle(x, y, radius, damage, color = "#ff7a66", opts = {}) {
  if (!opts.noWarning) {
    addSkillWarning("circle", x, y, {
      radius,
      color,
      duration: opts.warningDuration ?? 0.45
    });
  }
  const p = state.player;
  const playerDistance = Math.hypot(p.x - x, p.y - y);
  if (playerDistance < radius + p.r && p.hitGrace <= 0) {
    const falloff = opts.falloff ? distanceDamageMultiplier(playerDistance, radius, opts.minMultiplier) : 1;
    const taken = Math.max(1, damage * falloff - effectiveDefense() * 0.35) * (1 - effectiveGroupReduce());
    p.hp -= taken;
    p.hitGrace = 0.5;
    addText(`-${Math.ceil(taken)}`, p.x - 10, p.y - 28, color);
  }
  for (const f of state.followers) {
    const followerDistance = Math.hypot(f.x - x, f.y - y);
    if (f.hp > 0 && followerDistance < radius + 16) {
      const falloff = opts.falloff ? distanceDamageMultiplier(followerDistance, radius, opts.minMultiplier) : 1;
      damageFollower(f, damage * 0.8 * falloff);
    }
  }
}

function damagePlayerAndFollowersRect(x, y, angle, length, width, damage, color = "#71ffa0", opts = {}) {
  if (!opts.noWarning) {
    addSkillWarning("rect", x, y, {
      angle,
      length,
      width,
      color,
      duration: opts.warningDuration ?? 0.45
    });
  }
  const hitTarget = target => {
    const dx = target.x - x;
    const dy = target.y - y;
    const forward = Math.cos(angle) * dx + Math.sin(angle) * dy;
    const side = -Math.sin(angle) * dx + Math.cos(angle) * dy;
    return forward > -20 && forward < length && Math.abs(side) < width * 0.5;
  };
  const p = state.player;
  if (hitTarget(p) && p.hitGrace <= 0) {
    const taken = Math.max(1, damage - effectiveDefense() * 0.35) * (1 - effectiveGroupReduce());
    p.hp -= taken;
    p.hitGrace = 0.55;
    addText(`-${Math.ceil(taken)}`, p.x - 10, p.y - 28, color);
  }
  for (const f of state.followers) {
    if (f.hp > 0 && hitTarget(f)) damageFollower(f, damage * 0.78);
  }
}

function knockbackPlayerAndFollowersRect(x, y, angle, length, width, push) {
  const shove = target => {
    const dx = target.x - x;
    const dy = target.y - y;
    const forward = Math.cos(angle) * dx + Math.sin(angle) * dy;
    const side = -Math.sin(angle) * dx + Math.cos(angle) * dy;
    if (forward < -20 || forward > length || Math.abs(side) > width * 0.5) return;
    target.x += Math.cos(angle) * push;
    target.y += Math.sin(angle) * push;
  };
  shove(state.player);
  for (const f of state.followers) {
    if (f.hp > 0) shove(f);
  }
}

function damagePlayerAndFollowersCone(x, y, angle, range, arc, damage, color = "#ff7a66", opts = {}) {
  if (!opts.noWarning) {
    addSkillWarning("cone", x, y, {
      angle,
      radius: range,
      arc,
      color,
      duration: opts.warningDuration ?? 0.45
    });
  }
  const hitTarget = target => {
    const dx = target.x - x;
    const dy = target.y - y;
    const d = Math.hypot(dx, dy);
    if (d > range) return false;
    const diff = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - angle), Math.cos(Math.atan2(dy, dx) - angle)));
    return diff <= arc * 0.5;
  };
  const p = state.player;
  if (hitTarget(p) && p.hitGrace <= 0) {
    const taken = Math.max(1, damage - effectiveDefense() * 0.35) * (1 - effectiveGroupReduce());
    p.hp -= taken;
    p.hitGrace = 0.5;
    addText(`-${Math.ceil(taken)}`, p.x - 10, p.y - 28, color);
  }
  for (const f of state.followers) {
    if (f.hp > 0 && hitTarget(f)) damageFollower(f, damage * 0.78);
  }
}

function hydraAreaAttack(m) {
  const radius = 150;
  const damage = 26 * ENEMY_DAMAGE_MULT * timeGrowth();
  damagePlayerAndFollowersCircle(m.x, m.y, radius, damage, "#71ffa0");
  state.zones.push({ x: m.x, y: m.y, r: radius, life: 0.5, maxLife: 0.5, damage: 0, element: "poison", type: "visual", color: "rgba(88,210,82,.25)", grow: 2.2 });
  addRing(m.x, m.y, radius, "rgba(90,230,86,.75)", 0.5);
}

function hydraPoisonCloud(m, target) {
  const x = target.x + rand(-60, 60);
  const y = target.y + rand(-60, 60);
  const radius = 165;
  state.zones.push({ x, y, r: radius, life: 4.2, maxLife: 4.2, damage: 0, element: "poison", type: "enemyPoison", color: "rgba(86,205,68,.20)", spin: 1.4, grow: 0.02, tick: 0 });
  addText("毒气云", x - 28, y - radius * 0.45, "#9cff76");
  addParticles(x, y, "rgba(112,255,84,.62)", 24, radius * 0.48, 2.4);
}

function enemySpiderWeb(m, radius = 178) {
  for (const f of state.followers) {
    if (f.hp > 0 && Math.hypot(f.x - m.x, f.y - m.y) <= radius + 16) {
      f.disarm = Math.max(f.disarm || 0, 1.65);
      addText("缴械", f.x - 12, f.y - 28, "#e9fff4");
    }
  }
  if (Math.hypot(state.player.x - m.x, state.player.y - m.y) <= radius + state.player.r) {
    state.player.hitGrace = Math.max(state.player.hitGrace || 0, 0.28);
    addText("蛛网", state.player.x - 12, state.player.y - 42, "#e9fff4");
  }
  state.zones.push({ x: m.x, y: m.y, r: radius, life: 0.75, maxLife: 0.75, damage: 0, element: "poison", type: "webFx", color: "rgba(224,245,232,.32)" });
  addRing(m.x, m.y, radius, "rgba(224,245,232,.62)", 0.7);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI * 2 / 8 + state.time * 0.16;
    addLine(m.x, m.y, m.x + Math.cos(a) * radius, m.y + Math.sin(a) * radius, "rgba(235,255,242,.36)", 2, 0.42, true);
  }
}

function summonEnemySpiderlings(m, target) {
  if (state.monsters.filter(x => x.summonerMonster === m && x.followerId === "spider").length >= 4) return;
  const src = followerEnemySource(followerById.spider);
  const growth = timeGrowth();
  const a = Math.atan2(target.y - m.y, target.x - m.x);
  for (let i = 0; i < 2; i++) {
    const spread = a + (i ? 0.55 : -0.55);
    const baseScale = 0.85 + state.time / 220;
    state.monsters.push({
      x: m.x + Math.cos(spread) * 72 + rand(-12, 12),
      y: m.y + Math.sin(spread) * 72 + rand(-12, 12),
      r: Math.round(16 * MONSTER_SIZE_MULT),
      name: src[0],
      color: src[1],
      hp: src[2] * baseScale * growth * 0.82,
      maxHp: src[2] * baseScale * growth * 0.82,
      baseMaxHp: src[2] * baseScale * 0.82,
      speed: src[3] * terrainMod("monsterSpeed") * 1.08,
      xp: Math.max(2, Math.floor(src[4] * 0.45)),
      tag: src[5],
      kind: "normal",
      hit: 0,
      shoot: rand(1, 3),
      attackMul: 1,
      specialCd: rand(2.2, 4.2),
      followerId: src.followerId,
      followerTier: src.followerTier,
      followerElement: src.followerElement,
      summonerMonster: m
    });
  }
  addText("召唤小蜘蛛", m.x - 44, m.y - m.r - 24, "#c8ff90");
}

function hydraSurge(m, target) {
  const angle = Math.atan2(target.y - m.y, target.x - m.x);
  const length = 300;
  const width = 92;
  const damage = 38 * ENEMY_DAMAGE_MULT * timeGrowth();
  damagePlayerAndFollowersRect(m.x, m.y, angle, length, width, damage);
  knockbackPlayerAndFollowersRect(m.x, m.y, angle, length, width, 58);
  const cx = m.x + Math.cos(angle) * length * 0.48;
  const cy = m.y + Math.sin(angle) * length * 0.48;
  state.zones.push({ x: cx, y: cy, r: width, life: 0.55, maxLife: 0.55, damage: 0, element: "water", type: "surgeFx", color: "rgba(72,190,255,.25)", angle, length, width, grow: 0.1 });
  addLine(m.x, m.y, m.x + Math.cos(angle) * length, m.y + Math.sin(angle) * length, "rgba(110,215,255,.55)", width * 0.12, 0.22, false);
}

function chimeraFireBreath(m, target) {
  const angle = Math.atan2(target.y - m.y, target.x - m.x);
  const range = 245;
  const arc = Math.PI * 0.55;
  const damage = 35 * ENEMY_DAMAGE_MULT * timeGrowth();
  damagePlayerAndFollowersCone(m.x, m.y, angle, range, arc, damage, "#ff8a42");
  const cx = m.x + Math.cos(angle) * range * 0.45;
  const cy = m.y + Math.sin(angle) * range * 0.45;
  state.zones.push({ x: cx, y: cy, r: range * 0.42, life: 0.35, maxLife: 0.35, damage: 0, element: "fire", type: "coneVisual", color: "rgba(255,90,28,.30)", angle, arc, grow: 1.6 });
  for (let i = 0; i < 6; i++) {
    const a = angle + rand(-arc * 0.45, arc * 0.45);
    addLine(m.x, m.y, m.x + Math.cos(a) * rand(range * 0.55, range), m.y + Math.sin(a) * rand(range * 0.55, range), i % 2 ? "rgba(255,210,78,.75)" : "rgba(255,82,28,.78)", rand(5, 10), 0.24, true);
  }
}

function startChimeraCharge(m, target) {
  const angle = Math.atan2(target.y - m.y, target.x - m.x);
  m.charge = { phase: "windup", t: 0.62, angle, hitFollowers: new Set(), hitPlayer: false, fx: 0, chimera: true };
  m.specialCd = rand(4.8, 6.2);
  addText("奇美拉冲锋", m.x - 46, m.y - m.r - 32, "#ffb36b");
}

function updateChimeraCharge(m, target, dt) {
  if (!m.charge?.chimera) return false;
  const c = m.charge;
  c.t -= dt;
  c.fx -= dt;
  if (c.phase === "windup") {
    const a = Math.atan2(target.y - m.y, target.x - m.x);
    c.angle = c.angle * 0.88 + a * 0.12;
    if (c.fx <= 0) {
      c.fx = 0.08;
      addLine(m.x, m.y, m.x + Math.cos(c.angle) * 285, m.y + Math.sin(c.angle) * 285, "rgba(255,112,54,.72)", 8, 0.16, false);
    }
    if (c.t <= 0) {
      c.phase = "lunge";
      c.t = 0.38;
      addLine(m.x, m.y, m.x + Math.cos(c.angle) * 320, m.y + Math.sin(c.angle) * 320, "rgba(255,202,96,.82)", 11, 0.24, false);
    }
    return true;
  }
  const oldX = m.x;
  const oldY = m.y;
  const speed = 720;
  m.x += Math.cos(c.angle) * speed * dt;
  m.y += Math.sin(c.angle) * speed * dt;
  m.hit = Math.max(m.hit, 0.1);
  if (c.fx <= 0) {
    c.fx = 0.045;
    addLine(oldX, oldY, m.x, m.y, "rgba(255,130,56,.62)", 13, 0.16, false);
  }
  const p = state.player;
  const damage = 38 * ENEMY_DAMAGE_MULT * timeGrowth();
  if (!c.hitPlayer && Math.hypot(p.x - m.x, p.y - m.y) < p.r + m.r + 10 && p.hitGrace <= 0) {
    const taken = Math.max(1, damage - effectiveDefense() * 0.35) * (1 - effectiveGroupReduce());
    p.hp -= taken;
    p.hitGrace = 0.58;
    c.hitPlayer = true;
    addText(`-${Math.ceil(taken)}`, p.x - 10, p.y - 28, "#ff7a66");
  }
  for (const f of state.followers) {
    if (f.hp <= 0 || c.hitFollowers.has(f)) continue;
    if (Math.hypot(f.x - m.x, f.y - m.y) < m.r + 20) {
      damageFollower(f, damage * 0.78);
      c.hitFollowers.add(f);
    }
  }
  if (c.t <= 0) m.charge = null;
  return true;
}

function spawnHeal() {
  const p = state.player;
  const angle = rand(0, Math.PI * 2);
  const distance = rand(240, 560);
  state.heals.push({
    x: p.x + Math.cos(angle) * distance,
    y: p.y + Math.sin(angle) * distance,
    r: 11,
    amount: 34,
    pulse: rand(0, Math.PI * 2)
  });
}

function addLine(x1, y1, x2, y2, color, width, life, jagged = false) {
  if (state.effects.length >= MAX_EFFECTS) return;
  const points = [];
  const count = jagged ? 4 : 2;
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : i / (count - 1);
    points.push({
      x: x1 + (x2 - x1) * t + (jagged && i > 0 && i < count - 1 ? rand(-13, 13) : 0),
      y: y1 + (y2 - y1) * t + (jagged && i > 0 && i < count - 1 ? rand(-13, 13) : 0)
    });
  }
  state.effects.push({ type: "line", points, color, width, life, maxLife: life });
}

function addLightning(x1, y1, x2, y2) {
  addLine(x1, y1, x2, y2, "rgba(255,244,88,.95)", 5, 0.22, true);
  addLine(x1, y1, x2, y2, "rgba(120,210,255,.45)", 13, 0.22, true);
  addRing(x2, y2, 26, "rgba(255,255,150,.85)", 0.22);
}

function addRing(x, y, r, color, life) {
  if (state.effects.length >= MAX_EFFECTS) return;
  state.effects.push({ type: "ring", x, y, r, color, width: 5, life, maxLife: life, grow: 120 });
}

function addParticles(x, y, color, count, radius, life) {
  const available = Math.max(0, MAX_EFFECTS - state.effects.length);
  for (let i = 0; i < Math.min(count, available); i++) {
    const a = rand(0, Math.PI * 2);
    const d = rand(0, radius);
    state.effects.push({
      type: "particle",
      x: x + Math.cos(a) * d,
      y: y + Math.sin(a) * d,
      vx: Math.cos(a) * rand(10, 70),
      vy: Math.sin(a) * rand(10, 70),
      r: rand(2, 6),
      color,
      life: life * rand(0.65, 1.2),
      maxLife: life
    });
  }
}

function hitMonster(m, amount, element, source) {
  if (!Number.isFinite(m.hp)) m.hp = 0;
  if (m.hp <= 0 || !Number.isFinite(amount) || amount <= 0) return;
  if ((m.awaken || 0) > 0) return;
  if (m.tag === "ghost" && element === "physical" && Math.random() < 0.5) {
    addText(localizeText("未命中"), m.x - 16, m.y - 18, "#cfe8ff");
    m.hit = 0.04;
    return;
  }
  const p = state.player;
  const crit = Math.random() < p.crit;
  const vulnerable = m.burnVulnerable?.time > 0 ? 1 + (m.burnVulnerable.amp || 0) : 1;
  const beforeHp = Math.max(0, m.hp);
  const dmg = amount * vulnerable * (crit ? p.critMul : 1);
  if (!Number.isFinite(dmg) || dmg <= 0) return;
  m.hp = Math.max(0, m.hp - dmg);
  recordDamage(source || element, Math.min(beforeHp, Math.max(0, dmg)));
  if (state.classId === "vampirePrincess" && dmg > 0) {
    p.hp = Math.min(p.maxHp, p.hp + dmg * classLevel() * 0.01);
  }
  m.hit = 0.08;
  if (crit) addText("暴击", m.x - 12, m.y - 18, "#ffd36b");
}

function applyBlind(target, duration = 3.2) {
  target.blind = Math.max(target.blind || 0, duration);
}

function applyBurnVulnerability(target, duration = 4, amp = 0.12) {
  target.burnVulnerable = {
    time: Math.max(target.burnVulnerable?.time || 0, duration),
    amp: Math.max(target.burnVulnerable?.amp || 0, amp)
  };
}

function applyBurn(target, damage, duration = 4) {
  target.burn = {
    time: Math.max(target.burn?.time || 0, duration),
    tick: Math.min(target.burn?.tick ?? 0.65, 0.65),
    damage: Math.max(target.burn?.damage || 0, damage)
  };
}

function monsterAttackMisses(m) {
  if ((m.blind || 0) <= 0 || Math.random() >= 0.5) return false;
  addText(localizeText("未命中"), m.x - 16, m.y - 24, "#f2d38a");
  return true;
}

function addChainLightningSprite(x1, y1, x2, y2) {
  state.effects.push({ type: "chainSprite", x1, y1, x2, y2, life: 0.22, maxLife: 0.22 });
}

function isZombieMonster(m) {
  return monsterAssetByName[m.name] === "Zombie.png" || m.name === "Zombie";
}

function damageCircle(x, y, r, damage, element, slow, opts = {}) {
  for (const m of state.monsters) {
    const distance = Math.hypot(m.x - x, m.y - y);
    if (distance < r + m.r) {
      const falloff = opts.falloff ? distanceDamageMultiplier(distance, r, opts.minMultiplier) : 1;
      hitMonster(m, damage * falloff, element, opts.source || opts.skill || opts.name || element);
      if (slow) {
        m.slow = 1;
        if (element === "ice") m.frozen = Math.max(m.frozen || 0, 1.15);
      }
    }
  }
}

function updateAbsoluteZero(dt) {
  const s = state.skills.absoluteZero;
  if (!s) return;
  const p = state.player;
  const b = skillBook.absoluteZero;
  const lvl = clamp(s.level || 1, 1, 7);
  const targetArea = b.area * FUSION_AREA_MULT * skillAreaMultiplier(lvl) * p.area * (1 + Math.min(0.55, state.time * 0.0008));
  s.currentArea = s.currentArea || targetArea * 0.38;
  s.currentArea = Math.min(targetArea, s.currentArea + dt * (40 + targetArea * 0.18));
  const area = s.currentArea;
  const damage = b.damage * SKILL_POWER_MULT * FUSION_DAMAGE_MULT * skillDamageMultiplier(lvl) * p.damage * (1 + (p.classDamageAura || 0)) * elementMult("ice") * dt;
  for (const m of state.monsters) {
    if (Math.hypot(m.x - p.x, m.y - p.y) >= area + m.r) continue;
    hitMonster(m, damage, "ice", "absoluteZero");
    m.slow = Math.max(m.slow || 0, 1);
    if (!m.absoluteZeroTouched) {
      m.absoluteZeroTouched = true;
      m.frozen = Math.max(m.frozen || 0, 2.2);
      addText(localizeText("冻结"), m.x - 25, m.y - 28, "#8fdcff");
    }
  }
  let aura = state.zones.find(z => z.type === "absoluteZeroFx");
  if (!aura) {
    aura = {
      x: p.x, y: p.y, r: area, life: 0.34, maxLife: 0.34, damage: 0,
      element: "ice", type: "absoluteZeroFx", followPlayer: true,
      spin: 1.8, grow: 0.05, color: "rgba(155,225,255,.22)"
    };
    state.zones.push(aura);
  } else {
    aura.x = p.x;
    aura.y = p.y;
    aura.r = area;
    aura.life = aura.maxLife = 0.34;
  }
}

function damageEllipse(x, y, rx, ry, angle, damage, element, opts = {}) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  for (const m of state.monsters) {
    const dx = m.x - x;
    const dy = m.y - y;
    const localX = dx * cos + dy * sin;
    const localY = -dx * sin + dy * cos;
    const reachX = rx + m.r;
    const reachY = ry + m.r;
    const normalized = Math.hypot(localX / reachX, localY / reachY);
    if (normalized > 1) continue;
    const falloff = opts.falloff ? Math.max(opts.minMultiplier || 0.3, 1 - normalized * 0.68) : 1;
    hitMonster(m, damage * falloff, element, opts.source || element);
  }
}

function maybeTriggerDeathExplosion(m) {
  const chance = state.player.deathExplosionChance || 0;
  if (chance <= 0 || Math.random() >= chance) return;
  const radius = 105 + (m.r || 16) * 0.8;
  const damage = 78 * state.player.damage * elementMult("poison");
  damageCircle(m.x, m.y, radius, damage, "poison", true);
  state.zones.push({
    x: m.x, y: m.y, r: radius * 0.5, maxR: radius, life: 0.55, maxLife: 0.55,
    damage: 0, element: "poison", type: "virulentPlagueFx",
    color: "rgba(166,255,70,.24)", grow: 1.8, spin: 2.2
  });
  addRing(m.x, m.y, radius, "rgba(166,255,70,.65)", 0.55);
  addParticles(m.x, m.y, "rgba(176,255,78,.5)", 18, radius * 0.45, 0.75);
}

function spiritOrbitConfig() {
  const s = state.skills.spiritTaming;
  if (!s) return null;
  const b = skillBook.spiritTaming;
  const lvl = clamp(s.level, 1, 7);
  const count = lvl + (state.player.spiritBonus || 0);
  const area = b.area * skillAreaMultiplier(lvl) * state.player.area;
  const damage = b.damage * SKILL_POWER_MULT * skillDamageMultiplier(lvl) * state.player.damage * (1 + (state.player.classDamageAura || 0)) * elementMult(b.element);
  return {
    level: lvl,
    count,
    damage,
    range: area * 1.6,
    inner: area * 0.78,
    outer: area * 1.34,
    hitRadius: 17 + lvl * 1.4
  };
}

function spiritOrbitPoints(cfg) {
  const p = state.player;
  const points = [];
  const t = state.time;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < cfg.count; i++) {
    const layer = i % 2;
    const drift = Math.sin(t * (0.7 + (i % 5) * 0.08) + i * 1.73);
    const a = i * golden + drift * 0.52 + Math.sin(t * 0.31 + i) * 0.26;
    const minR = cfg.inner * 0.32;
    const maxR = layer ? cfg.outer * 0.82 : cfg.inner * 0.86;
    const r = minR + ((i * 37) % 100) / 100 * (maxR - minR) + Math.sin(t * 1.1 + i * 2.1) * 10;
    points.push({ x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r, a, layer, index: i });
  }
  return points;
}

function updateSpiritOrbit(dt) {
  const cfg = spiritOrbitConfig();
  if (!cfg) {
    state.spiritWisps = [];
    return;
  }
  const p = state.player;
  state.spiritWisps = state.spiritWisps || [];
  while (state.spiritWisps.length < cfg.count) {
    const index = state.spiritWisps.length;
    state.spiritWisps.push({
      index,
      x: p.x + rand(-24, 24),
      y: p.y + rand(-24, 24),
      state: "orbit",
      target: null,
      cooldown: rand(0.15, 0.85),
      phase: rand(0, Math.PI * 2),
      angle: rand(0, Math.PI * 2)
    });
  }
  if (state.spiritWisps.length > cfg.count) state.spiritWisps.length = cfg.count;
  const points = spiritOrbitPoints(cfg);
  const nearby = state.monsters.filter(m => {
    if (m.hp <= 0) return false;
    const dx = m.x - p.x;
    const dy = m.y - p.y;
    const reach = cfg.range + m.r;
    return dx * dx + dy * dy < reach * reach;
  });
  const moveToward = (wisp, x, y, speed) => {
    const dx = x - wisp.x;
    const dy = y - wisp.y;
    const distance = Math.hypot(dx, dy) || 1;
    const step = Math.min(distance, speed * dt);
    wisp.x += dx / distance * step;
    wisp.y += dy / distance * step;
    wisp.angle = Math.atan2(dy, dx);
    return distance;
  };
  for (let i = 0; i < state.spiritWisps.length; i++) {
    const wisp = state.spiritWisps[i];
    const home = points[i] || { x: p.x, y: p.y, layer: i % 2, a: 0 };
    wisp.layer = home.layer;
    wisp.cooldown = Math.max(0, (wisp.cooldown || 0) - dt);
    if (wisp.state === "orbit") {
      moveToward(wisp, home.x, home.y, 250 + cfg.level * 14);
      if (wisp.cooldown <= 0 && nearby.length) {
        let target = nearby[0];
        let best = Math.hypot(target.x - wisp.x, target.y - wisp.y);
        for (const candidate of nearby) {
          const distance = Math.hypot(candidate.x - wisp.x, candidate.y - wisp.y) + rand(0, 45);
          if (distance < best) {
            target = candidate;
            best = distance;
          }
        }
        wisp.target = target;
        wisp.state = "attack";
        if (state.classId === "necromancer" && (p.necroCastCooldown || 0) <= 0) {
          p.castAnim = Math.max(p.castAnim || 0, 0.46);
          p.necroCastCooldown = 0.82;
        }
      }
      continue;
    }
    if (wisp.state === "attack") {
      const target = wisp.target;
      if (!target || target.hp <= 0 || Math.hypot(target.x - p.x, target.y - p.y) > cfg.range * 1.7) {
        wisp.target = null;
        wisp.state = "return";
        continue;
      }
      const oldX = wisp.x;
      const oldY = wisp.y;
      const distance = moveToward(wisp, target.x, target.y, 410 + cfg.level * 24);
      addLine(oldX, oldY, wisp.x, wisp.y, "rgba(188,224,255,.28)", 5 + cfg.level * 0.35, 0.13, true);
      if (distance <= cfg.hitRadius + target.r + 6) {
        hitMonster(target, cfg.damage, "arcane", "spiritTaming");
        target.slow = Math.max(target.slow || 0, 0.18 + cfg.level * 0.015);
        addRing(target.x, target.y, 24 + cfg.hitRadius, "rgba(206,235,255,.58)", 0.22);
        addParticles(target.x, target.y, "rgba(226,241,255,.58)", 8, 24, 0.32);
        wisp.target = null;
        wisp.state = "return";
        wisp.cooldown = rand(0.5, 1.05) * Math.max(0.65, state.player.cooldown);
      }
      continue;
    }
    const oldX = wisp.x;
    const oldY = wisp.y;
    const distance = moveToward(wisp, home.x, home.y, 470 + cfg.level * 18);
    if (Math.random() < 0.55) addLine(oldX, oldY, wisp.x, wisp.y, "rgba(174,213,255,.18)", 4, 0.1, true);
    if (distance < 16) wisp.state = "orbit";
  }
}

function update(dt) {
  if (!state.running || state.paused) return;
  updateMusic();
  updateSkillWarnings(dt);
  const p = state.player;
  const hpBeforeUpdate = p.hp;
  p.hitFlash = Math.max(0, (p.hitFlash || 0) - dt);
  state.time += dt;
  state.spawn -= dt;
  state.saveClock = (state.saveClock || 0) + dt;
  if (state.saveClock >= 8) {
    state.saveClock = 0;
    saveGame();
  }
  state.healTimer = (state.healTimer ?? rand(12, 22)) - dt;
  const prevTerrain = state.terrain;
  state.terrain = terrainAt(p.x, p.y);
  if (prevTerrain.id !== state.terrain.id) addText(`进入：${state.terrain.name}`, p.x - 40, p.y - 38, "#e7f7cf");
  p.ward = Math.max(0, p.ward - dt);
  p.hitGrace = Math.max(0, p.hitGrace - dt);
  p.castAnim = Math.max(0, (p.castAnim || 0) - dt);
  p.necroCastCooldown = Math.max(0, (p.necroCastCooldown || 0) - dt);
  updatePoisonStatus(p, dt);
  updateDiseaseStatus(p, dt);
  p.hp = Math.min(p.maxHp, p.hp + p.regen * dt);
  if (p.healAura > 0) {
    const healRange = p.healAuraRange || 190;
    p.hp = Math.min(p.maxHp, p.hp + p.healAura * dt);
    for (const f of state.followers) {
      if (f.hp > 0 && Math.hypot(f.x - p.x, f.y - p.y) <= healRange) {
        f.hp = Math.min(f.maxHp, f.hp + p.healAura * dt);
      }
    }
    p.healAuraFx = (p.healAuraFx || 0) - dt;
    if (p.healAuraFx <= 0) {
      p.healAuraFx = 1;
      addRing(p.x, p.y, healRange, "rgba(118,255,158,.45)", 0.8);
    }
  }
  if (state.healTimer <= 0) {
    spawnHeal();
    state.healTimer = rand(14, 26);
  }
  updateWorldBossSites(dt);
  updateBlackMarket();
  updateRespecNpc();
  updateSacrificeAltar();
  updateClassInnates(dt);

  let mx = 0, my = 0;
  if (isActionHeld("up")) my -= 1;
  if (isActionHeld("down")) my += 1;
  if (isActionHeld("left")) mx -= 1;
  if (isActionHeld("right")) mx += 1;
  mx += touchMove.x;
  my += touchMove.y;
  const len = Math.hypot(mx, my) || 1;
  if (Math.abs(mx) + Math.abs(my) > 0.04) {
    p.face = Math.atan2(my, mx);
    dismissOnboarding();
  }
  p.x += (mx / len) * p.speed * diseaseMoveMult(p) * dt;
  p.y += (my / len) * p.speed * diseaseMoveMult(p) * dt;

  if (state.spawn <= 0 && state.monsters.length < MAX_MONSTERS) {
    const count = state.time > 90 ? 3 : state.time > 35 ? 2 : 1;
    for (let i = 0; i < count; i++) spawnMonster("normal");
    if (state.time >= 300 && Math.random() < 0.08 + state.time / 3000) spawnMonster("elite");
    if (Math.floor((state.time - dt) / 300) < Math.floor(state.time / 300)) {
      const bossCount = Math.random() < 0.5 ? 1 : 2;
      for (let i = 0; i < bossCount; i++) spawnMonster("boss");
    }
    state.spawn = Math.max(0.18, 0.9 - state.time / 500);
  }
  for (const [id, s] of Object.entries(state.skills)) {
    const b = skillBook[s.id];
    if (!b) {
      delete state.skills[id];
      continue;
    }
    if (b.cd <= 0) continue;
    s.t -= dt;
    if (s.t <= 0) {
      castSkill(s);
      s.t = b.cd * p.cooldown * skillCooldownMultiplier(s.level);
    }
  }
  updateAbsoluteZero(dt);
  updateSpiritOrbit(dt);

  updateFollowers(dt);
  updateProjectiles(dt);
  updateEnemyShots(dt);
  updateZones(dt);
  updateEffects(dt);
  updateMonsters(dt);
  updateGems(dt);
  updateChests(dt);
  updateHeals(dt);
  updateTexts(dt);
  trimRuntimeCollections();
  checkFusions();
  if (p.hp < hpBeforeUpdate - 0.01) {
    p.hitFlash = 0.14;
    playSfx("hurt");
  }
  if (p.healPulse && Math.floor((state.time - dt) / 9) < Math.floor(state.time / 9)) p.hp = Math.min(p.maxHp, p.hp + 30);
  if (p.hp <= 0 && !tryPlayerRevive()) {
    playSfx("defeat");
    const summary = makeRunSummary();
    state.running = false;
    state.paused = false;
    clearSave();
    startPanel.classList.remove("hidden");
    renderStartMenu(summary);
  }
}

function trimRuntimeCollections() {
  const perfLevel = state.perfLevel || 0;
  const gemLimit = MOBILE_PERFORMANCE_MODE ? 95 : Math.max(120, 170 - perfLevel * 20);
  if (state.gems.length > gemLimit) {
    const overflow = state.gems.splice(0, state.gems.length - gemLimit);
    if (state.gems.length) state.gems[0].xp += overflow.reduce((sum, gem) => sum + (gem.xp || 0), 0);
  }
  const limits = [
    [state.projectiles, MOBILE_PERFORMANCE_MODE ? 120 : Math.max(160, 230 - perfLevel * 25)],
    [state.enemyShots, MOBILE_PERFORMANCE_MODE ? 100 : Math.max(135, 185 - perfLevel * 20)],
    [state.chests, 28],
    [state.heals, 24],
    [state.texts, MOBILE_PERFORMANCE_MODE ? 45 : Math.max(55, 80 - perfLevel * 10)],
    [state.effects, Math.max(75, MAX_EFFECTS - perfLevel * 28)],
    [state.zones, Math.max(38, MAX_ZONES - perfLevel * 12)]
  ];
  for (const [collection, limit] of limits) {
    if (collection.length > limit) collection.splice(0, collection.length - limit);
  }
}

function typhonEarthquake(m) {
  const radius = 250;
  const damage = 58 * ENEMY_DAMAGE_MULT * timeGrowth() * (m.attackMul || 1);
  damagePlayerAndFollowersCircle(m.x, m.y, radius, damage, "#ff9b46", { falloff: true, minMultiplier: 0.3 });
  state.zones.push({ x: m.x, y: m.y, r: radius, life: 0.7, maxLife: 0.7, damage: 0, element: "earth", type: "quakeFx", color: "rgba(255,136,54,.28)", grow: 2.4 });
  addRing(m.x, m.y, radius * 0.55, "rgba(255,165,72,.86)", 0.42);
  addRing(m.x, m.y, radius, "rgba(255,95,42,.82)", 0.7);
  for (let i = 0; i < 18; i++) {
    const a = rand(0, Math.PI * 2);
    const inner = rand(18, 58);
    const outer = rand(radius * 0.55, radius);
    addLine(m.x + Math.cos(a) * inner, m.y + Math.sin(a) * inner, m.x + Math.cos(a + rand(-0.2, 0.2)) * outer, m.y + Math.sin(a + rand(-0.2, 0.2)) * outer, i % 2 ? "rgba(82,52,34,.8)" : "rgba(255,126,42,.62)", rand(5, 10), 0.55, true);
  }
}

function typhonFireBreath(m, target) {
  const angle = Math.atan2(target.y - m.y, target.x - m.x);
  const range = 330;
  const arc = Math.PI * 0.68;
  const damage = 50 * ENEMY_DAMAGE_MULT * timeGrowth() * (m.attackMul || 1);
  damagePlayerAndFollowersCone(m.x, m.y, angle, range, arc, damage, "#ff8a42");
  const cx = m.x + Math.cos(angle) * range * 0.46;
  const cy = m.y + Math.sin(angle) * range * 0.46;
  state.zones.push({ x: cx, y: cy, r: range * 0.48, life: 0.45, maxLife: 0.45, damage: 0, element: "fire", type: "coneVisual", color: "rgba(255,76,24,.34)", angle, arc, grow: 1.8 });
  for (let i = 0; i < 10; i++) {
    const a = angle + rand(-arc * 0.45, arc * 0.45);
    addLine(m.x, m.y, m.x + Math.cos(a) * rand(range * 0.55, range), m.y + Math.sin(a) * rand(range * 0.55, range), i % 2 ? "rgba(255,214,80,.82)" : "rgba(255,60,24,.82)", rand(6, 13), 0.28, true);
  }
}

function typhonMeteorFall(m, target) {
  const count = 3 + Math.floor(rand(0, 2));
  for (let i = 0; i < count; i++) {
    const x = target.x + rand(-150, 150);
    const y = target.y + rand(-120, 140);
    const radius = 118;
    const damage = 46 * ENEMY_DAMAGE_MULT * timeGrowth() * (m.attackMul || 1);
    damagePlayerAndFollowersCircle(x, y, radius, damage, "#ff8a42");
    addLine(x - 260, y - 310, x, y, "rgba(255,118,34,.85)", 18, 0.36, false);
    state.zones.push({ x, y, r: radius, life: 0.62, maxLife: 0.62, damage: 0, element: "fire", type: "meteorExplosionFx", color: "rgba(255,92,26,.34)", grow: 1.4 });
    addRing(x, y, radius, "rgba(255,168,68,.82)", 0.5);
  }
}

function typhonCleave(m, target) {
  const angle = Math.atan2(target.y - m.y, target.x - m.x);
  const range = 235;
  const arc = Math.PI * 0.92;
  const damage = 54 * ENEMY_DAMAGE_MULT * timeGrowth() * (m.attackMul || 1);
  damagePlayerAndFollowersCone(m.x, m.y, angle, range, arc, damage, "#ffd36a");
  const cx = m.x + Math.cos(angle) * range * 0.42;
  const cy = m.y + Math.sin(angle) * range * 0.42;
  state.zones.push({ x: cx, y: cy, r: range * 0.44, life: 0.32, maxLife: 0.32, damage: 0, element: "physical", type: "slashFx", color: "rgba(255,208,84,.34)", angle, arc, grow: 1.2 });
  for (let i = 0; i < 5; i++) {
    const a = angle + rand(-arc * 0.42, arc * 0.42);
    addLine(m.x + Math.cos(a) * 28, m.y + Math.sin(a) * 28, m.x + Math.cos(a) * range, m.y + Math.sin(a) * range, "rgba(255,208,84,.82)", rand(5, 10), 0.22, false);
  }
}

function iceDragonFrostCurve(level) {
  const normalized = clamp(level, 1, PLAYER_LEVEL_CAP) - 1;
  return Math.sin(normalized * Math.PI / (PLAYER_LEVEL_CAP * 2));
}

function iceDragonFrostProfile(level) {
  const curve = iceDragonFrostCurve(level);
  return {
    moveMul: 1 - 0.85 * curve,
    attackRate: 1 - 0.78 * curve,
    projectileMul: 1 - 0.72 * curve
  };
}

function updateClassInnates(dt) {
  const p = state.player;
  const n = classLevel();
  p.classDamageAura = 0;
  p.classGroupReduce = 0;
  p.classFollowerAttackAura = 0;
  for (const m of state.monsters) m.iceDragonFrost = null;
  if (state.classId === "roundTableKnight") {
    p.classDamageAura = n * 0.01;
    p.classFollowerAttackAura = n * 0.01;
    p.classGroupReduce = Math.min(0.6, n * 0.01);
  }
  if (state.classId === "elf") {
    const heal = n / 3 * dt;
    if (Math.hypot(p.x - p.x, p.y - p.y) < 1) p.hp = Math.min(p.maxHp, p.hp + heal);
    for (const f of state.followers) {
      if (f.hp > 0 && Math.hypot(f.x - p.x, f.y - p.y) < 210) f.hp = Math.min(f.maxHp, f.hp + heal);
    }
  }
  if (state.classId === "hellLord") {
    const radius = 150 + n * 5;
    const damage = 2 * n * dt;
    for (const m of state.monsters) {
      if (Math.hypot(m.x - p.x, m.y - p.y) < radius + m.r) {
        hitMonster(m, damage, "fire");
        applyBurnVulnerability(m, 4.0, 0.08 + n * 0.002);
      }
    }
    state.classAuraPulse = (state.classAuraPulse || 0) - dt;
    if (state.classAuraPulse <= 0) {
      state.classAuraPulse = 0.6;
      addRing(p.x, p.y, radius, "rgba(255,72,32,.36)", 0.42);
    }
  }
  if (state.classId === "iceDragonDaughter") {
    const radius = 184 + n * 2.15;
    const frost = iceDragonFrostProfile(n);
    for (const m of state.monsters) {
      if (Math.hypot(m.x - p.x, m.y - p.y) < radius + m.r) m.iceDragonFrost = frost;
    }
    let aura = state.zones.find(z => z.type === "iceDragonAuraFx");
    if (!aura) {
      aura = { x: p.x, y: p.y, r: radius, life: 0.42, maxLife: 0.42, damage: 0, element: "ice", type: "iceDragonAuraFx", followPlayer: true, color: "rgba(124,218,255,.20)" };
      state.zones.push(aura);
    } else {
      aura.r = radius;
      aura.life = aura.maxLife;
    }
    state.iceDragonAuraPulse = (state.iceDragonAuraPulse || 0) - dt;
    if (state.iceDragonAuraPulse <= 0) {
      state.iceDragonAuraPulse = 0.45;
      addParticles(p.x, p.y, "rgba(172,236,255,.58)", 8, radius * 0.48, 0.55);
    }
  }
}

function migratePoisonStatus(target) {
  if (target.poison && typeof target.poison === "object") {
    target.poisonStatus = target.poisonStatus || target.poison;
    delete target.poison;
  }
  const status = target.poisonStatus;
  if (status && (!Number.isFinite(status.time) || !Number.isFinite(status.damage) || status.damage < 0)) {
    delete target.poisonStatus;
  }
}

function updatePoisonStatus(target, dt) {
  const status = target.poisonStatus;
  if (!status || status.time <= 0) return;
  if (!Number.isFinite(status.damage) || status.damage < 0) { delete target.poisonStatus; return; }
  status.time -= dt;
  status.tick = (status.tick || 0) - dt;
  if (status.tick <= 0) {
    status.tick = 1;
    target.hp = Math.max(0, target.hp - status.damage);
    addText(`毒-${Math.ceil(status.damage)}`, target.x - 18, target.y - 30, "#85ff65");
  }
}

function applyPoison(target, damage, duration = 6) {
  if (!Number.isFinite(damage) || damage < 0 || !Number.isFinite(duration) || duration <= 0) return;
  target.poisonStatus = { time: duration, tick: 1, damage: Math.max(target.poisonStatus?.damage || 0, damage) };
  addText("中毒", target.x - 16, target.y - 38, "#85ff65");
}

function updateBurnStatus(target, dt) {
  if (!target.burn || target.burn.time <= 0) return;
  target.burn.time -= dt;
  target.burn.tick = (target.burn.tick || 0) - dt;
  if (target.burn.tick <= 0) {
    target.burn.tick = 0.75;
    target.hp -= target.burn.damage || 0;
    addText(`${localizeText("燃烧")}-${Math.ceil(target.burn.damage || 0)}`, target.x - 22, target.y - 32, "#ff9b42");
  }
}

function updateDiseaseStatus(target, dt) {
  if (!target.disease || target.disease.time <= 0) return;
  target.disease.time -= dt;
  target.disease.tick = (target.disease.tick || 0) - dt;
  if (target.disease.tick <= 0) {
    target.disease.tick = 1.2;
    target.hp -= target.disease.damage || 0;
    addText(localizeText("疾病"), target.x - 24, target.y - 36, "#b677ff");
  }
}

function applyDisease(target, damage = 2, duration = 7) {
  target.disease = { time: Math.max(target.disease?.time || 0, duration), tick: 0.8, damage: Math.max(target.disease?.damage || 0, damage) };
}

function diseaseMoveMult(target) {
  return target?.disease?.time > 0 ? 0.65 : 1;
}

function diseaseAttackMult(target) {
  return target?.disease?.time > 0 ? 0.7 : 1;
}

function updateWorldBossSites(dt) {
  const p = state.player;
  for (const site of Object.values(state.worldBosses || {})) {
    if (site.spawned || site.defeated) continue;
    const d = Math.hypot(p.x - site.x, p.y - site.y);
    if (site.id === "typhon") {
      if (!site.summoningUntil && d < site.r) {
        site.summoningUntil = state.time + 7;
        const away = Math.atan2(site.y - p.y, site.x - p.x);
        site.spawnX = site.x + Math.cos(away) * 410;
        site.spawnY = site.y + Math.sin(away) * 410;
        site.warningPulse = 0;
        addText(`${localizeCreatureName("Typhon")} ${localizeText("召唤倒计时")}：7 ${localizeText("秒")}`, site.x - 92, site.y - 104, "#ffb35f");
      }
      if (site.summoningUntil) {
        site.warningPulse = (site.warningPulse || 0) - dt;
        if (site.warningPulse <= 0) {
          site.warningPulse = 0.55;
          const progress = clamp(1 - (site.summoningUntil - state.time) / 7, 0, 1);
          addRing(site.x, site.y, site.r * (0.35 + progress * 0.62), "rgba(255,92,38,.72)", 0.5);
        }
        if (state.time >= site.summoningUntil) {
          site.spawned = true;
          const boss = spawnBossAt(site.boss, site.spawnX, site.spawnY, true);
          if (boss) {
            boss.awaken = 4.5;
            boss.specialCd = 5.5;
          }
          addText(`${localizeCreatureName("Typhon")} ${localizeText("正在苏醒，立刻撤离！")}`, site.x - 112, site.y - 112, "#ffd36b");
        }
      }
      continue;
    }
    if (d < site.r) {
      site.spawned = true;
      spawnBossAt(site.boss, site.x, site.y, true);
      addText(`${localizeText(site.name)} ${localizeText("被唤醒")}`, site.x - 62, site.y - 90, "#ffcf66");
    }
  }
}

function updateBlackMarket() {
  const market = state.blackMarket;
  if (!market) return;
  updateBlackMarketSchedule();
  if (!isBlackMarketActive()) {
    market.wasNear = false;
    return;
  }
  const p = state.player;
  const d = Math.hypot(p.x - market.x, p.y - market.y);
  if (d < market.r && !market.wasNear) {
    market.wasNear = true;
    openBlackMarket();
  } else if (d > market.r + 90) {
    market.wasNear = false;
  }
}

function updateSacrificeAltar() {
  const altar = state.sacrificeAltar;
  if (!altar) return;
  const distance = Math.hypot(state.player.x - altar.x, state.player.y - altar.y);
  if (distance < altar.r && !altar.wasNear) {
    altar.wasNear = true;
    openSacrificeAltar();
  } else if (distance > altar.r + 85) {
    altar.wasNear = false;
  }
}

function canOpenSacrificeAltar() {
  const altar = state?.sacrificeAltar;
  if (!state?.running || state.paused || !altar) return false;
  return Math.hypot(state.player.x - altar.x, state.player.y - altar.y) < altar.r + 24;
}

function grantSacrificeUpgrade(index) {
  const follower = state.followers[index];
  if (!canSacrificeFollower(follower)) return false;
  const x = follower.x;
  const y = follower.y;
  state.followers.splice(index, 1);
  const player = state.player;
  const gainedLevel = player.level < PLAYER_LEVEL_CAP;
  if (gainedLevel) {
    player.level += 1;
    const hpGain = 10 + Math.floor(player.level * 1.5);
    player.maxHp += hpGain;
    player.hp = Math.min(player.maxHp, player.hp + hpGain);
    player.damage *= 1.045;
    player.next = experienceRequired(player.level);
  }
  const upgradeable = Object.values(state.skills).filter(skill => skillBook[skill.id] && skill.level < 7);
  const skill = pick(upgradeable);
  if (skill) skill.level += 1;
  state.items.push(`Sacrificed: ${follower.name}`);
  const levelLabel = gainedLevel ? `Lv.${player.level}` : `Lv.${PLAYER_LEVEL_CAP} MAX`;
  addText(skill ? `${localizeCreatureName(follower.name)} -> ${levelLabel}, ${localizeSkillName(skill.id)} Lv.${skill.level}` : `${localizeCreatureName(follower.name)} -> ${levelLabel}`, x - 70, y - 42, "#ffb35f");
  addRing(state.sacrificeAltar.x, state.sacrificeAltar.y, 126, "rgba(255,92,32,.92)", 0.9);
  addParticles(state.sacrificeAltar.x, state.sacrificeAltar.y, "rgba(255,137,54,.78)", 20, 88, 0.8);
  saveGame();
  return true;
}

function openSacrificeAltar() {
  if (!canOpenSacrificeAltar()) return;
  state.choiceMode = "altar";
  const followers = state.followers
    .map((follower, index) => ({ follower, index }))
    .filter(entry => canSacrificeFollower(entry.follower));
  state.paused = true;
  choicesEl.innerHTML = "";
  if (!followers.length) {
    const empty = document.createElement("button");
    empty.className = "choice";
    empty.innerHTML = `<b>${esc(localizeText("无可献祭随从"))}</b><span>${esc(localizeText("召唤物和亡灵生物不能献祭。"))}</span>`;
    empty.addEventListener("click", () => {
      closeChoicePanel();
    });
    choicesEl.appendChild(empty);
  } else {
    for (const { follower, index } of followers) {
      const button = document.createElement("button");
      button.className = "choice";
      button.innerHTML = `<b>${esc(localizeText("献祭"))} ${esc(localizeCreatureName(follower.name))} (T${follower.tier})</b><span>${esc(localizeText("英雄等级+1，并随机升级一个已学习技能。"))}</span>`;
      button.addEventListener("click", () => {
        grantSacrificeUpgrade(index);
        closeChoicePanel();
        syncHud();
      });
      choicesEl.appendChild(button);
    }
  }
  const leave = document.createElement("button");
  leave.className = "choice";
  leave.innerHTML = `<b>${esc(localizeText("离开祭坛"))}</b><span>${esc(localizeText("保留所有随从。"))}</span>`;
  leave.addEventListener("click", () => {
    closeChoicePanel();
  });
  choicesEl.appendChild(leave);
  levelPanel.classList.remove("hidden");
}

function isBlackMarketActive() {
  if (!state?.blackMarket) return false;
  return state.time >= MARKET_START_TIME;
}

function updateBlackMarketSchedule() {
  const market = state.blackMarket;
  if (!market || !isBlackMarketActive()) return;
  const cycle = Math.floor((state.time - MARKET_START_TIME) / MARKET_REFRESH_TIME);
  if (market.cycle === cycle && market.stock) return;
  market.cycle = cycle;
  market.wasNear = false;
  const angle = rand(0, Math.PI * 2);
  const distance = rand(260, 340);
  market.x = state.player.x + Math.cos(angle) * distance;
  market.y = state.player.y + Math.sin(angle) * distance;
  state.respecNpc = { x: market.x + 135, y: market.y + 65, r: 64, wasNear: false };
  market.stock = createMarketStock();
  addText(uiText("商人已补货 · 营地就在附近", "Merchant restocked · camp nearby"), state.player.x - 100, state.player.y - 85, "#ffd36b");
}

function createMarketStock() {
  const followers = [...followerChoices].sort(() => Math.random() - 0.5).slice(0, 3);
  const stock = followers.map((f, index) => ({ kind: "follower", id: f.id, cost: 220 + index * 45, sold: false }));
  const used = new Set();
  for (let i = 0; i < 3; i++) {
    const gear = pickGearByRarity(used);
    if (!gear) break;
    used.add(gear.name);
    stock.push({ kind: "gear", id: gear.name, cost: 450 + i * 150, sold: false });
  }
  if (state.player.marketCoupon && stock.length) {
    const deal = pick(stock);
    deal.cost = Math.ceil(deal.cost * 0.5);
    deal.discounted = true;
  }
  return stock;
}

function canOpenBlackMarket() {
  const market = state?.blackMarket;
  if (!state?.running || state.paused || !market || !isBlackMarketActive()) return false;
  return Math.hypot(state.player.x - market.x, state.player.y - market.y) < market.r + 24;
}

function openBlackMarket() {
  if (!canOpenBlackMarket() && state.choiceMode !== "market") return;
  updateBlackMarketSchedule();
  const offers = [];
  for (const entry of state.blackMarket.stock || []) {
    const item = entry.kind === "follower" ? followerById[entry.id] : gearBook.find(g => g.name === entry.id);
    if (!item) continue;
    const label = entry.kind === "follower" ? localizeCreatureName(item.name) : `[${rarityLabel(item.rarity)}] ${localizeGearName(item)}`;
    const cost = entry.cost;
    offers.push({
      title: `${label} · ${cost}G${entry.sold ? ` · ${uiText("已售出", "Sold")}` : entry.discounted ? " · -50%" : ""}`,
      desc: entry.kind === "follower" ? uiText("集齐三个同种随从可合成。", "Merge three matching followers.") : localizeGearDesc(item),
      disabled: entry.sold || state.gold < cost || (entry.kind === "follower" && permanentFollowerCount() >= followerLimit()),
      run: () => {
        const before = state.gold;
        if (entry.kind === "follower") buyFollowerOffer(item, cost);
        else buyGearOffer(item, cost);
        if (state.gold < before) entry.sold = true;
        saveGame();
        openBlackMarket();
      }
    });
  }
  const healCost = 120 + state.player.level * 4;
  offers.push({
    title: `${uiText("治疗药剂", "Healing potion")} · ${healCost}G`,
    desc: uiText("恢复 35% 生命，可重复购买。", "Restore 35% HP. Repeatable."),
    disabled: state.gold < healCost || state.player.hp >= state.player.maxHp,
    run: () => { state.gold -= healCost; state.player.hp = Math.min(state.player.maxHp, state.player.hp + state.player.maxHp * 0.35); saveGame(); openBlackMarket(); }
  });
  offers.push({ title: uiText("洗点师", "Skill retrainer"), desc: uiText("付费返还技能点，自由重建流派。", "Refund skill points and rebuild your skills."), run: () => openRespecNpc() });
  offers.push({ title: localizeText("离开黑市"), desc: localizeText("关闭商人面板。"), run: closeChoicePanel });
  const untilRefresh = MARKET_REFRESH_TIME - ((state.time - MARKET_START_TIME) % MARKET_REFRESH_TIME);
  renderChoicePanel("market", t("blackMarket"), `${state.gold}G · ${uiText("补货", "Restock")} ${Math.ceil(untilRefresh)}s`, offers);
  saveGame();
}

function uiText(zh, en) {
  return currentLang === "zh-CN" ? zh : currentLang === "zh-TW" ? toTraditionalText(zh) : en;
}

function renderChoicePanel(mode, title, subtitle, offers) {
  state.paused = true;
  state.choiceMode = mode;
  state.choiceTitle = title;
  state.choiceSubtitle = subtitle;
  syncHud();
  levelPanelTitle.textContent = title;
  levelPanelClass.textContent = subtitle;
  choicesEl.innerHTML = "";
  const generation = state.choiceGeneration = (state.choiceGeneration || 0) + 1;
  offers.forEach(c => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.disabled = !!c.disabled;
    btn.type = "button";
    btn.innerHTML = `<b>${esc(c.title)}</b><span>${esc(c.desc || "")}</span>`;
    btn.addEventListener("click", () => { if (!btn.disabled && generation === state.choiceGeneration) c.run(); });
    choicesEl.appendChild(btn);
  });
  levelPanel.classList.remove("hidden");
}

function closeChoicePanel() {
  state.choiceMode = null;
  state.choiceTitle = null;
  state.choiceSubtitle = null;
  state.choiceGeneration = (state.choiceGeneration || 0) + 1;
  levelPanel.classList.add("hidden");
  state.paused = false;
  syncHud();
  if (state.pendingLevelChoices > 0) openLevelChoices("skills", state.upgradeOfferIds);
  saveGame();
}

function updateRespecNpc() {
  if (!isBlackMarketActive() || state.paused) return;
  const npc = state.respecNpc;
  if (!npc) return;
  const distance = dist(state.player, npc);
  if (distance < npc.r && !npc.wasNear) {
    npc.wasNear = true;
    openRespecNpc();
  } else if (distance > npc.r + 70) npc.wasNear = false;
}

function canOpenRespecNpc() {
  return state?.running && !state.paused && isBlackMarketActive() && state.respecNpc && dist(state.player, state.respecNpc) < state.respecNpc.r + 24;
}

function refundableSkillRanks() {
  // Legacy automatic bonus fusions did not consume ranks or a reward.
  // Refunding them would manufacture points on each reset.
  const invested = Object.values(state.skills).reduce((sum, skill) => sum + (skillBook[skill.id] && !["lightningStorm", "iceRing"].includes(skill.id) ? skill.level + (FUSION_REFUND_RANKS[skill.id] || 0) : 0), 0);
  return Math.max(0, invested - classBook[state.classId].skills.length);
}

function respecCost() {
  return 600 + state.player.level * 20 + state.respecCount * 200;
}

function performRespec() {
  const cost = respecCost();
  const refund = refundableSkillRanks();
  if (state.gold < cost || refund <= 0) return false;
  state.gold -= cost;
  state.respecCount += 1;
  state.skillPoints += refund;
  state.skills = Object.fromEntries(classBook[state.classId].skills.map(id => [id, skillState(id)]));
  // Clear outgoing old spells. Keep enemies and their status effects intact.
  state.projectiles = [];
  state.spiritWisps = [];
  // Existing zones expire naturally; do not erase incoming enemy hazards.
  saveGame();
  return true;
}

function openRespecNpc(confirm = false) {
  const cost = respecCost();
  const refund = refundableSkillRanks();
  const offers = [];
  if (confirm) {
    offers.push({
      title: `${uiText("确认洗点", "Confirm reset")} · ${cost}G · +${refund} ${uiText("技能点", "points")}`,
      desc: uiText("重置技能，保留职业初始技能 1 级。等级、装备、随从不变；合成消耗的技能等级也返还，但不返还已献祭随从。", "Reset skills to the class starter at rank 1. Keep level, gear and followers. Fused ranks are refunded, sacrificed followers are not."),
      disabled: state.gold < cost || refund <= 0,
      run: () => { if (performRespec()) openSkillCatalogue("points"); }
    });
    offers.push({ title: uiText("取消", "Cancel"), run: () => openRespecNpc() });
  } else {
    offers.push({ title: `${uiText("重置技能", "Reset skills")} · ${cost}G`, desc: `${uiText("可返还技能点", "Refundable points")}: ${refund}`, disabled: state.gold < cost || refund <= 0, run: () => openRespecNpc(true) });
    offers.push({ title: `${uiText("分配技能点", "Allocate points")} · ${state.skillPoints}`, desc: uiText("从完整可用技能列表自由选择，不再随机。", "Choose from the full eligible skill list."), disabled: state.skillPoints <= 0, run: () => openSkillCatalogue("points") });
  }
  offers.push({ title: uiText("返回商店", "Back to shop"), run: () => { state.choiceMode = "market"; openBlackMarket(); } });
  offers.push({ title: uiText("离开营地", "Leave camp"), run: closeChoicePanel });
  renderChoicePanel("respec", uiText("洗点师 · 星纹贤者", "Retrainer · Star sage"), `${state.gold}G · ${state.skillPoints} ${uiText("技能点", "points")}`, offers);
}

function buyFollowerOffer(follower, cost) {
  if ((state.gold || 0) < cost) {
    addText("金币不足", state.player.x - 42, state.player.y - 46, "#ffd36b");
    return false;
  }
  if (permanentFollowerCount() >= followerLimit()) {
    addText(localizeText("随从已满"), state.player.x - 42, state.player.y - 46, "#ffd36b");
    return false;
  }
  state.gold -= cost;
  addFollower(follower);
  addText(`${localizeText("已购买")} ${localizeCreatureName(follower.name)}`, state.player.x - 56, state.player.y - 48, "#ffd36b");
  return false;
}

function buyGearOffer(gear, cost) {
  if ((state.gold || 0) < cost) {
    addText("金币不足", state.player.x - 42, state.player.y - 46, "#ffd36b");
    return false;
  }
  if (!applyUniqueGear(gear, "黑市")) {
    addText("已拥有", state.player.x - 42, state.player.y - 46, "#ffd36b");
    return false;
  }
  state.gold -= cost;
  addText(`${localizeText("已购买")} [${rarityLabel(gear.rarity)}] ${localizeGearName(gear)}`, state.player.x - 56, state.player.y - 48, gearRarityInfo[gear.rarity]?.color || "#ffd36b");
  addRing(state.player.x, state.player.y, 52, "rgba(255,211,107,.85)", 0.45);
  return false;
}

function updateFollowers(dt) {
  const p = state.player;
  p.followerDefense = state.followers.reduce((sum, f) => sum + (f.id === "golem" ? 3 : isGiantFollower(f) ? 6 : 0), 0);
  p.followerAttackAura = Math.min(0.95, state.followers.filter(f => f.id === "knight" && f.hp > 0).length * 0.18 + (p.followerAttackAuraGear || 0));
  state.mergeCheck = Math.max(0, (state.mergeCheck || 0) - dt);
  if (state.mergeCheck <= 0) {
    state.mergeCheck = 0.35;
    for (const id of Object.keys(followerEvolvesTo)) resolveFollowerMerge(id);
  }
  for (let i = state.followers.length - 1; i >= 0; i--) {
    const f = state.followers[i];
    if (!f.durabilityBoosted) {
      const oldMax = f.maxHp || followerMaxHp(f);
      f.baseMaxHp = Math.floor((f.baseMaxHp || oldMax) * 1.35);
      f.maxHp = Math.floor(oldMax * 1.35);
      f.hp = Math.min(f.maxHp, Math.max(1, (f.hp || oldMax) + f.maxHp - oldMax));
      f.durabilityBoosted = true;
    }
    const grownMax = Math.floor((f.baseMaxHp || f.maxHp || followerMaxHp(f)) * timeGrowth());
    if (grownMax > f.maxHp) {
      f.hp += grownMax - f.maxHp;
      f.maxHp = grownMax;
    }
    if (f.hp <= 0 && isSkeletonFollower(f) && !f.rebirthUsed) {
      f.rebirthUsed = true;
      f.hp = Math.max(1, f.maxHp * (0.45 + f.tier * 0.08));
      f.hitGrace = 1.2;
      addText("重生", f.x - 18, f.y - 32, "#cfe8ff");
      addRing(f.x, f.y, 54 + f.tier * 18, "rgba(196,226,255,.9)", 0.6);
    }
    if (f.hp <= 0) {
      addText(`${localizeCreatureName(f.name)} ${localizeText("倒下")}`, f.x - 24, f.y - 28, "#d7b08a");
      state.followers.splice(i, 1);
      continue;
    }
    if (f.summoned && f.tempLife == null) f.tempLife = SUMMONED_UNIT_LIFETIME;
    if (f.tempLife != null) {
      f.tempLife -= dt;
      if (f.tempLife <= 0) {
        addText(`${localizeCreatureName(f.name)} ${localizeText("消散")}`, f.x - 28, f.y - 28, f.element === "fire" ? "#ff9b58" : "#b8e88d");
        state.followers.splice(i, 1);
        continue;
      }
    }
    f.hitGrace = Math.max(0, (f.hitGrace || 0) - dt);
    f.hitFlash = Math.max(0, (f.hitFlash || 0) - dt);
    updatePoisonStatus(f, dt);
    updateDiseaseStatus(f, dt);
    updateFollowerSpiritOrbit(f, dt);
    updateReaperHeartAura(f, dt);
    updateFairyFollowerSkills(f, dt);
    updateGhostFollowerSkills(f, dt);
    updateDemonFollowerSkills(f, dt);
    updateGhoulFollowerSkills(f, dt);
    updateSpiderFollowerSkills(f, dt);
    f.disarm = Math.max(0, (f.disarm || 0) - dt);
    if (f.regen && f.hp > 0) f.hp = Math.min(f.maxHp, f.hp + f.regen * dt);
    const target = f.id === "ninjaGirl" ? (nearestPriorityEnemy(f, f.range + 260, m => m.tag === "ranged") || nearestEnemy(f, f.range + 210)) : nearestEnemy(f, f.range + 170);
    const home = { x: p.x + ((i % 3) - 1) * 34, y: p.y + 42 + Math.floor(i / 3) * 18 };
    const moveTarget = target || home;
    const desired = target ? (isFairyFollower(f) || f.id === "demonFollower" || f.id === "hellKing" || f.id === "jorogumo" ? Math.max(165, target.r + 130) : f.id === "banshee" ? Math.max(150, target.r + 120) : f.id === "abominationGiant" || f.id === "golem" || isGiantFollower(f) ? Math.max(125, target.r + 92) : isRogueFollower(f) || isSpiderFollower(f) ? Math.max(42, target.r + 24) : Math.max(58, target.r + 34)) : 0;
    const dx = moveTarget.x - f.x;
    const dy = moveTarget.y - f.y;
    const d = Math.hypot(dx, dy) || 1;
    const speedBoost = isRogueFollower(f) ? (f.id === "ninjaGirl" ? 1.65 : f.id === "assassinGirl" ? 1.45 : 1.35) : isSpiderFollower(f) ? (f.id === "jorogumo" ? 1.12 : f.id === "bigSpider" ? 1.18 : 1.32) : isGhostFollower(f) ? 1.28 : isFairyFollower(f) ? 1.2 : f.id === "littleDemon" ? 1.32 : isDemonFollower(f) ? 1.12 : f.id === "ghoul" ? 1.16 : f.id === "abomination" ? 0.82 : f.id === "abominationGiant" ? 0.72 : 1;
    const speed = (target ? 185 : 230) * speedBoost * (1 + (p.followerMoveAura || 0)) * diseaseMoveMult(f);
    if (!target || d > desired) {
      f.face = Math.atan2(dy, dx);
      f.x += (dx / d) * speed * dt;
      f.y += (dy / d) * speed * dt;
    } else if (target && d < desired * 0.7) {
      f.face = Math.atan2(-dy, -dx);
      f.x -= (dx / d) * speed * 0.55 * dt;
      f.y -= (dy / d) * speed * 0.55 * dt;
    }
    f.cast = Math.max(0, (f.cast || 0) - dt);
    f.t -= dt;
    if (f.t <= 0 && (f.disarm || 0) <= 0) {
      const attackTarget = f.id === "ninjaGirl" ? (nearestPriorityEnemy(f, f.range + 70, m => m.tag === "ranged") || nearestEnemy(f, f.range)) : nearestEnemy(f, f.range);
      if (attackTarget) followerAttack(f, attackTarget);
      f.t = f.id === "jorogumo" ? 0.9 : f.id === "bigSpider" ? 0.82 : f.id === "spider" ? 0.72 : f.id === "hellKing" ? 1.28 : f.id === "demonFollower" ? 0.92 : f.id === "littleDemon" ? 0.78 : f.id === "abominationGiant" ? 1.36 : f.id === "abomination" ? 1.08 : f.id === "ghoul" ? 0.9 : f.id === "ninjaGirl" ? 0.72 : f.id === "assassinGirl" ? 0.78 : f.id === "rogueGirl" ? 0.82 : f.id === "banshee" ? 1.0 : f.id === "wraith" ? 0.84 : f.id === "ghostFollower" ? 0.9 : f.id === "fairyPrincess" ? 0.95 : f.id === "flowerFairy" ? 1.05 : f.id === "pixie" ? 0.9 : f.id === "knight" ? 0.9 : f.id === "swordsman" ? 0.88 : f.id === "militia" ? 0.98 : f.id === "reaper" ? 0.86 : f.id === "skeletonWarrior" ? 0.92 : f.id === "skeleton" ? 0.98 : f.id === "treantGuardian" ? 1.12 : f.id === "golem" ? 1.15 : f.id === "giant" ? 1.25 : f.id === "lotus" ? 1.65 : f.id === "balrog" ? 1.05 : 0.95;
    }
  }
}

function isSkeletonFollower(f) {
  return f.id === "skeleton" || f.id === "skeletonWarrior" || f.id === "reaper";
}

function isHumanFollower(f) {
  return f.id === "militia" || f.id === "swordsman" || f.id === "knight";
}

function isRogueFollower(f) {
  return f.id === "rogueGirl" || f.id === "assassinGirl" || f.id === "ninjaGirl";
}

function isFairyFollower(f) {
  return f.id === "pixie" || f.id === "flowerFairy" || f.id === "fairyPrincess";
}

function isGhostFollower(f) {
  return f.id === "ghostFollower" || f.id === "wraith" || f.id === "banshee";
}

function isDemonFollower(f) {
  return f.id === "littleDemon" || f.id === "demonFollower" || f.id === "hellKing";
}

function isGhoulFollower(f) {
  return f.id === "ghoul" || f.id === "abomination" || f.id === "abominationGiant";
}

function isUndeadFollower(f) {
  return !!f && (isSkeletonFollower(f) || isGhostFollower(f) || isGhoulFollower(f));
}

function canSacrificeFollower(f) {
  return !!f && !f.summoned && f.hp > 0 && !isUndeadFollower(f);
}

function isSpiderFollower(f) {
  return f.id === "spider" || f.id === "bigSpider" || f.id === "jorogumo";
}

function isGiantFollower(f) {
  return f.id === "giant" || f.id === "abominationGiant";
}

function nearestPriorityEnemy(from, range = 9999, predicate = null) {
  let best = null;
  let bd = range;
  for (const m of state.monsters) {
    if (predicate && !predicate(m)) continue;
    const d = dist(from, m);
    if (d < bd) {
      best = m;
      bd = d;
    }
  }
  return best;
}

function followerAttack(f, target) {
  const p = state.player;
  const damage = f.damage * timeGrowth() * p.damage * diseaseAttackMult(f) * (1 + (f.tier - 1) * 0.18) * (1 + (p.followerAttackAura || 0) + (p.classFollowerAttackAura || 0));
  if (isGhostFollower(f)) {
    ghostStrike(f, target, damage);
    return;
  }
  if (isRogueFollower(f)) {
    rogueStrike(f, target, damage);
    return;
  }
  if (isHumanFollower(f)) {
    f.cast = 0.28 + f.tier * 0.08;
    f.face = Math.atan2(target.y - f.y, target.x - f.x);
    if (f.id === "militia") militiaStrike(f, target, damage);
    else humanCleave(f, target, damage);
    return;
  }
  if (isSkeletonFollower(f)) {
    f.cast = 0.36 + f.tier * 0.08;
    f.face = Math.atan2(target.y - f.y, target.x - f.x);
    skeletonSweep(f, target, damage);
    return;
  }
  if (isFairyFollower(f)) {
    f.cast = 0.28 + f.tier * 0.07;
    f.face = Math.atan2(target.y - f.y, target.x - f.x);
    fireFairyBolt(f, target, damage);
    return;
  }
  if (isDemonFollower(f)) {
    f.cast = 0.32 + f.tier * 0.08;
    f.face = Math.atan2(target.y - f.y, target.x - f.x);
    if (f.id === "littleDemon") demonClaw(f, target, damage);
    else fireFollowerFireball(f, target, damage * (f.id === "hellKing" ? 1.35 : 1.12));
    return;
  }
  if (isGhoulFollower(f)) {
    f.cast = 0.34 + f.tier * 0.1;
    f.face = Math.atan2(target.y - f.y, target.x - f.x);
    ghoulMaul(f, target, damage);
    return;
  }
  if (isSpiderFollower(f)) {
    f.cast = 0.24 + f.tier * 0.07;
    f.face = Math.atan2(target.y - f.y, target.x - f.x);
    spiderBite(f, target, damage);
    return;
  }
  if (f.id === "treantGuardian") {
    f.cast = 0.36;
    f.face = Math.atan2(target.y - f.y, target.x - f.x);
    punchTarget(f, target, damage * 1.18);
    return;
  }
  if (f.id === "furnace") {
    f.cast = 0.32;
    fireFollowerFireball(f, target, damage * 1.08);
    return;
  }
  if (f.id === "rock") {
    f.cast = 0.28;
    punchTarget(f, target, damage * 1.18);
    return;
  }
  if (f.id === "golem") {
    f.cast = 0.36;
    f.face = Math.atan2(target.y - f.y, target.x - f.x);
    throwBoulder(f, target, damage * 1.08);
    return;
  }
  if (f.id === "balrog") {
    f.cast = 0.42;
    f.face = Math.atan2(target.y - f.y, target.x - f.x);
    breatheFire(f, target, damage);
    return;
  }
  if (f.id === "lotus") {
    f.cast = 0.55;
    f.face = Math.atan2(target.y - f.y, target.x - f.x);
    summonLotusMeteor(f, target, damage * 1.25);
    return;
  }
  if (f.id === "giant") {
    f.cast = 0.65;
    f.face = Math.atan2(target.y - f.y, target.x - f.x);
    giantEarthquake(f, damage * 1.25);
    return;
  }
  fireProjectile(f.x, f.y, target.x, target.y, 360, damage, f.tier >= 2 ? 6 : 5, f.element, f.element === "fire" ? "#ff8a42" : f.element === "ice" ? "#9deaff" : "#c7a16a");
}

function skeletonSweep(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  const radius = 46 + f.tier * 18;
  const arc = f.tier === 3 ? Math.PI * 0.92 : Math.PI * 0.72;
  for (const m of state.monsters) {
    const d = Math.hypot(m.x - f.x, m.y - f.y);
    if (d > radius + m.r) continue;
    const ma = Math.atan2(m.y - f.y, m.x - f.x);
    const diff = Math.abs(Math.atan2(Math.sin(ma - a), Math.cos(ma - a)));
    if (diff < arc * 0.5 || d < 30 + f.tier * 6) hitMonster(m, damage * (f.tier === 3 ? 1.12 : 1), f.element);
  }
  state.zones.push({
    x: f.x + Math.cos(a) * radius * 0.38,
    y: f.y + Math.sin(a) * radius * 0.38,
    r: radius,
    angle: a,
    life: 0.24,
    maxLife: 0.24,
    damage: 0,
    element: "physical",
    type: "slashFx",
    color: f.tier === 3 ? "rgba(150,205,255,.78)" : "rgba(214,224,230,.68)"
  });
  addRing(f.x, f.y, radius, f.tier === 3 ? "rgba(150,205,255,.34)" : "rgba(214,224,230,.28)", 0.16);
  addLine(f.x, f.y, f.x + Math.cos(a - arc * 0.42) * radius, f.y + Math.sin(a - arc * 0.42) * radius, "rgba(210,228,255,.48)", 6, 0.16, true);
  addLine(f.x, f.y, f.x + Math.cos(a + arc * 0.42) * radius, f.y + Math.sin(a + arc * 0.42) * radius, "rgba(210,228,255,.48)", 6, 0.16, true);
  if (f.id === "reaper") addParticles(target.x, target.y, "rgba(164,218,255,.52)", 8, 44, 0.45);
}

function militiaStrike(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  hitMonster(target, damage * 1.05, "physical");
  target.x += Math.cos(a) * 10;
  target.y += Math.sin(a) * 10;
  addLine(f.x, f.y, target.x, target.y, "rgba(205,215,225,.65)", 5, 0.13, false);
  addRing(target.x, target.y, 24, "rgba(205,215,225,.55)", 0.18);
}

function rogueStrike(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  f.cast = 0.24 + f.tier * 0.06;
  f.face = a;
  if (f.id === "ninjaGirl") {
    const back = Math.atan2(f.y - target.y, f.x - target.x);
    f.x = target.x + Math.cos(back) * (target.r + 26);
    f.y = target.y + Math.sin(back) * (target.r + 26);
    f.hitGrace = 0.45;
    addRing(f.x, f.y, 42, "rgba(160,115,255,.58)", 0.22);
    addLine(f.x, f.y, target.x, target.y, "rgba(190,130,255,.72)", 7, 0.16, false);
  } else {
    addLine(f.x, f.y, target.x, target.y, "rgba(235,235,255,.65)", 5, 0.12, false);
  }
  const hitDamage = damage * (f.id === "ninjaGirl" ? 1.45 : f.id === "assassinGirl" ? 1.18 : 1.0);
  hitMonster(target, hitDamage, f.element);
  const steal = f.id === "ninjaGirl" ? 9 + Math.floor(state.time / 120) : f.id === "assassinGirl" ? 6 + Math.floor(state.time / 180) : 4 + Math.floor(state.time / 240);
  addGold(steal, target.x, target.y);
  if (f.id === "assassinGirl" || f.id === "ninjaGirl") applyPoison(target, (f.id === "ninjaGirl" ? 6 : 4) * timeGrowth(), 6);
  target.x += Math.cos(a) * 6;
  target.y += Math.sin(a) * 6;
}

function applyDisarm(target, seconds) {
  target.disarm = Math.max(target.disarm || 0, seconds);
  addText("缴械", target.x - 18, target.y - target.r - 18, "#dbeafe");
}

function ghostStrike(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  f.cast = 0.32 + f.tier * 0.07;
  f.face = a;
  hitMonster(target, damage * (f.id === "banshee" ? 1.18 : f.id === "wraith" ? 1.08 : 1), "arcane");
  if (f.id === "wraith" || f.id === "banshee") applyDisarm(target, f.id === "banshee" ? 1.55 : 1.15);
  target.slow = Math.max(target.slow || 0, 0.25);
  addLine(f.x, f.y, target.x, target.y, "rgba(210,232,255,.52)", 6 + f.tier, 0.16, true);
  addRing(target.x, target.y, 28 + f.tier * 10, "rgba(190,218,255,.48)", 0.24);
  addParticles(target.x, target.y, "rgba(218,238,255,.58)", 7 + f.tier * 2, 36 + f.tier * 8, 0.34);
}

function humanCleave(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  const radius = f.id === "knight" ? 86 : 64;
  const arc = f.id === "knight" ? Math.PI * 0.88 : Math.PI * 0.72;
  for (const m of state.monsters) {
    const d = Math.hypot(m.x - f.x, m.y - f.y);
    if (d > radius + m.r) continue;
    const ma = Math.atan2(m.y - f.y, m.x - f.x);
    const diff = Math.abs(Math.atan2(Math.sin(ma - a), Math.cos(ma - a)));
    if (diff < arc * 0.5 || d < 28) {
      hitMonster(m, damage * (f.id === "knight" ? 1.18 : 1), "physical");
      m.x += Math.cos(a) * (f.id === "knight" ? 14 : 8);
      m.y += Math.sin(a) * (f.id === "knight" ? 14 : 8);
    }
  }
  state.zones.push({
    x: f.x + Math.cos(a) * radius * 0.38,
    y: f.y + Math.sin(a) * radius * 0.38,
    r: radius,
    angle: a,
    life: 0.25,
    maxLife: 0.25,
    damage: 0,
    element: "physical",
    type: "slashFx",
    color: f.id === "knight" ? "rgba(255,228,134,.72)" : "rgba(210,222,235,.62)"
  });
  addRing(f.x, f.y, radius, f.id === "knight" ? "rgba(255,228,134,.28)" : "rgba(210,222,235,.24)", 0.16);
  addLine(f.x, f.y, f.x + Math.cos(a - arc * 0.42) * radius, f.y + Math.sin(a - arc * 0.42) * radius, "rgba(230,238,245,.52)", 7, 0.16, true);
  addLine(f.x, f.y, f.x + Math.cos(a + arc * 0.42) * radius, f.y + Math.sin(a + arc * 0.42) * radius, "rgba(230,238,245,.52)", 7, 0.16, true);
  if (f.id === "knight") addParticles(f.x, f.y, "rgba(255,220,110,.42)", 8, radius * 0.6, 0.35);
}

function followerSpiritConfig(f) {
  if (f.id !== "reaper") return null;
  return {
    count: 6,
    radius: 34 + f.tier * 22,
    hitRadius: 11 + f.tier * 2,
    damage: (7 + f.tier * 4) * timeGrowth() * state.player.damage,
    speed: 1.7 + f.tier * 0.25
  };
}

function followerSpiritPoints(f, cfg) {
  const points = [];
  const t = state.time * cfg.speed + (f.x + f.y) * 0.003;
  for (let i = 0; i < cfg.count; i++) {
    const layer = i % 2;
    const r = cfg.radius * (layer ? 1.22 : 0.78);
    const a = (layer ? -t : t) + i * Math.PI * 2 / cfg.count;
    points.push({ x: f.x + Math.cos(a) * r, y: f.y + Math.sin(a) * r, a, index: i, layer });
  }
  return points;
}

function updateFollowerSpiritOrbit(f, dt) {
  const cfg = followerSpiritConfig(f);
  if (!cfg) return;
  const points = followerSpiritPoints(f, cfg);
  for (const m of state.monsters) {
    for (const g of points) {
      if (Math.hypot(m.x - g.x, m.y - g.y) < m.r + cfg.hitRadius) {
        hitMonster(m, cfg.damage * dt, "arcane");
        if (f.id === "reaper") m.slow = Math.max(m.slow || 0, 0.2);
      }
    }
  }
}

function updateFairyFollowerSkills(f, dt) {
  if (!isFairyFollower(f)) return;
  f.skillCd = Math.max(0, (f.skillCd || rand(1.5, 3.5)) - dt);
  if (f.skillCd > 0) return;
  const target = nearestEnemy(f, 520);
  if (!target) return;
  if (f.id === "flowerFairy" || f.id === "fairyPrincess") castFairyPoisonCloud(f, target);
  if (f.id === "fairyPrincess") summonTreantGuardian(f, target);
  f.skillCd = (f.id === "fairyPrincess" ? 6.4 : 5.2) * (state.player.followerCooldown || 1);
}

function updateGhostFollowerSkills(f, dt) {
  if (f.id !== "banshee") return;
  f.skillCd = Math.max(0, (f.skillCd || rand(2.0, 4.0)) - dt);
  if (f.skillCd > 0) return;
  const target = nearestEnemy(f, 520);
  if (!target) return;
  f.cast = 0.55;
  f.face = Math.atan2(target.y - f.y, target.x - f.x);
  castPainScream(f, target, 205 + f.tier * 25, f.damage * timeGrowth() * state.player.damage * 1.2, 3);
  f.skillCd = 6.2 * (state.player.followerCooldown || 1);
}

function updateDemonFollowerSkills(f, dt) {
  if (f.id !== "hellKing") return;
  f.skillCd = Math.max(0, (f.skillCd || rand(2.8, 5.2)) - dt);
  if (f.skillCd > 0) return;
  const target = nearestEnemy(f, 620) || nearestEnemy(state.player, 720);
  summonHellDemon(f, target || state.player);
  f.skillCd = 7.2 * (state.player.followerCooldown || 1);
}

function updateReaperHeartAura(f, dt) {
  if (f.id !== "reaper" || f.hp <= 0) return;
  f.heartAuraTick = (f.heartAuraTick || 0) - dt;
  f.heartAuraFx = (f.heartAuraFx || 0) - dt;
  const radius = 175;
  if (f.heartAuraTick <= 0) {
    f.heartAuraTick = 0.5;
    const damage = 15 * timeGrowth() * state.player.damage;
    for (const m of state.monsters) {
      if (m.hp > 0 && Math.hypot(m.x - f.x, m.y - f.y) < radius + m.r) hitMonster(m, damage, "arcane");
    }
  }
  if (f.heartAuraFx <= 0) {
    f.heartAuraFx = 0.9;
    addRing(f.x, f.y, radius, "rgba(105,30,155,.42)", 0.72);
    addParticles(f.x, f.y, "rgba(170,70,220,.28)", 8, radius * 0.72, 0.65);
  }
}

function updateGhoulFollowerSkills(f, dt) {
  if (f.id !== "abominationGiant") return;
  f.skillCd = Math.max(0, (f.skillCd || rand(2.6, 4.8)) - dt);
  if (f.skillCd > 0) return;
  const target = nearestEnemy(f, 640) || nearestEnemy(state.player, 760);
  if (!target) return;
  f.cast = 0.72;
  f.face = Math.atan2(target.y - f.y, target.x - f.x);
  firePlagueBolt(f.x, f.y - 10, target.x, target.y, f.damage * timeGrowth() * state.player.damage * 1.45, 175, 3);
  addText("黑死病", f.x - 48, f.y - 52, "#a8ff55");
  f.skillCd = 6.8 * (state.player.followerCooldown || 1);
}

function updateSpiderFollowerSkills(f, dt) {
  if (f.id !== "bigSpider" && f.id !== "jorogumo") return;
  f.skillCd = Math.max(0, (f.skillCd || rand(2.2, 4.6)) - dt);
  if (f.skillCd > 0) return;
  const target = nearestEnemy(f, 580) || nearestEnemy(state.player, 760);
  if (!target) return;
  f.cast = f.id === "jorogumo" ? 0.56 : 0.42;
  f.face = Math.atan2(target.y - f.y, target.x - f.x);
  if (f.id === "bigSpider") {
    castSpiderWeb(f, 150 + f.tier * 36);
    f.skillCd = 5.4 * (state.player.followerCooldown || 1);
    return;
  }
  castFairyPoisonCloud(f, target);
  summonSpiderlings(f, target);
  f.skillCd = 6.8 * (state.player.followerCooldown || 1);
}

function ghoulMaul(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  const radius = f.id === "abominationGiant" ? 86 : f.id === "abomination" ? 62 : 42;
  const mult = f.id === "abominationGiant" ? 1.34 : f.id === "abomination" ? 1.18 : 1.02;
  for (const m of state.monsters) {
    if (Math.hypot(m.x - target.x, m.y - target.y) <= radius + m.r) {
      hitMonster(m, damage * mult, f.element);
      if (f.id !== "ghoul") {
        applyPoison(m, damage * 0.08, 3.2);
        applyDisease(m, 4.2);
      }
    }
  }
  addLine(f.x, f.y, target.x, target.y, f.id === "ghoul" ? "rgba(196,218,154,.72)" : "rgba(170,255,75,.76)", f.id === "abominationGiant" ? 13 : 8, 0.16, true);
  addRing(target.x, target.y, radius, f.id === "ghoul" ? "rgba(196,218,154,.65)" : "rgba(145,255,68,.72)", 0.34);
  addParticles(target.x, target.y, f.id === "ghoul" ? "rgba(204,225,158,.78)" : "rgba(150,255,70,.8)", f.id === "abominationGiant" ? 13 : 8, radius * 0.55, 0.32);
  target.x += Math.cos(a) * (f.id === "abominationGiant" ? 18 : 10);
  target.y += Math.sin(a) * (f.id === "abominationGiant" ? 18 : 10);
}

function spiderBite(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  const radius = f.id === "jorogumo" ? 58 : f.id === "bigSpider" ? 42 : 30;
  const mult = f.id === "jorogumo" ? 1.24 : f.id === "bigSpider" ? 1.12 : 1;
  for (const m of state.monsters) {
    if (Math.hypot(m.x - target.x, m.y - target.y) <= radius + m.r) {
      hitMonster(m, damage * mult, "poison");
      applyPoison(m, damage * 0.1, f.id === "jorogumo" ? 5.5 : 4.2);
      if (f.id !== "spider") m.slow = Math.max(m.slow || 0, 0.18);
    }
  }
  addLine(f.x, f.y, target.x, target.y, "rgba(208,78,72,.68)", f.id === "jorogumo" ? 9 : 6, 0.14, true);
  addRing(target.x, target.y, radius, "rgba(180,255,126,.58)", 0.24);
  addParticles(target.x, target.y, "rgba(170,255,120,.62)", 5 + f.tier * 2, radius * 0.45, 0.28);
  target.x += Math.cos(a) * (f.id === "jorogumo" ? 14 : 8);
  target.y += Math.sin(a) * (f.id === "jorogumo" ? 14 : 8);
}

function castSpiderWeb(f, radius) {
  const damage = f.damage * timeGrowth() * state.player.damage * 0.42;
  for (const m of state.monsters) {
    if (Math.hypot(m.x - f.x, m.y - f.y) <= radius + m.r) {
      hitMonster(m, damage, "poison");
      applyDisarm(m, 1.8 + f.tier * 0.35);
      m.slow = Math.max(m.slow || 0, 0.38);
    }
  }
  state.zones.push({
    x: f.x,
    y: f.y,
    r: radius,
    life: 0.75,
    maxLife: 0.75,
    damage: 0,
    element: "poison",
    type: "webFx",
    color: "rgba(224,245,232,.34)"
  });
  addRing(f.x, f.y, radius, "rgba(224,245,232,.72)", 0.7);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI * 2 / 8 + state.time * 0.2;
    addLine(f.x, f.y, f.x + Math.cos(a) * radius, f.y + Math.sin(a) * radius, "rgba(235,255,242,.45)", 2, 0.42, true);
  }
  addText(localizeText("蛛网"), f.x - 16, f.y - radius * 0.45, "#e9fff4");
}

function summonSpiderlings(f, target) {
  const existing = state.followers.filter(x => x.id === "spider" && x.summoner === f).length;
  const count = Math.max(0, Math.min(3 - existing, 2));
  if (!count) return;
  const src = followerById.spider;
  if (!src) return;
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  for (let i = 0; i < count; i++) {
    const maxHp = Math.floor((64 + f.tier * 20) * timeGrowth());
    const spread = a + (i - (count - 1) / 2) * 0.62;
    const spider = {
      ...src,
      x: f.x + Math.cos(spread) * 62 + rand(-14, 14),
      y: f.y + Math.sin(spread) * 62 + rand(-14, 14),
      hp: maxHp,
      maxHp,
      baseMaxHp: maxHp,
      damage: src.damage + 8 + f.tier * 4,
      hitGrace: 0.7,
      t: rand(0.1, 0.45),
      autoChess: true,
      summoned: true,
      summoner: f,
      tempLife: SUMMONED_UNIT_LIFETIME
    };
    state.followers.push(spider);
    addRing(spider.x, spider.y, 34, "rgba(190,255,132,.7)", 0.34);
  }
  addText(localizeText("召唤小蜘蛛"), f.x - 48, f.y - 48, "#c8ff90");
}

function demonClaw(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  hitMonster(target, damage * 1.12, "fire");
  applyBurn(target, damage * 0.08, 3.2);
  target.x += Math.cos(a) * 12;
  target.y += Math.sin(a) * 12;
  addLine(f.x, f.y, target.x, target.y, "rgba(255,108,42,.72)", 6, 0.14, true);
  addParticles(target.x, target.y, "rgba(255,112,42,.72)", 5, 24, 0.3);
}

function summonHellDemon(f, target) {
  if (state.followers.filter(x => x.id === "littleDemon" && x.summoner === f).length >= 3) return;
  const src = followerById.littleDemon;
  const maxHp = Math.floor((70 + f.tier * 28) * timeGrowth());
  const a = Math.atan2((target?.y || state.player.y) - f.y, (target?.x || state.player.x) - f.x);
  const demon = {
    ...src,
    x: f.x + Math.cos(a) * 62 + rand(-20, 20),
    y: f.y + Math.sin(a) * 62 + rand(-20, 20),
    hp: maxHp,
    maxHp,
    baseMaxHp: maxHp,
    damage: src.damage + 8 + f.tier * 5,
    hitGrace: 0.8,
    t: rand(0.1, 0.5),
    autoChess: true,
    summoned: true,
    summoner: f,
    tempLife: SUMMONED_UNIT_LIFETIME
  };
  state.followers.push(demon);
  addRing(demon.x, demon.y, 58, "rgba(255,84,32,.86)", 0.58);
  addText(localizeText("召唤恶魔"), demon.x - 46, demon.y - 42, "#ff9b58");
}

function fireFairyBolt(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  const muzzleX = f.x + Math.cos(a) * 20;
  const muzzleY = f.y + Math.sin(a) * 20;
  const isPixie = f.id === "pixie";
  const orbScale = f.id === "fairyPrincess" ? 1.25 : f.id === "flowerFairy" ? 1.12 : 1;
  state.projectiles.push({
    kind: isPixie ? "pixieOrb" : "fairyBolt",
    x: muzzleX,
    y: muzzleY,
    px: muzzleX,
    py: muzzleY,
    vx: Math.cos(a) * 430,
    vy: Math.sin(a) * 430,
    damage: damage * (isPixie ? 0.95 : 1.08),
    r: isPixie ? 14 : (10 + f.tier * 2) * orbScale,
    element: "poison",
    color: isPixie ? "rgba(66,255,118,.98)" : "rgba(76,255,118,.96)",
    life: 1.25,
    pierce: false,
    hit: new Set(),
    angle: a,
    trail: !isPixie
  });
  if (isPixie) addParticles(muzzleX, muzzleY, "rgba(104,255,144,.72)", 5, 18, 0.24);
  else addLine(f.x, f.y, target.x, target.y, "rgba(160,255,120,.36)", 3, 0.12, true);
}

function castFairyPoisonCloud(f, target) {
  const area = 100 + f.tier * 34;
  const damage = f.damage * timeGrowth() * (1 + f.tier * 0.22);
  state.zones.push({
    x: target.x,
    y: target.y,
    r: area * 0.55,
    maxR: area,
    life: 3.8 + f.tier * 0.45,
    maxLife: 3.8 + f.tier * 0.45,
    damage: damage * 0.18,
    element: "poison",
    type: "poisonCloudFx",
    color: "rgba(116,234,78,.2)",
    spin: 1.4,
    grow: 1.35,
    poisonDamage: damage * 0.18
  });
  addParticles(target.x, target.y, "rgba(142,255,103,.65)", 14 + f.tier * 3, area * 0.35, 1.7);
  addText("毒气云", target.x - 42, target.y - 36, "#9bff75");
}

function summonTreantGuardian(f, target) {
  if (state.followers.filter(x => x.id === "treantGuardian" && x.summoner === f).length >= 2) return;
  const maxHp = Math.floor((120 + f.tier * 45) * timeGrowth());
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  const guardian = {
    id: "treantGuardian",
    name: "Treant Guardian",
    tier: 2,
    element: "earth",
    damage: 24 + f.tier * 8,
    range: 118,
    x: f.x + Math.cos(a) * 58 + rand(-18, 18),
    y: f.y + Math.sin(a) * 58 + rand(-18, 18),
    hp: maxHp,
    maxHp,
    baseMaxHp: maxHp,
    hitGrace: 0.6,
    t: rand(0.1, 0.5),
    autoChess: true,
    summoned: true,
    summoner: f,
    tempLife: SUMMONED_UNIT_LIFETIME
  };
  state.followers.push(guardian);
  addRing(guardian.x, guardian.y, 64, "rgba(137,220,92,.85)", 0.65);
  addText(localizeText("树人守卫"), guardian.x - 24, guardian.y - 42, "#b8e88d");
}

function fireFollowerFireball(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  const muzzleX = f.x + Math.cos(a) * 20;
  const muzzleY = f.y + Math.sin(a) * 20;
  state.projectiles.push({
    kind: f.id === "furnace" ? "furnaceOrb" : "furnaceFireball",
    x: muzzleX,
    y: muzzleY,
    px: muzzleX,
    py: muzzleY,
    vx: Math.cos(a) * 430,
    vy: Math.sin(a) * 430,
    damage,
    r: 9,
    element: "fire",
    color: "#ff7a22",
    life: 2.0,
    pierce: false,
    hit: new Set(),
    angle: a,
    spin: rand(0, Math.PI * 2),
    maxLife: 2.0
  });
  addRing(muzzleX, muzzleY, 22, "rgba(255,168,62,.82)", 0.22);
  for (let i = 0; i < 4; i++) {
    const s = a + rand(-0.8, 0.8);
    addLine(muzzleX, muzzleY, muzzleX - Math.cos(s) * rand(10, 24), muzzleY - Math.sin(s) * rand(10, 24), "rgba(255,210,92,.72)", 3, 0.18, true);
  }
}

function punchTarget(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  f.face = a;
  const fistX = f.x + Math.cos(a) * 24;
  const fistY = f.y + Math.sin(a) * 24;
  hitMonster(target, damage, "earth");
  target.x += Math.cos(a) * 18;
  target.y += Math.sin(a) * 18;
  target.slow = Math.max(target.slow || 0, 0.3);
  addRing(target.x, target.y, 30, "rgba(214,170,102,.82)", 0.22);
  addLine(f.x, f.y, fistX, fistY, "rgba(74,48,30,.82)", 9, 0.12, false);
  addLine(fistX, fistY, target.x, target.y, "rgba(238,196,132,.65)", 6, 0.16, true);
  for (let i = 0; i < 3; i++) {
    const s = a + rand(-0.8, 0.8);
    addLine(target.x, target.y, target.x + Math.cos(s) * rand(16, 32), target.y + Math.sin(s) * rand(16, 32), "rgba(164,124,82,.55)", 3, 0.18, true);
  }
}

function throwBoulder(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  const startX = f.x + Math.cos(a) * 22;
  const startY = f.y + Math.sin(a) * 22 - 8;
  state.projectiles.push({
    kind: "boulder",
    x: startX,
    y: startY,
    px: startX,
    py: startY,
    vx: Math.cos(a) * 340,
    vy: Math.sin(a) * 340,
    damage,
    r: 11,
    element: "earth",
    color: "#a88a62",
    life: 2.1,
    maxLife: 2.1,
    pierce: false,
    hit: new Set(),
    angle: a,
    spin: rand(0, Math.PI * 2)
  });
  addLine(f.x, f.y, startX, startY, "rgba(92,66,42,.55)", 7, 0.12, false);
}

function giantEarthquake(f, damage) {
  const radius = 132;
  damageCircle(f.x, f.y, radius, damage, "earth", true, { falloff: true, minMultiplier: 0.28 });
  state.zones.push({
    x: f.x,
    y: f.y,
    r: radius,
    life: 0.5,
    maxLife: 0.5,
    damage: 0,
    element: "earth",
    type: "visual",
    color: "rgba(156,105,58,.28)",
    grow: 2.4
  });
  addRing(f.x, f.y, radius * 0.62, "rgba(255,124,42,.78)", 0.34);
  addRing(f.x, f.y, radius, "rgba(168,122,76,.82)", 0.52);
  for (let i = 0; i < 10; i++) {
    const a = rand(0, Math.PI * 2);
    const inner = rand(18, 45);
    const outer = rand(radius * 0.55, radius);
    const x1 = f.x + Math.cos(a) * inner;
    const y1 = f.y + Math.sin(a) * inner;
    const x2 = f.x + Math.cos(a + rand(-0.22, 0.22)) * outer;
    const y2 = f.y + Math.sin(a + rand(-0.22, 0.22)) * outer;
    addLine(x1, y1, x2, y2, i % 2 ? "rgba(86,58,39,.78)" : "rgba(255,111,35,.58)", rand(3, 7), 0.45, true);
  }
}

function breatheFire(f, target, damage) {
  const a = Math.atan2(target.y - f.y, target.x - f.x);
  const range = f.range + 45;
  const arc = Math.PI * 0.52;
  damageCone(f.x, f.y, target.x, target.y, range, arc, damage * 1.05, "fire");
  const cx = f.x + Math.cos(a) * range * 0.48;
  const cy = f.y + Math.sin(a) * range * 0.48;
  state.zones.push({
    x: cx,
    y: cy,
    r: range * 0.38,
    life: 0.26,
    maxLife: 0.26,
    damage: 0,
    element: "fire",
    type: "coneVisual",
    color: "rgba(255,92,28,.28)",
    angle: a,
    arc,
    grow: 1.4
  });
  for (let i = 0; i < 5; i++) {
    const spread = a + rand(-arc * 0.46, arc * 0.46);
    const len = rand(range * 0.45, range);
    addLine(f.x + Math.cos(a) * 12, f.y + Math.sin(a) * 12, f.x + Math.cos(spread) * len, f.y + Math.sin(spread) * len, i % 2 ? "rgba(255,207,70,.72)" : "rgba(255,83,26,.78)", rand(4, 9), 0.2, true);
  }
  addRing(f.x + Math.cos(a) * 22, f.y + Math.sin(a) * 22, 28, "rgba(255,183,62,.72)", 0.18);
}

function summonLotusMeteor(f, target, damage) {
  const tx = target.x + rand(-24, 24);
  const ty = target.y + rand(-24, 24);
  spawnMeteorProjectile(tx, ty, 92, damage, "lotusMeteor");
  addLine(f.x, f.y - 18, tx, ty, "rgba(255,198,74,.28)", 3, 0.22, true);
}

function spawnMeteorProjectile(tx, ty, area, damage, kind = "playerMeteor", delay = 0) {
  const startX = tx - rand(170, 230);
  const startY = ty - rand(220, 310);
  const travel = 0.72;
  state.projectiles.push({
    kind,
    x: startX,
    y: startY,
    px: startX,
    py: startY,
    tx,
    ty,
    vx: (tx - startX) / travel,
    vy: (ty - startY) / travel,
    damage,
    area,
    r: kind === "playerMeteor" ? 22 : 17,
    element: "fire",
    color: "#ff6428",
    life: travel + 0.18,
    maxLife: travel + 0.18,
    delay,
    pierce: false,
    hit: new Set(),
    angle: Math.atan2(ty - startY, tx - startX),
    spin: rand(0, Math.PI * 2)
  });
}

function meteorImpact(x, y, area, damage) {
  const angle = rand(-0.42, 0.42);
  const rx = Math.max(44, area * 0.68);
  const ry = Math.max(28, area * 0.42);
  damageEllipse(x, y, rx, ry, angle, damage, "fire", { source: "meteor" });
  state.zones.push({ x, y, r: rx, rx, ry, life: 0.56, maxLife: 0.56, damage: 0, element: "fire", type: "meteorExplosionFx", color: "rgba(255,72,32,.34)", grow: 1.2, angle });
  addParticles(x, y, "rgba(255,118,42,.86)", 20, rx * 0.46, 0.5);
  for (let k = 0; k < 8; k++) {
    const a = rand(0, Math.PI * 2);
    const length = rand(rx * 0.42, rx);
    addLine(x, y, x + Math.cos(a) * length, y + Math.sin(a) * length * (ry / rx), "rgba(255,205,76,.62)", rand(4, 9), 0.24, true);
  }
}

function damageCone(x, y, tx, ty, range, arc, damage, element, source) {
  const facing = Math.atan2(ty - y, tx - x);
  for (const m of state.monsters) {
    const dx = m.x - x;
    const dy = m.y - y;
    const d = Math.hypot(dx, dy);
    if (d > range + m.r) continue;
    let diff = Math.atan2(Math.sin(Math.atan2(dy, dx) - facing), Math.cos(Math.atan2(dy, dx) - facing));
    if (Math.abs(diff) <= arc * 0.5) hitMonster(m, damage * (1 - d / (range * 1.35)), element, source || element);
  }
}

function updateProjectiles(dt) {
  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const pr = state.projectiles[i];
    pr.px = pr.x;
    pr.py = pr.y;
    if (pr.delay > 0) {
      pr.delay -= dt;
      if (pr.delay <= 0 && (pr.kind === "lotusMeteor" || pr.kind === "playerMeteor")) {
        addRing(pr.tx, pr.ty, Math.max(48, (pr.area || 92) * 0.55), "rgba(255,82,34,.38)", 0.45);
      }
      continue;
    }
    if (pr.kind === "boulder") pr.spin += dt * 8;
    if (pr.kind === "lotusMeteor" || pr.kind === "playerMeteor") {
      pr.spin += dt * 9;
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      if (Math.random() < 0.35) {
        addLine(pr.x, pr.y, pr.x - pr.vx * 0.035 + rand(-10, 10), pr.y - pr.vy * 0.035 + rand(-10, 10), "rgba(255,126,38,.55)", rand(4, 8), 0.16, true);
      }
      if (Math.hypot(pr.x - pr.tx, pr.y - pr.ty) < 28 || pr.y >= pr.ty) {
        meteorImpact(pr.tx, pr.ty, pr.area || 92, pr.damage);
        pr.life = 0;
      }
      if (pr.life <= 0) {
        state.projectiles.splice(i, 1);
        continue;
      }
      continue;
    }
    if (pr.kind === "blackPlague") {
      pr.spin += dt * 5;
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      pr.life -= dt;
      if (Math.random() < 0.45) {
        addLine(pr.x, pr.y, pr.x - pr.vx * 0.045 + rand(-16, 16), pr.y - pr.vy * 0.045 + rand(-16, 16), "rgba(180,80,255,.45)", rand(4, 9), 0.18, true);
      }
      let detonated = Math.hypot(pr.x - pr.tx, pr.y - pr.ty) < 26 || pr.life <= 0;
      if (!detonated) {
        for (const m of state.monsters) {
          if (Math.hypot(pr.x - m.x, pr.y - m.y) < pr.r + m.r) {
            detonated = true;
            break;
          }
        }
      }
      if (detonated) {
        explodeBlackPlague(pr);
        state.projectiles.splice(i, 1);
      }
      continue;
    }
    pr.x += pr.vx * dt;
    pr.y += pr.vy * dt;
    if (pr.kind === "furnaceFireball" || pr.kind === "furnaceOrb") {
      pr.spin += dt * 12;
      pr.trail = (pr.trail || 0) - dt;
      if (pr.trail <= 0) {
        pr.trail = 0.055;
        const back = Math.atan2(pr.vy, pr.vx) + Math.PI + rand(-0.45, 0.45);
        addLine(pr.x, pr.y, pr.x + Math.cos(back) * rand(14, 30), pr.y + Math.sin(back) * rand(14, 30), "rgba(255,121,35,.42)", rand(2, 5), 0.14, true);
      }
    }
    if (pr.kind === "fireballSkill") {
      pr.spin += dt * 10;
      if (Math.random() < 0.35) {
        const back = Math.atan2(pr.vy, pr.vx) + Math.PI + rand(-0.32, 0.32);
        addLine(pr.x, pr.y, pr.x + Math.cos(back) * rand(18, 38), pr.y + Math.sin(back) * rand(18, 38), "rgba(255,118,24,.45)", rand(4, 8), 0.16, true);
      }
    }
    if (pr.kind === "spiritBolt") {
      const targetAlive = pr.target && state.monsters.includes(pr.target) && pr.target.hp > 0;
      if (targetAlive) {
        const speed = Math.hypot(pr.vx, pr.vy) || 430;
        const a = Math.atan2(pr.target.y - pr.y, pr.target.x - pr.x);
        const turn = Math.min(1, dt * 7.5);
        pr.vx = pr.vx * (1 - turn) + Math.cos(a) * speed * turn;
        pr.vy = pr.vy * (1 - turn) + Math.sin(a) * speed * turn;
      }
      pr.angle = Math.atan2(pr.vy, pr.vx);
      pr.wispClock = (pr.wispClock || 0) - dt;
      if (pr.wispClock <= 0) {
        pr.wispClock = 0.045;
        addLine(pr.px, pr.py, pr.x, pr.y, "rgba(190,222,255,.34)", rand(5, 9), 0.18, true);
        if (Math.random() < 0.45) {
          addParticles(pr.x, pr.y, "rgba(226,241,255,.44)", 2, 10, 0.22);
        }
      }
    }
    if (pr.kind === "fairyBolt" || pr.kind === "pixieOrb") {
      pr.orbClock = (pr.orbClock || 0) - dt;
      if (pr.orbClock <= 0) {
        pr.orbClock = 0.04;
        addLine(pr.px, pr.py, pr.x, pr.y, "rgba(78,255,128,.36)", rand(6, 10), 0.14, true);
      }
    }
    pr.life -= dt;
    for (const m of state.monsters) {
      if (!pr.hit.has(m) && Math.hypot(pr.x - m.x, pr.y - m.y) < pr.r + m.r) {
        hitMonster(m, pr.damage, pr.element);
        pr.hit.add(m);
        if (pr.kind === "fairyBolt" || pr.kind === "pixieOrb") applyPoison(m, Math.max(2, pr.damage * 0.12), 4.5);
        if (pr.kind === "fairyBolt" || pr.kind === "pixieOrb") {
          addRing(pr.x, pr.y, pr.kind === "pixieOrb" ? 32 : 38, "rgba(66,255,118,.78)", 0.24);
          addParticles(pr.x, pr.y, "rgba(118,255,154,.68)", pr.kind === "pixieOrb" ? 7 : 10, 24, 0.3);
        }
        if (pr.kind === "spiritBolt") {
          m.slow = Math.max(m.slow || 0, pr.slow || 0.2);
          addRing(pr.x, pr.y, 24 + pr.r * 0.9, "rgba(218,238,255,.55)", 0.2);
          addParticles(pr.x, pr.y, "rgba(226,241,255,.64)", 8, 22, 0.32);
        }
        if (pr.kind === "boulder") {
          damageCircle(pr.x, pr.y, 30, pr.damage * 0.35, "earth", true);
          addRing(pr.x, pr.y, 34, "rgba(178,136,88,.78)", 0.22);
          for (let k = 0; k < 4; k++) {
            const a = rand(0, Math.PI * 2);
            addLine(pr.x, pr.y, pr.x + Math.cos(a) * rand(12, 32), pr.y + Math.sin(a) * rand(12, 32), "rgba(126,94,62,.62)", rand(2, 5), 0.18, true);
          }
        }
        if (pr.kind === "furnaceFireball" || pr.kind === "furnaceOrb") {
          damageCircle(pr.x, pr.y, 34, pr.damage * 0.35, "fire", false);
          addRing(pr.x, pr.y, 42, "rgba(255,130,36,.9)", 0.32);
          for (let k = 0; k < 3; k++) {
            const a = rand(0, Math.PI * 2);
            addLine(pr.x, pr.y, pr.x + Math.cos(a) * rand(18, 44), pr.y + Math.sin(a) * rand(18, 44), "rgba(255,205,74,.72)", rand(3, 6), 0.24, true);
          }
        }
        if (!pr.pierce) pr.life = 0;
      }
    }
    if (pr.life <= 0 || pr.x < -80 || pr.y < -80 || pr.x > W + 80 || pr.y > H + 80) state.projectiles.splice(i, 1);
  }
}

function updateEnemyShots(dt) {
  const p = state.player;
  for (let i = state.enemyShots.length - 1; i >= 0; i--) {
    const s = state.enemyShots[i];
    s.px = s.x;
    s.py = s.y;
    const projectileMul = s.source?.iceDragonFrost?.projectileMul || 1;
    s.x += s.vx * projectileMul * dt;
    s.y += s.vy * projectileMul * dt;
    s.angle = Math.atan2(s.vy, s.vx);
    if (s.kind === "rock") s.spin = (s.spin || 0) + dt * 8;
    s.life -= dt;
    let hitFollower = null;
    for (const f of state.followers) {
      if (f.hp > 0 && Math.hypot(s.x - f.x, s.y - f.y) < s.r + 14) {
        hitFollower = f;
        break;
      }
    }
    if (hitFollower) {
      damageFollower(hitFollower, s.damage);
      state.enemyShots.splice(i, 1);
      continue;
    }
    if (Math.hypot(s.x - p.x, s.y - p.y) < s.r + p.r) {
      if (!p.ward && (p.rangedDodgeChance || 0) > 0 && Math.random() < p.rangedDodgeChance) {
        addText(localizeText("闪避"), p.x - 18, p.y - 42, "#a7f3d0");
        state.enemyShots.splice(i, 1);
        continue;
      }
      if (!p.ward && (p.rangedReflectChance || 0) > 0 && Math.random() < p.rangedReflectChance) {
        reflectEnemyShot(s);
        state.enemyShots.splice(i, 1);
        continue;
      }
      if (!p.ward && p.hitGrace <= 0) {
        p.hp -= s.damage;
        p.hitGrace = 0.45;
        addText(`-${Math.ceil(s.damage)}`, p.x - 10, p.y - 28, "#ff7a66");
      }
      state.enemyShots.splice(i, 1);
      continue;
    }
    if (s.life <= 0) state.enemyShots.splice(i, 1);
  }
}

function updateZones(dt) {
  if (state.zones.length > MAX_ZONES) state.zones.splice(0, state.zones.length - MAX_ZONES);
  for (let i = state.zones.length - 1; i >= 0; i--) {
    const z = state.zones[i];
    if (z.delay > 0) {
      z.delay -= dt;
      continue;
    }
    z.life -= dt;
    z.angle = (z.angle || 0) + (z.spin || 0) * dt;
    if (z.type === "earthquakeFx" && !z.impactDone) {
      z.impactDone = true;
      damageCircle(z.x, z.y, z.r, z.impactDamage || z.damage || 0, z.element, true, { falloff: true, minMultiplier: 0.28 });
      addParticles(z.x, z.y, "rgba(255,184,94,.64)", 12, z.r * 0.38, 0.5);
    }
    if (z.followPlayer) {
      z.x = state.player.x;
      z.y = state.player.y;
    }
    if (z.type === "virulentPlagueFx") {
      z.x += (z.vx || 0) * dt;
      z.y += (z.vy || 0) * dt;
      z.vx = (z.vx || 0) * (1 - Math.min(0.45, dt * 0.18));
      z.vy = (z.vy || 0) * (1 - Math.min(0.45, dt * 0.18));
      if (Math.random() < 0.18) addParticles(z.x + rand(-z.r * 0.28, z.r * 0.28), z.y + rand(-z.r * 0.28, z.r * 0.28), "rgba(166,255,70,.42)", 2, z.r * 0.24, 0.9);
    }
    if (z.type === "movingSpiral") {
      const target = nearestEnemy(z, z.seek || 260);
      if (target) {
        const a = Math.atan2(target.y - z.y, target.x - z.x);
        z.vx = (z.vx || 0) * 0.9 + Math.cos(a) * 210 * 0.1;
        z.vy = (z.vy || 0) * 0.9 + Math.sin(a) * 210 * 0.1;
      }
      z.x += (z.vx || 0) * dt;
      z.y += (z.vy || 0) * dt;
      for (const m of state.monsters) {
        const dx = z.x - m.x;
        const dy = z.y - m.y;
        const d = Math.hypot(dx, dy);
        const pullRange = z.r * 1.35 * (z.pullMul || 1) + m.r;
        if (d > 1 && d < pullRange) {
          const bossScale = m.kind === "boss" ? 0.22 : m.kind === "elite" ? 0.55 : 1;
          const force = (1 - d / pullRange) * (150 + (z.r || 0) * 0.28) * (z.pullMul || 1) * bossScale * dt;
          m.x += dx / d * force;
          m.y += dy / d * force;
          m.slow = Math.max(m.slow || 0, 0.22);
        }
      }
      if (Math.random() < 0.25) addLine(z.x + rand(-12, 12), z.y + rand(-12, 12), z.x + rand(-42, 42), z.y + rand(-42, 42), z.element === "fire" ? "rgba(255,146,52,.32)" : "rgba(225,245,230,.25)", 3, 0.12, true);
    }
    z.r += (z.grow || 0) * dt * 45;
    if (z.maxR) z.r = Math.min(z.r, z.maxR);
    if (z.type === "bloodFanFx" && z.damage > 0) {
      const fanAngle = z.angle || 0;
      const fanArc = z.arc || Math.PI / 4;
      for (const m of state.monsters) {
        if (z.hit.has(m)) continue;
        const distance = Math.hypot(m.x - z.x, m.y - z.y);
        if (distance > z.r + m.r) continue;
        const monsterAngle = Math.atan2(m.y - z.y, m.x - z.x);
        const difference = Math.abs(Math.atan2(Math.sin(monsterAngle - fanAngle), Math.cos(monsterAngle - fanAngle)));
        if (difference <= fanArc * 0.5) {
          z.hit.add(m);
          hitMonster(m, z.damage, z.element, "bloodSpear");
        }
      }
    }
    if (z.type === "enemyPoison") {
      z.tick = (z.tick || 0) - dt;
      if (z.tick <= 0) {
        z.tick = 0.45;
        damagePlayerAndFollowersCircle(z.x, z.y, z.r, 11 * ENEMY_DAMAGE_MULT * timeGrowth(), "#83ff72");
      }
      if (Math.random() < 0.12) addParticles(z.x + rand(-z.r * 0.55, z.r * 0.55), z.y + rand(-z.r * 0.55, z.r * 0.55), "rgba(122,255,86,.36)", 2, 26, 1.2);
    }
    if (z.type === "earthquakeFx" && (z.damage > 0 || z.impactDamage > 0)) {
      z.quakeTick = (z.quakeTick || 0) - dt;
      if (z.quakeTick <= 0) {
        z.quakeTick = 0.16;
        damageCircle(z.x, z.y, z.r, (z.damage || z.impactDamage * 0.32 || 0) * 0.85, z.element, true, { falloff: true, minMultiplier: 0.28 });
      }
    }
    if (z.type === "sandstormFx" && z.damage > 0) {
      z.damageTick = (z.damageTick || 0) - dt;
      if (z.damageTick <= 0) {
        const interval = 0.18;
        z.damageTick = interval;
        const rr = z.r * z.r;
        const tickDamage = z.damage * interval * 12;
        for (const m of state.monsters) {
          const reach = z.r + m.r;
          const dx = m.x - z.x;
          const dy = m.y - z.y;
          if (dx * dx + dy * dy <= Math.max(rr, reach * reach)) hitMonster(m, tickDamage, z.element);
        }
      }
    }
    if (z.poisonDamage || z.blind || z.burnVulnerable || z.burnDamage || z.slow || z.diseaseDamage) {
      z.statusTick = (z.statusTick || 0) - dt;
      if (z.statusTick <= 0) {
        z.statusTick = 0.55;
        for (const m of state.monsters) {
          if (Math.hypot(m.x - z.x, m.y - z.y) < z.r + m.r) {
            if (z.poisonDamage) applyPoison(m, z.poisonDamage, z.type === "blackPlagueFx" || z.type === "virulentPlagueFx" ? 6 : 4.5);
            if (z.blind) applyBlind(m, 3.2);
            if (z.burnVulnerable) applyBurnVulnerability(m, 3.8, z.burnVulnerable);
            if (z.burnDamage) applyBurn(m, z.burnDamage, 4.2);
            if (z.slow) m.slow = Math.max(m.slow || 0, z.slow);
            if (z.diseaseDamage) applyDisease(m, z.diseaseDamage, 7);
          }
        }
      }
    }
    if (z.damage > 0) {
      if (z.type === "cone" || z.type === "fireBreathFx") {
        for (const m of state.monsters) {
          const a = Math.atan2(m.y - z.y, m.x - z.x);
          const diff = Math.abs(Math.atan2(Math.sin(a - z.a), Math.cos(a - z.a)));
          if (diff < (z.arc || 0.55) && Math.hypot(m.x - z.x, m.y - z.y) < z.r) hitMonster(m, z.damage * dt * 60, z.element);
        }
      } else if (z.type === "sandstormFx") {
        // Sandstorm uses its own fixed damage tick above to avoid frame-rate dependent slowdowns.
      } else if (z.type === "bloodFanFx") {
        // Blood Spear hits each enemy once as its fan-shaped wave reaches them.
      } else {
        damageCircle(z.x, z.y, z.r, z.damage * dt * 12, z.element, z.element === "ice");
      }
    }
    if (z.life <= 0) state.zones.splice(i, 1);
  }
}

function updateEffects(dt) {
  if (state.effects.length > MAX_EFFECTS) state.effects.splice(0, state.effects.length - MAX_EFFECTS);
  for (let i = state.effects.length - 1; i >= 0; i--) {
    const e = state.effects[i];
    e.life -= dt;
    if (e.type === "particle") {
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      e.vx *= 0.98;
      e.vy *= 0.98;
    } else if (e.type === "ring") {
      e.r += (e.grow || 0) * dt;
    }
    if (e.life <= 0) state.effects.splice(i, 1);
  }
}

function updateMonsters(dt) {
  const p = state.player;
  for (let i = state.monsters.length - 1; i >= 0; i--) {
    const m = state.monsters[i];
    const far = Math.hypot(p.x - m.x, p.y - m.y);
    if (m.kind === "normal" && far > 1080) {
      state.monsters.splice(i, 1);
      continue;
    }
    // A non-finite HP value never satisfies <= 0. Settle legacy poisoned
    // monsters normally, including rewards, instead of keeping an immortal unit.
    if (!Number.isFinite(m.hp)) m.hp = 0;
    if (m.hp > 0 && (m.awaken || 0) <= 0) {
      updatePoisonStatus(m, dt);
      updateDiseaseStatus(m, dt);
      updateBurnStatus(m, dt);
      if (!Number.isFinite(m.hp)) m.hp = 0;
    }
    if (m.hp > 0) {
      if (!Number.isFinite(m.maxHp) || m.maxHp <= 0) m.maxHp = m.hp;
      if (!Number.isFinite(m.baseMaxHp) || m.baseMaxHp <= 0) m.baseMaxHp = m.maxHp / timeGrowth();
      const grownMax = m.baseMaxHp * timeGrowth();
      if (Number.isFinite(grownMax) && grownMax > m.maxHp) {
        // Difficulty growth must not heal an enemy already in combat.
        m.maxHp = grownMax;
      }
    }
    m.attackMul = m.tag === "typhon" ? 1.25 : 1;
    if (m.hp > 0 && (m.awaken || 0) > 0) {
      m.awaken = Math.max(0, m.awaken - dt);
      m.specialCd = Math.max(m.specialCd || 0, m.awaken + 1.2);
      m.awakenPulse = (m.awakenPulse || 0) - dt;
      if (m.awakenPulse <= 0) {
        m.awakenPulse = 0.45;
        const progress = 1 - m.awaken / 4.5;
        addRing(m.x, m.y, m.r * (1.25 + progress * 1.45), "rgba(255,104,42,.78)", 0.42);
      }
      continue;
    }
    if (m.hp <= 0) {
      maybeTriggerDeathExplosion(m);
      if (p.level >= 20 || Math.random() < 0.72 || m.kind !== "normal") state.gems.push({ x: m.x, y: m.y, r: m.kind === "boss" ? 10 : 6, xp: monsterExperienceValue(m) });
      if (Math.random() < (m.kind === "normal" ? 0.015 : m.kind === "elite" ? 0.07 : 0.18)) state.chests.push({ x: m.x + rand(-10, 10), y: m.y + rand(-10, 10), r: 12, pulse: rand(0, Math.PI * 2) });
      addGold(monsterGoldValue(m), m.x, m.y);
      if (m.worldBoss && m.tag === "typhon") {
        const site = state.worldBosses?.typhon;
        if (site) site.defeated = true;
      }
      if (m.worldBoss && m.name === "奇美拉") {
        const site = state.worldBosses?.chimera;
        if (site) site.defeated = true;
        awardArtifact("民心所向");
      } else if (m.kind === "boss") awardArtifact();
      if (state.classId === "necromancer" && Math.random() < Math.min(0.05, classLevel() * 0.01)) {
        const skeleton = followerById.skeleton;
        if (skeleton) {
          const f = spawnFollower(skeleton, m.x, m.y, false);
          if (f) resolveFollowerMerge(f.id);
        }
      }
      state.monsters.splice(i, 1);
      continue;
    }
    if (m.burnVulnerable) m.burnVulnerable.time -= dt;
    const followerTarget = far > 960 ? nearestFollower(m, 230) : null;
    const target = followerTarget || p;
    const targetRadius = followerTarget ? 15 : p.r;
    const a = Math.atan2(target.y - m.y, target.x - m.x);
    m.face = a;
    const frost = m.iceDragonFrost;
    const slow = (m.slow ? 0.55 : 1) * (frost?.moveMul || 1);
    const attackRate = frost?.attackRate || 1;
    m.slow = Math.max(0, (m.slow || 0) - dt);
    m.frozen = Math.max(0, (m.frozen || 0) - dt);
    m.blind = Math.max(0, (m.blind || 0) - dt);
    m.fear = Math.max(0, (m.fear || 0) - dt);
    m.disarm = Math.max(0, (m.disarm || 0) - dt);
    m.hit = Math.max(0, m.hit - dt);
    m.attackCd = Math.max(0, (m.attackCd || 0) - dt * attackRate);
    m.specialCd = Math.max(0, (m.specialCd || rand(1.3, 2.2)) - dt * attackRate);
    if (m.name === "死亡骑士") {
      const rangeToTarget = Math.hypot(target.x - m.x, target.y - m.y);
      if (!m.charge && m.specialCd <= 0 && rangeToTarget > 135 && rangeToTarget < 620) startDeathKnightCharge(m, target);
      if (updateDeathKnightCharge(m, target, dt)) continue;
    }
    if (m.name === "比蒙巨兽") {
      const rangeToTarget = Math.hypot(target.x - m.x, target.y - m.y);
      if (!m.charge && m.specialCd <= 0) {
        if (rangeToTarget < 210) {
          behemothEarthquake(m);
          m.specialCd = rand(3.8, 5.0);
        } else if (rangeToTarget < 720) {
          startBehemothCharge(m, target);
        }
      }
      if (updateBehemothCharge(m, target, dt)) continue;
    }
    if (m.tag === "typhon" && m.specialCd <= 0) {
      const rangeToTarget = Math.hypot(target.x - m.x, target.y - m.y);
      const roll = Math.random();
      if (rangeToTarget < 230 && roll < 0.36) {
        typhonCleave(m, target);
        m.specialCd = rand(1.6, 2.4);
      } else if (rangeToTarget < 360 && roll < 0.62) {
        typhonFireBreath(m, target);
        m.specialCd = rand(2.2, 3.2);
      } else if (roll < 0.82) {
        typhonEarthquake(m);
        m.specialCd = rand(3.0, 4.2);
      } else {
        typhonMeteorFall(m, target);
        m.specialCd = rand(3.6, 4.8);
      }
    }
    if (m.name === "海德拉" && m.specialCd <= 0) {
      const rangeToTarget = Math.hypot(target.x - m.x, target.y - m.y);
      if (rangeToTarget < 175) {
        hydraAreaAttack(m);
        m.specialCd = rand(2.4, 3.4);
      } else if (rangeToTarget < 420 && Math.random() < 0.58) {
        hydraSurge(m, target);
        m.specialCd = rand(3.0, 4.2);
      } else {
        hydraPoisonCloud(m, target);
        m.specialCd = rand(4.0, 5.4);
      }
    }
    if (m.name === "奇美拉") {
      const rangeToTarget = Math.hypot(target.x - m.x, target.y - m.y);
      if (!m.charge && m.specialCd <= 0) {
        if (rangeToTarget > 240 && rangeToTarget < 720) {
          startChimeraCharge(m, target);
        } else if (rangeToTarget < 285 && Math.random() < 0.62) {
          chimeraFireBreath(m, target);
          m.specialCd = rand(2.6, 3.8);
        } else {
          hydraPoisonCloud(m, target);
          m.specialCd = rand(3.8, 5.2);
        }
      }
      if (updateChimeraCharge(m, target, dt)) continue;
    }
    if (m.followerId === "bigSpider" && m.specialCd <= 0) {
      enemySpiderWeb(m, 170);
      m.specialCd = rand(4.6, 6.2);
    }
    if (m.followerId === "jorogumo" && m.specialCd <= 0) {
      if (Math.random() < 0.58) hydraPoisonCloud(m, target);
      else summonEnemySpiderlings(m, target);
      m.specialCd = rand(5.0, 7.0);
    }
    const targetDistance = Math.hypot(target.x - m.x, target.y - m.y);
    if (m.fear > 0) {
      m.x -= Math.cos(a) * m.speed * 1.45 * slow * diseaseMoveMult(m) * dt;
      m.y -= Math.sin(a) * m.speed * 1.45 * slow * diseaseMoveMult(m) * dt;
    } else if (m.tag === "ranged") {
      const keepDistance = m.name === "暗精灵" ? 360 : 310;
      const strafe = Math.sin(state.time * 1.8 + m.x * 0.01) * 0.42;
      let moveX = 0;
      let moveY = 0;
      if (targetDistance < keepDistance * 0.78) {
        moveX = -Math.cos(a) + Math.cos(a + Math.PI / 2) * strafe;
        moveY = -Math.sin(a) + Math.sin(a + Math.PI / 2) * strafe;
      } else if (targetDistance > keepDistance * 1.22) {
        moveX = Math.cos(a);
        moveY = Math.sin(a);
      } else {
        moveX = Math.cos(a + Math.PI / 2) * strafe;
        moveY = Math.sin(a + Math.PI / 2) * strafe;
      }
      const moveLen = Math.hypot(moveX, moveY) || 1;
      m.x += (moveX / moveLen) * m.speed * slow * diseaseMoveMult(m) * dt;
      m.y += (moveY / moveLen) * m.speed * slow * diseaseMoveMult(m) * dt;
    } else {
      m.x += Math.cos(a) * m.speed * slow * diseaseMoveMult(m) * dt;
      m.y += Math.sin(a) * m.speed * slow * diseaseMoveMult(m) * dt;
    }
    if (m.name === "独眼巨人" && m.specialCd <= 0) {
      const rangeToTarget = Math.hypot(target.x - m.x, target.y - m.y);
      if (rangeToTarget < 155) {
        cyclopsAreaAttack(m);
        m.specialCd = rand(2.2, 3.0);
      } else if (rangeToTarget < 560) {
        fireEnemyBoulder(m, target);
        m.specialCd = rand(2.8, 3.8);
      }
    }
    if (Math.hypot(target.x - m.x, target.y - m.y) < targetRadius + m.r && m.attackCd <= 0 && (m.disarm || 0) <= 0) {
      const incoming = Math.max(1, 11 * ENEMY_DAMAGE_MULT * timeGrowth() * diseaseAttackMult(m) - (followerTarget ? 0 : effectiveDefense())) * (1 - (followerTarget ? 0 : effectiveGroupReduce()));
      const missed = monsterAttackMisses(m);
      if (missed) {
        m.attackCd = m.kind === "boss" ? 0.55 : 0.85;
        const push = Math.atan2(m.y - target.y, m.x - target.x);
        m.x += Math.cos(push) * 22;
        m.y += Math.sin(push) * 22;
        continue;
      }
        if (followerTarget) {
          damageFollower(followerTarget, incoming);
          if (isZombieMonster(m)) applyDisease(followerTarget, 2.4 * timeGrowth(), 7);
          if (m.name === "蝎狮" || m.followerElement === "poison") applyPoison(followerTarget, 4 * timeGrowth(), 6);
        }
        else if (p.hitGrace <= 0) {
          p.hp -= incoming;
          p.hitGrace = 0.45;
          if (isZombieMonster(m)) applyDisease(p, 2.8 * timeGrowth(), 7);
          if (m.name === "蝎狮" || m.followerElement === "poison") applyPoison(p, 5 * timeGrowth(), 6);
        addText(`-${Math.ceil(incoming)}`, p.x - 10, p.y - 28, "#ff7a66");
      }
      m.attackCd = m.kind === "boss" ? 0.55 : 0.85;
      const push = Math.atan2(m.y - target.y, m.x - target.x);
      m.x += Math.cos(push) * 22;
      m.y += Math.sin(push) * 22;
      if (!followerTarget && p.thorns) m.hp -= p.thorns * 2;
    }
    if (m.tag === "ranged" && (m.disarm || 0) <= 0) {
      m.shoot -= dt * attackRate;
      const shotTarget = far > 980 ? nearestFollower(m, 280) || p : p;
      const rangeToTarget = Math.hypot(shotTarget.x - m.x, shotTarget.y - m.y);
      if (m.shoot <= 0 && rangeToTarget < 620) {
        if (!monsterAttackMisses(m)) fireEnemyShot(m, shotTarget);
        m.shoot = rand(2.2, 3.7);
      }
    }
  }
}

function nearestFollower(pos, range = Infinity) {
  let best = null;
  let bestD = range;
  for (const f of state.followers) {
    if (f.hp <= 0) continue;
    if (f.id === "ninjaGirl") continue;
    const d = Math.hypot(f.x - pos.x, f.y - pos.y);
    if (d < bestD) {
      best = f;
      bestD = d;
    }
  }
  return best;
}

function damageFollower(f, amount) {
  if (f.hitGrace > 0) return;
  const taken = Math.max(1, amount * 0.35 * (1 - effectiveGroupReduce()));
  f.hp -= taken;
  f.hitGrace = 0.52;
  f.hitFlash = 0.14;
  addText(`-${Math.ceil(taken)}`, f.x - 10, f.y - 28, "#ffb089");
}

function updateGems(dt) {
  const p = state.player;
  for (let i = state.gems.length - 1; i >= 0; i--) {
    const g = state.gems[i];
    const d = Math.hypot(p.x - g.x, p.y - g.y);
    if (d < 120) {
      g.x += (p.x - g.x) / d * 260 * dt;
      g.y += (p.y - g.y) / d * 260 * dt;
    }
    if (d < p.r + g.r + 4) {
      gainXp(g.xp);
      playSfx("pickup");
      state.gems.splice(i, 1);
    }
  }
}

function grantChestReward(c, roll = Math.random()) {
  const p = state.player;
  if (roll < 0.52) {
    const gear = pickGearByRarity();
    if (gear && applyUniqueGear(gear)) {
      addText(`${localizeText("宝箱")}：[${rarityLabel(gear.rarity)}] ${localizeGearName(gear)}`, c.x - 36, c.y - 20, gearRarityInfo[gear.rarity]?.color || "#ffd36b");
      return "gear";
    }
  }
  if (roll < 0.82) {
    const bonusGold = 55 + Math.floor(state.time / 60) * 9;
    addGold(bonusGold, c.x, c.y);
    state.items.push(`${localizeText("宝箱")}: ${bonusGold} ${t("statGold")}`);
    return "gold";
  }
  if (roll < 0.94) {
    const healing = 35 + Math.floor(state.time / 180) * 5;
    p.hp = Math.min(p.maxHp, p.hp + healing);
    state.items.push(`${localizeText("宝箱")}: ${localizeText("治疗补给")} +${healing}`);
    addText(`+${healing}`, c.x - 18, c.y - 20, "#7dff9a");
    return "healing";
  }
  const xp = 26 + Math.floor(state.time / 120) * 4;
  gainXp(xp);
  state.items.push(`${localizeText("宝箱")}: ${localizeText("经验结晶")} +${xp}`);
  addText(`XP +${xp}`, c.x - 24, c.y - 20, "#6cf2ff");
  return "xp";
}

function updateChests(dt) {
  const p = state.player;
  for (let i = state.chests.length - 1; i >= 0; i--) {
    const c = state.chests[i];
    c.pulse += dt * 5;
    const d = Math.hypot(p.x - c.x, p.y - c.y);
    if (d < p.r + c.r + 10) {
      grantChestReward(c);
      addRing(c.x, c.y, 42, "rgba(255,211,107,.9)", 0.45);
      addParticles(c.x, c.y, "rgba(255,226,132,.9)", 16, 32, 0.55);
      playSfx("chest");
      state.chests.splice(i, 1);
    }
  }
}

function updateHeals(dt) {
  const p = state.player;
  for (let i = state.heals.length - 1; i >= 0; i--) {
    const h = state.heals[i];
    h.pulse += dt * 4;
    const d = Math.hypot(p.x - h.x, p.y - h.y);
    if (d < p.r + h.r + 6) {
      p.hp = Math.min(p.maxHp, p.hp + h.amount);
      addText(`+${h.amount}`, h.x - 10, h.y - 18, "#7dff9a");
      addRing(h.x, h.y, 36, "rgba(125,255,154,.85)", 0.38);
      state.heals.splice(i, 1);
    }
  }
}

function updateTexts(dt) {
  for (let i = state.texts.length - 1; i >= 0; i--) {
    const t = state.texts[i];
    t.y -= 22 * dt;
    t.life -= dt;
    if (t.life <= 0) state.texts.splice(i, 1);
  }
}

function gainXp(v) {
  const p = state.player;
  if (!Number.isFinite(v) || v <= 0) return;
  if (p.level >= PLAYER_LEVEL_CAP) {
    p.level = PLAYER_LEVEL_CAP;
    p.xp = p.next;
    return;
  }
  p.xp += v;
  while (p.level < PLAYER_LEVEL_CAP && p.xp >= p.next) {
    p.xp -= p.next;
    p.level++;
    const hpGain = 10 + Math.floor(p.level * 1.5);
    p.maxHp += hpGain;
    p.hp = Math.min(p.maxHp, p.hp + hpGain);
    p.damage *= 1.045;
    p.next = experienceRequired(p.level);
    state.pendingLevelChoices += 1;
    playSfx("level");
  }
  if (p.level >= PLAYER_LEVEL_CAP) p.xp = p.next;
  if (state.pendingLevelChoices > 0 && !state.choiceMode) openLevelChoices();
}

function skillChoiceOffer(id, run) {
  const current = state.skills[id]?.level || 0;
  const fusion = !current && isFusionSkill(id);
  const recipes = {
    flameTornado: ["fireBreath", "tornado"], doom: ["lavaField", "meteor", "earthquake"],
    forkLightning: ["fireBreath", "chainLightning"], virulentPlague: ["poisonCloud", "blackPlague"],
    absoluteZero: ["blizzard", "frostNova"], iceAge: ["arrowRain", "frostNova"],
    breathOfFire: ["painScream", "fireBreath"], dimensionalSlash: ["earthquake", "cleave"]
  };
  const requirements = (recipes[id] || []).map(skill => `${localizeSkillName(skill)} Lv.7`).join(" + ");
  return {
    title: fusion ? `${localizeText("合成")}：${localizeSkillName(id)}` : current ? `${localizeSkillName(id)} Lv.${Math.min(7, current + 1)}` : `${localizeText("学习")} ${localizeSkillName(id)}`,
    desc: fusion ? `${uiText("消耗", "Consumes")}: ${requirements}${id === "doom" ? ` + ${localizeCreatureName("Red Lotus Beast")}` : ""}` : localizeSkillDesc(id),
    run
  };
}

function upgradeSkillIds(preferred = []) {
  const pool = skillChoicePool();
  const unique = [...new Set(pool)];
  const ids = [...new Set(preferred)].filter(id => unique.includes(id)).slice(0, 4);
  const ensure = id => {
    if (!id || ids.includes(id)) return;
    if (ids.length === 4) ids.pop();
    ids.push(id);
  };
  const fusion = unique.find(id => !state.skills[id] && isFusionSkill(id));
  ensure(fusion);
  const learned = unique.filter(id => state.skills[id] && !ids.includes(id));
  if (!ids.some(id => state.skills[id]) && learned.length) ensure(pick(learned));
  while (ids.length < 4) {
    const available = pool.filter(id => !ids.includes(id));
    if (!available.length) break;
    ids.push(pick(available));
  }
  return ids;
}

function finishLevelChoice(run) {
  if (state.choiceMode !== "upgrade" || state.pendingLevelChoices <= 0) return;
  if (run() === false) return;
  state.pendingLevelChoices -= 1;
  state.upgradeRerolls = 0;
  state.upgradeOfferIds = [];
  closeChoicePanel();
}

function openLevelChoices(mode = "skills", ids = null) {
  if (!state.running || state.pendingLevelChoices <= 0) return;
  const offers = [];
  if (mode === "followers") {
    const existing = followerChoices.filter(f => state.followers.some(owned => owned.id === f.id));
    const pool = [...existing, ...[...followerChoices].sort(() => Math.random() - 0.5)];
    const unique = [...new Map(pool.map(f => [f.id, f])).values()].slice(0, 4);
    for (const f of unique) {
      offers.push({ title: `${localizeText("棋子")}：${localizeCreatureName(f.name)}`, desc: uiText("招募一名随从，消耗本次升级选择。", "Recruit one follower using this level reward."), disabled: permanentFollowerCount() >= followerLimit(), run: () => finishLevelChoice(() => addFollower(f)) });
    }
    offers.push({ title: uiText("返回技能选择", "Back to skills"), run: () => openLevelChoices("skills", state.upgradeOfferIds) });
  } else {
    const selected = upgradeSkillIds(ids || []);
    state.upgradeOfferIds = selected;
    for (const id of selected) offers.push(skillChoiceOffer(id, () => finishLevelChoice(() => learnSkill(id))));
    if (!selected.length) offers.push({ title: uiText("战斗研习", "Combat training"), desc: uiText("伤害 +3%。", "+3% damage."), run: () => finishLevelChoice(() => { state.player.damage *= 1.03; }) });
    const rerollCost = state.upgradeRerolls === 0 ? 0 : 80 + state.player.level * 4;
    offers.push({ title: rerollCost ? `${uiText("重抽", "Reroll")} · ${rerollCost}G` : uiText("免费重抽一次", "One free reroll"), disabled: state.gold < rerollCost, run: () => { state.gold -= rerollCost; state.upgradeRerolls += 1; openLevelChoices(); saveGame(); } });
    offers.push({ title: `${uiText("定向选技能", "Choose any skill")} · ${100 + state.player.level * 10}G`, desc: uiText("打开完整可用技能列表，选中后才扣费。", "Open all eligible skills; pay only when selecting."), disabled: state.gold < 100 + state.player.level * 10, run: () => openSkillCatalogue("upgrade") });
    offers.push({ title: uiText("改为招募随从", "Recruit a follower instead"), disabled: permanentFollowerCount() >= followerLimit(), run: () => openLevelChoices("followers") });
    if (state.skillPoints > 0) offers.push({ title: `${uiText("分配洗点返还点数", "Allocate refunded points")} · ${state.skillPoints}`, run: () => openSkillCatalogue("points") });
  }
  renderChoicePanel("upgrade", t("levelUp"), `Lv.${state.player.level} · ${state.gold}G · ${uiText("待选", "Pending")}: ${state.pendingLevelChoices}`, offers);
  saveGame();
}

function openSkillCatalogue(source = "points") {
  const cost = source === "upgrade" ? 100 + state.player.level * 10 : 0;
  const ids = [...new Set(skillChoicePool())].sort((a, b) => (state.skills[b]?.level || 0) - (state.skills[a]?.level || 0));
  const offers = ids.map(id => ({ ...skillChoiceOffer(id, () => {
    if (source === "upgrade") {
      if (state.gold < cost) return;
      finishLevelChoice(() => { state.gold -= cost; learnSkill(id); });
    } else {
      if (state.skillPoints <= 0) return;
      if (learnSkill(id) === false) return;
      state.skillPoints -= 1;
      saveGame();
      openSkillCatalogue("points");
    }
  }), disabled: source === "upgrade" ? state.gold < cost : state.skillPoints <= 0 }));
  offers.push({ title: uiText("返回", "Back"), run: () => { if (state.pendingLevelChoices > 0) openLevelChoices("skills", state.upgradeOfferIds); else openRespecNpc(); } });
  if (source === "points") offers.push({ title: uiText("保留点数，稍后分配", "Keep points for later"), run: closeChoicePanel });
  renderChoicePanel(source === "upgrade" ? "upgrade" : "respec", uiText("技能目录", "Skill catalogue"), source === "upgrade" ? `${state.gold}G · ${cost}G / ${uiText("选择", "choice")}` : `${state.skillPoints} ${uiText("技能点", "points")}`, offers);
}

function flameTornadoAvailable() {
  return !state.skills.flameTornado && (state.skills.fireBreath?.level || 0) >= 7 && (state.skills.tornado?.level || 0) >= 7;
}

function hasRedLotusBeast() {
  return state.followers.some(f => f.id === "lotus" && f.hp > 0);
}

function doomAvailable() {
  return !state.skills.doom
    && (state.skills.lavaField?.level || 0) >= 7
    && (state.skills.meteor?.level || 0) >= 7
    && (state.skills.earthquake?.level || 0) >= 7
    && hasRedLotusBeast();
}

function forkLightningAvailable() {
  return !state.skills.forkLightning
    && (state.skills.fireBreath?.level || 0) >= 7
    && (state.skills.chainLightning?.level || 0) >= 7;
}

function virulentPlagueAvailable() {
  return !state.skills.virulentPlague
    && (state.skills.poisonCloud?.level || 0) >= 7
    && (state.skills.blackPlague?.level || 0) >= 7;
}

function iceAgeAvailable() {
  return !state.skills.iceAge
    && (state.skills.arrowRain?.level || 0) >= 7
    && (state.skills.frostNova?.level || 0) >= 7;
}

function absoluteZeroAvailable() {
  return !state.skills.absoluteZero
    && (state.skills.blizzard?.level || 0) >= 7
    && (state.skills.frostNova?.level || 0) >= 7;
}

function breathOfFireAvailable() {
  return !state.skills.breathOfFire
    && (state.skills.painScream?.level || 0) >= 7
    && (state.skills.fireBreath?.level || 0) >= 7;
}

function dimensionalSlashAvailable() {
  return !state.skills.dimensionalSlash
    && (state.skills.earthquake?.level || 0) >= 7
    && (state.skills.cleave?.level || 0) >= 7;
}

function sacrificeRedLotusBeast() {
  const index = state.followers.findIndex(f => f.id === "lotus" && f.hp > 0);
  if (index < 0) return false;
  const f = state.followers[index];
  addText("Sacrifice: Red Lotus Beast", f.x - 78, f.y - 42, "#ff9b42");
  addRing(f.x, f.y, 92, "rgba(255,84,24,.92)", 0.85);
  state.followers.splice(index, 1);
  return true;
}

function skillChoicePool() {
  const blocked = new Set(["lightningStorm", "iceRing"]);
  const pool = [];
  for (const id of Object.keys(skillBook)) {
    if (blocked.has(id)) continue;
    if (id === "flameTornado" && !state.skills.flameTornado && !flameTornadoAvailable()) continue;
    if (id === "doom" && !state.skills.doom && !doomAvailable()) continue;
    if (id === "forkLightning" && !state.skills.forkLightning && !forkLightningAvailable()) continue;
    if (id === "virulentPlague" && !state.skills.virulentPlague && !virulentPlagueAvailable()) continue;
    if (id === "absoluteZero" && !state.skills.absoluteZero && !absoluteZeroAvailable()) continue;
    if (id === "iceAge" && !state.skills.iceAge && !iceAgeAvailable()) continue;
    if (id === "breathOfFire" && !state.skills.breathOfFire && !breathOfFireAvailable()) continue;
    if (id === "dimensionalSlash" && !state.skills.dimensionalSlash && !dimensionalSlashAvailable()) continue;
    if ((id === "fireBreath" || id === "tornado") && state.skills.flameTornado) continue;
    if ((id === "fireBreath" || id === "chainLightning") && state.skills.forkLightning) continue;
    if ((id === "fireBreath" || id === "painScream") && state.skills.breathOfFire) continue;
    if ((id === "poisonCloud" || id === "blackPlague") && state.skills.virulentPlague) continue;
    if ((id === "blizzard" || id === "frostNova") && state.skills.absoluteZero) continue;
    if ((id === "arrowRain" || id === "frostNova") && state.skills.iceAge) continue;
    if ((id === "lavaField" || id === "meteor" || id === "earthquake") && state.skills.doom) continue;
    if ((id === "earthquake" || id === "cleave") && state.skills.dimensionalSlash) continue;
    const current = state.skills[id]?.level || 0;
    if (current >= 7) continue;
    const weight = current > 0 ? 4 : 1;
    for (let i = 0; i < weight; i++) pool.push(id);
  }
  if (flameTornadoAvailable()) {
    for (let i = 0; i < 8; i++) pool.push("flameTornado");
  }
  if (doomAvailable()) {
    for (let i = 0; i < 8; i++) pool.push("doom");
  }
  if (forkLightningAvailable()) {
    for (let i = 0; i < 8; i++) pool.push("forkLightning");
  }
  if (virulentPlagueAvailable()) {
    for (let i = 0; i < 8; i++) pool.push("virulentPlague");
  }
  if (absoluteZeroAvailable()) {
    for (let i = 0; i < 8; i++) pool.push("absoluteZero");
  }
  if (iceAgeAvailable()) {
    for (let i = 0; i < 8; i++) pool.push("iceAge");
  }
  if (breathOfFireAvailable()) {
    for (let i = 0; i < 8; i++) pool.push("breathOfFire");
  }
  if (dimensionalSlashAvailable()) {
    for (let i = 0; i < 8; i++) pool.push("dimensionalSlash");
  }
  return pool;
}

function pickSkillChoice(pool, used = new Set()) {
  const available = pool.filter(id => !used.has(id));
  return pick(available.length ? available : pool);
}

function learnSkill(id) {
  if (!skillBook[id] || !skillChoicePool().includes(id)) return false;
  if (id === "flameTornado" && !state.skills.flameTornado) {
    delete state.skills.fireBreath;
    delete state.skills.tornado;
    state.skills.flameTornado = skillState("flameTornado");
    addText("合成：火龙卷", state.player.x - 68, state.player.y - 56, "#ffb35a");
    addRing(state.player.x, state.player.y, 96, "rgba(255,110,36,.9)", 0.75);
    return;
  }
  if (id === "doom" && !state.skills.doom) {
    if (!doomAvailable() || !sacrificeRedLotusBeast()) {
      addText("末日审判需要 7 级熔岩地带、陨石坠落、地震和红莲星兽", state.player.x - 140, state.player.y - 58, "#ffb35a");
      return;
    }
    delete state.skills.lavaField;
    delete state.skills.meteor;
    delete state.skills.earthquake;
    state.skills.doom = skillState("doom");
    addText("合成：末日审判", state.player.x - 88, state.player.y - 72, "#ff7038");
    addRing(state.player.x, state.player.y, 160, "rgba(255,82,30,.95)", 1.1);
    return;
  }
  if (id === "forkLightning" && !state.skills.forkLightning) {
    if (!forkLightningAvailable()) return;
    delete state.skills.fireBreath;
    delete state.skills.chainLightning;
    state.skills.forkLightning = skillState("forkLightning");
    addText("合成：叉状闪电", state.player.x - 74, state.player.y - 62, "#7fd4ff");
    addRing(state.player.x, state.player.y, 118, "rgba(94,184,255,.9)", 0.82);
    return;
  }
  if (id === "virulentPlague" && !state.skills.virulentPlague) {
    if (!virulentPlagueAvailable()) return;
    delete state.skills.poisonCloud;
    delete state.skills.blackPlague;
    state.skills.virulentPlague = skillState("virulentPlague");
    addText("合成：恶性瘟疫", state.player.x - 82, state.player.y - 66, "#b7ff62");
    addRing(state.player.x, state.player.y, 128, "rgba(145,255,64,.9)", 0.88);
    return;
  }
  if (id === "absoluteZero" && !state.skills.absoluteZero) {
    if (!absoluteZeroAvailable()) return;
    delete state.skills.blizzard;
    delete state.skills.frostNova;
    state.skills.absoluteZero = skillState("absoluteZero");
    addText("合成：绝对零度", state.player.x - 78, state.player.y - 66, "#aee9ff");
    addRing(state.player.x, state.player.y, 138, "rgba(170,235,255,.92)", 0.92);
    return;
  }
  if (id === "iceAge" && !state.skills.iceAge) {
    if (!iceAgeAvailable()) return;
    delete state.skills.arrowRain;
    delete state.skills.frostNova;
    state.skills.iceAge = skillState("iceAge");
    addText("合成：冰河期", state.player.x - 62, state.player.y - 66, "#9fe7ff");
    addRing(state.player.x, state.player.y, 132, "rgba(145,220,255,.9)", 0.9);
    return;
  }
  if (id === "breathOfFire" && !state.skills.breathOfFire) {
    if (!breathOfFireAvailable()) return;
    delete state.skills.painScream;
    delete state.skills.fireBreath;
    state.skills.breathOfFire = skillState("breathOfFire");
    addText("合成：火之呼吸", state.player.x - 78, state.player.y - 66, "#ffb35a");
    addRing(state.player.x, state.player.y, 126, "rgba(255,104,38,.9)", 0.88);
    return;
  }
  if (id === "dimensionalSlash" && !state.skills.dimensionalSlash) {
    if (!dimensionalSlashAvailable()) return;
    delete state.skills.earthquake;
    delete state.skills.cleave;
    state.skills.dimensionalSlash = skillState("dimensionalSlash");
    addText("合成：次元斩", state.player.x - 88, state.player.y - 68, "#c67cff");
    addRing(state.player.x, state.player.y, 145, "rgba(185,92,255,.9)", 0.95);
    return;
  }
  if (!state.skills[id]) state.skills[id] = skillState(id);
  else state.skills[id].level = Math.min(7, state.skills[id].level + 1);
}

function addFollower(src) {
  const base = typeof src === "string" ? followerByName[src] : src;
  const f = spawnFollower(base);
  if (!f) return;
  resolveFollowerMerge(f.id);
}

function spawnFollower(src, x = state.player.x + rand(-28, 28), y = state.player.y + rand(34, 58), ignoreLimit = false) {
  if (!ignoreLimit && permanentFollowerCount() >= followerLimit()) {
    addText("随从已满", state.player.x - 34, state.player.y - 42, "#ffd36b");
    return null;
  }
  const maxHp = Math.floor(followerMaxHp(src) * 1.35);
  const grownMax = Math.floor(maxHp * timeGrowth());
  const f = { ...src, x, y, hp: grownMax, maxHp: grownMax, baseMaxHp: maxHp, durabilityBoosted: true, hitGrace: 0, t: rand(0, 1), autoChess: true };
  state.followers.push(f);
  if (!f.summoned) state.items.push(`${localizeText("棋子")}:${localizeCreatureName(f.name)}`);
  return f;
}

function followerMaxHp(src) {
  if (src.id === "militia") return 82;
  if (src.id === "swordsman") return 150;
  if (src.id === "knight") return 270;
  if (src.id === "skeleton") return 68;
  if (src.id === "skeletonWarrior") return 128;
  if (src.id === "reaper") return 230;
  if (src.id === "ghostFollower") return 58;
  if (src.id === "wraith") return 112;
  if (src.id === "banshee") return 205;
  if (src.id === "littleDemon") return 72;
  if (src.id === "demonFollower") return 145;
  if (src.id === "hellKing") return 265;
  if (src.id === "ghoul") return 92;
  if (src.id === "abomination") return 255;
  if (src.id === "abominationGiant") return 460;
  const base = src.element === "earth" ? 95 : src.element === "fire" ? 78 : 72;
  return Math.floor(base * (1 + (src.tier - 1) * 0.85));
}

function resolveFollowerMerge(startId) {
  let id = startId;
  while (followerEvolvesTo[id]) {
    const matches = state.followers.map((f, index) => ({ f, index })).filter(entry => entry.f.id === id && !entry.f.summoned);
    if (matches.length < 3) return;
    const next = followerById[followerEvolvesTo[id]];
    const x = matches.slice(0, 3).reduce((sum, entry) => sum + entry.f.x, 0) / 3;
    const y = matches.slice(0, 3).reduce((sum, entry) => sum + entry.f.y, 0) / 3;
    for (const entry of matches.slice(0, 3).sort((a, b) => b.index - a.index)) state.followers.splice(entry.index, 1);
    spawnFollower(next, x, y, true);
    addText(`${localizeCreatureName(next.name)} ${localizeText("合成")}!`, x - 34, y - 32, next.element === "fire" ? "#ffb36b" : "#d4b084");
    addRing(x, y, next.tier === 3 ? 92 : 64, next.element === "fire" ? "rgba(255,150,70,.9)" : "rgba(214,168,104,.9)", 0.65);
    state.items.push(`${localizeText("合成")}:${localizeCreatureName(next.name)}`);
    id = next.id;
  }
}

function awardArtifact(forcedName = null) {
  const owned = new Set(state.artifacts || []);
  const pool = artifactBook.filter(item => !owned.has(item.name));
  const a = forcedName ? artifactBook.find(item => item.name === forcedName && !owned.has(item.name)) : pick(pool);
  if (!a) {
    const bonusGold = 420 + Math.floor(state.time / 60) * 35;
    addGold(bonusGold, state.player.x, state.player.y);
    addText(`${localizeText("神器重复")}：+${bonusGold} ${t("statGold")}`, 72, 105, "#ffd36b");
    return;
  }
  a.apply(state.player);
  state.artifacts.push(a.name);
  addText(`${t("artifactKind")}：${localizeGearName(a)}`, 72, 105, "#ffd36b");
}

function checkFusions() {
  const has = id => state.skills[id]?.level >= 3;
  const add = id => { if (!state.skills[id]) { state.skills[id] = skillState(id); addText(`${localizeText("合成")}：${localizeSkillName(id)}`, 72, 165, "#ffd36b"); } };
  if (has("tornado") && has("thunderCloud")) add("lightningStorm");
  if (has("meteor") && has("frostNova")) add("iceRing");
}

function drawSkillWarnings() {
  if (!state?.warnings?.length) return;
  ctx.save();
  for (const w of state.warnings) {
    const maxLife = Math.max(0.001, w.maxLife || 0.5);
    const progress = 1 - w.life / maxLife;
    const pulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 6);
    ctx.save();
    ctx.globalAlpha = 0.14 + pulse * 0.06;
    ctx.fillStyle = w.color;
    ctx.strokeStyle = w.color;
    ctx.lineWidth = 3 + pulse * 2;
    if (ctx.setLineDash) ctx.setLineDash([12, 8]);
    if (w.shape === "circle") {
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.72;
      ctx.stroke();
      if (ctx.setLineDash) ctx.setLineDash([]);
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.moveTo(w.x - w.radius * 0.22, w.y);
      ctx.lineTo(w.x + w.radius * 0.22, w.y);
      ctx.moveTo(w.x, w.y - w.radius * 0.22);
      ctx.lineTo(w.x, w.y + w.radius * 0.22);
      ctx.stroke();
    } else if (w.shape === "rect") {
      ctx.translate(w.x, w.y);
      ctx.rotate(w.angle);
      ctx.beginPath();
      ctx.rect(0, -w.width * 0.5, w.length, w.width);
      ctx.fill();
      ctx.globalAlpha = 0.72;
      ctx.stroke();
    } else if (w.shape === "cone") {
      const start = w.angle - w.arc * 0.5;
      const end = w.angle + w.arc * 0.5;
      ctx.beginPath();
      ctx.moveTo(w.x, w.y);
      ctx.arc(w.x, w.y, w.radius, start, end);
      ctx.closePath();
      ctx.fill();
      if (ctx.setLineDash) ctx.setLineDash([]);
      ctx.globalAlpha = 0.26 + pulse * 0.08;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(w.x, w.y);
      ctx.lineTo(w.x + Math.cos(start) * w.radius, w.y + Math.sin(start) * w.radius);
      ctx.moveTo(w.x, w.y);
      ctx.lineTo(w.x + Math.cos(end) * w.radius, w.y + Math.sin(end) * w.radius);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawDamageStatsPanel() {
  if (!state?.running || !state.damageStats) return;
  const entries = Object.entries(state.damageStats)
    .filter(([, value]) => value > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  if (!entries.length) return;
  const panelW = 212;
  const x = Math.max(10, W - panelW - 12);
  const y = 94;
  const rowH = 18;
  const panelH = 44 + entries.length * rowH;
  const total = Math.max(1, state.damageStatsTotal || 0);
  ctx.save();
  ctx.fillStyle = "rgba(8,10,18,.74)";
  ctx.strokeStyle = "rgba(255,255,255,.18)";
  ctx.lineWidth = 1;
  ctx.fillRect(x, y, panelW, panelH);
  ctx.strokeRect(x, y, panelW, panelH);
  ctx.fillStyle = "#f8f1d6";
  ctx.font = "700 14px system-ui";
  ctx.fillText(t("settlementDamage"), x + 12, y + 22);
  ctx.fillStyle = "#ffd36b";
  ctx.font = "700 12px system-ui";
  ctx.textAlign = "right";
  ctx.fillText(formatDamageAmount(state.damageStatsTotal || 0), x + panelW - 12, y + 22);
  ctx.textAlign = "left";
  ctx.font = "11px system-ui";
  entries.forEach(([name, value], i) => {
    const yy = y + 40 + i * rowH;
    const ratio = Math.min(1, value / total);
    ctx.fillStyle = "rgba(255,211,107,.18)";
    ctx.fillRect(x + 12, yy + 2, panelW - 24, 9);
    ctx.fillStyle = "rgba(255,211,107,.72)";
    ctx.fillRect(x + 12, yy + 2, (panelW - 24) * ratio, 9);
    ctx.fillStyle = "#f3ead2";
    ctx.fillText(String(name).slice(0, 14), x + 14, yy + 10);
    ctx.textAlign = "right";
    ctx.fillText(formatDamageAmount(value), x + panelW - 14, yy + 10);
    ctx.textAlign = "left";
  });
  ctx.restore();
}

function draw() {
  const camX = state.player.x - W / 2;
  const camY = state.player.y - H / 2;
  const visible = (entity, padding = 100) => {
    const point = entity?.points?.[0];
    const x = entity?.x ?? point?.x;
    const y = entity?.y ?? point?.y;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return true;
    const radius = Math.min(420, entity.r || 0);
    return x > camX - padding - radius && x < camX + W + padding + radius
      && y > camY - padding - radius && y < camY + H + padding + radius;
  };
  drawTerrainTiles(camX, camY);
  drawWorldInkOverlay(camX, camY);
  ctx.save();
  ctx.translate(-camX, -camY);
  drawWorldBossSites();
  drawBlackMarket();
  drawRespecNpc();
  drawSacrificeAltar();
  drawSkillWarnings();
  for (const g of state.gems) if (visible(g, 40)) drawGem(g);
  for (const c of state.chests) if (visible(c, 50)) drawChest(c);
  for (const h of state.heals) if (visible(h, 50)) drawHeal(h);
  const perfLevel = state.perfLevel || 0;
  for (let i = 0; i < state.zones.length; i++) {
    const z = state.zones[i];
    if (perfLevel >= 2 && z.type === "visual" && i % 2) continue;
    if (visible(z, 120)) drawZone(z);
  }
  for (let i = 0; i < state.effects.length; i++) {
    const e = state.effects[i];
    if (e.type === "particle" && perfLevel > 0 && i % (perfLevel + 1)) continue;
    if (visible(e, 80)) drawEffect(e);
  }
  for (const pr of state.projectiles) if (visible(pr, 80)) drawProjectile(pr);
  for (const s of state.enemyShots) if (visible(s, 80)) drawEnemyShot(s);
  for (const f of state.followers) if (visible(f, 100)) drawFollower(f);
  for (const f of state.followers) if (visible(f, 180)) drawFollowerSpiritOrbit(f);
  for (const m of state.monsters) if (visible(m, 120)) drawMonster(m);
  drawSpiritOrbit();
  drawPlayer();
  ctx.restore();
  drawTopHud();
  drawDamageStatsPanel();
  for (const t of state.texts) {
    const onScreen = t.x > camX - 120 && t.x < camX + W + 120 && t.y > camY - 120 && t.y < camY + H + 120;
    if (!onScreen) continue;
    ctx.globalAlpha = Math.max(0, t.life);
    ctx.fillStyle = t.color;
    ctx.font = "18px Microsoft YaHei";
    ctx.fillText(t.text, t.x - camX, t.y - camY);
    ctx.globalAlpha = 1;
  }
  drawPauseOverlay();
}

function drawPauseOverlay() {
  if (!state?.paused || !state.running) return;
  if (guidePanel && !guidePanel.classList.contains("hidden")) return;
  if (levelPanel && !levelPanel.classList.contains("hidden")) return;
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,.42)";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#fff7cc";
  ctx.font = "700 32px Microsoft YaHei";
  ctx.textAlign = "center";
  ctx.fillText(t("paused"), W / 2, H / 2 - 18);
  ctx.fillStyle = "#dce7e1";
  ctx.font = "15px Microsoft YaHei";
  ctx.fillText(t("resumeHint"), W / 2, H / 2 + 18);
  ctx.restore();
}

function drawWorldInkOverlay(camX, camY) {
  ctx.save();
  ctx.globalAlpha = 0.025;
  ctx.strokeStyle = "rgba(0,0,0,.9)";
  ctx.lineWidth = 1;
  const step = 160;
  const startX = Math.floor(camX / step) * step;
  const startY = Math.floor(camY / step) * step;
  for (let y = startY; y < camY + H + step; y += step) {
    for (let x = startX; x < camX + W + step; x += step) {
      const seed = Math.abs(hash2(Math.floor(x / step), Math.floor(y / step)));
      if (seed % 5 !== 0) continue;
      const sx = x - camX + hashUnit(seed, 1) * 60;
      const sy = y - camY + hashUnit(seed, 2) * 60;
      ctx.beginPath();
      ctx.moveTo(sx - 18, sy);
      ctx.lineTo(sx + 9, sy + 6);
      ctx.lineTo(sx + 24, sy + 1);
      ctx.stroke();
    }
  }
  if (typeof ctx.createRadialGradient === "function") {
    const vignette = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.2, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(1, "rgba(0,0,0,.42)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}

function drawWorldBossSites() {
  for (const site of Object.values(state.worldBosses || {})) {
    if (site.defeated) {
      ctx.save();
      ctx.globalAlpha = 0.25;
      drawCircle(site.x, site.y, site.r * 0.5, "rgba(85,70,88,.45)");
      ctx.restore();
      continue;
    }
    const pulse = 1 + Math.sin(state.time * 2.2) * 0.08;
    const summoning = !!site.summoningUntil && !site.spawned;
    ctx.save();
    ctx.globalAlpha = site.spawned ? 0.38 : summoning ? 0.9 : 0.72;
    ctx.strokeStyle = site.spawned ? "rgba(255,108,70,.72)" : summoning ? "rgba(255,118,42,.95)" : "rgba(218,106,255,.9)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(site.x, site.y, site.r * 0.55 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha *= 0.5;
    drawCircle(site.x, site.y, site.r * 0.34, site.spawned ? "rgba(255,92,54,.35)" : summoning ? "rgba(255,92,32,.42)" : "rgba(160,70,220,.34)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#f7e7ff";
    ctx.font = "14px Microsoft YaHei";
    const countdown = summoning ? Math.max(0, Math.ceil(site.summoningUntil - state.time)) : 0;
    ctx.fillText(site.spawned ? `${localizeCreatureName(site.boss)} ${localizeText("已苏醒")}` : summoning ? `${localizeCreatureName("Typhon")} ${localizeText("降临倒计时")} ${t("secondsShort", { seconds: countdown })}` : localizeText(site.name), site.x - 62, site.y - site.r * 0.64);
    ctx.restore();
  }
}

function drawBlackMarket() {
  const market = state.blackMarket;
  if (!market || !isBlackMarketActive()) return;
  const img = npcImages.blackMarket;
  const pulse = 1 + Math.sin(state.time * 3) * 0.04;
  ctx.save();
  ctx.globalAlpha = 0.72;
  drawCircle(market.x, market.y + 28, 42 * pulse, "rgba(32,20,40,.55)");
  ctx.globalAlpha = 1;
  if (img?.complete && img.naturalWidth && typeof ctx.drawImage === "function") {
    const h = 104;
    const w = h * (img.naturalWidth / img.naturalHeight);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, market.x - w * 0.5, market.y - h * 0.78, w, h);
    ctx.imageSmoothingEnabled = true;
  } else {
    drawCircle(market.x, market.y, 32, "rgba(76,45,92,.95)");
    drawCircle(market.x, market.y - 10, 18, "rgba(242,194,139,.95)");
  }
  const near = Math.hypot(state.player.x - market.x, state.player.y - market.y) < market.r + 24;
  ctx.fillStyle = near ? "#ffe28a" : "#e7d2ff";
  ctx.font = near ? "18px Microsoft YaHei" : "14px Microsoft YaHei";
  ctx.textAlign = "center";
  ctx.fillText(t("blackMarket"), market.x, market.y - 72);
  if (near) {
    ctx.fillStyle = "#fff5c9";
    ctx.font = "13px Microsoft YaHei";
    ctx.fillText(`${localizeText("靠近并按 E 购买随从和装备")}`, market.x, market.y - 52);
  }
  ctx.textAlign = "start";
  ctx.restore();
}

function drawRespecNpc() {
  if (!isBlackMarketActive() || !state.respecNpc) return;
  const npc = state.respecNpc;
  const image = classBattleSprites[classBattleSpriteById.elementMage];
  ctx.save();
  const pulse = 1 + Math.sin(state.time * 2.5) * 0.08;
  ctx.strokeStyle = "#9fdcff";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(npc.x, npc.y + 22, 42 * pulse, 18 * pulse, 0, 0, Math.PI * 2); ctx.stroke();
  if (image?.complete && image.naturalWidth) {
    const height = 90;
    const width = height * image.naturalWidth / image.naturalHeight;
    ctx.drawImage(image, npc.x - width / 2, npc.y - 68, width, height);
  }
  ctx.fillStyle = "#c2eeff";
  ctx.textAlign = "center";
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = -Math.PI / 2 + i * Math.PI / 4;
    const radius = i % 2 ? 4 : 11;
    const x = npc.x + Math.cos(angle) * radius;
    const y = npc.y - 90 + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.stroke();
  ctx.font = "14px Microsoft YaHei";
  ctx.fillText(uiText("洗点师", "Retrainer"), npc.x, npc.y - 106);
  if (dist(state.player, npc) < npc.r + 24) {
    ctx.font = "12px Microsoft YaHei";
    ctx.fillText(uiText("靠近或按 E 重建技能", "Approach / E to rebuild"), npc.x, npc.y - 58);
  }
  ctx.restore();
}

function drawTerrainTiles(camX, camY) {
  drawWrappedWorldMap(camX, camY);
}

function drawSacrificeAltar() {
  const altar = state.sacrificeAltar;
  if (!altar) return;
  const image = npcImages.altar;
  const pulse = 1 + Math.sin(state.time * 2.4) * 0.035;
  ctx.save();
  const glow = ctx.createRadialGradient(altar.x, altar.y, 18, altar.x, altar.y, 112 * pulse);
  glow.addColorStop(0, "rgba(255,112,36,.38)");
  glow.addColorStop(0.68, "rgba(105,30,18,.18)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(altar.x, altar.y, 118 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(altar.x, altar.y, 96, 0, Math.PI * 2);
  ctx.clip();
  if (image?.complete && image.naturalWidth) {
    const size = 194;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(image, altar.x - size * 0.5, altar.y - size * 0.53, size, size);
  }
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = altar.wasNear ? "rgba(255,194,92,.95)" : "rgba(255,105,42,.62)";
  ctx.lineWidth = altar.wasNear ? 4 : 2;
  ctx.beginPath();
  ctx.arc(altar.x, altar.y, 98 * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = altar.wasNear ? "#ffe1a0" : "#ffc078";
  ctx.font = altar.wasNear ? "18px Microsoft YaHei" : "14px Microsoft YaHei";
  ctx.textAlign = "center";
  ctx.fillText(localizeText("献祭祭坛"), altar.x, altar.y - 112);
  if (altar.wasNear) {
    ctx.font = "13px Microsoft YaHei";
    ctx.fillText(localizeText("按 E 献祭一名随从"), altar.x, altar.y - 92);
  }
  ctx.restore();
}

function rgbString(color, alpha = 1) {
  const r = Math.round(clamp(color[0], 0, 255));
  const g = Math.round(clamp(color[1], 0, 255));
  const b = Math.round(clamp(color[2], 0, 255));
  return alpha >= 1 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${alpha})`;
}

function terrainMapColor(x, y, blend) {
  const u = x / WORLD_MAP_SIZE;
  const v = y / WORLD_MAP_SIZE;
  const detail = (mapNoise(u, v, 58, 91) - 0.5) * 13;
  const large = (mapNoise(u, v, 11, 37) - 0.5) * 25;
  const grain = (mapNoise(u, v, 116, 205) - 0.5) * 8;
  const height = mapNoise(u, v, 5.5, 231) * 0.58 + mapNoise(u, v, 19, 233) * 0.28 + mapNoise(u, v, 43, 235) * 0.14;
  const ridge = Math.sin((x * 0.008 + y * 0.006) + mapNoise(u, v, 16, 12) * 5.2) * 7;
  const edgeBlend = blend.second ? clamp(1 - (blend.dominant.weight - blend.second.weight) * 2.1, 0, 1) : 0;
  const ink = [38, 35, 31];
  const muted = [
    blend.color[0] * 0.76 + ink[0] * 0.24,
    blend.color[1] * 0.78 + ink[1] * 0.22,
    blend.color[2] * 0.8 + ink[2] * 0.2
  ];
  const relief = (height - 0.48) * 24 + ridge * 0.72 + large * 0.62 + detail * 0.7 + grain * 0.45;
  const color = [
    muted[0] + relief * 0.95 + edgeBlend * 7,
    muted[1] + relief * 0.82 + edgeBlend * 5,
    muted[2] + relief * 0.58 + edgeBlend * 3
  ];
  if (blend.dominant.id === "hell") {
    const crack = mapNoise(u, v, 74, 301);
    if (crack > 0.8) {
      color[0] += 44;
      color[1] += 10;
      color[2] -= 14;
    }
  }
  if (blend.dominant.id === "snowfield") {
    color[0] += 18;
    color[1] += 22;
    color[2] += 27;
    color[1] -= edgeBlend * 8;
  }
  if (blend.dominant.id === "pond") {
    const water = mapNoise(u, v, 28, 144);
    if (water > 0.55) {
      color[0] -= 12;
      color[1] += 5;
      color[2] += 14;
    }
  }
  if (blend.dominant.id === "desert") {
    color[0] += 7;
    color[1] += 3;
    color[2] -= 7;
  }
  if (blend.dominant.id === "graveyard") {
    color[0] -= 7;
    color[1] -= 6;
    color[2] -= 3;
  }
  return color;
}

function drawWorldMapRelief(g) {
  g.save();
  g.lineCap = "round";
  g.lineJoin = "round";
  for (let i = 0; i < 1250; i++) {
    const seed = hash2(i * 17 + 23, i * 31 - 11);
    const x = hashUnit(seed, 41) * WORLD_MAP_SIZE;
    const y = hashUnit(seed, 43) * WORLD_MAP_SIZE;
    const blend = biomeBlendAt(x, y);
    const noise = mapNoise(x / WORLD_MAP_SIZE, y / WORLD_MAP_SIZE, 18, 511);
    const len = 18 + hashUnit(seed, 44) * 46;
    const angle = (mapNoise(x / WORLD_MAP_SIZE, y / WORLD_MAP_SIZE, 9, 513) - 0.5) * Math.PI * 1.4 + 0.65;
    const alpha = blend.dominant.id === "snowfield" ? 0.08 : blend.dominant.id === "hell" ? 0.16 : 0.11;
    g.globalAlpha = alpha;
    g.strokeStyle = noise > 0.55 ? "rgba(244,231,183,.32)" : "rgba(28,22,18,.34)";
    g.lineWidth = 1 + hashUnit(seed, 45) * 2.3;
    g.beginPath();
    g.moveTo(x - Math.cos(angle) * len * 0.5, y - Math.sin(angle) * len * 0.5);
    g.quadraticCurveTo(
      x + Math.sin(angle) * len * 0.12,
      y - Math.cos(angle) * len * 0.12,
      x + Math.cos(angle) * len * 0.5,
      y + Math.sin(angle) * len * 0.5
    );
    g.stroke();
  }
  g.globalAlpha = 0.08;
  g.fillStyle = "rgba(10,7,4,.8)";
  for (let i = 0; i < 760; i++) {
    const seed = hash2(i * 29 + 7, i * 37 + 19);
    const x = hashUnit(seed, 61) * WORLD_MAP_SIZE;
    const y = hashUnit(seed, 63) * WORLD_MAP_SIZE;
    const rx = 2 + hashUnit(seed, 65) * 8;
    const ry = 1 + hashUnit(seed, 67) * 4;
    g.beginPath();
    g.ellipse(x, y, rx, ry, hashUnit(seed, 69) * Math.PI, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

function drawWorldMapGlaze(g) {
  g.save();
  g.fillStyle = "rgba(35,31,28,.1)";
  g.fillRect(0, 0, WORLD_MAP_SIZE, WORLD_MAP_SIZE);
  const sun = g.createLinearGradient(0, 0, WORLD_MAP_SIZE, WORLD_MAP_SIZE);
  sun.addColorStop(0, "rgba(255,236,183,.12)");
  sun.addColorStop(0.42, "rgba(255,236,183,0)");
  sun.addColorStop(1, "rgba(20,15,12,.14)");
  g.fillStyle = sun;
  g.fillRect(0, 0, WORLD_MAP_SIZE, WORLD_MAP_SIZE);
  g.restore();
}

function drawWorldMapTextureRegions(g) {
  const patch = document.createElement("canvas");
  patch.width = 640;
  patch.height = 640;
  const pg = patch.getContext("2d");
  for (const biome of biomeProfiles) {
    const img = terrainImages[biome.id];
    if (!img?.complete || !img.naturalWidth) continue;
    pg.clearRect(0, 0, patch.width, patch.height);
    pg.save();
    pg.filter = "saturate(.88) contrast(1.06) brightness(.9)";
    pg.drawImage(img, 0, 0, patch.width, patch.height);
    pg.filter = "none";
    pg.globalCompositeOperation = "destination-in";
    const mask = pg.createRadialGradient(patch.width * 0.5, patch.height * 0.5, patch.width * 0.12, patch.width * 0.5, patch.height * 0.5, patch.width * 0.5);
    mask.addColorStop(0, "rgba(255,255,255,.92)");
    mask.addColorStop(0.56, "rgba(255,255,255,.62)");
    mask.addColorStop(1, "rgba(255,255,255,0)");
    pg.fillStyle = mask;
    pg.fillRect(0, 0, patch.width, patch.height);
    pg.restore();
    const w = biome.sx * WORLD_MAP_SIZE * 2.25;
    const h = biome.sy * WORLD_MAP_SIZE * 2.25;
    const cx = biome.x * WORLD_MAP_SIZE;
    const cy = biome.y * WORLD_MAP_SIZE;
    g.save();
    g.globalAlpha = biome.id === "grassland" ? 0.7 : biome.id === "snowfield" ? 0.74 : 0.76;
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = "high";
    for (const ox of [-WORLD_MAP_SIZE, 0, WORLD_MAP_SIZE]) {
      for (const oy of [-WORLD_MAP_SIZE, 0, WORLD_MAP_SIZE]) {
        g.drawImage(patch, cx + ox - w * 0.5, cy + oy - h * 0.5, w, h);
      }
    }
    g.restore();
  }
}

function ensureWorldMapCanvas() {
  if (worldMapCanvas) return worldMapCanvas;
  const canvas = document.createElement("canvas");
  canvas.width = WORLD_MAP_SIZE;
  canvas.height = WORLD_MAP_SIZE;
  const g = canvas.getContext("2d");
  g.imageSmoothingEnabled = true;
  const base = document.createElement("canvas");
  base.width = Math.ceil(WORLD_MAP_SIZE / WORLD_MAP_SAMPLE);
  base.height = Math.ceil(WORLD_MAP_SIZE / WORLD_MAP_SAMPLE);
  const bg = base.getContext("2d");
  for (let py = 0; py < base.height; py++) {
    for (let px = 0; px < base.width; px++) {
      const x = px * WORLD_MAP_SAMPLE + WORLD_MAP_SAMPLE * 0.5;
      const y = py * WORLD_MAP_SAMPLE + WORLD_MAP_SAMPLE * 0.5;
      const blend = biomeBlendAt(x, y);
      bg.fillStyle = rgbString(terrainMapColor(x, y, blend));
      bg.fillRect(px, py, 1, 1);
    }
  }
  g.imageSmoothingQuality = "high";
  g.drawImage(base, 0, 0, WORLD_MAP_SIZE, WORLD_MAP_SIZE);
  drawWorldMapTextureRegions(g);
  drawWorldMapRelief(g);
  drawWorldMapDetails(g);
  drawWorldMapGlaze(g);
  drawWorldMapAtmosphere(g);
  worldMapCanvas = canvas;
  return canvas;
}

function drawWrappedWorldMap(camX, camY) {
  const map = ensureWorldMapCanvas();
  const size = WORLD_MAP_SIZE;
  const sx0 = positiveMod(camX, size);
  const sy0 = positiveMod(camY, size);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  let dy = 0;
  let sy = sy0;
  while (dy < H) {
    const sh = Math.min(size - sy, H - dy);
    let dx = 0;
    let sx = sx0;
    while (dx < W) {
      const sw = Math.min(size - sx, W - dx);
      ctx.drawImage(map, sx, sy, sw, sh, dx, dy, sw, sh);
      dx += sw;
      sx = 0;
    }
    dy += sh;
    sy = 0;
  }
  ctx.restore();
}

function drawWorldMapDetails(g) {
  const step = 76;
  for (let gy = 20; gy < WORLD_MAP_SIZE; gy += step) {
    for (let gx = 20; gx < WORLD_MAP_SIZE; gx += step) {
      const seed = hash2(Math.floor(gx / step), Math.floor(gy / step));
      const x = gx + (hashUnit(seed, 1) - 0.5) * 66;
      const y = gy + (hashUnit(seed, 2) - 0.5) * 66;
      const blend = biomeBlendAt(x, y);
      const id = blend.dominant.id;
      const r = hashUnit(seed, 3);
      const density = id === "grassland" ? 0.46 : id === "desert" ? 0.58 : id === "snowfield" ? 0.64 : id === "pond" ? 0.72 : 0.88;
      if (r > density) continue;
      if (id === "forest") drawMapTree(g, x, y, seed, hashUnit(seed, 4) > 0.45);
      else if (id === "snowfield") drawMapSnowPine(g, x, y, seed);
      else if (id === "desert") drawMapDesertDetail(g, x, y, seed);
      else if (id === "pond") drawMapSwampDetail(g, x, y, seed);
      else if (id === "graveyard") drawMapGraveDetail(g, x, y, seed);
      else if (id === "hell") drawMapHellDetail(g, x, y, seed);
      else drawMapGrassDetail(g, x, y, seed, blend);
    }
  }
}

function drawMapTree(g, x, y, seed, pine = false) {
  const s = 0.62 + hashUnit(seed, 5) * 0.58;
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.fillStyle = "rgba(47,31,18,.8)";
  g.fillRect(-4, 8, 8, 20);
  if (pine) {
    g.fillStyle = "rgba(23,55,39,.94)";
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.moveTo(0, -30 + i * 17);
      g.lineTo(-22 + i * 4, 14 + i * 4);
      g.lineTo(22 - i * 4, 14 + i * 4);
      g.closePath();
      g.fill();
    }
    g.fillStyle = "rgba(119,137,72,.24)";
    g.beginPath();
    g.moveTo(-8, -12);
    g.lineTo(-18, 9);
    g.lineTo(12, 5);
    g.closePath();
    g.fill();
  } else {
    g.fillStyle = "rgba(43,83,39,.93)";
    g.beginPath();
    g.ellipse(0, -7, 28, 24, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "rgba(141,150,75,.24)";
    g.beginPath();
    g.ellipse(-9, -14, 12, 8, -0.4, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

function drawMapSnowPine(g, x, y, seed) {
  drawMapTree(g, x, y, seed, true);
  g.save();
  g.globalAlpha = 0.58;
  g.fillStyle = "rgba(225,241,244,.9)";
  g.beginPath();
  g.ellipse(x - 5, y - 9, 18, 6, -0.35, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function drawMapGrassDetail(g, x, y, seed, blend) {
  if (blend.second?.id === "forest") {
    drawMapTree(g, x, y, seed, hashUnit(seed, 7) > 0.55);
    return;
  }
  drawMapRock(g, x, y, seed, "rgba(111,118,95,.9)");
  if (hashUnit(seed, 6) > 0.58) drawMapBush(g, x + 18, y - 12, seed);
}

function drawMapBush(g, x, y, seed) {
  g.save();
  g.fillStyle = "rgba(69,102,48,.72)";
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.55 + hashUnit(seed, i) * 0.4;
    g.beginPath();
    g.ellipse(x + Math.cos(a) * 8, y + Math.sin(a) * 5, 10, 7, a, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

function drawMapRock(g, x, y, seed, color = "rgba(118,112,96,.9)") {
  const s = 0.75 + hashUnit(seed, 9) * 0.75;
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.fillStyle = "rgba(42,35,30,.25)";
  g.beginPath();
  g.ellipse(3, 10, 18, 6, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(-14, 8);
  g.lineTo(-8, -9);
  g.lineTo(7, -14);
  g.lineTo(18, -1);
  g.lineTo(10, 13);
  g.closePath();
  g.fill();
  g.fillStyle = "rgba(224,209,163,.24)";
  g.beginPath();
  g.moveTo(-7, -7);
  g.lineTo(4, -11);
  g.lineTo(11, -4);
  g.lineTo(-2, -2);
  g.closePath();
  g.fill();
  g.restore();
}

function drawMapDesertDetail(g, x, y, seed) {
  if (hashUnit(seed, 10) > 0.55) {
    drawMapRock(g, x, y, seed, "rgba(151,111,61,.94)");
  } else {
    g.save();
    g.strokeStyle = "rgba(61,91,52,.8)";
    g.lineWidth = 5;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(x, y + 16);
    g.lineTo(x, y - 18);
    g.moveTo(x, y - 3);
    g.lineTo(x - 14, y - 10);
    g.moveTo(x, y + 3);
    g.lineTo(x + 14, y - 5);
    g.stroke();
    g.restore();
  }
}

function drawMapSwampDetail(g, x, y, seed) {
  g.save();
  g.fillStyle = "rgba(31,56,52,.32)";
  g.beginPath();
  g.ellipse(x, y, 30, 17, hashUnit(seed, 12) * Math.PI, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "rgba(115,121,65,.82)";
  g.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const px = x - 20 + i * 7 + hashUnit(seed, i) * 5;
    g.beginPath();
    g.moveTo(px, y + 14);
    g.quadraticCurveTo(px - 4, y - 2, px + 2, y - 20 - hashUnit(seed, i + 20) * 11);
    g.stroke();
  }
  g.restore();
}

function drawMapGraveDetail(g, x, y, seed) {
  g.save();
  if (hashUnit(seed, 13) > 0.48) {
    g.fillStyle = "rgba(99,99,88,.92)";
    g.strokeStyle = "rgba(33,32,29,.45)";
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(x - 10, y + 20);
    g.lineTo(x - 10, y - 6);
    g.quadraticCurveTo(x, y - 21, x + 10, y - 6);
    g.lineTo(x + 10, y + 20);
    g.closePath();
    g.fill();
    g.stroke();
  } else {
    g.strokeStyle = "rgba(47,35,28,.82)";
    g.lineWidth = 5;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(x, y + 18);
    g.lineTo(x, y - 22);
    g.moveTo(x, y - 5);
    g.lineTo(x - 17, y - 15);
    g.moveTo(x, y - 10);
    g.lineTo(x + 15, y - 23);
    g.stroke();
  }
  g.restore();
}

function drawMapHellDetail(g, x, y, seed) {
  g.save();
  g.strokeStyle = "rgba(211,65,28,.62)";
  g.lineWidth = 3;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(x - 30, y + 5);
  for (let i = 0; i < 5; i++) {
    g.lineTo(x - 18 + i * 13, y + (hashUnit(seed, i + 30) - 0.5) * 34);
  }
  g.stroke();
  g.strokeStyle = "rgba(255,170,65,.42)";
  g.lineWidth = 1.5;
  g.stroke();
  drawMapRock(g, x + 18, y - 10, seed, "rgba(45,39,38,.96)");
  g.restore();
}

function drawWorldMapAtmosphere(g) {
  const grad = g.createRadialGradient(WORLD_MAP_SIZE * 0.5, WORLD_MAP_SIZE * 0.48, WORLD_MAP_SIZE * 0.1, WORLD_MAP_SIZE * 0.5, WORLD_MAP_SIZE * 0.5, WORLD_MAP_SIZE * 0.78);
  grad.addColorStop(0, "rgba(255,242,198,.08)");
  grad.addColorStop(0.6, "rgba(22,17,14,0)");
  grad.addColorStop(1, "rgba(14,10,8,.28)");
  g.fillStyle = grad;
  g.fillRect(0, 0, WORLD_MAP_SIZE, WORLD_MAP_SIZE);
}

function drawWorldStructures(camX, camY) {
  const spacing = 1080;
  const margin = 460;
  const startCol = Math.floor((camX - margin) / spacing) - 1;
  const endCol = Math.floor((camX + W + margin) / spacing) + 1;
  const startRow = Math.floor((camY - margin) / spacing) - 1;
  const endRow = Math.floor((camY + H + margin) / spacing) + 1;
  for (let row = startRow; row <= endRow; row++) {
    const anchorY = row * spacing + Math.sin(row * 1.71) * 210;
    for (let col = startCol; col <= endCol; col++) {
      const seed = Math.abs(hash2(col + 911, row - 353));
      if (hashUnit(seed, 901) < 0.38) continue;
      const anchorX = col * spacing + Math.cos(col * 1.37) * 220;
      const crossX = anchorX + Math.sin(anchorY * 0.0015 + col * 1.9) * 90 + Math.cos(anchorY * 0.0038 + col) * 26;
      const crossY = anchorY + Math.sin(crossX * 0.0017 + row * 2.1) * 95 + Math.sin(crossX * 0.0041 + row) * 28;
      const angle = hashUnit(seed, 902) * Math.PI * 2;
      const dist = 94 + hashUnit(seed, 903) * 170;
      const wx = crossX + Math.cos(angle) * dist;
      const wy = crossY + Math.sin(angle) * dist;
      const sx = wx - camX;
      const sy = wy - camY;
      if (sx < -120 || sx > W + 120 || sy < -120 || sy > H + 120) continue;
      drawStructureCluster(terrainAt(wx, wy), sx, sy, seed);
    }
  }
}

function drawStructureCluster(terrain, sx, sy, seed) {
  const scale = 0.78 + hashUnit(seed, 904) * 0.46;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.scale(scale, scale);
  drawStructureShadow(58, 22);
  if (terrain.id === "graveyard") {
    drawTombstone(-24, 0, 18, 30, "#8d8a7f");
    drawTombstone(6, -6, 22, 38, "#a7a092");
    drawTombCross(31, -2, 32);
  } else if (terrain.id === "hell") {
    drawBasaltSpire(-25, 10, 28, 58);
    drawBasaltSpire(5, 4, 34, 72);
    drawLavaCrack(-36, 24, 66);
  } else if (terrain.id === "desert") {
    drawRuinArch(-24, 10, "#b58a54");
    drawCactus(30, 10, 34);
    drawPebbles(seed, "#8a623c");
  } else if (terrain.id === "pond") {
    drawSwampRuin(-30, 12);
    drawReeds(22, 12, 34);
    drawReeds(42, 8, 24);
  } else if (terrain.id === "snowfield") {
    drawSnowLog(-22, 14);
    drawRuinArch(22, 8, "#aeb8bd");
  } else if (terrain.id === "forest") {
    drawForestStump(-24, 15);
    drawLog(14, 13, 48, "#5c3b23");
    drawShrub(38, 2, "#5f8c32");
  } else {
    drawRuinArch(-18, 10, "#8d8b73");
    drawShrub(24, 10, "#6f9634");
    drawPebbles(seed, "#777b69");
  }
  ctx.restore();
}

function drawStructureShadow(w, h) {
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,.24)";
  ctx.beginPath();
  ctx.ellipse(0, 20, w, h, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTombstone(x, y, w, h, color) {
  ctx.save();
  ctx.fillStyle = "rgba(30,28,26,.35)";
  ctx.fillRect(x - w * 0.5 + 3, y - h + 5, w, h);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - w * 0.5, y);
  ctx.lineTo(x - w * 0.5, y - h * 0.72);
  ctx.quadraticCurveTo(x, y - h - 8, x + w * 0.5, y - h * 0.72);
  ctx.lineTo(x + w * 0.5, y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(42,38,35,.45)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawTombCross(x, y, h) {
  ctx.save();
  ctx.strokeStyle = "#958f82";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x, y + 2);
  ctx.moveTo(x - 11, y - h + 12);
  ctx.lineTo(x + 11, y - h + 12);
  ctx.stroke();
  ctx.restore();
}

function drawBasaltSpire(x, y, w, h) {
  ctx.save();
  ctx.fillStyle = "#262421";
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x - w * 0.45, y);
  ctx.lineTo(x + w * 0.45, y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,78,28,.45)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 4, y - h * 0.72);
  ctx.lineTo(x + 5, y - h * 0.38);
  ctx.lineTo(x - 2, y - h * 0.14);
  ctx.stroke();
  ctx.restore();
}

function drawLavaCrack(x, y, len) {
  ctx.save();
  ctx.strokeStyle = "rgba(255,82,24,.78)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + len * 0.35, y - 6);
  ctx.lineTo(x + len * 0.62, y + 2);
  ctx.lineTo(x + len, y - 4);
  ctx.stroke();
  ctx.restore();
}

function drawRuinArch(x, y, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = "rgba(52,45,35,.46)";
  ctx.lineWidth = 3;
  ctx.fillRect(x - 24, y - 32, 12, 34);
  ctx.fillRect(x + 12, y - 32, 12, 34);
  ctx.beginPath();
  ctx.arc(x, y - 30, 24, Math.PI, 0);
  ctx.lineTo(x + 12, y - 30);
  ctx.arc(x, y - 30, 12, 0, Math.PI, true);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCactus(x, y, h) {
  ctx.save();
  ctx.strokeStyle = "#4d7a38";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - h);
  ctx.moveTo(x, y - h * 0.48);
  ctx.lineTo(x + 14, y - h * 0.62);
  ctx.moveTo(x, y - h * 0.62);
  ctx.lineTo(x - 13, y - h * 0.76);
  ctx.stroke();
  ctx.restore();
}

function drawSwampRuin(x, y) {
  ctx.save();
  ctx.fillStyle = "#5d665a";
  ctx.fillRect(x, y - 23, 12, 26);
  ctx.fillRect(x + 16, y - 34, 12, 37);
  ctx.fillRect(x + 32, y - 18, 12, 21);
  ctx.fillStyle = "rgba(58,82,58,.55)";
  ctx.fillRect(x - 5, y - 1, 56, 8);
  ctx.restore();
}

function drawReeds(x, y, h) {
  ctx.save();
  ctx.strokeStyle = "#6e7442";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 5, y);
    ctx.quadraticCurveTo(x + i * 5 + 4, y - h * 0.55, x + i * 5 + 1, y - h);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSnowLog(x, y) {
  ctx.save();
  drawLog(x, y, 54, "#736252");
  ctx.fillStyle = "rgba(232,244,255,.78)";
  ctx.fillRect(x - 25, y - 10, 34, 5);
  ctx.restore();
}

function drawForestStump(x, y) {
  ctx.save();
  ctx.fillStyle = "#6b4323";
  ctx.beginPath();
  ctx.ellipse(x, y - 6, 16, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#8f6338";
  ctx.fillRect(x - 13, y - 20, 26, 18);
  ctx.fillStyle = "#b5854d";
  ctx.beginPath();
  ctx.ellipse(x, y - 20, 15, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawLog(x, y, len, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.18);
  ctx.fillStyle = color;
  ctx.fillRect(-len * 0.5, -8, len, 16);
  ctx.strokeStyle = "rgba(46,30,18,.5)";
  ctx.lineWidth = 3;
  ctx.strokeRect(-len * 0.5, -8, len, 16);
  ctx.restore();
}

function drawShrub(x, y, color) {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    const a = i * 1.27;
    ctx.beginPath();
    ctx.ellipse(x + Math.cos(a) * 10, y + Math.sin(a) * 7, 13, 9, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawPebbles(seed, color) {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < 7; i++) {
    const x = -34 + hashUnit(seed, 930 + i) * 68;
    const y = 5 + hashUnit(seed, 950 + i) * 28;
    ctx.beginPath();
    ctx.ellipse(x, y, 3 + hashUnit(seed, 970 + i) * 5, 2 + hashUnit(seed, 990 + i) * 4, hashUnit(seed, 1010 + i), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawTerrainPatch(terrain, sx, sy, tx, ty, size) {
  const seed = Math.abs(hash2(tx, ty));
  const light = hashUnit(seed, 11) * 0.18 - 0.12;
  const textured = drawTerrainTexture(terrain, sx, sy, tx, ty, size, light);
  if (!textured && typeof ctx.createLinearGradient === "function") {
    const grad = ctx.createLinearGradient(sx, sy, sx + size, sy + size);
    grad.addColorStop(0, shadeColor(terrain.tint, 0.08 + light));
    grad.addColorStop(0.58, terrain.tint);
    grad.addColorStop(1, shadeColor(terrain.tint, -0.24 + light * 0.5));
    ctx.fillStyle = grad;
  } else if (!textured) {
    ctx.fillStyle = shadeColor(terrain.tint, light);
  }
  if (!textured) {
    ctx.fillRect(sx, sy, size + 1, size + 1);
    drawTerrainInkWash(terrain, sx, sy, tx, ty, size);
    drawTerrainNoise(terrain, sx, sy, tx, ty, size);
    drawTerrainPattern(terrain, sx, sy, tx, ty, size);
  } else {
    drawTerrainTextureShade(terrain, sx, sy, size, light);
  }
  drawTerrainEdgeBlend(terrain, sx, sy, tx, ty, size);
}

function drawTerrainTexture(terrain, sx, sy, tx, ty, size, light) {
  if (typeof ctx.drawImage !== "function") return false;
  const img = terrainImages[terrain.id];
  if (!img?.complete || !img.naturalWidth) return false;
  const worldX = tx * size;
  const worldY = ty * size;
  const texScale = terrain.id === "forest" || terrain.id === "snowfield" ? 0.86 : 0.78;
  const srcSize = Math.max(1, size * texScale);
  const ox = Math.floor(hashUnit(Math.abs(hash2(tx >> 3, ty >> 3)), 301) * img.naturalWidth);
  const oy = Math.floor(hashUnit(Math.abs(hash2(tx >> 3, ty >> 3)), 302) * img.naturalHeight);
  const srcX = positiveMod(worldX * texScale + ox, img.naturalWidth);
  const srcY = positiveMod(worldY * texScale + oy, img.naturalHeight);
  const smoothing = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = true;
  drawWrappedImage(img, srcX, srcY, srcSize, srcSize, sx, sy, size + 1, size + 1);
  ctx.imageSmoothingEnabled = smoothing;
  return true;
}

function drawWrappedImage(img, srcX, srcY, srcW, srcH, dx, dy, dw, dh) {
  let remainingH = srcH;
  let y = srcY;
  let destY = dy;
  while (remainingH > 0.01) {
    const h = Math.min(remainingH, img.naturalHeight - y);
    let remainingW = srcW;
    let x = srcX;
    let destX = dx;
    while (remainingW > 0.01) {
      const w = Math.min(remainingW, img.naturalWidth - x);
      ctx.drawImage(img, x, y, w, h, destX, destY, dw * (w / srcW), dh * (h / srcH));
      destX += dw * (w / srcW);
      remainingW -= w;
      x = 0;
    }
    destY += dh * (h / srcH);
    remainingH -= h;
    y = 0;
  }
}

function drawTerrainTextureShade(terrain, sx, sy, size, light) {
  ctx.save();
  ctx.globalAlpha = terrain.id === "hell" ? 0.22 : terrain.id === "snowfield" ? 0.1 : terrain.id === "pond" ? 0.18 : 0.13;
  ctx.fillStyle = light >= 0 ? "rgba(255,255,255,.45)" : "rgba(0,0,0,.6)";
  ctx.fillRect(sx, sy, size + 1, size + 1);
  if (terrain.id === "pond") {
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = "rgba(15,45,42,.75)";
    ctx.fillRect(sx, sy, size + 1, size + 1);
  } else if (terrain.id === "hell") {
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = "rgba(80,16,8,.8)";
    ctx.fillRect(sx, sy, size + 1, size + 1);
  }
  ctx.restore();
}

function positiveMod(value, mod) {
  return ((value % mod) + mod) % mod;
}

function drawTerrainInkWash(terrain, sx, sy, tx, ty, size) {
  const seed = Math.abs(hash2(tx, ty));
  ctx.save();
  ctx.globalAlpha = terrain.id === "snowfield" ? 0.09 : 0.16;
  ctx.strokeStyle = terrain.id === "pond" ? "rgba(5,12,18,.38)" : "rgba(18,14,10,.5)";
  ctx.lineWidth = 1;
  const lines = terrain.id === "pond" ? 1 : 2;
  for (let i = 0; i < lines; i++) {
    const y = sy + hashUnit(seed, 100 + i) * size;
    const x = sx + hashUnit(seed, 120 + i) * size * 0.4;
    ctx.beginPath();
    ctx.moveTo(x - 8, y);
    ctx.lineTo(x + size * 0.35, y + hashUnit(seed, 130 + i) * 8 - 4);
    ctx.lineTo(x + size * 0.75, y + hashUnit(seed, 140 + i) * 10 - 5);
    ctx.stroke();
  }
  if ((seed % 5) === 0) {
    ctx.globalAlpha = terrain.id === "hell" ? 0.24 : 0.14;
    ctx.fillStyle = "rgba(0,0,0,.55)";
    const px = sx + hashUnit(seed, 151) * size;
    const py = sy + hashUnit(seed, 152) * size;
    ctx.beginPath();
    ctx.arc(px, py, 3 + hashUnit(seed, 153) * 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawTerrainNoise(terrain, sx, sy, tx, ty, size) {
  const seed = Math.abs(hash2(tx, ty));
  const specks = terrain.id === "pond" ? 3 : terrain.id === "snowfield" ? 5 : 6;
  ctx.save();
  ctx.globalAlpha = terrain.id === "hell" ? 0.24 : terrain.id === "pond" ? 0.11 : 0.2;
  for (let i = 0; i < specks; i++) {
    const px = sx + hashUnit(seed, i * 2 + 21) * size;
    const py = sy + hashUnit(seed, i * 2 + 22) * size;
    const r = 0.7 + hashUnit(seed, i + 40) * 2.2;
    ctx.fillStyle = hashUnit(seed, i + 60) > 0.55 ? "rgba(255,244,203,.42)" : "rgba(8,7,5,.55)";
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawTerrainEdgeBlend(terrain, sx, sy, tx, ty, size) {
  const band = Math.max(22, size * 0.24);
  const samples = [
    [0, -1, sx, sy, size, band],
    [0, 1, sx, sy + size - band, size, band],
    [-1, 0, sx, sy, band, size],
    [1, 0, sx + size - band, sy, band, size]
  ];
  ctx.save();
  for (const [ox, oy, x, y, w, h] of samples) {
    const neighbor = terrainAt((tx + ox + 0.5) * size, (ty + oy + 0.5) * size);
    if (neighbor.id !== terrain.id) {
      const edgeTint = shadeColor(neighbor.tint, -0.04);
      if (typeof ctx.createLinearGradient === "function") {
        const grad = w > h
          ? ctx.createLinearGradient(x, y, x, y + h)
          : ctx.createLinearGradient(x, y, x + w, y);
        if (oy < 0 || ox < 0) {
          grad.addColorStop(0, edgeTint);
          grad.addColorStop(1, "rgba(0,0,0,0)");
        } else {
          grad.addColorStop(0, "rgba(0,0,0,0)");
          grad.addColorStop(1, edgeTint);
        }
        ctx.fillStyle = grad;
      } else {
        ctx.fillStyle = edgeTint;
      }
      ctx.globalAlpha = 0.22;
      ctx.fillRect(x, y, w, h);
      drawTerrainBoundaryBrush(terrain, neighbor, sx, sy, tx, ty, size, ox, oy);
    }
  }
  ctx.restore();
}

function drawTerrainBoundaryBrush(terrain, neighbor, sx, sy, tx, ty, size, ox, oy) {
  const seed = Math.abs(hash2(tx + ox * 17, ty + oy * 23));
  const horizontal = oy !== 0;
  const count = 7;
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  for (let i = 0; i < count; i++) {
    const t = (i + hashUnit(seed, i + 41) * 0.75) / count;
    const jitter = (hashUnit(seed, i + 61) - 0.5) * size * 0.28;
    const px = horizontal ? sx + t * size : sx + (ox > 0 ? size : 0) + jitter;
    const py = horizontal ? sy + (oy > 0 ? size : 0) + jitter : sy + t * size;
    const r = size * (0.12 + hashUnit(seed, i + 81) * 0.12);
    ctx.globalAlpha = 0.08 + hashUnit(seed, i + 101) * 0.08;
    ctx.fillStyle = shadeColor(neighbor.tint, hashUnit(seed, i + 121) * 0.12 - 0.08);
    ctx.beginPath();
    drawEllipsePath(px, py, horizontal ? r * 1.35 : r * 0.66, horizontal ? r * 0.66 : r * 1.35, hashUnit(seed, i + 141) * Math.PI);
    ctx.fill();
    ctx.globalAlpha = 0.06;
    ctx.fillStyle = shadeColor(terrain.tint, hashUnit(seed, i + 151) * 0.12 - 0.06);
    ctx.beginPath();
    drawEllipsePath(px - ox * r * 0.35, py - oy * r * 0.35, horizontal ? r * 1.1 : r * 0.58, horizontal ? r * 0.58 : r * 1.1, hashUnit(seed, i + 161) * Math.PI);
    ctx.fill();
  }
  ctx.restore();
}

function drawEllipsePath(x, y, rx, ry, rotation = 0) {
  if (typeof ctx.ellipse === "function") {
    ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  } else {
    ctx.arc(x, y, (rx + ry) * 0.5, 0, Math.PI * 2);
  }
}

function drawTerrainPattern(terrain, sx, sy, tx, ty, size = TILE) {
  ctx.save();
  const seed = Math.abs((tx * 928371 + ty * 689287) % 97);
  const motifCount = terrain.id === "forest" || terrain.id === "grassland" ? 3 : 2;
  for (let i = 0; i < motifCount; i++) {
    const px = sx + ((seed * 37 + i * 83) % size);
    const py = sy + ((seed * 53 + i * 61) % size);
    if (terrain.id === "forest" || terrain.id === "grassland") {
      ctx.globalAlpha = terrain.id === "forest" ? 0.42 : 0.34;
      ctx.strokeStyle = terrain.id === "forest" ? "rgba(12,20,10,.72)" : "rgba(31,34,15,.62)";
      ctx.lineWidth = 1.7;
      for (let j = 0; j < 3; j++) {
        const ox = (j - 1) * 6;
        ctx.beginPath();
        ctx.moveTo(px + ox, py + 10);
        ctx.lineTo(px + ox - 2, py + 1);
        ctx.lineTo(px + ox + 4, py - 8);
        ctx.stroke();
      }
      ctx.globalAlpha = terrain.id === "forest" ? 0.32 : 0.24;
      ctx.fillStyle = terrain.id === "forest" ? "rgba(87,112,49,.7)" : "rgba(142,132,66,.58)";
      ctx.beginPath();
      ctx.moveTo(px - 10, py + 7);
      ctx.lineTo(px + 2, py - 8);
      ctx.lineTo(px + 13, py + 5);
      ctx.lineTo(px + 3, py + 2);
      ctx.closePath();
      ctx.fill();
    } else if (terrain.id === "pond") {
      ctx.globalAlpha = 0.38;
      ctx.strokeStyle = "rgba(9,18,26,.74)";
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.ellipse(px, py, 18, 5, hashUnit(seed, i + 90) * Math.PI, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.24;
      ctx.strokeStyle = "rgba(120,210,218,.65)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px - 14, py - 2);
      ctx.lineTo(px - 2, py + 2);
      ctx.lineTo(px + 15, py - 1);
      ctx.stroke();
      ctx.fillStyle = "rgba(180,235,224,.55)";
      ctx.fillRect(px - 9, py - 1, 18, 2);
    } else if (terrain.id === "graveyard") {
      ctx.globalAlpha = 0.36;
      ctx.fillStyle = "rgba(9,9,11,.72)";
      ctx.fillRect(px - 6, py - 10, 12, 20);
      ctx.fillRect(px - 12, py - 3, 24, 4);
      ctx.strokeStyle = "rgba(170,160,135,.2)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(px - 14, py + 12);
      ctx.lineTo(px + 15, py + 8);
      ctx.stroke();
      ctx.strokeStyle = "rgba(0,0,0,.5)";
      ctx.beginPath();
      ctx.moveTo(px - 13, py - 12);
      ctx.lineTo(px - 7, py - 17);
      ctx.lineTo(px - 2, py - 11);
      ctx.stroke();
    } else if (terrain.id === "desert") {
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = "rgba(42,29,15,.58)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(px - 22, py + 2);
      ctx.lineTo(px - 8, py - 6);
      ctx.lineTo(px + 5, py + 3);
      ctx.lineTo(px + 24, py);
      ctx.stroke();
      ctx.globalAlpha = 0.22;
      ctx.strokeStyle = "rgba(239,196,101,.6)";
      ctx.beginPath();
      ctx.moveTo(px - 18, py + 10);
      ctx.lineTo(px - 4, py + 4);
      ctx.lineTo(px + 8, py + 12);
      ctx.lineTo(px + 25, py + 8);
      ctx.stroke();
    } else if (terrain.id === "snowfield") {
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = "rgba(31,46,48,.38)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(px - 8, py);
      ctx.lineTo(px + 8, py);
      ctx.moveTo(px, py - 8);
      ctx.lineTo(px, py + 8);
      ctx.moveTo(px - 6, py - 6);
      ctx.lineTo(px + 6, py + 6);
      ctx.moveTo(px - 6, py + 6);
      ctx.lineTo(px + 6, py - 6);
      ctx.stroke();
      ctx.globalAlpha = 0.2;
      ctx.strokeStyle = "rgba(255,255,255,.7)";
      ctx.beginPath();
      ctx.moveTo(px - 16, py + 12);
      ctx.lineTo(px + 17, py + 9);
      ctx.stroke();
    } else if (terrain.id === "hell") {
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = "rgba(10,5,3,.78)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(px - 18, py - 6);
      ctx.lineTo(px - 5, py + 2);
      ctx.lineTo(px + 7, py - 4);
      ctx.lineTo(px + 20, py + 9);
      ctx.stroke();
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = "rgba(245,86,39,.86)";
      ctx.lineWidth = 3.2;
      ctx.stroke();
    } else {
      ctx.globalAlpha = 0.2;
      ctx.strokeStyle = "rgba(255,255,255,.45)";
      ctx.beginPath();
      ctx.moveTo(px - 20, py);
      ctx.lineTo(px + 20, py + 10);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function shadeColor(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + 255 * amount));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + 255 * amount));
  const b = Math.max(0, Math.min(255, (n & 255) + 255 * amount));
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}

function drawUnitGroundShadow(x, y, size, alpha = 0.28) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const shadow = ctx.createRadialGradient(x, y + size * 0.39, size * 0.05, x, y + size * 0.39, size * 0.42);
  shadow.addColorStop(0, "rgba(4,7,10,.8)");
  shadow.addColorStop(0.58, "rgba(4,7,10,.42)");
  shadow.addColorStop(1, "rgba(4,7,10,0)");
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(x, y + size * 0.39, size * 0.42, size * 0.13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawUnifiedUnitSprite(img, x, y, size, face = 0, options = {}) {
  const flip = options.flip === false ? 1 : Math.cos(face || 0) < -0.04 ? -1 : 1;
  if (options.shadow !== false) drawUnitGroundShadow(x, y, size, options.shadowAlpha ?? 0.28);
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = options.alpha ?? 1;
  ctx.imageSmoothingEnabled = !options.pixelated;
  if (!options.pixelated) ctx.imageSmoothingQuality = "high";
  if (options.filter) ctx.filter = options.filter;
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  ctx.drawImage(img, -size * 0.5, -size * 0.58, size, size);
  ctx.restore();
}

function drawCleanSpirit(size, phase = 0, alpha = 0.85) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.globalCompositeOperation = "lighter";
  ctx.shadowColor = "rgba(170,215,255,.72)";
  ctx.shadowBlur = size * 0.35;
  const glow = ctx.createRadialGradient(0, -size * 0.12, size * 0.06, 0, 0, size * 0.58);
  glow.addColorStop(0, "rgba(255,255,255,.92)");
  glow.addColorStop(0.45, "rgba(210,234,255,.68)");
  glow.addColorStop(1, "rgba(112,160,230,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.54);
  ctx.bezierCurveTo(size * 0.36, -size * 0.42, size * 0.44, size * 0.02, size * 0.17, size * 0.24);
  ctx.bezierCurveTo(size * 0.06, size * 0.34, size * 0.08, size * 0.48, size * 0.27, size * 0.6);
  ctx.bezierCurveTo(size * 0.02, size * 0.52, -size * 0.08, size * 0.38, -size * 0.06, size * 0.25);
  ctx.bezierCurveTo(-size * 0.38, size * 0.14, -size * 0.36, -size * 0.38, 0, -size * 0.54);
  ctx.fill();
  ctx.strokeStyle = "rgba(238,248,255,.56)";
  ctx.lineWidth = Math.max(1.2, size * 0.045);
  ctx.stroke();
  ctx.shadowBlur = size * 0.16;
  ctx.strokeStyle = "rgba(190,224,255,.34)";
  ctx.lineWidth = Math.max(1, size * 0.035);
  for (let i = 0; i < 3; i++) {
    const side = i - 1;
    const wave = Math.sin(phase + i * 1.7) * size * 0.08;
    ctx.beginPath();
    ctx.moveTo(side * size * 0.12, size * 0.18);
    ctx.quadraticCurveTo(side * size * 0.28 + wave, size * 0.4, side * size * 0.1, size * 0.62);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSpiritOrbit() {
  const cfg = spiritOrbitConfig();
  if (!cfg) return;
  const wisps = state.spiritWisps || [];
  ctx.save();
  for (const g of wisps) {
    const size = g.layer ? 38 + cfg.level * 2.2 : 32 + cfg.level * 1.8;
    ctx.save();
    ctx.translate(g.x, g.y);
    const facing = g.state === "orbit" ? Math.sin(state.time * 1.4 + g.index) * 0.28 : (g.angle || 0) + Math.PI / 2;
    ctx.rotate(facing);
    const alpha = g.state === "attack" ? 0.96 : g.state === "return" ? 0.72 : g.layer ? 0.64 : 0.8;
    drawCleanSpirit(size, state.time * 3 + g.phase, alpha);
    ctx.restore();
  }
  ctx.restore();
}

function drawFollowerSpiritOrbit(f) {
  const cfg = followerSpiritConfig(f);
  if (!cfg) return;
  const points = followerSpiritPoints(f, cfg);
  ctx.save();
  for (const g of points) {
    const size = 18 + f.tier * 5 + (g.layer ? 2 : 0);
    ctx.save();
    ctx.translate(g.x, g.y);
    ctx.rotate(g.a + Math.PI / 2 + Math.sin(state.time * 2 + g.index) * 0.14);
    drawCleanSpirit(size, state.time * 2.6 + g.index, f.id === "reaper" ? 0.64 : 0.5);
    ctx.restore();
  }
  ctx.restore();
}

function drawNecromancerCast(p, image, size) {
  const duration = 0.46;
  const progress = clamp(1 - (p.castAnim || 0) / duration, 0, 1);
  const lift = Math.sin(progress * Math.PI);
  const pulse = 0.35 + lift * 0.65;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.translate(p.x, p.y + 20);
  ctx.globalAlpha = 0.24 + pulse * 0.24;
  ctx.strokeStyle = "rgba(72,255,158,.9)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 20, 38 + lift * 13, 13 + lift * 5, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.rotate(-state.time * 1.9);
  ctx.setLineDash([5, 8]);
  ctx.beginPath();
  ctx.ellipse(0, 20, 29 + lift * 9, 10 + lift * 4, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  for (let i = 0; i < 3; i++) {
    const angle = state.time * 4.4 + i * Math.PI * 2 / 3;
    const radius = 24 + lift * 18;
    const x = Math.cos(angle) * radius;
    const y = -17 + Math.sin(angle) * radius * 0.42;
    const glow = ctx.createRadialGradient(x, y, 1, x, y, 9);
    glow.addColorStop(0, "rgba(232,255,242,.98)");
    glow.addColorStop(0.35, "rgba(73,255,157,.78)");
    glow.addColorStop(1, "rgba(19,159,98,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = lift * 0.2;
  ctx.imageSmoothingEnabled = false;
  ctx.translate(p.x - 5, p.y - 7 - lift * 10);
  ctx.scale((Math.cos(p.face || 0) < 0 ? -1 : 1) * 1.08, 1.08);
  ctx.drawImage(image, -size / 2, -size * 0.6, size, size);
  ctx.restore();

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(p.x, p.y - lift * 8);
  ctx.rotate(-lift * 0.07 + Math.sin(progress * Math.PI * 2) * 0.018);
  ctx.scale((Math.cos(p.face || 0) < 0 ? -1 : 1) * (1 + lift * 0.045), 1 + lift * 0.075);
  ctx.drawImage(image, -size / 2, -size * 0.6, size, size);
  ctx.restore();

  const orbX = p.x + 29 + lift * 7;
  const orbY = p.y - 22 - lift * 13;
  const orb = ctx.createRadialGradient(orbX, orbY, 1, orbX, orbY, 15 + lift * 5);
  orb.addColorStop(0, "rgba(244,255,248,1)");
  orb.addColorStop(0.2, "rgba(91,255,169,.94)");
  orb.addColorStop(0.58, "rgba(31,210,127,.54)");
  orb.addColorStop(1, "rgba(15,120,76,0)");
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = orb;
  ctx.beginPath();
  ctx.arc(orbX, orbY, 15 + lift * 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawVampireCast(p, image, size) {
  const duration = 0.42;
  const progress = clamp(1 - (p.castAnim || 0) / duration, 0, 1);
  const thrust = Math.sin(progress * Math.PI);
  const angle = p.castAngle || 0;
  const forwardX = Math.cos(angle);
  const forwardY = Math.sin(angle);
  const lunge = thrust * 14;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = 0.3 + thrust * 0.24;
  ctx.strokeStyle = "rgba(255,54,104,.9)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 29, 34 + thrust * 13, 12 + thrust * 4, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.rotate(0);
  for (let i = 0; i < 4; i++) {
    const a = state.time * 3.8 + i * Math.PI * 0.5;
    const r = 25 + thrust * 16;
    const x = p.x + Math.cos(a) * r;
    const y = p.y - 9 + Math.sin(a) * r * 0.42;
    ctx.fillStyle = i % 2 ? "rgba(255,42,92,.72)" : "rgba(148,25,78,.72)";
    ctx.beginPath();
    ctx.arc(x, y, 2.5 + thrust * 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  for (let i = 2; i >= 1; i--) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = thrust * (0.11 + i * 0.035);
    ctx.filter = "sepia(1) saturate(7) hue-rotate(305deg) brightness(0.85)";
    ctx.translate(p.x - forwardX * i * 8, p.y - forwardY * i * 8 - thrust * 3);
    ctx.rotate(-forwardY * thrust * 0.06);
    ctx.scale(forwardX < 0 ? -1 : 1, 1);
    ctx.drawImage(image, -size / 2, -size * 0.6, size, size);
    ctx.restore();
  }

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(p.x + forwardX * lunge, p.y + forwardY * lunge - thrust * 5);
  ctx.rotate(forwardY * thrust * 0.08);
  ctx.scale((forwardX < 0 ? -1 : 1) * (1 + thrust * 0.075), 1 - thrust * 0.025);
  ctx.drawImage(image, -size / 2, -size * 0.6, size, size);
  ctx.restore();

  const spearStartX = p.x + forwardX * (28 + lunge);
  const spearStartY = p.y - 12 + forwardY * (28 + lunge);
  const spearEndX = spearStartX + forwardX * (42 + thrust * 34);
  const spearEndY = spearStartY + forwardY * (42 + thrust * 34);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const bloodGlow = ctx.createLinearGradient(spearStartX, spearStartY, spearEndX, spearEndY);
  bloodGlow.addColorStop(0, "rgba(255,70,120,0)");
  bloodGlow.addColorStop(0.45, "rgba(255,42,92,.88)");
  bloodGlow.addColorStop(1, "rgba(255,210,220,0)");
  ctx.strokeStyle = bloodGlow;
  ctx.lineWidth = 4 + thrust * 5;
  ctx.beginPath();
  ctx.moveTo(spearStartX, spearStartY);
  ctx.lineTo(spearEndX, spearEndY);
  ctx.stroke();
  ctx.restore();
}

function drawHellLordCast(p, image, size) {
  const duration = 0.52;
  const progress = clamp(1 - (p.castAnim || 0) / duration, 0, 1);
  const charge = Math.sin(Math.min(1, progress * 1.65) * Math.PI * 0.5);
  const burst = Math.sin(progress * Math.PI);
  const angle = p.castAngle || 0;
  const recoil = Math.sin(progress * Math.PI * 2) * 3.5;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = 0.34 + burst * 0.32;
  const groundGlow = ctx.createRadialGradient(p.x, p.y + 31, 3, p.x, p.y + 31, 56 + burst * 24);
  groundGlow.addColorStop(0, "rgba(255,210,72,.82)");
  groundGlow.addColorStop(0.32, "rgba(255,72,18,.52)");
  groundGlow.addColorStop(1, "rgba(108,12,4,0)");
  ctx.fillStyle = groundGlow;
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 31, 55 + burst * 24, 18 + burst * 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,126,34,.82)";
  ctx.lineWidth = 2.5 + burst * 2;
  for (let i = 0; i < 7; i++) {
    const a = angle + Math.PI + (i - 3) * 0.43 + Math.sin(state.time * 3 + i) * 0.08;
    const inner = 13 + i % 2 * 5;
    const outer = 42 + burst * 31 + (i % 3) * 7;
    ctx.beginPath();
    ctx.moveTo(p.x + Math.cos(a) * inner, p.y + 30 + Math.sin(a) * inner * 0.35);
    ctx.lineTo(p.x + Math.cos(a) * outer * 0.56, p.y + 30 + Math.sin(a) * outer * 0.2);
    ctx.lineTo(p.x + Math.cos(a) * outer, p.y + 30 + Math.sin(a) * outer * 0.35);
    ctx.stroke();
  }
  ctx.restore();

  for (let i = 2; i >= 1; i--) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = burst * (0.08 + i * 0.04);
    ctx.filter = "sepia(1) saturate(8) hue-rotate(330deg) brightness(1.05)";
    ctx.translate(p.x - Math.cos(angle) * i * 5, p.y + charge * i * 3);
    ctx.rotate(-Math.cos(angle) * burst * 0.045);
    ctx.scale(Math.cos(angle) < 0 ? -1 : 1, 1);
    ctx.drawImage(image, -size / 2, -size * 0.6, size, size);
    ctx.restore();
  }

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(p.x + Math.cos(angle) * recoil, p.y + charge * 7 - burst * 5);
  ctx.rotate(-Math.cos(angle) * burst * 0.06);
  ctx.scale((Math.cos(angle) < 0 ? -1 : 1) * (1 + burst * 0.09), 1 - charge * 0.07 + burst * 0.12);
  ctx.drawImage(image, -size / 2, -size * 0.6, size, size);
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 5; i++) {
    const a = state.time * 3.8 + i * Math.PI * 0.4;
    const r = 24 + burst * 18;
    const x = p.x + Math.cos(a) * r;
    const y = p.y - 8 + Math.sin(a) * r * 0.55 - charge * 8;
    const ember = ctx.createRadialGradient(x, y, 0, x, y, 5 + burst * 4);
    ember.addColorStop(0, "rgba(255,244,174,1)");
    ember.addColorStop(0.38, "rgba(255,98,22,.88)");
    ember.addColorStop(1, "rgba(255,30,8,0)");
    ctx.fillStyle = ember;
    ctx.beginPath();
    ctx.arc(x, y, 5 + burst * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawElfCast(p, image, size) {
  const duration = 0.46;
  const progress = clamp(1 - (p.castAnim || 0) / duration, 0, 1);
  const draw = Math.sin(Math.min(1, progress * 1.45) * Math.PI * 0.5);
  const release = clamp((progress - 0.58) / 0.42, 0, 1);
  const snap = Math.sin(release * Math.PI);
  const angle = p.castAngle || p.face || 0;
  const fx = Math.cos(angle);
  const fy = Math.sin(angle);
  const retreat = draw * 8 - snap * 15;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = 0.3 + draw * 0.28;
  ctx.strokeStyle = "rgba(148,255,102,.92)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 30, 37 + draw * 12, 12 + draw * 4, 0, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const a = state.time * 2.8 + i * Math.PI * 0.4;
    const r = 24 + draw * 15;
    const x = p.x + Math.cos(a) * r;
    const y = p.y - 7 + Math.sin(a) * r * 0.42;
    ctx.fillStyle = i % 2 ? "rgba(178,255,108,.76)" : "rgba(78,226,112,.7)";
    ctx.beginPath();
    ctx.ellipse(x, y, 2 + draw * 2.8, 5 + draw * 3, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  for (let i = 2; i >= 1; i--) {
    ctx.save();
    ctx.globalAlpha = snap * (0.08 + i * 0.035);
    ctx.filter = "sepia(1) saturate(5) hue-rotate(55deg) brightness(1.08)";
    ctx.translate(p.x - fx * i * 7, p.y - fy * i * 5);
    ctx.scale(fx < 0 ? -1 : 1, 1);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(image, -size * 0.5, -size * 0.58, size, size);
    ctx.restore();
  }

  drawUnifiedUnitSprite(image, p.x - fx * retreat, p.y - fy * retreat - draw * 3, size, angle, { shadow: false });

  const orbX = p.x + fx * (30 - retreat);
  const orbY = p.y - 10 + fy * (30 - retreat);
  const orbR = 11 + draw * 8 + snap * 4;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const aura = ctx.createRadialGradient(orbX, orbY, 1, orbX, orbY, orbR * 2.8);
  aura.addColorStop(0, "rgba(242,255,238,.98)");
  aura.addColorStop(0.28, "rgba(86,255,132,.88)");
  aura.addColorStop(0.72, "rgba(26,204,92,.34)");
  aura.addColorStop(1, "rgba(12,126,62,0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(orbX, orbY, orbR * 2.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowColor = "rgba(72,255,128,.95)";
  ctx.shadowBlur = 18;
  drawCircle(orbX, orbY, orbR, "rgba(72,244,122,.96)");
  ctx.strokeStyle = "rgba(190,255,202,.9)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(orbX, orbY, orbR * 1.35, 0, Math.PI * 2);
  ctx.stroke();
  if (release > 0) {
    const endX = orbX + fx * (48 + snap * 58);
    const endY = orbY + fy * (48 + snap * 58);
    const streak = ctx.createLinearGradient(orbX, orbY, endX, endY);
    streak.addColorStop(0, "rgba(236,255,241,.95)");
    streak.addColorStop(0.42, "rgba(82,255,128,.72)");
    streak.addColorStop(1, "rgba(74,232,110,0)");
    ctx.strokeStyle = streak;
    ctx.lineWidth = 8 + snap * 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(orbX, orbY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    drawCircle(endX, endY, 8 + snap * 8, "rgba(88,255,142,.84)");
  }
  ctx.restore();
}

function drawMarshalCast(p, image, size) {
  const duration = 0.44;
  const progress = clamp(1 - (p.castAnim || 0) / duration, 0, 1);
  const charge = Math.sin(Math.min(1, progress * 1.2) * Math.PI);
  const release = clamp((progress - 0.34) / 0.66, 0, 1);
  const slash = Math.sin(release * Math.PI);
  const angle = p.castAngle || p.face || 0;
  const fx = Math.cos(angle);
  const fy = Math.sin(angle);
  const lunge = charge * 7 + slash * 13;

  for (let i = 2; i >= 1; i--) {
    ctx.save();
    ctx.globalAlpha = slash * (0.07 + i * 0.035);
    ctx.filter = "sepia(1) saturate(4) hue-rotate(330deg) brightness(1.08)";
    ctx.translate(p.x - fx * i * 8, p.y - fy * i * 5);
    ctx.scale(fx < 0 ? -1 : 1, 1);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(image, -size * 0.5, -size * 0.58, size, size);
    ctx.restore();
  }

  drawUnifiedUnitSprite(image, p.x + fx * lunge, p.y + fy * lunge - charge * 3, size * (1.04 + slash * 0.05), angle, { shadow: false });

  ctx.save();
  ctx.translate(p.x + fx * 16, p.y + fy * 16);
  ctx.rotate(angle);
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = 0.22 + slash * 0.62;
  const reach = 82 + slash * 58;
  const streak = ctx.createLinearGradient(12, 0, reach, 0);
  streak.addColorStop(0, "rgba(255,246,184,.86)");
  streak.addColorStop(0.42, "rgba(255,194,72,.62)");
  streak.addColorStop(1, "rgba(255,132,28,0)");
  ctx.strokeStyle = streak;
  ctx.lineWidth = 8 + slash * 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(10, 0);
  ctx.lineTo(reach, 0);
  ctx.stroke();
  ctx.restore();
}

function drawPlayer() {
  const p = state.player;
  drawCircle(p.x, p.y, p.r + (p.ward ? 9 : 0), p.ward ? "rgba(125,190,255,.38)" : "rgba(255,255,255,.08)");
  const spriteFile = classBattleSpriteById[state.classId];
  const classFile = classBook[state.classId]?.icon || classAssetById[state.classId];
  const battleSprite = spriteFile && classBattleSprites[spriteFile];
  const classImg = battleSprite?.complete && battleSprite.naturalWidth ? battleSprite : classFile && classImages[classFile];
  if (classImg?.complete && classImg.naturalWidth && typeof ctx.drawImage === "function") {
    const size = 104;
    drawUnitGroundShadow(p.x, p.y, size, 0.32);
    ctx.save();
    if (p.hitFlash > 0) ctx.filter = "sepia(1) saturate(8) hue-rotate(315deg) brightness(1.2)";
    if (state.classId === "necromancer" && p.castAnim > 0) {
      drawNecromancerCast(p, classImg, size);
    } else if (state.classId === "vampirePrincess" && p.castAnim > 0) {
      drawVampireCast(p, classImg, size);
    } else if (state.classId === "hellLord" && p.castAnim > 0) {
      drawHellLordCast(p, classImg, size);
    } else if (state.classId === "elf" && p.castAnim > 0) {
      drawElfCast(p, classImg, size);
    } else if (state.classId === "roundTableKnight" && p.castAnim > 0) {
      drawMarshalCast(p, classImg, size);
    } else {
      drawUnifiedUnitSprite(classImg, p.x, p.y, size, p.face || 0, { shadow: false, pixelated: true, filter: p.hitFlash > 0 ? "sepia(1) saturate(8) hue-rotate(315deg) brightness(1.2)" : "" });
    }
    ctx.restore();
  } else {
    drawCircle(p.x, p.y, p.r, "#73d1ff");
  }
  const barY = p.y + 55;
  ctx.fillStyle = "rgba(0,0,0,.55)";
  ctx.fillRect(p.x - 26, barY, 52, 6);
  ctx.fillStyle = p.hp / p.maxHp > 0.35 ? "#6df08a" : "#ff6464";
  ctx.fillRect(p.x - 26, barY, 52 * Math.max(0, p.hp / p.maxHp), 6);
  ctx.globalAlpha = 0;
  ctx.fillText("✦", p.x - 7, p.y + 6);
}

function drawMonster(m) {
  ctx.globalAlpha = 1;
  const file = monsterAssetByName[m.name];
  const followerFile = m.followerId && followerAssetById[m.followerId];
  const img = file && monsterImages[file] || followerFile && followerImages[followerFile];
  if (img && img.complete && img.naturalWidth) {
    const size = m.r * (m.tag === "typhon" ? 3.58 : m.name === "奇美拉" ? 3.2 : m.name === "比蒙巨兽" ? 3.15 : m.name === "海德拉" ? 3.05 : m.name === "蝎狮" ? 2.85 : m.followerTier === 3 ? 2.72 : m.followerTier === 2 ? 2.55 : m.kind === "boss" ? 2.65 : m.kind === "elite" ? 2.42 : 2.32);
    if (m.hit) {
      ctx.globalAlpha = 0.65;
      drawCircle(m.x, m.y, size * 0.56, "#fff3cf");
      ctx.globalAlpha = 1;
    }
    drawUnifiedUnitSprite(img, m.x, m.y, size, m.face || 0, {
      shadowAlpha: m.kind === "boss" ? 0.42 : m.kind === "elite" ? 0.35 : 0.28,
      filter: m.hit > 0 ? "sepia(1) saturate(7) hue-rotate(315deg) brightness(1.16)" : ""
    });
    if (m.frozen > 0) {
      ctx.save();
      ctx.globalAlpha = 0.46;
      ctx.globalCompositeOperation = "multiply";
      ctx.fillStyle = "#063b98";
      ctx.beginPath();
      ctx.ellipse(m.x, m.y, size * 0.44, size * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 0.55;
      ctx.strokeStyle = "rgba(115,205,255,.82)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(m.x, m.y, size * 0.45, size * 0.49, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  } else {
    drawCircle(m.x, m.y, m.r, m.frozen > 0 ? "#063b98" : m.hit ? "#fff3cf" : m.color);
  }
  ctx.fillStyle = "rgba(0,0,0,.45)";
  ctx.fillRect(m.x - m.r, m.y - m.r - 9, m.r * 2, 4);
  ctx.fillStyle = m.kind === "boss" ? "#ffcf66" : "#e66f61";
  const healthRatio = Number.isFinite(m.hp / m.maxHp) ? clamp(m.hp / m.maxHp, 0, 1) : 0;
  ctx.fillRect(m.x - m.r, m.y - m.r - 9, healthRatio > 0 ? Math.max(1, m.r * 2 * healthRatio) : 0, 4);
  if (m.kind !== "normal") {
    ctx.fillStyle = "#fff";
    ctx.font = "12px Microsoft YaHei";
    ctx.fillText(localizeCreatureName(m.name), m.x - m.r, m.y - m.r - 14);
  }
}

function drawFollower(f) {
  const file = followerAssetById[f.id];
  const img = file && followerImages[file];
  if (f.id === "knight") {
    ctx.save();
    ctx.globalAlpha = 0.2 + Math.sin(state.time * 4) * 0.04;
    ctx.strokeStyle = "rgba(255,220,110,.8)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(f.x, f.y, 92, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  if (img && img.complete && img.naturalWidth) {
    const pulse = f.cast ? 1 + Math.sin(performance.now() / 45) * 0.1 + f.cast * 0.35 : 1;
    const baseSize = f.id === "jorogumo" ? 88 : f.id === "bigSpider" ? 70 : f.id === "spider" ? 54 : f.id === "abominationGiant" ? 118 : f.id === "giant" ? 112 : f.id === "abomination" ? 82 : f.id === "ghoul" ? 58 : f.id === "hellKing" ? 86 : f.id === "demonFollower" ? 72 : f.id === "littleDemon" ? 50 : f.id === "banshee" ? 70 : f.id === "wraith" ? 62 : f.id === "ghostFollower" ? 46 : f.id === "ninjaGirl" ? 70 : f.id === "assassinGirl" ? 64 : f.id === "rogueGirl" ? 58 : f.id === "knight" ? 82 : f.id === "swordsman" ? 64 : f.id === "militia" ? 52 : f.id === "reaper" ? 72 : f.id === "skeletonWarrior" ? 62 : f.id === "skeleton" ? 50 : f.id === "furnace" ? 46 : f.id === "balrog" ? 58 : f.id === "lotus" ? 62 : f.id === "golem" ? 60 : f.id === "rock" ? 48 : 34 + f.tier * 8;
    const size = baseSize * pulse;
    const lunge = (f.id === "rock" || f.id === "golem" || isGiantFollower(f) || isSkeletonFollower(f) || isHumanFollower(f) || isGhoulFollower(f)) && f.cast ? f.cast * 22 : 0;
    const drawX = f.x + Math.cos(f.face || 0) * lunge;
    const drawY = f.y + Math.sin(f.face || 0) * lunge;
    ctx.save();
    if (f.cast) {
      ctx.globalAlpha = 0.78;
      drawCircle(drawX, drawY, size * 0.42, isHumanFollower(f) ? "rgba(255,220,120,.22)" : isGhostFollower(f) ? "rgba(190,226,255,.22)" : isGhoulFollower(f) ? "rgba(145,255,75,.24)" : isSkeletonFollower(f) ? "rgba(150,210,255,.22)" : f.id === "rock" || f.id === "golem" || isGiantFollower(f) ? "rgba(160,118,74,.24)" : isDemonFollower(f) ? "rgba(255,70,30,.28)" : "rgba(255,101,31,.26)");
      ctx.globalAlpha = 1;
    }
    drawUnifiedUnitSprite(img, drawX, drawY, size, f.face || 0, {
      alpha: isGhostFollower(f) ? 0.88 : 1,
      shadowAlpha: isGiantFollower(f) ? 0.4 : 0.28,
      filter: f.hitFlash > 0 ? "sepia(1) saturate(8) hue-rotate(315deg) brightness(1.18)" : ""
    });
    drawFollowerHealth(f, drawX, drawY, size);
    ctx.restore();
    return;
  }
  drawCircle(f.x, f.y, 9 + f.tier * 2, f.element === "fire" ? "#ff9b4f" : f.element === "ice" ? "#8de8ff" : "#b49a6d");
  drawFollowerHealth(f, f.x, f.y, 28);
  ctx.fillStyle = "#101010";
  ctx.font = "12px Microsoft YaHei";
  ctx.fillText(f.tier, f.x - 3, f.y + 4);
}

function drawFollowerHealth(f, x, y, size) {
  if (!f.maxHp) return;
  const w = Math.max(28, size * 0.72);
  const ratio = clamp(f.hp / f.maxHp, 0, 1);
  ctx.fillStyle = "rgba(0,0,0,.55)";
  ctx.fillRect(x - w / 2, y - size * 0.5 - 8, w, 4);
  ctx.fillStyle = ratio > 0.35 ? "#74e08b" : "#ff7666";
  ctx.fillRect(x - w / 2, y - size * 0.5 - 8, w * ratio, 4);
}

function drawGem(g) {
  ctx.save();
  ctx.translate(g.x, g.y);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = "#6cf2ff";
  ctx.fillRect(-g.r, -g.r, g.r * 2, g.r * 2);
  ctx.restore();
}

function drawChest(c) {
  const bob = Math.sin(c.pulse) * 2;
  ctx.save();
  ctx.translate(c.x, c.y + bob);
  ctx.fillStyle = "#8a5630";
  ctx.fillRect(-13, -8, 26, 18);
  ctx.fillStyle = "#d7953d";
  ctx.fillRect(-13, -13, 26, 9);
  ctx.fillStyle = "#ffe08a";
  ctx.fillRect(-3, -8, 6, 8);
  ctx.strokeStyle = "rgba(255,226,132,.75)";
  ctx.lineWidth = 2;
  ctx.strokeRect(-14, -14, 28, 24);
  ctx.restore();
}

function drawHeal(h) {
  const bob = Math.sin(h.pulse) * 3;
  ctx.save();
  ctx.translate(h.x, h.y + bob);
  ctx.fillStyle = "rgba(82,210,105,.95)";
  ctx.beginPath();
  ctx.arc(0, 0, h.r + 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f4fff2";
  ctx.fillRect(-4, -11, 8, 22);
  ctx.fillRect(-11, -4, 22, 8);
  ctx.restore();
}

function drawGroundDecal(img, z, alpha, opts = {}) {
  ctx.save();
  ctx.translate(z.x, z.y);
  ctx.rotate((z.angle || 0) * (opts.spinScale ?? 1));
  const scale = (opts.scale || 1) + (1 - alpha) * (opts.grow || 0);
  const w = z.r * (opts.w || 2.25) * scale;
  const h = z.r * (opts.h || opts.w || 1.28) * scale;
  if (img?.complete && img.naturalWidth) {
    ctx.globalAlpha = alpha * (opts.alpha || 0.66);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(img, -w * 0.5, -h * 0.5, w, h);
    ctx.imageSmoothingEnabled = false;
  } else {
    ctx.globalAlpha = alpha * 0.7;
    ctx.fillStyle = z.color || "rgba(255,255,255,.2)";
    ctx.beginPath();
    ctx.ellipse(0, 0, w * 0.5, h * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawZone(z) {
  if (z.delay > 0) return;
  const alpha = clamp(z.life / (z.maxLife || z.life || 1), 0.08, 0.8);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = z.color;
  if (z.type === "cone") {
    ctx.beginPath();
    ctx.moveTo(z.x, z.y);
    ctx.arc(z.x, z.y, z.r, z.a - 0.55, z.a + 0.55);
    ctx.closePath();
    ctx.fill();
  } else if (z.type === "fireBreathFx") {
    const img = effectImages[z.effect || "fireBreath"];
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate(z.a || 0);
    if (img?.complete && img.naturalWidth) {
      const widthMul = z.widthMul || 1.44;
      const heightMul = z.heightMul || 1.08;
      ctx.globalAlpha = alpha * (z.alphaMul || 0.72);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, -z.r * 0.2, -z.r * heightMul * 0.5, z.r * widthMul, z.r * heightMul);
      ctx.imageSmoothingEnabled = false;
    } else {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, z.r, -0.55, 0.55);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  } else if (z.type === "coneVisual") {
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate(z.angle || 0);
    ctx.beginPath();
    ctx.moveTo(-z.r * 0.75, 0);
    ctx.lineTo(z.r * 0.95, -z.r * 0.58);
    ctx.lineTo(z.r * 1.2, 0);
    ctx.lineTo(z.r * 0.95, z.r * 0.58);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = alpha * 0.7;
    ctx.strokeStyle = "rgba(255,210,76,.75)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-z.r * 0.6, 0);
    ctx.lineTo(z.r * 1.1, -z.r * 0.36);
    ctx.moveTo(-z.r * 0.55, 0);
    ctx.lineTo(z.r * 1.15, z.r * 0.32);
    ctx.stroke();
    ctx.restore();
  } else if (z.type === "doomFx") {
    drawGroundDecal(effectImages.doom, z, alpha, { alpha: 0.74, w: 2.15, h: 2.15, spinScale: 0.12, scale: 1.05, grow: z.grow || 1.8 });
    return;
  } else if (z.type === "rectWave") {
    const length = z.length || 260;
    const width = z.width || z.r || 90;
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate(z.angle || 0);
    ctx.fillRect(-length * 0.5, -width * 0.5, length, width);
    ctx.globalAlpha = alpha * 0.82;
    ctx.strokeStyle = "rgba(186,255,218,.72)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-length * 0.5, -width * 0.35);
    ctx.lineTo(length * 0.5, -width * 0.35);
    ctx.moveTo(-length * 0.5, width * 0.35);
    ctx.lineTo(length * 0.5, width * 0.35);
    ctx.stroke();
    ctx.restore();
  } else if (z.type === "bloodRectFx") {
    const img = effectImages.bloodSpear;
    const length = z.length || 240;
    const width = z.width || z.r || 90;
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate(z.angle || 0);
    if (img?.complete && img.naturalWidth) {
      ctx.globalAlpha = alpha * 0.76;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, -length * 0.56, -width * 1.05, length * 1.12, width * 2.1);
      ctx.imageSmoothingEnabled = false;
    } else {
      ctx.fillRect(-length * 0.5, -width * 0.5, length, width);
    }
    ctx.restore();
  } else if (z.type === "painScreamFx") {
    const length = z.length || 280;
    const width = z.width || z.r || 130;
    const age = 1 - alpha;
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate(z.angle || 0);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 6; i++) {
      const t = age - i * 0.11;
      if (t <= 0 || t >= 1.05) continue;
      const waveAlpha = (1 - t) * (0.44 + i * 0.035);
      const rx = length * (0.16 + t * 0.48);
      const ry = width * (0.15 + t * 0.34);
      const ox = -length * 0.44 + length * t * 0.92;
      ctx.globalAlpha = waveAlpha;
      ctx.strokeStyle = i % 2 ? "rgba(255,116,250,.86)" : "rgba(172,86,255,.82)";
      ctx.lineWidth = 7 + (1 - t) * 8;
      ctx.beginPath();
      ctx.ellipse(ox, 0, rx, ry, 0, -0.72, 0.72);
      ctx.stroke();
      ctx.globalAlpha = waveAlpha * 0.42;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(ox + rx * 0.1, 0, rx * 0.72, ry * 0.72, 0, -0.72, 0.72);
      ctx.stroke();
    }
    for (let i = 0; i < 18; i++) {
      const seed = Math.sin(i * 97.13 + z.x * 0.021 + z.y * 0.013);
      const t = positiveMod(age * 1.25 + i * 0.073, 1);
      const ox = -length * 0.42 + length * t * 0.98;
      const spread = (0.18 + t * 0.44) * width;
      const oy = Math.sin(seed * 31.7 + state.time * 7) * spread;
      ctx.globalAlpha = (1 - t) * 0.42;
      ctx.fillStyle = i % 2 ? "rgba(255,160,255,.88)" : "rgba(194,128,255,.84)";
      ctx.beginPath();
      ctx.arc(ox, oy, 2.4 + (1 - t) * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.restore();
  } else if (z.type === "surgeFx") {
    const img = effectImages.surge;
    const length = z.length || 300;
    const width = z.width || z.r || 92;
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate(z.angle || 0);
    if (img?.complete && img.naturalWidth) {
      ctx.globalAlpha = alpha * 0.72;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, -length * 0.58, -width * 0.85, length * 1.16, width * 1.7);
      ctx.imageSmoothingEnabled = false;
    } else {
      ctx.fillRect(-length * 0.5, -width * 0.5, length, width);
    }
    ctx.restore();
  } else if (z.type === "forkLightningFx") {
    const img = effectImages.forkLightning;
    const length = z.length || z.r * 2.6;
    const width = z.width || z.r;
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate((z.angle || 0) + Math.PI / 2);
    if (img?.complete && img.naturalWidth) {
      ctx.globalAlpha = alpha * 0.74;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, -width * 0.62, -length * 0.56, width * 1.24, length * 1.12);
      ctx.imageSmoothingEnabled = false;
    } else {
      ctx.strokeStyle = "rgba(122,210,255,.86)";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(0, -length * 0.52);
      ctx.lineTo(0, length * 0.5);
      ctx.moveTo(0, -length * 0.04);
      ctx.lineTo(-width * 0.45, length * 0.32);
      ctx.moveTo(0, -length * 0.1);
      ctx.lineTo(width * 0.45, length * 0.26);
      ctx.stroke();
    }
    ctx.restore();
  } else if (z.type === "blizzardFx") {
    const img = effectImages.blizzard;
    ctx.save();
    ctx.translate(z.x, z.y);
    if (img?.complete && img.naturalWidth) {
      ctx.globalAlpha = alpha * 0.74;
      ctx.globalCompositeOperation = "screen";
      ctx.imageSmoothingEnabled = true;
      const w = z.r * 2.12;
      const h = z.r * 2.35;
      ctx.drawImage(img, -w * 0.5, -h * 0.62, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 12; i++) {
        const drift = Math.sin(i * 37.7 + state.time * 2.4);
        const lane = (i / 11 - 0.5) * z.r * 1.6;
        const fall = positiveMod(state.time * (0.34 + i * 0.013) + i * 0.19, 1);
        const x = lane + drift * z.r * 0.12;
        const y = -z.r * 1.0 + fall * z.r * 1.65;
        const shardH = z.r * (0.28 + (i % 4) * 0.045);
        const shardW = shardH * 0.18;
        ctx.globalAlpha = alpha * (0.34 + (1 - fall) * 0.22);
        ctx.fillStyle = "rgba(178,232,255,.64)";
        ctx.beginPath();
        ctx.moveTo(x, y - shardH * 0.45);
        ctx.lineTo(x + shardW, y + shardH * 0.12);
        ctx.lineTo(x, y + shardH * 0.55);
        ctx.lineTo(x - shardW, y + shardH * 0.12);
        ctx.closePath();
        ctx.fill();
      }
      ctx.imageSmoothingEnabled = false;
      ctx.globalCompositeOperation = "source-over";
    } else {
      ctx.fillStyle = "rgba(150,220,255,.24)";
      ctx.fillRect(-z.r * 0.75, -z.r, z.r * 1.5, z.r * 1.8);
    }
    ctx.restore();
  } else if (z.type === "iceDragonAuraFx") {
    drawGroundDecal(effectImages.blizzard, z, Math.min(0.72, alpha + 0.24), { alpha: 0.34, w: 2.12, h: 2.12, spinScale: 0.12, scale: 0.96, grow: 0.05 });
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = alpha * 0.58;
    ctx.strokeStyle = "rgba(164,235,255,.8)";
    ctx.lineWidth = 2.4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(0, 0, z.r * (0.48 + i * 0.2) + Math.sin(state.time * 2.2 + i) * 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  } else if (z.type === "thunderCloudFx") {
    const img = effectImages.thunderCloud;
    ctx.save();
    ctx.translate(z.x, z.y);
    if (img?.complete && img.naturalWidth) {
      ctx.globalAlpha = alpha * 0.72;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, -z.r * 1.05, -z.r * 0.72, z.r * 2.1, z.r * 1.45);
      ctx.imageSmoothingEnabled = false;
    } else {
      drawCircle(0, 0, z.r, "rgba(90,150,255,.28)");
    }
    ctx.restore();
  } else if (z.type === "webFx") {
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.globalAlpha = alpha * 0.62;
    ctx.strokeStyle = z.color || "rgba(224,245,232,.34)";
    ctx.lineWidth = 2;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(0, 0, z.r * i / 3, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI * 2 / 10 + state.time * 0.18;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * z.r, Math.sin(a) * z.r);
      ctx.stroke();
    }
    ctx.restore();
  } else if (z.type === "bloodFanFx") {
    const arc = z.arc || Math.PI / 4;
    const progress = clamp(z.r / (z.maxR || z.r || 1), 0, 1);
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate(z.angle || 0);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = alpha * 0.7;
    ctx.fillStyle = "rgba(218,22,68,.35)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, z.r, -arc * 0.5, arc * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255,100,126,.94)";
    ctx.lineWidth = 5 + (1 - progress) * 4;
    ctx.beginPath();
    ctx.arc(0, 0, z.r, -arc * 0.5, arc * 0.5);
    ctx.stroke();
    ctx.globalAlpha = alpha * 0.55;
    ctx.strokeStyle = "rgba(112,6,38,.86)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const lane = -arc * 0.35 + i * arc * 0.35;
      ctx.beginPath();
      ctx.moveTo(4, 0);
      ctx.lineTo(Math.cos(lane) * z.r, Math.sin(lane) * z.r);
      ctx.stroke();
    }
    ctx.restore();
  } else if (z.type === "poisonCloudFx" || z.type === "enemyPoison" || z.type === "sandstormFx" || z.type === "blackPlagueFx" || z.type === "virulentPlagueFx" || z.type === "lavaFieldFx") {
    const img = z.type === "virulentPlagueFx" ? effectImages.virulentPlague : z.type === "blackPlagueFx" ? effectImages.blackPlague : z.type === "sandstormFx" ? effectImages.sandstorm : z.type === "lavaFieldFx" ? effectImages.lavaField : effectImages.poisonCloud;
    drawGroundDecal(img, z, alpha, { alpha: z.type === "enemyPoison" ? 0.5 : z.type === "sandstormFx" ? 0.48 : z.type === "blackPlagueFx" ? 0.56 : z.type === "virulentPlagueFx" ? 0.62 : z.type === "lavaFieldFx" ? 0.62 : 0.5, w: z.type === "virulentPlagueFx" ? 2.55 : 2.28, h: z.type === "virulentPlagueFx" ? 2.55 : 2.28, spinScale: z.type === "lavaFieldFx" ? 0 : z.type === "sandstormFx" ? 0.45 : z.type === "blackPlagueFx" || z.type === "virulentPlagueFx" ? 0.5 : 0.35, grow: z.type === "poisonCloudFx" ? 0.18 : z.type === "virulentPlagueFx" ? 0.12 : z.type === "lavaFieldFx" ? 0.05 : 0.1 });
  } else if (z.type === "slashFx") {
    const img = effectImages.slash;
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate((z.angle || 0) + Math.PI);
    if (img?.complete && img.naturalWidth) {
      ctx.globalAlpha = alpha * 0.78;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, -z.r * 0.78, -z.r * 0.55, z.r * 1.9, z.r * 1.12);
      ctx.imageSmoothingEnabled = false;
    } else {
      ctx.strokeStyle = z.color;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(0, 0, z.r, -0.56, 0.56);
      ctx.stroke();
    }
    ctx.restore();
  } else if (z.type === "dimensionalSlashFx") {
    const img = effectImages.dimensionalSlash;
    const size = z.r * 2.2;
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate(z.angle || -0.58);
    if (img?.complete && img.naturalWidth) {
      ctx.globalAlpha = alpha * 0.82;
      ctx.globalCompositeOperation = "lighter";
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, -size * 0.52, -size * 0.32, size * 1.04, size * 0.64);
      ctx.imageSmoothingEnabled = false;
      ctx.globalCompositeOperation = "source-over";
    } else {
      ctx.strokeStyle = "rgba(202,104,255,.82)";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(-size * 0.45, size * 0.22);
      ctx.lineTo(size * 0.45, -size * 0.22);
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = alpha * 0.22;
    drawCircle(z.x, z.y, z.r * 0.6, "rgba(122,72,255,.18)");
  } else if (z.type === "meteorExplosionFx") {
    const img = effectImages.meteorExplosion;
    drawGroundDecal(img, z, alpha, { alpha: 0.72, w: 2.0, h: 1.22, spinScale: 1, scale: 1.0, grow: z.grow || 1.2 });
  } else if (z.type === "earthquakeFx") {
    drawGroundDecal(effectImages.earthquake, z, alpha, { alpha: 0.7, w: 2.45, h: 2.45, spinScale: 0.25, scale: 1.02, grow: z.grow || 1.2 });
  } else if (z.type === "frostNovaFx") {
    drawGroundDecal(effectImages.frostNova, z, alpha, { alpha: 0.74, w: 2.3, h: 2.3, spinScale: 0.2, scale: 1.0, grow: z.grow || 1.4 });
  } else if (z.type === "absoluteZeroFx") {
    drawGroundDecal(effectImages.absoluteZero, z, Math.min(0.82, alpha + 0.22), { alpha: 0.62, w: 2.25, h: 2.25, spinScale: 0.42, scale: 1.0, grow: 0.05 });
  } else if (z.type === "iceAgeFx") {
    drawGroundDecal(effectImages.iceAge, z, alpha, { alpha: 0.66, w: 2.55, h: 2.55, spinScale: 0.08, scale: 1.0, grow: z.grow || 0.35 });
  } else if (z.type === "arrowRainFx") {
    drawGroundDecal(effectImages.arrowRain, z, alpha, { alpha: 0.72, w: 2.25, h: 2.25, spinScale: 0.15, scale: 1.0, grow: z.grow || 0.8 });
  } else if (z.type === "spiral" || z.type === "movingSpiral") {
    const spiralImg = z.element === "fire" ? effectImages.flameTornado : effectImages.tornado;
    if (z.type === "movingSpiral" && spiralImg?.complete && spiralImg.naturalWidth) {
      drawGroundDecal(spiralImg, z, alpha, { alpha: z.element === "fire" ? 0.72 : 0.66, w: 2.35, h: 2.35, spinScale: 0.5, scale: 1.0, grow: 0.05 });
      return;
    }
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate(z.angle || 0);
    ctx.strokeStyle = z.color;
    ctx.lineWidth = 7;
    ctx.beginPath();
    for (let i = 0; i < 80; i++) {
      const t = i / 79;
      const a = t * Math.PI * 6;
      const r = t * z.r;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
    drawCircle(z.x, z.y, z.r, z.color);
  } else if (z.type === "visual" || z.type === "dot") {
    drawGroundDecal(null, z, alpha, { alpha: 0.62, w: 2.18, h: 2.18, grow: z.grow || 0.6 });
  } else {
    drawCircle(z.x, z.y, z.r, z.color);
  }
  ctx.globalAlpha = 1;
}

function drawEffect(e) {
  const alpha = clamp(e.life / (e.maxLife || e.life || 1), 0, 1);
  ctx.save();
  ctx.globalAlpha = alpha;
  if (e.type === "line") {
    ctx.strokeStyle = e.color;
    ctx.lineWidth = e.width * (0.35 + alpha * 0.65);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    e.points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
  } else if (e.type === "ring") {
    ctx.strokeStyle = e.color;
    ctx.lineWidth = e.width * (0.45 + alpha);
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.stroke();
  } else if (e.type === "particle") {
    ctx.fillStyle = e.color;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r * (0.4 + alpha), 0, Math.PI * 2);
    ctx.fill();
  } else if (e.type === "chainSprite") {
    const img = effectImages.chainLightning;
    const dx = e.x2 - e.x1;
    const dy = e.y2 - e.y1;
    const len = Math.hypot(dx, dy);
    ctx.translate((e.x1 + e.x2) / 2, (e.y1 + e.y2) / 2);
    ctx.rotate(Math.atan2(dy, dx));
    if (img?.complete && img.naturalWidth) {
      ctx.globalAlpha = alpha * 0.78;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, -len * 0.55, -len * 0.23, len * 1.1, len * 0.46);
      ctx.imageSmoothingEnabled = false;
    } else {
      ctx.strokeStyle = "rgba(120,200,255,.9)";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(-len / 2, 0);
      ctx.lineTo(len / 2, 0);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawMagicOrbProjectile(pr) {
  ctx.save();
  ctx.translate(pr.x, pr.y);
  const radius = Math.max(6, pr.r || 6);
  const color = pr.color || "#b9a0ff";
  const glow = ctx.createRadialGradient(0, 0, radius * 0.2, 0, 0, radius * 2.3);
  glow.addColorStop(0, "rgba(255,255,255,.95)");
  glow.addColorStop(0.35, color);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.92)";
  ctx.beginPath();
  ctx.arc(-radius * 0.28, -radius * 0.28, radius * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawArrowProjectile(pr) {
  requestAssetImage(arrowImage);
  ctx.save();
  ctx.translate(pr.x, pr.y);
  ctx.rotate(pr.angle ?? Math.atan2(pr.vy || 0, pr.vx || 1));
  if (arrowImage.complete && arrowImage.naturalWidth) {
    ctx.rotate(Math.PI / 4);
    ctx.drawImage(arrowImage, -18, -18, 36, 36);
  } else {
    ctx.strokeStyle = "#a77a43";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(11, 0); ctx.stroke();
    ctx.fillStyle = "#e9e2cb";
    ctx.beginPath(); ctx.moveTo(17, 0); ctx.lineTo(8, -4); ctx.lineTo(8, 4); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#eee1b9";
    ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(-15, -4); ctx.moveTo(-9, 0); ctx.lineTo(-15, 4); ctx.stroke();
  }
  ctx.restore();
}

function drawProjectile(pr) {
  if (!pr.kind || pr.kind === "spiritBolt" || pr.kind === "fireballSkill") {
    if (pr.pierce && pr.element === "physical") drawArrowProjectile(pr);
    else drawMagicOrbProjectile(pr);
    return;
  }
  if (pr.kind === "boulder") {
    drawBoulderProjectile(pr);
    return;
  }
  if (pr.kind === "lotusMeteor" || pr.kind === "playerMeteor") {
    drawLotusMeteor(pr);
    return;
  }
  if (pr.kind === "furnaceOrb") {
    drawFurnaceOrb(pr);
    return;
  }
  if (pr.kind === "furnaceFireball") {
    drawFurnaceFireball(pr);
    return;
  }
  if (pr.kind === "fireballSkill") {
    ctx.save();
    ctx.strokeStyle = "rgba(255,86,24,.42)";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pr.px, pr.py);
    ctx.lineTo(pr.x, pr.y);
    ctx.stroke();
    ctx.translate(pr.x, pr.y);
    ctx.rotate(pr.angle || 0);
    const img = effectImages.fireball;
    if (img?.complete && img.naturalWidth) {
      ctx.globalAlpha = 0.78;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, -30, -30, 60, 60);
      ctx.imageSmoothingEnabled = false;
    } else {
      drawCircle(0, 0, pr.r + 4, "rgba(255,118,28,.92)");
    }
    ctx.restore();
    return;
  }
  if (pr.kind === "bloodSpear") {
    ctx.save();
    ctx.strokeStyle = "rgba(255,42,60,.42)";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pr.px, pr.py);
    ctx.lineTo(pr.x, pr.y);
    ctx.stroke();
    ctx.translate(pr.x, pr.y);
    ctx.rotate((pr.angle || 0));
    const img = effectImages.bloodSpear;
    if (img?.complete && img.naturalWidth) {
      ctx.globalAlpha = 0.74;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, -66, -42, 132, 84);
      ctx.imageSmoothingEnabled = false;
    } else {
      drawCircle(0, 0, pr.r + 4, "rgba(255,42,60,.86)");
    }
    ctx.restore();
    return;
  }
  if (pr.kind === "blackPlague") {
    ctx.save();
    ctx.strokeStyle = "rgba(158,70,220,.38)";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pr.px, pr.py);
    ctx.lineTo(pr.x, pr.y);
    ctx.stroke();
    ctx.translate(pr.x, pr.y);
    ctx.rotate((pr.spin || 0) + (pr.angle || 0));
    ctx.shadowColor = "rgba(190,82,255,.85)";
    ctx.shadowBlur = 18;
    drawCircle(0, 0, pr.r + 5, "rgba(160,54,230,.86)");
    ctx.fillStyle = "rgba(242,192,255,.9)";
    ctx.beginPath();
    ctx.arc(4, -3, pr.r * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }
  if (pr.kind === "spiritBolt") {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = "rgba(180,218,255,.35)";
    ctx.globalAlpha = 0.76;
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pr.px, pr.py);
    ctx.lineTo(pr.x, pr.y);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.translate(pr.x, pr.y);
    ctx.rotate((pr.angle || 0) + Math.PI / 2);
    drawCleanSpirit(pr.size || 30, state.time * 4 + (pr.phase || 0), 0.92);
    ctx.restore();
    return;
  }
  if (pr.kind === "fairyBolt" || pr.kind === "pixieOrb") {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    if (pr.trail !== false) {
      ctx.strokeStyle = "rgba(82,255,128,.48)";
      ctx.globalAlpha = 0.82;
      ctx.lineWidth = 10;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(pr.px, pr.py);
      ctx.lineTo(pr.x, pr.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.translate(pr.x, pr.y);
    const pulse = 1 + Math.sin(state.time * 11 + (pr.x + pr.y) * 0.02) * 0.12;
    const aura = ctx.createRadialGradient(0, 0, 1, 0, 0, pr.r * 2.85);
    aura.addColorStop(0, "rgba(236,255,241,1)");
    aura.addColorStop(0.32, "rgba(78,255,132,.94)");
    aura.addColorStop(0.7, "rgba(20,210,98,.58)");
    aura.addColorStop(1, "rgba(8,132,72,0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, pr.r * 2.7 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
    ctx.shadowColor = "rgba(42,255,122,.96)";
    ctx.shadowBlur = 20;
    drawCircle(0, 0, pr.r * pulse, "rgba(72,244,122,.98)");
    ctx.strokeStyle = "rgba(164,255,188,.92)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, pr.r * 1.35 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.86)";
    ctx.beginPath();
    ctx.arc(-pr.r * 0.35, -pr.r * 0.35, pr.r * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.strokeStyle = pr.color;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = pr.pierce ? 5 : 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(pr.px, pr.py);
  ctx.lineTo(pr.x, pr.y);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.translate(pr.x, pr.y);
  ctx.rotate(pr.angle || 0);
  ctx.fillStyle = pr.color;
  if (pr.pierce) {
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(-10, -5);
    ctx.lineTo(-6, 0);
    ctx.lineTo(-10, 5);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, pr.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBoulderProjectile(pr) {
  ctx.save();
  ctx.strokeStyle = "rgba(58,42,31,.45)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(pr.px, pr.py);
  ctx.lineTo(pr.x, pr.y);
  ctx.stroke();
  ctx.translate(pr.x, pr.y);
  ctx.rotate(pr.spin || 0);
  ctx.fillStyle = "#8f7658";
  ctx.strokeStyle = "#3b2a21";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(12, -2);
  ctx.lineTo(5, -12);
  ctx.lineTo(-9, -9);
  ctx.lineTo(-13, 3);
  ctx.lineTo(-4, 12);
  ctx.lineTo(9, 9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "rgba(220,188,132,.75)";
  ctx.fillRect(-3, -8, 8, 4);
  ctx.restore();
}

function drawFurnaceFireball(pr) {
  ctx.save();
  const heat = 0.7 + Math.sin((pr.spin || 0) * 1.7) * 0.18;
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = "rgba(255,96,28,.42)";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(pr.px, pr.py);
  ctx.lineTo(pr.x, pr.y);
  ctx.stroke();
  ctx.translate(pr.x, pr.y);
  ctx.rotate((pr.spin || 0) + pr.angle);
  ctx.shadowColor = "rgba(255,94,24,.95)";
  ctx.shadowBlur = 18;
  ctx.fillStyle = "rgba(255,88,25,.95)";
  ctx.beginPath();
  ctx.arc(0, 0, pr.r * 1.25 * heat, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,218,83,.95)";
  ctx.beginPath();
  ctx.arc(2, -2, pr.r * 0.65, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,226,112,.8)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-pr.r * 1.6, 0);
  ctx.lineTo(-pr.r * 0.3, -pr.r * 0.55);
  ctx.lineTo(pr.r * 0.7, -pr.r * 0.12);
  ctx.stroke();
  ctx.restore();
}

function drawLotusMeteor(pr) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = "rgba(255,92,32,.45)";
  ctx.lineWidth = pr.kind === "playerMeteor" ? 16 : 12;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(pr.px, pr.py);
  ctx.lineTo(pr.x, pr.y);
  ctx.stroke();
  ctx.translate(pr.x, pr.y);
  ctx.rotate((pr.angle || 0) + Math.PI * 1.25);
  ctx.shadowColor = "rgba(255,98,24,.95)";
  ctx.shadowBlur = 22;
  const img = effectImages.meteor;
  const size = pr.kind === "playerMeteor" ? 98 : 74;
  if (img?.complete && img.naturalWidth) {
    ctx.globalAlpha = 0.88;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(img, -size * 0.62, -size * 0.62, size * 1.24, size * 1.24);
    ctx.imageSmoothingEnabled = false;
  } else {
    ctx.fillStyle = "rgba(98,42,28,.95)";
    ctx.beginPath();
    ctx.moveTo(18, 0);
    ctx.lineTo(4, -15);
    ctx.lineTo(-16, -9);
    ctx.lineTo(-19, 8);
    ctx.lineTo(3, 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255,116,30,.9)";
    ctx.beginPath();
    ctx.arc(2, -1, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawEnemyShot(s) {
  if (s.kind !== "rock") {
    drawArrowProjectile(s);
    return;
  }
  ctx.save();
  if (s.kind === "rock") {
    requestAssetImage(stoneImage);
    ctx.strokeStyle = "rgba(62,45,32,.42)";
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(s.px, s.py);
    ctx.lineTo(s.x, s.y);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.translate(s.x, s.y);
    ctx.rotate(s.spin || 0);
    if (stoneImage.complete && stoneImage.naturalWidth) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(stoneImage, -18, -18, 36, 36);
      ctx.imageSmoothingEnabled = true;
    } else {
      ctx.fillStyle = "#927354";
      ctx.strokeStyle = "#3d2b21";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(13, -2);
      ctx.lineTo(5, -12);
      ctx.lineTo(-10, -8);
      ctx.lineTo(-13, 4);
      ctx.lineTo(-3, 13);
      ctx.lineTo(10, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    return;
  }
  ctx.strokeStyle = s.color;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(s.px, s.py);
  ctx.lineTo(s.x, s.y);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.translate(s.x, s.y);
  ctx.rotate(s.angle || 0);
  if (arrowImage.complete && arrowImage.naturalWidth) {
    ctx.rotate(Math.PI / 4);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(arrowImage, -18, -18, 36, 36);
    ctx.imageSmoothingEnabled = true;
  } else {
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.moveTo(9, 0);
    ctx.lineTo(-7, -5);
    ctx.lineTo(-5, 0);
    ctx.lineTo(-7, 5);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawCircle(x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function drawTopHud() {
  const p = state.player;
  ctx.fillStyle = "rgba(0,0,0,.35)";
  ctx.fillRect(22, 20, 410, 62);
  ctx.fillStyle = "#e7f7ef";
  ctx.font = "18px Microsoft YaHei";
  ctx.fillText(t("terrainLine", { name: localizeText(state.terrain.name), note: localizeText(state.terrain.note) }), 38, 46);
  ctx.fillStyle = "#ff6666";
  ctx.fillRect(38, 58, 180 * p.hp / p.maxHp, 8);
  ctx.fillStyle = "#61d5ff";
  ctx.fillRect(38, 70, 180 * p.xp / p.next, 6);
  ctx.fillStyle = "#f7f7f7";
  ctx.font = "13px Microsoft YaHei";
  ctx.fillText(`Lv.${p.level}  ${Math.floor(state.time)}s  (${Math.floor(p.x)}, ${Math.floor(p.y)})`, 232, 72);
  ctx.fillStyle = "rgba(0,0,0,.55)";
  ctx.fillRect(22, 86, 410, 25);
  ctx.fillStyle = "#ffd98a";
  if (isBlackMarketActive()) {
    const market = state.blackMarket;
    const angle = Math.atan2(market.y - p.y, market.x - p.x);
    const arrow = ["→", "↘", "↓", "↙", "←", "↖", "↑", "↗"][(Math.round(angle / (Math.PI / 4)) + 8) % 8];
    ctx.fillText(`${arrow} ${uiText("商店 / 洗点营地", "Shop / Retrainer camp")} ${Math.round(dist(p, market))}m · ${state.gold}G`, 38, 104);
  } else ctx.fillText(`${uiText("商店与洗点师抵达", "Camp arrives in")} ${Math.max(0, Math.ceil(MARKET_START_TIME - state.time))}s · ${state.gold}G`, 38, 104);
}

function syncHud() {
  const p = state.player;
  applyStaticLanguage();
  statsEl.innerHTML = `
    <dt>${t("statClass")}</dt><dd>${localizeClassName(state.classId)}</dd>
    <dt>${t("statHp")}</dt><dd>${Math.ceil(p.hp)} / ${p.maxHp}</dd>
    <dt>${t("statLevel")}</dt><dd>${p.level}</dd>
    <dt>${t("statTime")}</dt><dd>${Math.floor(state.time)}s</dd>
    <dt>${t("statGold")}</dt><dd>${Math.floor(state.gold || 0)}</dd>
    <dt>${t("statGrowth")}</dt><dd>+${Math.round((timeGrowth() - 1) * 100)}%</dd>
    <dt>${t("statFollowers")}</dt><dd>${permanentFollowerCount()} / ${followerLimit()}</dd>
    <dt>${t("statInnate")}</dt><dd>${localizeClassInnate(state.classId)}</dd>
    <dt>${t("statAura")}</dt><dd>+${Math.round(((p.followerAttackAura || 0) + (p.classFollowerAttackAura || 0)) * 100)}% ${t("creatureAttack")}</dd>
    <dt>${t("statMonsters")}</dt><dd>${state.monsters.length}</dd>
  `;
  skillsEl.innerHTML = Object.values(state.skills).filter(s => skillBook[s.id]).map(s => `<li><span>${localizeSkillName(s.id)}</span><b>Lv.${s.level}</b></li>`).join("");
  const followerSummary = Object.values(state.followers.reduce((acc, f) => {
    acc[f.id] ||= { name: localizeCreatureName(f.name), tier: f.tier, count: 0, hp: 0, maxHp: 0 };
    acc[f.id].count++;
    acc[f.id].hp += Math.max(0, f.hp || 0);
    acc[f.id].maxHp += f.maxHp || 0;
    return acc;
  }, {}));
  followersEl.innerHTML = followerSummary.length ? followerSummary.map(f => `<li><span>${f.name} x${f.count}</span><b>T${f.tier} ${Math.ceil(f.hp)}/${Math.ceil(f.maxHp)}</b></li>`).join("") : `<li><span>${t("none")}</span><b>-</b></li>`;
  renderPlainItemList([...state.items.slice(-8).map(localizeItemLine), ...state.artifacts.map(a => t("artifactLabel", { name: localizeGearName(a) }))].slice(-10));
}
function renderPlainItemList(items) {
  itemsEl.innerHTML = "";
  const emptyLabel = t("none");
  const rows = items.length ? items : [emptyLabel];
  for (const item of rows) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = String(item).replace(/<[^>]*>/g, "");
    const b = document.createElement("b");
    b.textContent = item === emptyLabel ? "-" : "";
    li.appendChild(span);
    li.appendChild(b);
    itemsEl.appendChild(li);
  }
}
function esc(text) {
  return String(text ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function guideCard(title, body) {
  return `<div class="guide-card"><b>${esc(title)}</b>${esc(body)}</div>`;
}

function drawFurnaceOrb(pr) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = "rgba(255,118,32,.3)";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(pr.px, pr.py);
  ctx.lineTo(pr.x, pr.y);
  ctx.stroke();
  ctx.translate(pr.x, pr.y);
  const pulse = 1 + Math.sin(state.time * 17 + (pr.spin || 0)) * 0.12;
  const aura = ctx.createRadialGradient(0, 0, 1, 0, 0, pr.r * 2.8);
  aura.addColorStop(0, "rgba(255,255,224,1)");
  aura.addColorStop(0.22, "rgba(255,218,86,.96)");
  aura.addColorStop(0.55, "rgba(255,82,20,.68)");
  aura.addColorStop(1, "rgba(170,18,4,0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, pr.r * 2.7 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  ctx.shadowColor = "rgba(255,92,20,.95)";
  ctx.shadowBlur = 17;
  ctx.fillStyle = "rgba(255,132,28,.98)";
  ctx.beginPath();
  ctx.arc(0, 0, pr.r * 1.08 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,245,184,.94)";
  ctx.beginPath();
  ctx.arc(-pr.r * 0.28, -pr.r * 0.32, pr.r * 0.38, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,225,112,.9)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, pr.r * 1.42 * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function renderGuideContent() {
  if (!guideContent) return;
  const tabs = [
    ["guide", t("codexGuide")],
    ["items", t("codexItems")],
    ["creatures", t("codexCreatures")],
    ["fusions", t("codexFusions")]
  ];
  const tabHtml = `<nav class="codex-tabs">${tabs.map(([id, label]) => `<button type="button" data-codex-tab="${id}" class="${activeCodexTab === id ? "active" : ""}">${esc(label)}</button>`).join("")}</nav>`;

  let content = "";
  if (activeCodexTab === "items") {
    const gearCards = gearBook.map(gear => {
      const rarity = gearRarityInfo[gear.rarity] || gearRarityInfo.common;
      return `<div class="guide-card rarity-${esc(gear.rarity)}"><b>${esc(localizeGearName(gear))}</b><span style="color:${rarity.color}">${esc(rarityLabel(gear.rarity))}</span><small>${esc(localizeGearDesc(gear))}</small></div>`;
    }).join("");
    const artifactCards = artifactBook.map(item => `<div class="guide-card rarity-legendary"><b>${esc(localizeGearName(item))}</b><span style="color:${gearRarityInfo.legendary.color}">${esc(t("artifactKind"))}</span><small>${esc(localizeGearDesc(item))}</small></div>`).join("");
    content = `<section class="guide-section"><h3>${esc(t("codexItems"))} · ${gearBook.length + artifactBook.length}</h3><div class="guide-grid codex-grid">${gearCards}${artifactCards}</div></section>`;
  } else if (activeCodexTab === "creatures") {
    const creatureStats = (kind, m, rewardLabel = t("creatureAttack")) => `${kind} · ${t("creatureLife")} ${m[2]} · ${t("creatureSpeed")} ${m[3]} · ${rewardLabel} ${m[4]}`;
    const normalCards = monsterBook.map(m => guideCard(localizeCreatureName(m[0]), creatureStats(t("creatureNormal"), m))).join("");
    const eliteCards = eliteBook.map(m => guideCard(localizeCreatureName(m[0]), creatureStats(t("creatureElite"), m))).join("");
    const bossCards = bossBook.map(m => guideCard(localizeCreatureName(m[0]), creatureStats(t("creatureBoss"), m, t("creatureReward")))).join("")
      + guideCard(localizeCreatureName("奇美拉"), `${t("creatureWorldBoss")} · ${localizeSkillName("fireBreath")} · ${localizeSkillName("poisonCloud")} · ${localizeText("冲锋")}`)
      + guideCard(localizeCreatureName("提丰"), `${t("creatureWorldBoss")} · ${localizeSkillName("earthquake")} · ${localizeSkillName("fireBreath")} · ${localizeSkillName("meteor")} · ${localizeSkillName("cleave")}`);
    const followerCards = followersBook.map(f => guideCard(localizeCreatureName(f.name), `${t("creatureFollower")} · ${t("creatureTier")} ${f.tier} · ${t("creatureElement")} ${localizeElement(f.element)} · ${t("creatureAttack")} ${f.damage} · ${t("creatureRange")} ${f.range}`)).join("");
    content = `
      <section class="guide-section"><h3>${esc(t("sectionNormalMonsters"))}</h3><div class="guide-grid codex-grid">${normalCards}</div></section>
      <section class="guide-section"><h3>${esc(t("sectionEliteBosses"))}</h3><div class="guide-grid codex-grid">${eliteCards}${bossCards}</div></section>
      <section class="guide-section"><h3>${esc(t("sectionFollowersSummons"))}</h3><div class="guide-grid codex-grid">${followerCards}</div></section>`;
  } else if (activeCodexTab === "fusions") {
    const fusionCards = fusionRecipes.map(([name, req, effect]) => `<div class="guide-card fusion-card"><b>${esc(localizeText(name))}</b><span>${esc(localizeItemLine(req))}</span><small>${esc(localizeText(effect))}</small></div>`).join("");
    content = `<section class="guide-section"><h3>${esc(t("codexFusions"))} · ${fusionRecipes.length}</h3><div class="guide-grid codex-grid">${fusionCards}</div></section>`;
  } else {
  const classCards = Object.keys(classBook).map(id => guideCard(localizeClassName(id), `${localizeClassInnate(id)}: ${localizeClassDesc(id)}`)).join("");
  const fusionCards = fusionRecipes.map(([name, req, effect]) => guideCard(localizeText(name), `${localizeItemLine(req)}. ${localizeText(effect)}`)).join("");
  const rarityCards = Object.entries(gearRarityInfo)
    .map(([id, info]) => guideCard(rarityLabel(id), t("dropWeight", { weight: info.weight })))
    .join("");
  const starterSkills = Object.entries(skillBook)
    .filter(([, s]) => !s.type?.includes("fusion"))
    .slice(0, 18)
    .map(([id]) => guideCard(localizeSkillName(id), localizeSkillDesc(id)))
    .join("");
    content = `
    <section class="guide-section">
      <h3>${esc(t("controlsGoal"))}</h3>
      <div class="guide-grid">
        ${guideCard(t("movement"), t("movementBody"))}
        ${guideCard(t("pause"), t("pauseBody"))}
        ${guideCard(t("blackMarket"), t("blackMarketBody"))}
        ${guideCard(uiText("流派构筑", "Build crafting"), uiText("升级默认四个技能选项，保底已学技能或可用合成；随从单独招募。每次升级可免费重抽一次，也可付费从完整技能目录定向选择。", "Four skill offers prioritize learned skills and eligible fusions. Followers have a separate tab. One free reroll per level, or pay for any eligible skill."))}
        ${guideCard(uiText("洗点与成长", "Retraining and progression"), uiText("洗点保留等级、装备、随从和职业初始技能，返还已投入技能等级；合成也返还技能等级，不返还已献祭随从。20 级后怪物更强，经验更多；后期升级需求改为平滑增长。", "Retraining keeps level, gear, followers and class starters. Invested and consumed fusion ranks are refunded; sacrificed followers are not. After level 20, tougher enemies award more XP, with a smoother late-game XP curve."))}
        ${guideCard(t("survivalLoop"), t("survivalLoopBody"))}
      </div>
    </section>
    <section class="guide-section"><h3>${esc(t("classes"))}</h3><div class="guide-grid">${classCards}</div></section>
    <section class="guide-section"><h3>${esc(t("fusionSkills"))}</h3><div class="guide-grid">${fusionCards}</div></section>
    <section class="guide-section"><h3>${esc(t("gearRarity"))}</h3><div class="guide-grid">${rarityCards}</div></section>
    <section class="guide-section"><h3>${esc(t("skillExamples"))}</h3><div class="guide-grid">${starterSkills}</div></section>
  `;
  }
  guideContent.innerHTML = tabHtml + content;
  guideContent.querySelectorAll("[data-codex-tab]").forEach(button => {
    button.addEventListener("click", () => {
      activeCodexTab = button.dataset.codexTab || "guide";
      renderGuideContent();
    });
  });
}

function openGuide() {
  if (!guidePanel) return;
  renderGuideContent();
  guideWasPaused = !!state?.paused;
  if (state?.running) state.paused = true;
  settingsPanel?.classList.add("hidden");
  guidePanel.classList.remove("hidden");
}

function closeGuidePanel() {
  if (!guidePanel) return;
  guidePanel.classList.add("hidden");
  if (state?.running && !guideWasPaused) state.paused = false;
}

function loop(now) {
  const dt = Math.min(0.08, (now - state.last) / 1000);
  const rawFrameMs = Math.max(0, now - (state.frameStamp || now));
  state.frameStamp = now;
  state.frameEma = state.frameEma ? state.frameEma * 0.94 + rawFrameMs * 0.06 : rawFrameMs;
  if (now - (state.perfCheckAt || 0) > 1400) {
    state.perfCheckAt = now;
    if (state.frameEma > 28) state.perfLevel = 2;
    else if (state.frameEma > 21) state.perfLevel = Math.max(state.perfLevel || 0, 1);
    else if (state.frameEma < 18) state.perfLevel = Math.max(0, (state.perfLevel || 0) - 1);
    state.perfLevel = Math.max(state.perfLevel || 0, qualityFloor());
  }
  state.last = now;
  update(dt);
  draw();
  if (Math.floor(now / 700) !== Math.floor((now - dt * 1000) / 700)) syncHud();
  requestAnimationFrame(loop);
}

function makeRunSummary() {
  if (!state?.player) return null;
  const skills = Object.values(state.skills || {})
    .filter(s => skillBook[s.id])
    .map(s => `${localizeSkillName(s.id)} Lv.${s.level}`)
    .slice(0, 12);
  const followers = Object.values((state.followers || []).reduce((acc, f) => {
    if (f.summoned) return acc;
    acc[f.id] ||= { name: localizeCreatureName(f.name), tier: f.tier, count: 0 };
    acc[f.id].count += 1;
    return acc;
  }, {})).map(f => `${f.name} T${f.tier} x${f.count}`);
  const artifacts = (state.artifacts || []).map(localizeGearName);
  const items = (state.items || []).slice(-10).map(localizeItemLine);
  const topDamage = Object.entries(state.damageStats || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, amount]) => `${localizeText(name)} ${formatDamageAmount(amount)}`);
  const seconds = Math.floor(state.time || 0);
  const level = state.player.level || 1;
  const kills = state.kills || 0;
  const gold = Math.floor(state.gold || 0);
  return {
    seconds,
    level,
    kills,
    gold,
    classId: state.classId,
    className: localizeClassName(state.classId),
    score: Math.round(seconds * 10 + level * 120 + kills * 4 + gold + artifacts.length * 300),
    skills,
    followers,
    artifacts,
    items,
    topDamage
  };
}

function settlementList(items) {
  const values = items?.length ? items : [t("settlementNone")];
  return values.map(item => `<span>${esc(item)}</span>`).join("");
}

function renderSettlement(summary) {
  if (!classPanel) return;
  if (!summary) {
    classPanel.classList.add("hidden");
    return;
  }
  classPanel.innerHTML = `
    <div class="settlement">
      <div class="settlement-title">${esc(t("settlementTitle"))}</div>
      <div class="settlement-grid">
        <div><b>${esc(t("settlementSurvived"))}</b><strong>${esc(t("secondsShort", { seconds: summary.seconds }))}</strong></div>
        <div><b>${esc(t("settlementLevel"))}</b><strong>Lv.${summary.level}</strong></div>
        <div><b>${esc(t("settlementKills"))}</b><strong>${summary.kills}</strong></div>
        <div><b>${esc(t("settlementGold"))}</b><strong>${summary.gold}</strong></div>
        <div><b>${esc(t("settlementScore"))}</b><strong>${summary.score}</strong></div>
      </div>
      <div class="settlement-section"><b>${esc(t("settlementDamage"))}</b><div>${settlementList(summary.topDamage)}</div></div>
      <div class="settlement-section"><b>${esc(t("settlementSkills"))}</b><div>${settlementList(summary.skills)}</div></div>
      <div class="settlement-section"><b>${esc(t("settlementFollowers"))}</b><div>${settlementList(summary.followers)}</div></div>
      <div class="settlement-section"><b>${esc(t("settlementItems"))}</b><div>${settlementList(summary.items)}</div></div>
      <div class="settlement-section"><b>${esc(t("settlementArtifacts"))}</b><div>${settlementList(summary.artifacts)}</div></div>
    </div>`;
  classPanel.classList.remove("hidden");
}

function exitGame() {
  if (!confirm(t("menuExitConfirm"))) return;
  if (state) {
    state.running = false;
    state.paused = false;
  }
  startPanel?.classList.add("exit-requested");
  const subtitle = startPanel?.querySelector("p");
  if (subtitle) subtitle.textContent = t("menuExitNotice");
  try { window.close(); } catch {}
}

function renderStartMenu(summary = null) {
  applyStaticLanguage();
  startPanel?.classList.remove("exit-requested");
  startPanel?.classList.remove("class-selecting");
  if (!summary) classPanel?.classList.add("hidden");
  const save = loadSavedGame();
  const title = startPanel.querySelector("h1");
  const subtitle = startPanel.querySelector("p");
  title.textContent = summary ? t("runComplete") : t("title");
  if (summary) {
    subtitle.textContent = t("runSummary", summary);
  } else if (save) {
    subtitle.textContent = t("saveFound", {
      className: localizeText(save.className || t("unknownClass")),
      seconds: Math.floor(save.time || 0),
      level: save.player?.level || 1
    });
  } else {
    subtitle.textContent = t("startSubtitle");
  }
  renderSettlement(summary);
  if (!startActions) return;
  startActions.innerHTML = "";
  const addMenuButton = (label, className, handler, disabled = false) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `menu-button ${className}`;
    button.textContent = label;
    button.disabled = disabled;
    if (!disabled) button.addEventListener("click", handler);
    startActions.appendChild(button);
  };
  addMenuButton(t("menuStart"), "menu-start", showClassSelect);
  addMenuButton(t("continue"), "menu-continue", continueGame, !save || !!summary);
  addMenuButton(t("menuCodex"), "menu-codex", openGuide);
  addMenuButton(t("settingsButton"), "menu-settings", openSettings);
  addMenuButton(t("menuExit"), "menu-exit", exitGame);
}

function showClassSelect() {
  if (!classPanel || !startActions) {
    startWithClass("elementMage");
    return;
  }
  unlockAudio();
  playSfx("menu");
  startActions.innerHTML = "";
  startPanel?.classList.add("class-selecting");
  classPanel.innerHTML = `
    <div class="class-title">${esc(t("chooseClass"))}</div>
    <div class="class-select-layout">
      <div class="class-choice-list"></div>
      <section class="class-preview" aria-live="polite"></section>
    </div>
    <div class="class-selection-actions">
      <button type="button" class="class-confirm"></button>
      <button type="button" class="secondary class-back"></button>
    </div>`;
  const choiceList = classPanel.querySelector(".class-choice-list");
  const preview = classPanel.querySelector(".class-preview");
  const confirmBtn = classPanel.querySelector(".class-confirm");
  const backBtn = classPanel.querySelector(".class-back");
  const cards = new Map();
  let selectedId = "elementMage";

  const selectClass = id => {
    selectedId = id;
    const cls = classBook[id];
    for (const [cardId, card] of cards) {
      const active = cardId === id;
      card.classList.toggle("selected", active);
      card.setAttribute("aria-pressed", String(active));
    }
    preview.innerHTML = `
      <div class="class-preview-label">${esc(t("classPreview"))}</div>
      <img src="./assets/classes/${cls.icon.replace(/\.png$/i, ".webp")}" alt="${esc(localizeClassName(id))}">
      <div class="class-preview-info">
        <h2>${esc(localizeClassName(id))}</h2>
        <b>${esc(localizeClassInnate(id))}</b>
        <p>${esc(localizeClassDesc(id))}</p>
      </div>`;
  };

  for (const [id, cls] of Object.entries(classBook)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "class-choice";
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = `<img loading="lazy" decoding="async" src="./assets/classes/${cls.icon.replace(/\.png$/i, ".webp")}" alt=""><span><b>${esc(localizeClassName(id))}</b><small>${esc(localizeClassInnate(id))}</small></span>`;
    btn.addEventListener("click", () => selectClass(id));
    btn.addEventListener("focus", () => selectClass(id));
    cards.set(id, btn);
    choiceList.appendChild(btn);
  }
  confirmBtn.textContent = t("classConfirm");
  confirmBtn.addEventListener("click", () => startWithClass(selectedId));
  backBtn.textContent = t("back");
  backBtn.addEventListener("click", () => renderStartMenu());
  selectClass(selectedId);
  classPanel.classList.remove("hidden");
  startPanel.querySelector("p").textContent = t("overwriteSave");
}
function showOnboardingIfNeeded() {
  let completed = false;
  try { completed = localStorage.getItem(ONBOARDING_KEY) === "done"; } catch {}
  if (completed || !onboardingHint) return;
  onboardingTimer = window.setTimeout(() => dismissOnboarding(), 10000);
  applyStaticLanguage();
  onboardingHint.classList.remove("hidden");
}

function dismissOnboarding() {
  if (!onboardingHint || onboardingHint.classList.contains("hidden")) return;
  onboardingHint.classList.add("hidden");
  if (onboardingTimer) window.clearTimeout(onboardingTimer);
  onboardingTimer = 0;
  try { localStorage.setItem(ONBOARDING_KEY, "done"); } catch {}
}

async function startWithClass(classId) {
  unlockAudio();
  playSfx("menu");
  await ensureRunAssets(classId);
  clearSave();
  state = newState(classId);
  applySettings();
  state.running = true;
  startPanel.classList.add("hidden");
  levelPanel.classList.add("hidden");
  pausePanel?.classList.add("hidden");
  if (classPanel) classPanel.classList.add("hidden");
  saveGame();
  showOnboardingIfNeeded();
  syncHud();
}

async function continueGame() {
  const save = loadSavedGame();
  if (!save) {
    renderStartMenu();
    return;
  }
  unlockAudio();
  playSfx("menu");
  await ensureRunAssets(save.classId || "elementMage");
  state = restoreState(save);
  applySettings();
  startPanel.classList.add("hidden");
  levelPanel.classList.add("hidden");
  pausePanel?.classList.add("hidden");
  if (classPanel) classPanel.classList.add("hidden");
  syncHud();
  if (state.pendingLevelChoices > 0) openLevelChoices("skills", state.upgradeOfferIds);
}

window.addEventListener("keydown", e => {
  if (rebindingAction) {
    e.preventDefault();
    setKeyBinding(rebindingAction, e.code);
    return;
  }
  keys.add(e.code);
  if (isKeyAction(e.code, "settings")) {
    if (settingsPanel && !settingsPanel.classList.contains("hidden")) closeSettingsPanel();
    else openSettings();
  }
  if (isKeyAction(e.code, "guide")) {
    if (guidePanel && !guidePanel.classList.contains("hidden")) closeGuidePanel();
    else openGuide();
  }
  if (isKeyAction(e.code, "interact")) {
    if (canOpenRespecNpc()) openRespecNpc();
    else if (canOpenSacrificeAltar()) openSacrificeAltar();
    else if (canOpenBlackMarket()) {
      state.blackMarket.wasNear = true;
      openBlackMarket();
    }
  }
  if (isKeyAction(e.code, "pause") && state?.running) {
    if (pausePanel && !pausePanel.classList.contains("hidden")) closePauseMenu();
    else openPauseMenu();
  }
  if ([keyFor("pause"), keyFor("up"), keyFor("down"), keyFor("left"), keyFor("right"), "Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) e.preventDefault();
});
window.addEventListener("keyup", e => keys.delete(e.code));
closeGuide?.addEventListener("click", closeGuidePanel);
closeSettings?.addEventListener("click", closeSettingsPanel);
if (moveStick) {
  const setStick = e => {
    const rect = moveStick.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const max = rect.width * 0.36;
    const len = Math.hypot(dx, dy) || 1;
    const mag = Math.min(1, len / max);
    touchMove.x = (dx / len) * mag;
    touchMove.y = (dy / len) * mag;
    if (moveKnob) moveKnob.style.transform = `translate(calc(-50% + ${touchMove.x * max}px), calc(-50% + ${touchMove.y * max}px))`;
  };
  const resetStick = () => {
    touchMove.x = 0;
    touchMove.y = 0;
    touchMove.active = false;
    touchMove.pointerId = null;
    if (moveKnob) moveKnob.style.transform = "translate(-50%, -50%)";
  };
  moveStick.addEventListener("pointerdown", e => {
    touchMove.active = true;
    touchMove.pointerId = e.pointerId;
    moveStick.setPointerCapture(e.pointerId);
    setStick(e);
    e.preventDefault();
  });
  moveStick.addEventListener("pointermove", e => {
    if (!touchMove.active || e.pointerId !== touchMove.pointerId) return;
    setStick(e);
    e.preventDefault();
  });
  moveStick.addEventListener("pointerup", resetStick);
  moveStick.addEventListener("pointercancel", resetStick);
}
pauseTouch?.addEventListener("click", () => {
  if (!state?.running) return;
  if (pausePanel && !pausePanel.classList.contains("hidden")) closePauseMenu();
  else openPauseMenu();
});
resumeGame?.addEventListener("click", closePauseMenu);
pauseSettings?.addEventListener("click", () => openSettings(true));
restartGame?.addEventListener("click", restartCurrentRun);
returnToTitle?.addEventListener("click", returnCurrentRunToTitle);
languageSelect?.addEventListener("change", e => setLanguage(e.target.value));
document.addEventListener("fullscreenchange", () => {
  if (settingsPanel && !settingsPanel.classList.contains("hidden")) renderSettingsContent();
});
startBtn?.addEventListener("click", () => startWithClass("elementMage"));

function pauseForLifecycle() {
  if (!state?.running) return;
  lifecycleResumePending = !state.paused;
  saveGame();
  state.paused = true;
  keys.clear();
  touchMove.x = 0;
  touchMove.y = 0;
}

function resumeFromLifecycle() {
  if (!state?.running) return;
  state.last = performance.now();
  const blockingPanelOpen = [pausePanel, levelPanel, guidePanel, settingsPanel].some(panel => panel && !panel.classList.contains("hidden"));
  if (lifecycleResumePending && !blockingPanelOpen) state.paused = false;
  lifecycleResumePending = false;
}

function handleAndroidBack() {
  if (settingsPanel && !settingsPanel.classList.contains("hidden")) {
    closeSettingsPanel();
    return true;
  }
  if (guidePanel && !guidePanel.classList.contains("hidden")) {
    closeGuidePanel();
    return true;
  }
  if (pausePanel && !pausePanel.classList.contains("hidden")) {
    returnCurrentRunToTitle();
    return true;
  }
  if (state?.running) {
    openPauseMenu();
    return true;
  }
  return false;
}

window.ElementalSurvivalLifecycle = { pause: pauseForLifecycle, resume: resumeFromLifecycle, back: handleAndroidBack, save: saveGame };
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") pauseForLifecycle();
  else resumeFromLifecycle();
});
window.addEventListener("pagehide", pauseForLifecycle);
window.addEventListener("beforeunload", saveGame);

state = newState();
applySettings();
applyStaticLanguage();
renderStartMenu();
draw();
syncHud();
requestAnimationFrame(loop);


