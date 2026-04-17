import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const CM_TO_WORLD = 0.1;
const THICKNESS_CM = 0.5;
const THICKNESS = THICKNESS_CM * CM_TO_WORLD;
const LIGHT_BOARD_THICKNESS_CM = 2.5;
const LIGHT_BOARD_THICKNESS = LIGHT_BOARD_THICKNESS_CM * CM_TO_WORLD;

const viewport = document.getElementById('viewport');
const watermarkLayer = document.getElementById('watermarkLayer');
const productType = document.getElementById('productType');
const boxSizeCard = document.getElementById('boxSizeCard');
const cabinetSizeCard = document.getElementById('cabinetSizeCard');
const boxImageFields = document.getElementById('boxImageFields');
const cabinetImageFields = document.getElementById('cabinetImageFields');
const doorTypeNote = document.getElementById('doorTypeNote');
const cabinetLayerHeights = document.getElementById('cabinetLayerHeights');
const cabinetWidthInput = document.getElementById('cabinetWidthInput');
const cabinetDepthInput = document.getElementById('cabinetDepthInput');
const cabinetTotalHeightInput = document.getElementById('cabinetTotalHeightInput');
const cabinetLayerCount = document.getElementById('cabinetLayerCount');

const widthInput = document.getElementById('widthInput');
const heightInput = document.getElementById('heightInput');
const depthInput = document.getElementById('depthInput');
const backUpload = document.getElementById('backUpload');
const leftUpload = document.getElementById('leftUpload');
const rightUpload = document.getElementById('rightUpload');
const frontUpload = document.getElementById('frontUpload');
const engravingPosition = document.getElementById('engravingPosition');
const engravingScale = document.getElementById('engravingScale');
const engravingScaleValue = document.getElementById('engravingScaleValue');
const lightBoardToggle = document.getElementById('lightBoardToggle');
const topLightColorsWrap = document.getElementById('topLightColorsWrap');
const bottomLightColorsWrap = document.getElementById('bottomLightColorsWrap');
const topOuterRingColor = document.getElementById('topOuterRingColor');
const topMiddleRingColor = document.getElementById('topMiddleRingColor');
const topInnerRingColor = document.getElementById('topInnerRingColor');
const bottomOuterRingColor = document.getElementById('bottomOuterRingColor');
const bottomMiddleRingColor = document.getElementById('bottomMiddleRingColor');
const bottomInnerRingColor = document.getElementById('bottomInnerRingColor');
const doorType = document.getElementById('doorType');
const doorDemoWrap = document.getElementById('doorDemoWrap');
const doorDemoButton = document.getElementById('doorDemoButton');
const bottomBaseWrap = document.getElementById('bottomBaseWrap');
const bottomBaseType = document.getElementById('bottomBaseType');

const sidebar = document.getElementById('sidebar');
const pageTitle = sidebar?.querySelector('h1');
const pageSub = sidebar?.querySelector('.sub');
const imageCard = document.getElementById('imageCard');
const waBtn = document.querySelector('.wa-btn');
const doorDemoNote = doorDemoWrap?.querySelector('span');

let cabinetBackUploads = document.getElementById('cabinetBackUploads');
let cabinetEngravingUploads = document.getElementById('cabinetEngravingUploads');

/* ---------- UI 樣式 ---------- */
if (!document.getElementById('lks-extra-ui-style')) {
  const style = document.createElement('style');
  style.id = 'lks-extra-ui-style';
  style.textContent = `
    .lks-overlay-card {
      position: absolute;
      z-index: 25;
      border-radius: 14px;
      background: rgba(6, 10, 18, 0.72);
      border: 1px solid rgba(255,255,255,0.10);
      backdrop-filter: blur(12px);
      box-shadow: 0 10px 24px rgba(0,0,0,0.25);
      color: #eaf2ff;
    }
    #sizeSummaryOverlay {
      top: 18px;
      left: 18px;
      width: min(340px, calc(100vw - 48px));
      max-height: 52vh;
      overflow: auto;
      padding: 12px;
    }
    #introOverlay {
      left: 18px;
      bottom: 18px;
      width: min(420px, calc(100vw - 48px));
      max-height: 38vh;
      overflow: auto;
      padding: 12px 14px;
      line-height: 1.55;
      font-size: 12px;
    }
    #sizeSummaryOverlay h3,
    #introOverlay h3 {
      margin: 0 0 8px;
      font-size: 13px;
      color: #fff;
    }
    #sizeSummaryContent {
      display: grid;
      gap: 8px;
      font-size: 12px;
      color: #cdd9f2;
      line-height: 1.5;
    }
    .size-block {
      border: 1px solid rgba(228,97,65,0.22);
      border-radius: 10px;
      padding: 8px 10px;
      background: rgba(255,255,255,0.03);
    }
    .size-title {
      font-size: 12px;
      font-weight: 700;
      color: #fff;
      margin-bottom: 4px;
    }
    .size-line { margin: 2px 0; }
    .stack-row-wrap { display: grid; gap: 6px; margin-bottom: 8px; }
    .stack-row-wrap:last-child { margin-bottom: 0; }
    .layer-inline-size {
      margin-top: 6px;
      font-size: 12px;
      color: var(--muted);
      line-height: 1.45;
      border: 1px dashed rgba(228,97,65,0.24);
      border-radius: 10px;
      padding: 8px 10px;
      background: rgba(255,255,255,0.02);
    }
    .lks-accessory-block {
      display: grid;
      gap: 10px;
      margin-bottom: 12px;
    }
    .lks-switch-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 12px;
      border: 1px solid rgba(228,97,65,0.35);
      border-radius: 12px;
      background: rgba(255,255,255,0.03);
      font-size: 13px;
    }
    .lks-subpanel {
      display: grid;
      gap: 8px;
      padding-left: 6px;
    }
    .lks-check-group {
      display: grid;
      gap: 8px;
    }
    .lks-check-line {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px;
      border: 1px solid rgba(228,97,65,0.22);
      border-radius: 10px;
      background: rgba(255,255,255,0.02);
      font-size: 12px;
    }
    .lks-helper-note {
      font-size: 12px;
      color: var(--muted);
      line-height: 1.5;
      margin-top: -2px;
    }
    .hidden-by-toggle { display: none !important; }

    @media (max-width: 980px) {
      #sizeSummaryOverlay {
        width: min(320px, calc(100vw - 30px));
        top: 12px;
        left: 12px;
      }
      #introOverlay {
        width: min(360px, calc(100vw - 30px));
        left: 12px;
        bottom: 12px;
      }
    }
  `;
  document.head.appendChild(style);
}

/* ---------- DOM 微調 ---------- */
function relabelAndReorderInputs() {
  if (boxSizeCard?.querySelector('h2')) {
    boxSizeCard.querySelector('h2').textContent = '展示盒外尺寸 - 單位cm';
  }
  if (cabinetSizeCard?.querySelector('h2')) {
    cabinetSizeCard.querySelector('h2').textContent = '展示櫃外尺寸 - 單位cm';
  }

  const boxRows = {
    width: widthInput?.closest('.row'),
    height: heightInput?.closest('.row'),
    depth: depthInput?.closest('.row')
  };
  if (boxRows.width && boxRows.depth && boxRows.height && boxSizeCard) {
    boxSizeCard.insertBefore(boxRows.width, boxSizeCard.children[1]);
    boxSizeCard.insertBefore(boxRows.depth, boxRows.width.nextSibling);
    boxSizeCard.insertBefore(boxRows.height, boxRows.depth.nextSibling);
  }
  if (boxRows.width?.querySelector('label')) boxRows.width.querySelector('label').textContent = '長度';
  if (boxRows.depth?.querySelector('label')) boxRows.depth.querySelector('label').textContent = '深度';
  if (boxRows.height?.querySelector('label')) boxRows.height.querySelector('label').textContent = '高度';

  const cabRows = {
    width: cabinetWidthInput?.closest('.row'),
    depth: cabinetDepthInput?.closest('.row'),
    height: cabinetTotalHeightInput?.closest('.row')
  };
  if (cabRows.width && cabRows.depth && cabRows.height && cabinetSizeCard) {
    cabinetSizeCard.insertBefore(cabRows.width, cabinetSizeCard.children[1]);
    cabinetSizeCard.insertBefore(cabRows.depth, cabRows.width.nextSibling);
    cabinetSizeCard.insertBefore(cabRows.height, cabRows.depth.nextSibling);
  }
  if (cabRows.width?.querySelector('label')) cabRows.width.querySelector('label').textContent = '長度';
  if (cabRows.depth?.querySelector('label')) cabRows.depth.querySelector('label').textContent = '深度';
  if (cabRows.height?.querySelector('label')) cabRows.height.querySelector('label').textContent = '總高度';

  const boxNotes = boxSizeCard?.querySelectorAll('.note, .small-note') || [];
  if (boxNotes[0]) boxNotes[0].textContent = '板材厚度為5MM亞加力高清厚板';

  // 刪除舊補充句
  boxSizeCard?.querySelector('.lks-box-extra-note')?.remove();
  cabinetSizeCard?.querySelector('.lks-cab-extra-note')?.remove();

  if (imageCard?.querySelector('h2')) {
    imageCard.querySelector('h2').textContent = '配件區';
  }

  if (doorDemoNote) {
    doorDemoNote.textContent = '趟門可左右開啟。';
  }
}
relabelAndReorderInputs();

/* ---------- 3D 上方尺寸卡 + 左下角介紹 ---------- */
let sizeSummaryOverlay = document.getElementById('sizeSummaryOverlay');
if (!sizeSummaryOverlay) {
  sizeSummaryOverlay = document.createElement('div');
  sizeSummaryOverlay.id = 'sizeSummaryOverlay';
  sizeSummaryOverlay.className = 'lks-overlay-card';
  sizeSummaryOverlay.innerHTML = `
    <h3>尺寸卡</h3>
    <div id="sizeSummaryContent">請輸入尺寸</div>
  `;
  viewport.appendChild(sizeSummaryOverlay);
}
const sizeSummaryContent = document.getElementById('sizeSummaryContent');

let introOverlay = document.getElementById('introOverlay');
if (!introOverlay) {
  introOverlay = document.createElement('div');
  introOverlay.id = 'introOverlay';
  introOverlay.className = 'lks-overlay-card';
  introOverlay.innerHTML = `
    <h3>介紹</h3>
    <div id="introOverlayContent"></div>
  `;
  viewport.appendChild(introOverlay);
}
const introOverlayContent = document.getElementById('introOverlayContent');

const BOX_INTRO_LINES = [
  '🤏🏻 全港唯一使用5MM高清厚板做展示櫃🤏🏻',
  '💫購買任何展示盒或展示櫃附送趟門或磁石門。💫',
  '➕加購優惠➕ 如加購背景或刻字，即免費設計及修圖。',
  '💡 獨立燈板💡 獨立燈板是展示盒和燈板是分體的，方便將來變成疊高展示櫃，燈板亦可隨意變成上燈或下燈🚪',
  '💰 新客戶專屬優惠💰 首次購買即享85折優惠🫶🏻'
];

const CABINET_INTRO_LINES = [
  '🤏🏻 全港唯一使用5MM高清厚板做展示櫃🤏🏻',
  '🚪 首創疊高展示櫃 🚪 意思為一個一個疊高變成展示櫃，結構安全，零入塵！',
  '💫購買任何展示盒或展示櫃附送趟門或磁石門。💫',
  '➕加購優惠➕ 如加購背景或刻字，即免費設計及修圖。',
  '💡 獨立燈板💡 獨立燈板是展示盒和燈板是分體的，燈板可隨意變成上燈或下燈🚪',
  '💰 新客戶專屬優惠💰 首次購買即享85折優惠🫶🏻'
];

function updateTitlesAndIntro() {
  const isBox = productType.value === 'box';
  if (pageTitle) {
    pageTitle.textContent = isBox ? '展示盒模型效果' : '疊高展示櫃模型效果';
  }
  if (pageSub) {
    pageSub.innerHTML = '請輸入尺寸及選擇配件<br>*模型只供參考';
  }
  if (introOverlay?.querySelector('h3')) {
    introOverlay.querySelector('h3').textContent = isBox ? '展示盒介紹' : '展示櫃介紹';
  }
  if (introOverlayContent) {
    introOverlayContent.innerHTML = (isBox ? BOX_INTRO_LINES : CABINET_INTRO_LINES)
      .map(line => `<div>${line}</div>`)
      .join('');
  }
}

/* ---------- 配件 UI ---------- */
const accessoryState = {
  backgroundEnabled: true,
  engravingEnabled: true,
  mirrorEnabled: false,
  mirrors: {
    left: false,
    right: false,
    back: false,
    top: false,
    bottom: false
  },
  stairEnabled: false
};

let togglePanelWrap = document.getElementById('togglePanelWrap');
if (!togglePanelWrap && imageCard) {
  togglePanelWrap = document.createElement('div');
  togglePanelWrap.id = 'togglePanelWrap';
  imageCard.insertBefore(togglePanelWrap, boxImageFields);
}
if (togglePanelWrap) {
  togglePanelWrap.innerHTML = `
    <div class="lks-accessory-block">
      <div class="lks-switch-row">
        <span>背景</span>
        <input id="backgroundToggle" type="checkbox" checked />
      </div>
      <div id="backgroundSubpanel" class="lks-subpanel"></div>
    </div>

    <div class="lks-accessory-block">
      <div class="lks-switch-row">
        <span>刻字</span>
        <input id="engravingToggle" type="checkbox" checked />
      </div>
      <div id="engravingSubpanel" class="lks-subpanel"></div>
    </div>

    <div class="lks-accessory-block">
      <div class="lks-switch-row">
        <span>鏡面</span>
        <input id="mirrorEnabledToggle" type="checkbox" />
      </div>
      <div id="mirrorSubpanel" class="lks-subpanel hidden-by-toggle">
        <div class="lks-check-group" id="mirrorToggleGroup">
          <div class="lks-check-line"><span>左板鏡面</span><input id="mirrorLeft" type="checkbox" /></div>
          <div class="lks-check-line"><span>右板鏡面</span><input id="mirrorRight" type="checkbox" /></div>
          <div class="lks-check-line"><span>背板鏡面</span><input id="mirrorBack" type="checkbox" /></div>
          <div class="lks-check-line"><span>頂板鏡面</span><input id="mirrorTop" type="checkbox" /></div>
          <div class="lks-check-line"><span>底板鏡面</span><input id="mirrorBottom" type="checkbox" /></div>
        </div>
      </div>
    </div>

    <div class="lks-accessory-block">
      <div class="lks-switch-row">
        <span>樓梯</span>
        <input id="stairToggle" type="checkbox" />
      </div>
      <div id="stairSubpanel" class="lks-subpanel hidden-by-toggle">
        <div class="lks-helper-note">如加購客服會協助計算尺寸。</div>
      </div>
    </div>
  `;
}

const backgroundToggle = document.getElementById('backgroundToggle');
const engravingToggle = document.getElementById('engravingToggle');
const mirrorEnabledToggle = document.getElementById('mirrorEnabledToggle');
const mirrorSubpanel = document.getElementById('mirrorSubpanel');
const stairSubpanel = document.getElementById('stairSubpanel');

const mirrorLeft = document.getElementById('mirrorLeft');
const mirrorRight = document.getElementById('mirrorRight');
const mirrorBack = document.getElementById('mirrorBack');
const mirrorTop = document.getElementById('mirrorTop');
const mirrorBottom = document.getElementById('mirrorBottom');
const stairToggle = document.getElementById('stairToggle');

const backgroundSubpanel = document.getElementById('backgroundSubpanel');
const engravingSubpanel = document.getElementById('engravingSubpanel');

function moveExistingFieldsIntoAccessoryPanels() {
  if (backgroundSubpanel && boxImageFields) {
    const boxItems = boxImageFields.querySelectorAll('.upload-item');
    const backItem = boxItems[0];
    const leftItem = boxItems[1];
    const rightItem = boxItems[2];
    if (backItem && !backgroundSubpanel.contains(backItem)) backgroundSubpanel.appendChild(backItem);
    if (leftItem && !backgroundSubpanel.contains(leftItem)) backgroundSubpanel.appendChild(leftItem);
    if (rightItem && !backgroundSubpanel.contains(rightItem)) backgroundSubpanel.appendChild(rightItem);
  }

  if (engravingSubpanel && boxImageFields) {
    const boxItems = boxImageFields.querySelectorAll('.upload-item');
    const frontItem = boxItems[3];
    if (frontItem && !engravingSubpanel.contains(frontItem)) engravingSubpanel.appendChild(frontItem);
  }

  if (cabinetBackUploads && backgroundSubpanel && !backgroundSubpanel.contains(cabinetBackUploads)) {
    backgroundSubpanel.appendChild(cabinetBackUploads);
  }
  if (cabinetEngravingUploads && engravingSubpanel && !engravingSubpanel.contains(cabinetEngravingUploads)) {
    engravingSubpanel.appendChild(cabinetEngravingUploads);
  }
}
moveExistingFieldsIntoAccessoryPanels();

function bindAccessoryControls() {
  if (backgroundToggle) {
    backgroundToggle.addEventListener('change', () => {
      accessoryState.backgroundEnabled = backgroundToggle.checked;
      updateAccessoryFieldVisibility();
      buildCurrentModel();
    });
  }

  if (engravingToggle) {
    engravingToggle.addEventListener('change', () => {
      accessoryState.engravingEnabled = engravingToggle.checked;
      updateAccessoryFieldVisibility();
      buildCurrentModel();
    });
  }

  if (mirrorEnabledToggle) {
    mirrorEnabledToggle.addEventListener('change', () => {
      accessoryState.mirrorEnabled = mirrorEnabledToggle.checked;
      if (!accessoryState.mirrorEnabled) {
        accessoryState.mirrors.left = false;
        accessoryState.mirrors.right = false;
        accessoryState.mirrors.back = false;
        accessoryState.mirrors.top = false;
        accessoryState.mirrors.bottom = false;
        if (mirrorLeft) mirrorLeft.checked = false;
        if (mirrorRight) mirrorRight.checked = false;
        if (mirrorBack) mirrorBack.checked = false;
        if (mirrorTop) mirrorTop.checked = false;
        if (mirrorBottom) mirrorBottom.checked = false;
      }
      updateAccessoryFieldVisibility();
      updateWhatsAppLink();
    });
  }

  const mirrorBindings = [
    [mirrorLeft, 'left'],
    [mirrorRight, 'right'],
    [mirrorBack, 'back'],
    [mirrorTop, 'top'],
    [mirrorBottom, 'bottom']
  ];
  mirrorBindings.forEach(([el, key]) => {
    if (!el) return;
    el.addEventListener('change', () => {
      accessoryState.mirrors[key] = el.checked;
      updateWhatsAppLink();
    });
  });

  if (stairToggle) {
    stairToggle.addEventListener('change', () => {
      accessoryState.stairEnabled = stairToggle.checked;
      updateAccessoryFieldVisibility();
      updateWhatsAppLink();
    });
  }
}
bindAccessoryControls();

function updateAccessoryFieldVisibility() {
  if (backgroundSubpanel) {
    backgroundSubpanel.classList.toggle('hidden-by-toggle', !accessoryState.backgroundEnabled);
  }
  if (engravingSubpanel) {
    engravingSubpanel.classList.toggle('hidden-by-toggle', !accessoryState.engravingEnabled);
  }
  if (mirrorSubpanel) {
    mirrorSubpanel.classList.toggle('hidden-by-toggle', !accessoryState.mirrorEnabled);
  }
  if (stairSubpanel) {
    stairSubpanel.classList.toggle('hidden-by-toggle', !accessoryState.stairEnabled);
  }

  if (cabinetImageFields) {
    cabinetImageFields.classList.toggle('hidden', productType.value === 'box');
  }
}
updateAccessoryFieldVisibility();

/* ---------- Scene ---------- */
const scene = new THREE.Scene();
scene.background = null;

const camera = new THREE.PerspectiveCamera(
  45,
  Math.max(1, viewport.clientWidth) / Math.max(1, viewport.clientHeight),
  0.1,
  1000
);
camera.position.set(7, 6, 9);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
  preserveDrawingBuffer: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(Math.max(1, viewport.clientWidth), Math.max(1, viewport.clientHeight));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
viewport.appendChild(renderer.domElement);

const pmremGenerator = new THREE.PMREMGenerator(renderer);
scene.environment = pmremGenerator.fromScene(new RoomEnvironment(renderer), 0.04).texture;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1.5, 0);

scene.add(new THREE.HemisphereLight(0xdfefff, 0x1c2333, 0.34));

const dir1 = new THREE.DirectionalLight(0xffffff, 0.78);
dir1.position.set(5, 8, 6);
scene.add(dir1);

const dir2 = new THREE.DirectionalLight(0x9dd4ff, 0.3);
dir2.position.set(-6, 3, -5);
scene.add(dir2);

const floor = new THREE.Mesh(
  new THREE.CircleGeometry(20, 96),
  new THREE.MeshStandardMaterial({ color: 0x101826, roughness: 0.88, metalness: 0.05 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.01;
scene.add(floor);

const acrylicMaterial = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color(0xd7efff),
  transparent: true,
  transmission: 0.98,
  opacity: 0.16,
  ior: 1.49,
  roughness: 0.0,
  metalness: 0.1,
  thickness: 0.25,
  specularIntensity: 1,
  clearcoat: 1,
  clearcoatRoughness: 0,
  envMapIntensity: 1.25,
  side: THREE.DoubleSide
});

const edgeMaterial = new THREE.LineBasicMaterial({
  color: 0xbfeaff,
  transparent: true,
  opacity: 0.75
});

const decalBaseMaterial = new THREE.MeshBasicMaterial({
  transparent: true,
  opacity: 0.85,
  color: 0xdff6ff,
  side: THREE.DoubleSide,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  toneMapped: false
});

const textureLoader = new THREE.TextureLoader();
const boxGroup = new THREE.Group();
scene.add(boxGroup);

const panelMeshes = {};
const panelOverlays = {};

const lightMeshes = {
  topBoard: null,
  bottomBoard: null,
  topGlowPlanes: [],
  bottomGlowPlanes: [],
  topMask: null,
  bottomMask: null,
  topShroud: [],
  bottomShroud: []
};

const lightHelpers = {
  topAmbient: null,
  bottomAmbient: null,
  topTarget: null,
  bottomTarget: null
};

const boxDoorState = {
  enabled: false,
  panel: null,
  panelEdges: null,
  progress: 0,
  direction: 1,
  maxOffset: 0,
  mode: 'closed',
  swayTime: 0,
  swayAmplitude: 0
};

const cabinetDoorState = {
  enabled: false,
  items: [],
  progress: 0,
  mode: 'closed'
};

let frontDecal = null;
let watermarkUrl =
  'https://lksdisplaybox.online/wp-content/uploads/2026/01/lks-new-logo-%E9%80%8F%E6%98%8E-2023-scaled.png';

const persistedTextures = {
  back: null,
  left: null,
  right: null,
  front: null
};

const persistedCabinetBackTextures = [];
const persistedCabinetFrontTextures = [];

function disposeMaterial(material) {
  if (!material) return;
  material.dispose?.();
}

function updateWatermarkLayer() {
  watermarkLayer.style.backgroundImage = watermarkUrl ? `url("${watermarkUrl}")` : 'none';
  watermarkLayer.style.opacity = '0.28';
  watermarkLayer.style.backgroundSize = '100% auto';
}

function loadTextureFromFile(file, onDone) {
  const reader = new FileReader();
  reader.onload = () => {
    textureLoader.load(
      reader.result,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        texture.needsUpdate = true;
        onDone(texture);
      },
      undefined,
      () => console.warn('圖片載入失敗')
    );
  };
  reader.readAsDataURL(file);
}

function formatCm(value) {
  return `${(Math.round(value * 10) / 10).toFixed(1)} cm`;
}

function buildSizeSummaryHTML(html) {
  if (sizeSummaryContent) {
    sizeSummaryContent.innerHTML = html;
  }
}

function getColorHex(name) {
  const colors = {
    white: '#ffffff',
    blue: '#4ea3ff',
    green: '#43ff88',
    red: '#ff5b5b',
    yellow: '#ffdf57',
    purple: '#b66cff'
  };
  return colors[name] || '#ffffff';
}

function getLightSettings() {
  const mode = lightBoardToggle.value;
  return {
    showTop: mode === 'top_independent' || mode === 'both_independent',
    showBottom: mode === 'bottom_independent' || mode === 'both_independent',
    intensityScale: 1.95,
    topColors: [
      getColorHex(topOuterRingColor.value),
      getColorHex(topMiddleRingColor.value),
      getColorHex(topInnerRingColor.value)
    ],
    bottomColors: [
      getColorHex(bottomOuterRingColor.value),
      getColorHex(bottomMiddleRingColor.value),
      getColorHex(bottomInnerRingColor.value)
    ]
  };
}

/* ---------- 尺寸計算 ---------- */
function getBoxInnerHeightFromMode(outerHeightCm) {
  const mode = lightBoardToggle.value;
  if (mode === 'off') return outerHeightCm - 1;
  if (mode === 'top_independent' || mode === 'bottom_independent') return outerHeightCm - 3.5;
  if (mode === 'both_independent') return outerHeightCm - 6;
  if (mode === 'both_standard') return outerHeightCm - 5;
  return outerHeightCm - 1;
}

function getCabinetLayerInnerHeight(outerHeightCm, index, totalLayers) {
  const mode = lightBoardToggle.value;
  const isTopLayer = index === totalLayers - 1;
  const isBottomLayer = index === 0;

  if (mode === 'off') return outerHeightCm - 1;
  if (mode === 'top_independent') return isTopLayer ? outerHeightCm - 3.5 : outerHeightCm - 1;
  if (mode === 'bottom_independent') return isBottomLayer ? outerHeightCm - 3.5 : outerHeightCm - 1;
  if (mode === 'both_independent') return (isTopLayer || isBottomLayer) ? outerHeightCm - 3.5 : outerHeightCm - 1;

  return outerHeightCm - 1;
}

function updateBoxSizeSummary() {
  const outerL = Math.max(5, parseFloat(widthInput.value) || 30);
  const outerD = Math.max(5, parseFloat(depthInput.value) || 25);
  const outerH = Math.max(5, parseFloat(heightInput.value) || 40);

  const innerL = Math.max(0, outerL - 2);
  const innerD = Math.max(0, outerD - 2);
  const innerH = Math.max(0, getBoxInnerHeightFromMode(outerH));

  buildSizeSummaryHTML(`
    <div class="size-block">
      <div class="size-title">展示盒外尺寸</div>
      <div class="size-line">長：${formatCm(outerL)}</div>
      <div class="size-line">深：${formatCm(outerD)}</div>
      <div class="size-line">高：${formatCm(outerH)}</div>
    </div>
    <div class="size-block">
      <div class="size-title">展示盒內尺寸</div>
      <div class="size-line">長：${formatCm(innerL)}</div>
      <div class="size-line">深：${formatCm(innerD)}</div>
      <div class="size-line">高：${formatCm(innerH)}</div>
    </div>
  `);
}

function updateCabinetLayerInlineSummaries() {
  const outerL = Math.max(10, parseFloat(cabinetWidthInput.value) || 30);
  const outerD = Math.max(10, parseFloat(cabinetDepthInput.value) || 25);
  const totalH = Math.max(20, parseFloat(cabinetTotalHeightInput.value) || 80);

  const layerHeightInputs = Array.from(cabinetLayerHeights.querySelectorAll('input'));
  const inputHeights = layerHeightInputs.map(input => Math.max(5, parseFloat(input.value) || 10));
  const sumHeights = inputHeights.reduce((acc, value) => acc + value, 0);

  layerHeightInputs.forEach((input, index) => {
    const detail = input.closest('.stack-row-wrap')?.querySelector('.layer-inline-size');
    if (!detail) return;

    const normalizedOuterH = sumHeights > 0 ? (inputHeights[index] / sumHeights) * totalH : inputHeights[index];
    const innerL = Math.max(0, outerL - 2);
    const innerD = Math.max(0, outerD - 2);
    const innerH = Math.max(0, getCabinetLayerInnerHeight(normalizedOuterH, index, inputHeights.length));

    detail.innerHTML = `第 ${index + 1} 層內尺寸：長 ${formatCm(innerL)} / 深 ${formatCm(innerD)} / 高 ${formatCm(innerH)}`;
  });
}

function updateCabinetSizeSummary() {
  const outerL = Math.max(10, parseFloat(cabinetWidthInput.value) || 30);
  const outerD = Math.max(10, parseFloat(cabinetDepthInput.value) || 25);
  const totalH = Math.max(20, parseFloat(cabinetTotalHeightInput.value) || 80);
  const layerHeightsCm = getCabinetInnerHeightsCm();
  const sumHeights = layerHeightsCm.reduce((acc, value) => acc + value, 0);
  const normalizedOuterLayers = layerHeightsCm.map(value => (value / sumHeights) * totalH);

  const outerHTML = `
    <div class="size-block">
      <div class="size-title">展示櫃外尺寸</div>
      <div class="size-line">長：${formatCm(outerL)}</div>
      <div class="size-line">深：${formatCm(outerD)}</div>
      <div class="size-line">高：${formatCm(totalH)}</div>
    </div>
  `;

  const innerBlocks = normalizedOuterLayers.map((layerOuterH, index) => {
    const innerL = Math.max(0, outerL - 2);
    const innerD = Math.max(0, outerD - 2);
    const innerH = Math.max(0, getCabinetLayerInnerHeight(layerOuterH, index, normalizedOuterLayers.length));

    return `
      <div class="size-block">
        <div class="size-title">第 ${index + 1} 層內尺寸</div>
        <div class="size-line">長：${formatCm(innerL)}</div>
        <div class="size-line">深：${formatCm(innerD)}</div>
        <div class="size-line">高：${formatCm(innerH)}</div>
      </div>
    `;
  }).join('');

  buildSizeSummaryHTML(outerHTML + innerBlocks);
  updateCabinetLayerInlineSummaries();
}

/* ---------- 展示櫃層高輸入 ---------- */
function ensureCabinetLayerInputs() {
  const count = parseInt(cabinetLayerCount.value, 10);
  const current = cabinetLayerHeights.querySelectorAll('input').length;
  if (current === count) {
    updateCabinetLayerInlineSummaries();
    return;
  }

  const existingValues = Array.from(cabinetLayerHeights.querySelectorAll('input')).map(
    input => input.value
  );

  cabinetLayerHeights.innerHTML = '';
  const defaultHeight = Math.max(
    10,
    Math.round((parseFloat(cabinetTotalHeightInput.value) || 80) / count)
  );

  for (let i = 0; i < count; i++) {
    const wrap = document.createElement('div');
    wrap.className = 'stack-row-wrap';

    const row = document.createElement('div');
    row.className = 'stack-row';

    const label = document.createElement('label');
    label.textContent = `第 ${i + 1} 層高度`;
    label.htmlFor = `cabinetLayerHeight${i}`;

    const input = document.createElement('input');
    input.type = 'number';
    input.min = '5';
    input.step = '1';
    input.id = `cabinetLayerHeight${i}`;
    input.value = existingValues[i] || String(defaultHeight);
    input.addEventListener('input', buildCurrentModel);

    row.appendChild(label);
    row.appendChild(input);

    const detail = document.createElement('div');
    detail.className = 'layer-inline-size';
    detail.textContent = '內尺寸：';

    wrap.appendChild(row);
    wrap.appendChild(detail);
    cabinetLayerHeights.appendChild(wrap);
  }

  updateCabinetLayerInlineSummaries();
}

/* ---------- 展示櫃圖片 / 刻字 ---------- */
function ensureCabinetImageUploadInputs() {
  if (!cabinetBackUploads || !cabinetEngravingUploads) return;

  const count = parseInt(cabinetLayerCount.value, 10);

  cabinetBackUploads.innerHTML = '';
  cabinetEngravingUploads.innerHTML = '';

  for (let i = 0; i < count; i++) {
    const backWrap = document.createElement('div');
    backWrap.className = 'upload-item';

    const backLabel = document.createElement('label');
    backLabel.textContent = `第 ${i + 1} 層背景圖`;
    backLabel.htmlFor = `cabinetBackUpload${i}`;

    const backInput = document.createElement('input');
    backInput.type = 'file';
    backInput.accept = 'image/png,image/jpeg';
    backInput.id = `cabinetBackUpload${i}`;

    backInput.addEventListener('change', (event) => {
      const file = event.target.files?.[0];
      if (!file) {
        persistedCabinetBackTextures[i] = null;
        buildCurrentModel();
        return;
      }
      loadTextureFromFile(file, (texture) => {
        persistedCabinetBackTextures[i] = texture;
        buildCurrentModel();
      });
    });

    backWrap.appendChild(backLabel);
    backWrap.appendChild(backInput);
    cabinetBackUploads.appendChild(backWrap);

    const engravingWrap = document.createElement('div');
    engravingWrap.className = 'upload-item';

    const engravingLabel = document.createElement('label');
    engravingLabel.textContent = `第 ${i + 1} 層刻字圖`;
    engravingLabel.htmlFor = `cabinetEngravingUpload${i}`;

    const engravingInput = document.createElement('input');
    engravingInput.type = 'file';
    engravingInput.accept = 'image/png,image/jpeg';
    engravingInput.id = `cabinetEngravingUpload${i}`;

    engravingInput.addEventListener('change', (event) => {
      const file = event.target.files?.[0];
      if (!file) {
        persistedCabinetFrontTextures[i] = null;
        buildCurrentModel();
        return;
      }
      loadTextureFromFile(file, (texture) => {
        persistedCabinetFrontTextures[i] = texture;
        buildCurrentModel();
      });
    });

    engravingWrap.appendChild(engravingLabel);
    engravingWrap.appendChild(engravingInput);
    cabinetEngravingUploads.appendChild(engravingWrap);
  }

  moveExistingFieldsIntoAccessoryPanels();
  updateAccessoryFieldVisibility();
}

function getCabinetInnerHeightsCm() {
  return Array.from(cabinetLayerHeights.querySelectorAll('input')).map(input =>
    Math.max(5, parseFloat(input.value) || 10)
  );
}

/* ---------- UI 狀態 ---------- */
function updateAccessoryVisibility() {
  const settings = getLightSettings();
  const isBox = productType.value === 'box';

  boxSizeCard.classList.toggle('hidden', !isBox);
  cabinetSizeCard.classList.toggle('hidden', isBox);
  boxImageFields.classList.toggle('hidden', !isBox);
  cabinetImageFields.classList.toggle('hidden', isBox);

  topLightColorsWrap.style.display = settings.showTop ? 'grid' : 'none';
  bottomLightColorsWrap.style.display = settings.showBottom ? 'grid' : 'none';

  bottomBaseWrap.style.display = !isBox || settings.showBottom ? 'none' : 'grid';
  doorDemoWrap.style.display = doorType.value === 'sliding' ? 'grid' : 'none';
  doorDemoButton.disabled = doorType.value !== 'sliding';

  doorType.value = isBox ? doorType.value : 'sliding';
  if (doorType.querySelector('option[value="magnetic"]')) {
    doorType.querySelector('option[value="magnetic"]').disabled = !isBox;
  }
  doorTypeNote.textContent = isBox ? '如將來需要變成展示櫃只適用趟門。' : '展示櫃只適用趟門。';

  if (doorDemoNote) {
    doorDemoNote.textContent = isBox ? '趟門可左右開啟。' : '每層趟門可左右開啟。';
  }

  if (boxDoorState.mode === 'open' || cabinetDoorState.mode === 'open') {
    doorDemoButton.textContent = '按一下關門';
  } else if (
    boxDoorState.mode === 'opening_demo' ||
    boxDoorState.mode === 'closing' ||
    cabinetDoorState.mode === 'opening_demo' ||
    cabinetDoorState.mode === 'closing'
  ) {
    doorDemoButton.textContent = '示範中...';
  } else {
    doorDemoButton.textContent = '按一下開門';
  }

  updateAccessoryFieldVisibility();
  updateTitlesAndIntro();
}

/* ---------- 3D 燈板 ---------- */
function createDarkMaterial() {
  return new THREE.MeshStandardMaterial({
    color: 0x000000,
    emissive: 0x000000,
    metalness: 0,
    roughness: 1
  });
}

function buildGlowFrameTexture(size, borderPx, glowPx, color) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const inset = borderPx / 2 + glowPx;
  ctx.strokeStyle = color;
  ctx.lineWidth = borderPx;
  ctx.shadowBlur = glowPx;
  ctx.shadowColor = color;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeRect(inset, inset, size - inset * 2, size - inset * 2);

  ctx.shadowBlur = glowPx * 2;
  ctx.globalAlpha = 0.95;
  ctx.strokeRect(inset, inset, size - inset * 2, size - inset * 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createGlowPlane(width, depth, y, texture, facing = 'up', opacity = 1) {
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    opacity,
    side: THREE.FrontSide,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });

  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), material);
  mesh.rotation.x = facing === 'down' ? Math.PI / 2 : -Math.PI / 2;
  mesh.position.y = y;
  mesh.renderOrder = 45;
  boxGroup.add(mesh);
  return mesh;
}

function createLightBoard(width, depth, y) {
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(width, LIGHT_BOARD_THICKNESS, depth),
    new THREE.MeshStandardMaterial({
      color: 0x010101,
      emissive: 0x000000,
      metalness: 0.06,
      roughness: 0.9
    })
  );
  board.position.set(0, y, 0);
  boxGroup.add(board);
  return board;
}

function createLightMask(width, depth, y, facing = 'up') {
  const mask = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), createDarkMaterial());
  mask.rotation.x = facing === 'down' ? -Math.PI / 2 : Math.PI / 2;
  mask.position.y = y;
  mask.renderOrder = 60;
  boxGroup.add(mask);
  return mask;
}

function createShroudPanel(width, height, depth, x, y, z) {
  const panel = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), createDarkMaterial());
  panel.position.set(x, y, z);
  panel.renderOrder = 61;
  boxGroup.add(panel);
  return panel;
}

function createLightShroud(width, depth, centerY) {
  const wall = 0.1;
  const hood = 0.18;
  const halfW = width / 2;
  const halfD = depth / 2;

  return [
    createShroudPanel(width + wall * 2, hood, wall, 0, centerY, -halfD - wall / 2),
    createShroudPanel(width + wall * 2, hood, wall, 0, centerY, halfD + wall / 2),
    createShroudPanel(wall, hood, depth, -halfW - wall / 2, centerY, 0),
    createShroudPanel(wall, hood, depth, halfW + wall / 2, centerY, 0)
  ];
}

function createBoardGlowStack(width, depth, baseY, facing, colors, intensityScale) {
  const planes = [];
  const size = 1024;
  const borderBase = Math.max(20, Math.floor(19 * intensityScale));
  const glowBase = Math.max(34, Math.floor(40 * intensityScale));
  const planeScales = [1.0, 0.78, 0.58];
  const yOffsets = facing === 'down' ? [0.0015, 0.0035, 0.0055] : [-0.0015, -0.0035, -0.0055];

  for (let i = 0; i < 3; i++) {
    const texture = buildGlowFrameTexture(size, borderBase, glowBase, colors[i]);
    planes.push(
      createGlowPlane(
        width * planeScales[i],
        depth * planeScales[i],
        baseY + yOffsets[i],
        texture,
        facing,
        1.08
      )
    );
  }
  return planes;
}

function applyLightBoardState(outerW, outerH, outerD) {
  const settings = getLightSettings();
  const boardInset = 0.08;
  const boardWidth = Math.max(outerW - boardInset, 0.5);
  const boardDepth = Math.max(outerD - boardInset, 0.5);
  const topY = outerH + LIGHT_BOARD_THICKNESS / 2;
  const bottomY = -LIGHT_BOARD_THICKNESS / 2;

  lightMeshes.topBoard = createLightBoard(boardWidth, boardDepth, topY);
  lightMeshes.bottomBoard = createLightBoard(boardWidth, boardDepth, bottomY);
  lightMeshes.topGlowPlanes = createBoardGlowStack(
    boardWidth * 0.98,
    boardDepth * 0.98,
    outerH + 0.0005,
    'down',
    settings.topColors,
    settings.intensityScale
  );
  lightMeshes.bottomGlowPlanes = createBoardGlowStack(
    boardWidth * 0.98,
    boardDepth * 0.98,
    -0.0005,
    'up',
    settings.bottomColors,
    settings.intensityScale
  );
  lightMeshes.topMask = createLightMask(boardWidth, boardDepth, outerH + LIGHT_BOARD_THICKNESS + 0.004, 'up');
  lightMeshes.bottomMask = createLightMask(boardWidth, boardDepth, -LIGHT_BOARD_THICKNESS - 0.004, 'down');
  lightMeshes.topShroud = createLightShroud(boardWidth, boardDepth, outerH + LIGHT_BOARD_THICKNESS / 2);
  lightMeshes.bottomShroud = createLightShroud(boardWidth, boardDepth, -LIGHT_BOARD_THICKNESS / 2);

  const activeColors = settings.showTop ? settings.topColors : settings.bottomColors;
  const colorMix = new THREE.Color(activeColors[0])
    .lerp(new THREE.Color(activeColors[1]), 0.34)
    .lerp(new THREE.Color(activeColors[2]), 0.34);

  lightHelpers.topTarget = new THREE.Object3D();
  lightHelpers.topTarget.position.set(0, outerH * 0.45, 0);
  scene.add(lightHelpers.topTarget);

  lightHelpers.bottomTarget = new THREE.Object3D();
  lightHelpers.bottomTarget.position.set(0, outerH * 0.55, 0);
  scene.add(lightHelpers.bottomTarget);

  lightHelpers.topAmbient = new THREE.SpotLight(
    colorMix,
    settings.showTop ? 10.5 * settings.intensityScale : 0,
    Math.max(outerW, outerH, outerD) * 2.2,
    Math.PI / 6,
    0.65,
    1.8
  );
  lightHelpers.topAmbient.position.set(0, outerH + 0.03, 0);
  lightHelpers.topAmbient.target = lightHelpers.topTarget;
  scene.add(lightHelpers.topAmbient);

  lightHelpers.bottomAmbient = new THREE.SpotLight(
    colorMix,
    settings.showBottom ? 9.2 * settings.intensityScale : 0,
    Math.max(outerW, outerH, outerD) * 2.1,
    Math.PI / 6,
    0.65,
    1.8
  );
  lightHelpers.bottomAmbient.position.set(0, -0.03, 0);
  lightHelpers.bottomAmbient.target = lightHelpers.bottomTarget;
  scene.add(lightHelpers.bottomAmbient);

  if (lightMeshes.topBoard) lightMeshes.topBoard.visible = settings.showTop;
  if (lightMeshes.bottomBoard) lightMeshes.bottomBoard.visible = settings.showBottom;
  if (lightMeshes.topMask) lightMeshes.topMask.visible = settings.showTop;
  if (lightMeshes.bottomMask) lightMeshes.bottomMask.visible = settings.showBottom;
  lightMeshes.topShroud.forEach(mesh => { if (mesh) mesh.visible = settings.showTop; });
  lightMeshes.bottomShroud.forEach(mesh => { if (mesh) mesh.visible = settings.showBottom; });
  lightMeshes.topGlowPlanes.forEach(mesh => { if (mesh) mesh.visible = settings.showTop; });
  lightMeshes.bottomGlowPlanes.forEach(mesh => { if (mesh) mesh.visible = settings.showBottom; });
  if (lightHelpers.topAmbient) lightHelpers.topAmbient.visible = settings.showTop;
  if (lightHelpers.bottomAmbient) lightHelpers.bottomAmbient.visible = settings.showBottom;
}

function fitCamera(w, h, d) {
  const maxDim = Math.max(w, h, d);
  camera.position.set(maxDim * 2.2, maxDim * 1.6, maxDim * 2.5);
  controls.target.set(0, h / 2, 0);
  controls.update();
}

function clearSceneGroup() {
  while (boxGroup.children.length) {
    const child = boxGroup.children.pop();
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      if (Array.isArray(child.material)) child.material.forEach(disposeMaterial);
      else disposeMaterial(child.material);
    }
  }

  Object.keys(panelMeshes).forEach(key => delete panelMeshes[key]);
  Object.keys(panelOverlays).forEach(key => delete panelOverlays[key]);

  frontDecal = null;

  boxDoorState.enabled = false;
  boxDoorState.panel = null;
  boxDoorState.panelEdges = null;
  boxDoorState.progress = 0;
  boxDoorState.mode = 'closed';
  boxDoorState.swayTime = 0;
  boxDoorState.swayAmplitude = 0;

  cabinetDoorState.enabled = false;
  cabinetDoorState.items = [];
  cabinetDoorState.progress = 0;
  cabinetDoorState.mode = 'closed';

  if (lightHelpers.topAmbient) scene.remove(lightHelpers.topAmbient);
  if (lightHelpers.bottomAmbient) scene.remove(lightHelpers.bottomAmbient);
  if (lightHelpers.topTarget) scene.remove(lightHelpers.topTarget);
  if (lightHelpers.bottomTarget) scene.remove(lightHelpers.bottomTarget);

  lightHelpers.topAmbient = null;
  lightHelpers.bottomAmbient = null;
  lightHelpers.topTarget = null;
  lightHelpers.bottomTarget = null;
}

function createPanel(width, height, depth, x, y, z, name, materialOverride = null) {
  const geometry = new THREE.BoxGeometry(width, height, depth);
  const mesh = new THREE.Mesh(geometry, materialOverride || acrylicMaterial.clone());
  mesh.position.set(x, y, z);
  mesh.name = name;
  boxGroup.add(mesh);
  panelMeshes[name] = mesh;

  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), edgeMaterial.clone());
  edges.position.copy(mesh.position);
  boxGroup.add(edges);
  return mesh;
}

function createOverlay(name, width, height, x, y, z, ry = 0) {
  const material = new THREE.MeshBasicMaterial({
    map: null,
    color: 0xffffff,
    transparent: true,
    opacity: 1,
    side: THREE.DoubleSide,
    depthWrite: false,
    depthTest: false,
    toneMapped: false
  });

  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
  mesh.position.set(x, y, z);
  mesh.rotation.y = ry;
  mesh.visible = false;
  mesh.renderOrder = 20;
  boxGroup.add(mesh);
  panelOverlays[name] = mesh;
  return mesh;
}

function createCabinetFrontDecal(index, width, height, x, y, z) {
  if (!accessoryState.engravingEnabled) return null;
  const texture = persistedCabinetFrontTextures[index];
  if (!texture) return null;

  const scaleFactor = (parseFloat(engravingScale.value) || 100) / 100;
  const decalWidth = width * 0.3 * scaleFactor;
  const decalHeight = height * 0.16 * scaleFactor;

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(decalWidth, decalHeight),
    decalBaseMaterial.clone()
  );

  mesh.material.map = texture;
  mesh.material.alphaMap = texture;
  mesh.material.needsUpdate = true;
  mesh.visible = true;
  mesh.renderOrder = 30;

  const marginX = width * 0.015;
  const marginY = height * 0.08;
  const halfW = width / 2;
  const halfH = height / 2;
  const halfDecalW = decalWidth / 2;
  const halfDecalH = decalHeight / 2;

  const positions = {
    'top-left': { x: -halfW + halfDecalW + marginX, y: halfH - halfDecalH - marginY },
    'top-center': { x: 0, y: halfH - halfDecalH - marginY },
    'top-right': { x: halfW - halfDecalW - marginX, y: halfH - halfDecalH - marginY },
    'bottom-left': { x: -halfW + halfDecalW + marginX, y: -halfH + halfDecalH + marginY },
    'bottom-center': { x: 0, y: -halfH + halfDecalH + marginY },
    'bottom-right': { x: halfW - halfDecalW - marginX, y: -halfH + halfDecalH + marginY }
  };

  const chosen = positions[engravingPosition.value] || positions['top-left'];
  mesh.position.set(x + chosen.x, y + chosen.y, z);
  boxGroup.add(mesh);
  return mesh;
}

/* ---------- 趟門效果 ---------- */
function createSlidingDoor(innerW, innerH, frontZ, yCenter) {
  const gap = 0.022;
  const doorThickness = Math.max(THICKNESS * 0.42, 0.012);
  const geometry = new THREE.BoxGeometry(innerW, innerH, doorThickness);

  const panel = new THREE.Mesh(geometry, acrylicMaterial.clone());
  panel.position.set(0, yCenter, frontZ + gap);
  boxGroup.add(panel);

  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), edgeMaterial.clone());
  edges.position.copy(panel.position);
  boxGroup.add(edges);

  boxDoorState.enabled = true;
  boxDoorState.panel = panel;
  boxDoorState.panelEdges = edges;
  boxDoorState.maxOffset = Math.max(innerW * 0.42, 0.28);
  boxDoorState.direction = 1;
  boxDoorState.progress = 0;
  boxDoorState.mode = 'closed';
  boxDoorState.swayTime = 0;
  boxDoorState.swayAmplitude = 0;
}

function createCabinetSlidingDoor(innerW, innerH, frontZ, yCenter, direction) {
  const gap = 0.022;
  const doorThickness = Math.max(THICKNESS * 0.42, 0.012);
  const geometry = new THREE.BoxGeometry(innerW, innerH, doorThickness);

  const panel = new THREE.Mesh(geometry, acrylicMaterial.clone());
  panel.position.set(0, yCenter, frontZ + gap);
  boxGroup.add(panel);

  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), edgeMaterial.clone());
  edges.position.copy(panel.position);
  boxGroup.add(edges);

  cabinetDoorState.enabled = true;
  cabinetDoorState.items.push({
    panel,
    edges,
    direction,
    maxOffset: Math.max(innerW * 0.42, 0.28)
  });
}

function updateBoxDoorTransform() {
  if (!boxDoorState.enabled || !boxDoorState.panel) return;
  const offset =
    (boxDoorState.maxOffset * boxDoorState.progress + boxDoorState.swayAmplitude) *
    boxDoorState.direction;
  boxDoorState.panel.position.x = offset;
  if (boxDoorState.panelEdges) {
    boxDoorState.panelEdges.position.copy(boxDoorState.panel.position);
  }
}

function updateCabinetDoorTransform() {
  if (!cabinetDoorState.enabled) return;
  cabinetDoorState.items.forEach(item => {
    const offset = item.maxOffset * cabinetDoorState.progress * item.direction;
    item.panel.position.x = offset;
    item.edges.position.copy(item.panel.position);
  });
}

function updateFrontDecalPlacement() {
  const target = boxDoorState.enabled && boxDoorState.panel ? boxDoorState.panel : panelMeshes.front;
  if (!frontDecal || !target) return;

  const params = target.geometry.parameters;
  const panelWidth = params.width;
  const panelHeight = params.height;
  const scaleFactor = (parseFloat(engravingScale.value) || 100) / 100;
  const decalWidth = panelWidth * 0.3 * scaleFactor;
  const decalHeight = panelHeight * 0.16 * scaleFactor;
  const z = target.position.z - params.depth / 2 - 0.002;

  frontDecal.geometry.dispose();
  frontDecal.geometry = new THREE.PlaneGeometry(decalWidth, decalHeight);

  const marginX = panelWidth * 0.015;
  const marginY = panelHeight * 0.08;
  const halfW = panelWidth / 2;
  const halfH = panelHeight / 2;
  const halfDecalW = decalWidth / 2;
  const halfDecalH = decalHeight / 2;

  const positions = {
    'top-left': { x: -halfW + halfDecalW + marginX, y: halfH - halfDecalH - marginY },
    'top-center': { x: 0, y: halfH - halfDecalH - marginY },
    'top-right': { x: halfW - halfDecalW - marginX, y: halfH - halfDecalH - marginY },
    'bottom-left': { x: -halfW + halfDecalW + marginX, y: -halfH + halfDecalH + marginY },
    'bottom-center': { x: 0, y: -halfH + halfDecalH + marginY },
    'bottom-right': { x: halfW - halfDecalW - marginX, y: -halfH + halfDecalH + marginY }
  };

  const chosen = positions[engravingPosition.value] || positions['top-left'];
  frontDecal.position.set(target.position.x + chosen.x, target.position.y + chosen.y, z);
}

/* ---------- 貼圖 ---------- */
function applyOverlayTexture(name, texture) {
  persistedTextures[name] = texture;
  const overlay = panelOverlays[name];
  if (!overlay) return;
  overlay.material.map = texture;
  overlay.material.needsUpdate = true;
  overlay.visible = true;
}

function clearOverlay(name) {
  persistedTextures[name] = null;
  const overlay = panelOverlays[name];
  if (!overlay) return;
  overlay.visible = false;
  overlay.material.map = null;
  overlay.material.needsUpdate = true;
}

function applyFrontDecal(texture) {
  persistedTextures.front = texture;
  if (!frontDecal) return;
  frontDecal.material.map = texture;
  frontDecal.material.alphaMap = texture;
  frontDecal.material.needsUpdate = true;
  frontDecal.visible = true;
  updateFrontDecalPlacement();
}

function clearFrontDecal() {
  persistedTextures.front = null;
  if (!frontDecal) return;
  frontDecal.visible = false;
  frontDecal.material.map = null;
  frontDecal.material.alphaMap = null;
  frontDecal.material.needsUpdate = true;
}

function configureTexture(texture) {
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

function handleImageInput(input, onLoad, onClear) {
  input.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      onClear?.();
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      textureLoader.load(
        reader.result,
        (texture) => onLoad(configureTexture(texture)),
        undefined,
        () => console.warn('圖片載入失敗')
      );
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- 3D ---------- */
function buildBoxModel() {
  const outerW = Math.max(5, parseFloat(widthInput.value) || 30) * CM_TO_WORLD;
  const outerH = Math.max(5, parseFloat(heightInput.value) || 40) * CM_TO_WORLD;
  const outerD = Math.max(5, parseFloat(depthInput.value) || 25) * CM_TO_WORLD;
  const innerW = Math.max(0.2, outerW - THICKNESS * 2);
  const innerH = Math.max(0.2, outerH - THICKNESS * 2);
  const innerD = Math.max(0.2, outerD - THICKNESS * 2);
  const yCenter = outerH / 2;

  createPanel(outerW, THICKNESS, outerD, 0, outerH - THICKNESS / 2, 0, 'top');

  const bottomMat = acrylicMaterial.clone();
  if (bottomBaseWrap.style.display !== 'none' && bottomBaseType.value === 'black') {
    bottomMat.color = new THREE.Color(0x050505);
    bottomMat.opacity = 0.95;
    bottomMat.transmission = 0;
    bottomMat.transparent = false;
  }

  createPanel(outerW, THICKNESS, outerD, 0, THICKNESS / 2, 0, 'bottom', bottomMat);
  createPanel(THICKNESS, innerH, outerD, -outerW / 2 + THICKNESS / 2, yCenter, 0, 'left');
  createPanel(THICKNESS, innerH, outerD, outerW / 2 - THICKNESS / 2, yCenter, 0, 'right');
  createPanel(innerW, innerH, THICKNESS, 0, yCenter, -outerD / 2 + THICKNESS / 2, 'back');
  createPanel(innerW, innerH, THICKNESS, 0, yCenter, outerD / 2 - THICKNESS / 2, 'front');

  if (doorType.value === 'sliding') {
    panelMeshes.front.visible = false;
    createSlidingDoor(innerW, innerH, outerD / 2 - THICKNESS / 2, yCenter);
  }

  createOverlay('back', innerW, innerH, 0, yCenter, -outerD / 2 + THICKNESS + 0.002, 0);
  createOverlay('left', innerD, innerH, -outerW / 2 + THICKNESS + 0.002, yCenter, 0, Math.PI / 2);
  createOverlay('right', innerD, innerH, outerW / 2 - THICKNESS - 0.002, yCenter, 0, -Math.PI / 2);

  frontDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(innerW * 0.3, innerH * 0.16),
    decalBaseMaterial.clone()
  );
  frontDecal.visible = false;
  frontDecal.renderOrder = 30;
  boxGroup.add(frontDecal);
  updateFrontDecalPlacement();

  if (accessoryState.backgroundEnabled) {
    if (persistedTextures.back && panelOverlays.back) applyOverlayTexture('back', persistedTextures.back);
    if (persistedTextures.left && panelOverlays.left) applyOverlayTexture('left', persistedTextures.left);
    if (persistedTextures.right && panelOverlays.right) applyOverlayTexture('right', persistedTextures.right);
  }
  if (accessoryState.engravingEnabled && persistedTextures.front && frontDecal) {
    applyFrontDecal(persistedTextures.front);
  }

  applyLightBoardState(outerW, outerH, outerD);
  fitCamera(outerW, outerH, outerD);
  updateBoxSizeSummary();
}

function buildCabinetModel() {
  const outerW = Math.max(10, parseFloat(cabinetWidthInput.value) || 30) * CM_TO_WORLD;
  const outerD = Math.max(10, parseFloat(cabinetDepthInput.value) || 25) * CM_TO_WORLD;
  const totalH = Math.max(20, parseFloat(cabinetTotalHeightInput.value) || 80) * CM_TO_WORLD;
  const layerHeightsCm = getCabinetInnerHeightsCm();
  const sumInnerCm = layerHeightsCm.reduce((acc, value) => acc + value, 0);
  const normalizedOuterLayers = layerHeightsCm.map(value => (value / sumInnerCm) * totalH);

  let currentBottomY = 0;

  normalizedOuterLayers.forEach((layerOuterH, index) => {
    const innerW = Math.max(0.2, outerW - THICKNESS * 2);
    const innerH = Math.max(0.2, layerOuterH - THICKNESS * 2);
    const yCenter = currentBottomY + layerOuterH / 2;
    const prefix = `cabinet_${index}_`;

    createPanel(outerW, THICKNESS, outerD, 0, currentBottomY + layerOuterH - THICKNESS / 2, 0, `${prefix}top`);
    createPanel(outerW, THICKNESS, outerD, 0, currentBottomY + THICKNESS / 2, 0, `${prefix}bottom`);
    createPanel(THICKNESS, innerH, outerD, -outerW / 2 + THICKNESS / 2, yCenter, 0, `${prefix}left`);
    createPanel(THICKNESS, innerH, outerD, outerW / 2 - THICKNESS / 2, yCenter, 0, `${prefix}right`);
    createPanel(innerW, innerH, THICKNESS, 0, yCenter, -outerD / 2 + THICKNESS / 2, `${prefix}back`);
    createPanel(innerW, innerH, THICKNESS, 0, yCenter, outerD / 2 - THICKNESS / 2, `${prefix}front`);

    if (doorType.value === 'sliding') {
      panelMeshes[`${prefix}front`].visible = false;
      createCabinetSlidingDoor(innerW, innerH, outerD / 2 - THICKNESS / 2, yCenter, index % 2 === 0 ? -1 : 1);
    }

    createOverlay(
      `${prefix}backOverlay`,
      innerW,
      innerH,
      0,
      yCenter,
      -outerD / 2 + THICKNESS + 0.002,
      0
    );

    if (accessoryState.backgroundEnabled && persistedCabinetBackTextures[index] && panelOverlays[`${prefix}backOverlay`]) {
      panelOverlays[`${prefix}backOverlay`].material.map = persistedCabinetBackTextures[index];
      panelOverlays[`${prefix}backOverlay`].material.needsUpdate = true;
      panelOverlays[`${prefix}backOverlay`].visible = true;
    }

    const frontDecalZ = outerD / 2 - THICKNESS / 2 - 0.002;
    createCabinetFrontDecal(index, innerW, innerH, 0, yCenter, frontDecalZ);

    currentBottomY += layerOuterH;
  });

  applyLightBoardState(outerW, totalH, outerD);
  fitCamera(outerW, totalH, outerD);
  updateCabinetSizeSummary();
}

/* ---------- WhatsApp ---------- */
function yesNo(value) {
  return value ? '有' : '冇';
}

function getMirrorSummary() {
  if (!accessoryState.mirrorEnabled) return '冇';
  const selected = [];
  if (accessoryState.mirrors.left) selected.push('左板');
  if (accessoryState.mirrors.right) selected.push('右板');
  if (accessoryState.mirrors.back) selected.push('背板');
  if (accessoryState.mirrors.top) selected.push('頂板');
  if (accessoryState.mirrors.bottom) selected.push('底板');
  return selected.length ? selected.join('、') : '冇';
}

function getLightModeLabel() {
  const labels = {
    off: '關閉',
    top_independent: '獨立燈板 - 上燈',
    bottom_independent: '獨立燈板 - 下燈',
    both_independent: '獨立燈板 - 上下燈',
    both_standard: '上下燈'
  };
  return labels[lightBoardToggle.value] || lightBoardToggle.value;
}

function buildWhatsAppMessage() {
  const isBox = productType.value === 'box';
  const lines = [];

  if (isBox) {
    const outerL = Math.max(5, parseFloat(widthInput.value) || 30);
    const outerD = Math.max(5, parseFloat(depthInput.value) || 25);
    const outerH = Math.max(5, parseFloat(heightInput.value) || 40);

    lines.push('你好，我想查詢展示盒報價');
    lines.push(`外尺寸：長 ${formatCm(outerL)} / 深 ${formatCm(outerD)} / 高 ${formatCm(outerH)}`);
  } else {
    const outerL = Math.max(10, parseFloat(cabinetWidthInput.value) || 30);
    const outerD = Math.max(10, parseFloat(cabinetDepthInput.value) || 25);
    const totalH = Math.max(20, parseFloat(cabinetTotalHeightInput.value) || 80);
    const layerHeights = getCabinetInnerHeightsCm();
    const sumHeights = layerHeights.reduce((acc, value) => acc + value, 0);
    const normalizedOuterLayers = layerHeights.map(value => (value / sumHeights) * totalH);

    lines.push('你好，我想查詢疊高展示櫃報價');
    lines.push(`外尺寸：長 ${formatCm(outerL)} / 深 ${formatCm(outerD)} / 總高 ${formatCm(totalH)}`);
    lines.push(`層數：${cabinetLayerCount.value} 層`);
    normalizedOuterLayers.forEach((layerOuterH, index) => {
      lines.push(`第 ${index + 1} 層外高：${formatCm(layerOuterH)}`);
    });
  }

  lines.push(`燈板：${getLightModeLabel()}`);
  lines.push(`背景：${yesNo(accessoryState.backgroundEnabled)}`);
  lines.push(`刻字：${yesNo(accessoryState.engravingEnabled)}`);
  lines.push(`鏡面：${getMirrorSummary()}`);
  lines.push(`樓梯：${yesNo(accessoryState.stairEnabled)}`);

  return lines.join('\n');
}

function updateWhatsAppLink() {
  if (!waBtn) return;
  const msg = buildWhatsAppMessage();
  waBtn.href = `https://api.whatsapp.com/send/?phone=85268983722&text=${encodeURIComponent(msg)}`;
}

/* ---------- 主流程 ---------- */
function buildCurrentModel() {
  clearSceneGroup();
  updateAccessoryVisibility();
  ensureCabinetLayerInputs();
  updateCabinetLayerInlineSummaries();

  if (productType.value === 'cabinet') {
    buildCabinetModel();
  } else {
    buildBoxModel();
  }

  updateWhatsAppLink();
}

function render() {
  renderer.render(scene, camera);
}

function animate() {
  requestAnimationFrame(animate);

  if (boxDoorState.enabled) {
    if (boxDoorState.mode === 'opening_demo') {
      boxDoorState.progress += (1 - boxDoorState.progress) * 0.14;
      boxDoorState.swayTime += 0.09;
      boxDoorState.swayAmplitude =
        Math.sin(boxDoorState.swayTime * 2.8) * (boxDoorState.maxOffset * 0.11);

      if (boxDoorState.swayTime > 1.7) {
        boxDoorState.mode = 'open';
        boxDoorState.progress = 1;
        boxDoorState.swayAmplitude = 0;
      }
    } else if (boxDoorState.mode === 'closing') {
      boxDoorState.progress += (0 - boxDoorState.progress) * 0.18;
      boxDoorState.swayAmplitude = 0;

      if (Math.abs(boxDoorState.progress) < 0.005) {
        boxDoorState.progress = 0;
        boxDoorState.mode = 'closed';
      }
    } else if (boxDoorState.mode === 'open') {
      boxDoorState.progress = 1;
      boxDoorState.swayAmplitude = 0;
    } else {
      boxDoorState.progress = 0;
      boxDoorState.swayAmplitude = 0;
    }

    updateBoxDoorTransform();
    updateFrontDecalPlacement();
  }

  if (cabinetDoorState.enabled) {
    if (cabinetDoorState.mode === 'opening_demo') {
      cabinetDoorState.progress += (1 - cabinetDoorState.progress) * 0.14;
      if (cabinetDoorState.progress > 0.995) {
        cabinetDoorState.progress = 1;
        cabinetDoorState.mode = 'open';
      }
    } else if (cabinetDoorState.mode === 'closing') {
      cabinetDoorState.progress += (0 - cabinetDoorState.progress) * 0.18;
      if (Math.abs(cabinetDoorState.progress) < 0.005) {
        cabinetDoorState.progress = 0;
        cabinetDoorState.mode = 'closed';
      }
    } else if (cabinetDoorState.mode === 'open') {
      cabinetDoorState.progress = 1;
    } else {
      cabinetDoorState.progress = 0;
    }
    updateCabinetDoorTransform();
  }

  controls.update();
  render();
}

function onResize() {
  const width = Math.max(1, viewport.clientWidth);
  const height = Math.max(1, viewport.clientHeight);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

/* ---------- Upload 綁定 ---------- */
handleImageInput(backUpload, texture => applyOverlayTexture('back', texture), () => clearOverlay('back'));
handleImageInput(leftUpload, texture => applyOverlayTexture('left', texture), () => clearOverlay('left'));
handleImageInput(rightUpload, texture => applyOverlayTexture('right', texture), () => clearOverlay('right'));
handleImageInput(frontUpload, texture => applyFrontDecal(texture), () => clearFrontDecal());

[
  productType,
  lightBoardToggle,
  topOuterRingColor,
  topMiddleRingColor,
  topInnerRingColor,
  bottomOuterRingColor,
  bottomMiddleRingColor,
  bottomInnerRingColor,
  doorType,
  bottomBaseType,
  widthInput,
  heightInput,
  depthInput,
  cabinetWidthInput,
  cabinetDepthInput,
  cabinetTotalHeightInput
].forEach(input => {
  input.addEventListener('input', buildCurrentModel);
  input.addEventListener('change', buildCurrentModel);
});

cabinetLayerCount.addEventListener('change', () => {
  ensureCabinetLayerInputs();
  ensureCabinetImageUploadInputs();
  buildCurrentModel();
});

doorDemoButton.addEventListener('click', () => {
  if (doorType.value !== 'sliding') return;

  if (productType.value === 'box') {
    if (!boxDoorState.enabled) return;
    if (boxDoorState.mode === 'closed') {
      boxDoorState.direction *= -1;
      boxDoorState.mode = 'opening_demo';
      boxDoorState.swayTime = 0;
    } else if (boxDoorState.mode === 'open') {
      boxDoorState.mode = 'closing';
    }
  } else {
    if (!cabinetDoorState.enabled) return;
    if (cabinetDoorState.mode === 'closed') {
      cabinetDoorState.mode = 'opening_demo';
    } else if (cabinetDoorState.mode === 'open') {
      cabinetDoorState.mode = 'closing';
    }
  }

  updateAccessoryVisibility();
});

engravingPosition.addEventListener('change', () => {
  updateFrontDecalPlacement();
  buildCurrentModel();
});

engravingScale.addEventListener('input', () => {
  engravingScaleValue.textContent = `${engravingScale.value}%`;
  updateFrontDecalPlacement();
  buildCurrentModel();
});

window.addEventListener('resize', onResize);

/* ---------- 初始化 ---------- */
ensureCabinetLayerInputs();
ensureCabinetImageUploadInputs();
engravingScaleValue.textContent = `${engravingScale.value}%`;
updateWatermarkLayer();
updateTitlesAndIntro();
buildCurrentModel();
onResize();
animate();