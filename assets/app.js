'use strict';

/* ---------------- 静态数据 ---------------- */

const CATEGORIES = ['常用', '开发', '设计', '学习', '工具', '生活', '娱乐'];

const PALETTE = ['#1a73e8', '#0b8043', '#c5221f', '#a142f4', '#e37400', '#007b83', '#d81b60', '#5f6368'];

const DEFAULT_SITES = [
  { id: 'google', name: 'Google', url: 'https://www.google.com', cat: '常用', color: '#4285f4', aliases: ['guge', '搜索', 'search'] },
  { id: 'zhihu', name: '知乎', url: 'https://www.zhihu.com', cat: '常用', color: '#056de8', aliases: ['zhihu'] },
  { id: 'bilibili', name: '哔哩哔哩', url: 'https://www.bilibili.com', cat: '常用', color: '#fb7299', aliases: ['b站', 'bili', '哔哩'] },
  { id: 'weibo', name: '微博', url: 'https://weibo.com', cat: '常用', color: '#e6162d', aliases: ['weibo'] },
  { id: 'xiaohongshu', name: '小红书', url: 'https://www.xiaohongshu.com', cat: '常用', color: '#ff2442', aliases: ['red'] },

  { id: 'github', name: 'GitHub', url: 'https://github.com', cat: '开发', color: '#24292f', aliases: ['gh', '代码', '仓库'] },
  { id: 'stackoverflow', name: 'Stack Overflow', url: 'https://stackoverflow.com', cat: '开发', color: '#f48024', aliases: ['so', '问答'] },
  { id: 'mdn', name: 'MDN', url: 'https://developer.mozilla.org/zh-CN/', cat: '开发', color: '#161616', aliases: ['文档', 'web'] },
  { id: 'npm', name: 'npm', url: 'https://www.npmjs.com', cat: '开发', color: '#cb3837', aliases: ['包'] },
  { id: 'juejin', name: '掘金', url: 'https://juejin.cn', cat: '开发', color: '#1e80ff', aliases: ['juejin'] },
  { id: 'v2ex', name: 'V2EX', url: 'https://www.v2ex.com', cat: '开发', color: '#778087', aliases: ['v2'] },
  { id: 'vercel', name: 'Vercel', url: 'https://vercel.com', cat: '开发', color: '#111111', aliases: ['部署'] },

  { id: 'figma', name: 'Figma', url: 'https://www.figma.com', cat: '设计', color: '#a259ff', aliases: ['设计', 'ui'] },
  { id: 'dribbble', name: 'Dribbble', url: 'https://dribbble.com', cat: '设计', color: '#ea4c89', aliases: ['灵感'] },
  { id: 'behance', name: 'Behance', url: 'https://www.behance.net', cat: '设计', color: '#1769ff', aliases: ['作品'] },
  { id: 'unsplash', name: 'Unsplash', url: 'https://unsplash.com', cat: '设计', color: '#111111', aliases: ['图片', '壁纸'] },
  { id: 'iconfont', name: 'Iconfont', url: 'https://www.iconfont.cn', cat: '设计', color: '#ff7300', aliases: ['图标'] },
  { id: 'googlefonts', name: 'Google Fonts', url: 'https://fonts.google.com', cat: '设计', color: '#4285f4', aliases: ['字体', 'fonts'] },

  { id: 'wikipedia', name: '维基百科', url: 'https://zh.wikipedia.org', cat: '学习', color: '#3a3a3a', aliases: ['wiki', '百科'] },
  { id: 'coursera', name: 'Coursera', url: 'https://www.coursera.org', cat: '学习', color: '#0056d2', aliases: ['课程'] },
  { id: 'icourse163', name: '中国大学MOOC', url: 'https://www.icourse163.org', cat: '学习', color: '#00a09d', aliases: ['慕课', 'mooc'] },
  { id: 'runoob', name: '菜鸟教程', url: 'https://www.runoob.com', cat: '学习', color: '#3c9c3c', aliases: ['教程'] },
  { id: 'w3school', name: 'W3School', url: 'https://www.w3school.com.cn', cat: '学习', color: '#04aa6d', aliases: ['前端'] },
  { id: 'es6', name: 'ES6 入门', url: 'https://es6.ruanyifeng.com', cat: '学习', color: '#b7791f', aliases: ['阮一峰', 'js 教程'] },

  { id: 'deepl', name: 'DeepL 翻译', url: 'https://www.deepl.com/translator', cat: '工具', color: '#0f2b46', aliases: ['翻译', 'deepl'] },
  { id: 'notion', name: 'Notion', url: 'https://www.notion.so', cat: '工具', color: '#111111', aliases: ['笔记'] },
  { id: 'yuque', name: '语雀', url: 'https://www.yuque.com', cat: '工具', color: '#00b96b', aliases: ['文档', '笔记'] },
  { id: 'tinypng', name: 'TinyPNG', url: 'https://tinypng.com', cat: '工具', color: '#0ea5a5', aliases: ['压缩'] },
  { id: 'speedtest', name: 'Speedtest', url: 'https://www.speedtest.net', cat: '工具', color: '#141526', aliases: ['测速'] },
  { id: 'jsoncn', name: 'JSON.cn', url: 'https://www.json.cn', cat: '工具', color: '#3a7bd5', aliases: ['json', '格式化'] },
  { id: 'cliim', name: '草料二维码', url: 'https://cli.im', cat: '工具', color: '#2f9e44', aliases: ['二维码', 'qr'] },
  { id: 'excalidraw', name: 'Excalidraw', url: 'https://excalidraw.com', cat: '工具', color: '#6965db', aliases: ['白板', '画图'] },

  { id: 'amap', name: '高德地图', url: 'https://www.amap.com', cat: '生活', color: '#2e7cf6', aliases: ['地图'] },
  { id: 'weather', name: '中国天气', url: 'https://www.weather.com.cn', cat: '生活', color: '#0b74c4', aliases: ['天气'] },
  { id: 'rail12306', name: '铁路 12306', url: 'https://www.12306.cn', cat: '生活', color: '#2b6cb0', aliases: ['火车票', '高铁'] },
  { id: 'xiachufang', name: '下厨房', url: 'https://www.xiachufang.com', cat: '生活', color: '#f26522', aliases: ['菜谱', '做饭'] },

  { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com', cat: '娱乐', color: '#ff0000', aliases: ['油管', 'yt'] },
  { id: 'netflix', name: 'Netflix', url: 'https://www.netflix.com', cat: '娱乐', color: '#e50914', aliases: ['奈飞', '美剧'] },
  { id: 'music163', name: '网易云音乐', url: 'https://music.163.com', cat: '娱乐', color: '#d33a31', aliases: ['网易云', '听歌'] },
  { id: 'spotify', name: 'Spotify', url: 'https://open.spotify.com', cat: '娱乐', color: '#1db954', aliases: ['音乐'] },
  { id: 'douban', name: '豆瓣', url: 'https://www.douban.com', cat: '娱乐', color: '#007722', aliases: ['电影', '评分'] }
];

const DICT = [
  'JavaScript', 'TypeScript', 'Python', 'React', 'Vue', 'Node.js', 'CSS', 'HTML',
  'Git', 'Docker', 'Linux', 'SQL', 'Redis', 'Vite', 'Next.js', 'Rust', 'Go', 'Java',
  'Swift', 'Kotlin', 'Tailwind CSS', 'Webpack', 'Nginx', 'MongoDB', 'PostgreSQL',
  'HTTP 状态码', '正则表达式', '数据结构', '算法', '设计模式', '微服务', '单元测试',
  '跨域', 'WebSocket', 'Electron', 'Flutter', '微信小程序', '接口文档', '性能优化',
  '响应式布局', '浏览器兼容', '代码格式化', '命令行', '代理配置', '抓包',
  '简历模板', '面试题', 'PPT 模板', 'Excel 函数', '思维导图', '流程图', '在线协作',
  '二维码生成', '图片压缩', '格式转换', 'PDF 转 Word', '时间戳转换', 'Base64 编码',
  'JSON 格式化', 'IP 查询', '域名注册', 'SSL 证书检测', '网速测试', '密码生成',
  '天气预报', '快递查询', '火车票', '机票', '地铁线路', '附近美食', '汇率换算',
  '单位换算', '房贷计算器', '个税计算', '社保查询', '医院挂号', '电影排片',
  '英语学习', '雅思', '托福', '考研', '四六级', '公开课', '论文查重', '文献检索',
  '在线词典', '拼音转换', '汉字笔顺', '古诗词',
  '电影', '电视剧', '动漫', '音乐', '游戏', '直播', '综艺', '小说', '漫画', '播客',
  '纪录片', '淘宝', '京东', '拼多多', '亚马逊', '闲鱼', '优惠券', '淘宝优惠券'
];

const ENGINES = {
  google: {
    name: 'Google', glyph: 'G', color: '#4285f4',
    home: 'https://www.google.com',
    search: 'https://www.google.com/search?q=%s'
  },
  bing: {
    name: 'Bing', glyph: 'B', color: '#008373',
    home: 'https://www.bing.com',
    search: 'https://www.bing.com/search?q=%s'
  },
  baidu: {
    name: '百度', glyph: '百', color: '#2932e1',
    home: 'https://www.baidu.com',
    search: 'https://www.baidu.com/s?wd=%s'
  },
  duckduckgo: {
    name: 'DuckDuckGo', glyph: 'D', color: '#de5833',
    home: 'https://duckduckgo.com',
    search: 'https://duckduckgo.com/?q=%s'
  },
  zhihu: {
    name: '知乎', glyph: '知', color: '#056de8',
    home: 'https://www.zhihu.com',
    search: 'https://www.zhihu.com/search?type=content&q=%s'
  },
  bilibili: {
    name: '哔哩哔哩', glyph: '哔', color: '#fb7299',
    home: 'https://www.bilibili.com',
    search: 'https://search.bilibili.com/all?keyword=%s'
  }
};

const ENGINE_ORDER = ['google', 'bing', 'baidu', 'duckduckgo', 'zhihu', 'bilibili'];
const STORAGE_PREFIX = 'fastsearch.';
const GROUP_LABELS = { site: '站点直达', open: '直接打开', history: '最近搜索', term: '搜索建议' };

/* ---------------- 本地存储 ---------------- */

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch (err) {
      /* 忽略隐私模式或配额问题 */
    }
  }
};

/* ---------------- 元素引用 ---------------- */

const $ = (selector, root = document) => root.querySelector(selector);

const el = {
  themeBtn: $('#themeBtn'),
  themeIcon: $('#themeIcon'),
  settingsBtn: $('#settingsBtn'),
  clockTime: $('#clockTime'),
  greeting: $('#greeting'),
  clockDate: $('#clockDate'),
  searchArea: $('#searchArea'),
  searchForm: $('#searchForm'),
  searchInput: $('#searchInput'),
  engineWrap: $('#engineWrap'),
  engineBtn: $('#engineBtn'),
  engineGlyph: $('#engineGlyph'),
  engineMenu: $('#engineMenu'),
  clearBtn: $('#clearBtn'),
  suggestPanel: $('#suggestPanel'),
  tabs: $('#tabs'),
  editBtn: $('#editBtn'),
  editHint: $('#editHint'),
  grid: $('#grid'),
  siteDialog: $('#siteDialog'),
  siteForm: $('#siteForm'),
  siteDialogTitle: $('#siteDialogTitle'),
  siteId: $('#siteId'),
  siteName: $('#siteName'),
  siteUrl: $('#siteUrl'),
  siteCat: $('#siteCat'),
  siteIcon: $('#siteIcon'),
  siteError: $('#siteError'),
  settingsDialog: $('#settingsDialog'),
  defaultEngine: $('#defaultEngine'),
  newTabToggle: $('#newTabToggle'),
  exportBtn: $('#exportBtn'),
  importBtn: $('#importBtn'),
  importFile: $('#importFile'),
  resetBtn: $('#resetBtn'),
  clearHistoryBtn: $('#clearHistoryBtn'),
  toast: $('#toast')
};

/* ---------------- 状态 ---------------- */

const savedSites = store.get('sites', null);

const state = {
  sites: Array.isArray(savedSites)
    ? savedSites.map(cleanSite).filter(Boolean)
    : DEFAULT_SITES.map(cleanSite).filter(Boolean),
  history: normalizeHistory(store.get('history', [])),
  settings: normalizeSettings(store.get('settings', {})),
  filter: 'all',
  editing: false,
  suggestItems: [],
  activeIndex: -1
};

const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

let composing = false;
let suppressComplete = false;
let ghostTyped = null;
let dragId = null;
let toastTimer = null;

/* ---------------- 启动 ---------------- */

init();

function init() {
  populateEngineSelect();
  bindEvents();
  applyTheme();
  renderEngine();
  renderTabs();
  renderGrid();
  updateClock();
  window.setInterval(updateClock, 15000);
  syncSettingsUI();
}

/* ---------------- 工具函数 ---------------- */

function esc(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function normalizeSiteUrl(value) {
  let url = String(value || '').trim();
  if (!url) return '';

  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(url)) url = 'https://' + url;

  try {
    const parsed = new URL(url);
    if (!/^https?:$/.test(parsed.protocol)) return '';
    if (!parsed.hostname || !parsed.hostname.includes('.')) return '';
    if (parsed.pathname === '/' && !parsed.search && !parsed.hash) {
      return parsed.origin;
    }
    return parsed.href;
  } catch (err) {
    return '';
  }
}

function cleanSite(raw, index) {
  if (!raw || typeof raw !== 'object') return null;

  const name = String(raw.name || '').trim().slice(0, 24);
  const url = normalizeSiteUrl(raw.url);
  if (!name || !url) return null;

  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id.slice(0, 40) : 's' + Date.now().toString(36) + index,
    name: name,
    url: url,
    cat: CATEGORIES.includes(raw.cat) ? raw.cat : '其他',
    color: /^#[0-9a-f]{6}$/i.test(raw.color || '') ? raw.color : colorFor(name),
    aliases: Array.isArray(raw.aliases)
      ? raw.aliases.filter(item => typeof item === 'string' && item.trim()).slice(0, 8)
      : [],
    icon: typeof raw.icon === 'string' ? raw.icon.trim().slice(0, 500) : ''
  };
}

function normalizeHistory(raw) {
  if (!Array.isArray(raw)) return [];

  return raw
    .map(item => {
      if (typeof item === 'string') return { q: item, t: 0 };
      if (item && typeof item.q === 'string') {
        return { q: item.q, t: typeof item.t === 'number' ? item.t : 0 };
      }
      return null;
    })
    .filter(item => item && item.q.trim())
    .slice(0, 20)
    .map(item => ({ q: item.q.trim(), t: item.t }));
}

function normalizeSettings(raw) {
  const value = raw && typeof raw === 'object' ? raw : {};
  return {
    engine: ENGINES[value.engine] ? value.engine : 'google',
    theme: ['light', 'dark', 'system'].includes(value.theme) ? value.theme : 'system',
    newTab: value.newTab === true
  };
}

function colorFor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return PALETTE[hash % PALETTE.length];
}

function monogram(name) {
  const first = String(name || '?').trim().charAt(0) || '?';
  return /[a-z]/i.test(first) ? first.toUpperCase() : first;
}

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch (err) {
    return '';
  }
}

function iconSrc(site) {
  if (site.icon) {
    if (/^data:image\//i.test(site.icon)) return site.icon;
    if (/^https?:\/\//i.test(site.icon)) return site.icon;
  }
  try {
    return new URL(site.url).origin + '/favicon.ico';
  } catch (err) {
    return '';
  }
}

function iconHTML(site, className) {
  const src = iconSrc(site);
  return '<span class="' + className + '" style="--c:' + esc(site.color || '#5f6368') + '">' +
    '<span class="mono">' + esc(monogram(site.name)) + '</span>' +
    (src
      ? '<img src="' + esc(src) + '" alt="" loading="lazy" referrerpolicy="no-referrer" draggable="false" onerror="this.remove()">'
      : '') +
    '</span>';
}

function saveSites() {
  store.set('sites', state.sites);
}

function saveSettings() {
  store.set('settings', state.settings);
}

/* ---------------- 时间 ---------------- */

function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');

  el.clockTime.textContent = hours + ':' + minutes;
  el.greeting.textContent = greetingFor(now.getHours());
  el.clockDate.textContent = (now.getMonth() + 1) + '月' + now.getDate() + '日 星期' +
    '日一二三四五六'.charAt(now.getDay());
}

function greetingFor(hour) {
  if (hour < 5) return '夜深了';
  if (hour < 9) return '早上好';
  if (hour < 12) return '上午好';
  if (hour < 14) return '中午好';
  if (hour < 18) return '下午好';
  if (hour < 23) return '晚上好';
  return '夜深了';
}

/* ---------------- 主题 ---------------- */

function resolvedTheme() {
  return state.settings.theme === 'system'
    ? (mediaQuery.matches ? 'dark' : 'light')
    : state.settings.theme;
}

function applyTheme() {
  const theme = resolvedTheme();
  document.documentElement.dataset.theme = theme;

  el.themeIcon.setAttribute('href', theme === 'dark' ? '#i-sun' : '#i-moon');
  el.themeBtn.title = theme === 'dark' ? '切换到浅色' : '切换到深色';
  el.themeBtn.setAttribute('aria-label', el.themeBtn.title);

  syncSettingsUI();
}

function toggleTheme() {
  state.settings.theme = resolvedTheme() === 'dark' ? 'light' : 'dark';
  saveSettings();
  applyTheme();
}

/* ---------------- 搜索引擎 ---------------- */

function populateEngineSelect() {
  el.defaultEngine.innerHTML = ENGINE_ORDER.map(key =>
    '<option value="' + key + '">' + esc(ENGINES[key].name) + '</option>'
  ).join('');
}

function renderEngine() {
  const engine = ENGINES[state.settings.engine] || ENGINES.google;

  el.engineGlyph.textContent = engine.glyph;
  el.engineGlyph.style.setProperty('--c', engine.color);
  el.searchInput.placeholder = '在 ' + engine.name + ' 中搜索，或输入网址';
  el.engineBtn.title = '当前搜索引擎：' + engine.name;
  el.engineBtn.setAttribute('aria-label', '当前搜索引擎：' + engine.name + '，点击切换');
  el.defaultEngine.value = state.settings.engine;
}

function setEngine(key) {
  if (!ENGINES[key]) return;
  state.settings.engine = key;
  saveSettings();
  renderEngine();
  closeEngineMenu();
  el.searchInput.focus();
}

function toggleEngineMenu() {
  if (!el.engineMenu.hidden) {
    closeEngineMenu();
    return;
  }

  closeSuggest();
  el.engineMenu.innerHTML = ENGINE_ORDER.map(key => {
    const engine = ENGINES[key];
    const active = key === state.settings.engine;
    return '<button type="button" class="engine-item' + (active ? ' is-active' : '') + '" role="option" aria-selected="' + active + '" data-engine="' + key + '">' +
      '<span class="engine-glyph" style="--c:' + engine.color + '">' + esc(engine.glyph) + '</span>' +
      '<span>' + esc(engine.name) + '</span>' +
      (active ? '<svg class="check" aria-hidden="true"><use href="#i-check"></use></svg>' : '') +
      '</button>';
  }).join('');

  el.engineMenu.hidden = false;
  el.engineBtn.setAttribute('aria-expanded', 'true');
}

function closeEngineMenu() {
  el.engineMenu.hidden = true;
  el.engineBtn.setAttribute('aria-expanded', 'false');
}

/* ---------------- 站点渲染 ---------------- */

function renderTabs() {
  const used = new Set(state.sites.map(site => site.cat));
  const categories = CATEGORIES.filter(cat => used.has(cat));
  const extras = [...used].filter(cat => !CATEGORIES.includes(cat));

  let tabs = ['all'].concat(categories, extras);
  if (!tabs.includes(state.filter)) state.filter = 'all';

  el.tabs.innerHTML = tabs.map(cat => {
    const active = state.filter === cat;
    const label = cat === 'all' ? '全部' : esc(cat);
    return '<button type="button" class="tab' + (active ? ' is-active' : '') + '" role="tab" aria-selected="' + active + '" data-cat="' + esc(cat) + '">' + label + '</button>';
  }).join('');
}

function renderGrid() {
  const sites = state.filter === 'all'
    ? state.sites
    : state.sites.filter(site => site.cat === state.filter);

  el.grid.classList.toggle('editing', state.editing);

  if (!sites.length) {
    const text = state.filter === 'all' ? '还没有任何站点。' : '这个分类下还没有站点。';
    el.grid.innerHTML = '<div class="grid-empty">' + text +
      '<button type="button" class="btn btn-ghost" data-action="add">添加网站</button></div>';
    return;
  }

  const markup = sites.map(tileHTML);
  if (state.editing) markup.push(addTileHTML());
  el.grid.innerHTML = markup.join('');
}

function tileHTML(site) {
  const icon = iconHTML(site, 'tile-icon');
  const title = esc(site.name + ' · ' + site.url);

  if (state.editing) {
    return '<div class="tile" role="button" tabindex="0" draggable="true" data-id="' + esc(site.id) + '" title="' + title + '">' +
      icon +
      '<span class="tile-name">' + esc(site.name) + '</span>' +
      '<button type="button" class="tile-remove" data-id="' + esc(site.id) + '" aria-label="移除 ' + esc(site.name) + '" title="移除">' +
      '<svg class="icon" aria-hidden="true"><use href="#i-x"></use></svg></button>' +
      '</div>';
  }

  return '<a class="tile" href="' + esc(site.url) + '" data-id="' + esc(site.id) + '" title="' + title + '"' +
    (state.settings.newTab ? ' target="_blank" rel="noopener"' : '') + '>' +
    icon +
    '<span class="tile-name">' + esc(site.name) + '</span>' +
    '</a>';
}

function addTileHTML() {
  return '<button type="button" class="tile tile-add" data-action="add">' +
    '<span class="tile-icon"><svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg></span>' +
    '<span class="tile-name">添加网站</span>' +
    '</button>';
}

/* ---------------- 编辑站点 ---------------- */

function toggleEditing() {
  state.editing = !state.editing;
  el.editBtn.textContent = state.editing ? '完成' : '编辑';
  el.editBtn.setAttribute('aria-pressed', String(state.editing));
  el.editHint.hidden = !state.editing;
  closeSuggest();
  renderGrid();
}

function fillCategoryOptions(selected) {
  const used = new Set(state.sites.map(site => site.cat));
  const categories = CATEGORIES.concat([...used].filter(cat => !CATEGORIES.includes(cat)));
  if (!categories.includes(selected)) categories.push(selected);

  el.siteCat.innerHTML = categories.map(cat =>
    '<option value="' + esc(cat) + '">' + esc(cat) + '</option>'
  ).join('');
  el.siteCat.value = selected;
}

function openSiteDialog(id) {
  const site = id ? state.sites.find(item => item.id === id) : null;

  el.siteForm.reset();
  el.siteError.hidden = true;
  el.siteError.textContent = '';

  if (site) {
    el.siteDialogTitle.textContent = '编辑网站';
    el.siteId.value = site.id;
    el.siteName.value = site.name;
    el.siteUrl.value = site.url;
    el.siteIcon.value = site.icon || '';
    fillCategoryOptions(site.cat);
  } else {
    el.siteDialogTitle.textContent = '添加网站';
    el.siteId.value = '';
    el.siteName.value = '';
    el.siteUrl.value = '';
    el.siteIcon.value = '';
    fillCategoryOptions(state.filter !== 'all' ? state.filter : '常用');
  }

  el.siteDialog.showModal();
  window.setTimeout(() => el.siteName.focus(), 30);
}

function showSiteError(message) {
  el.siteError.textContent = message;
  el.siteError.hidden = false;
}

function onSiteSubmit(event) {
  event.preventDefault();

  const name = el.siteName.value.trim();
  const url = normalizeSiteUrl(el.siteUrl.value);
  const cat = el.siteCat.value;
  const icon = el.siteIcon.value.trim();
  const id = el.siteId.value;

  if (!name) {
    showSiteError('请填写站点名称。');
    el.siteName.focus();
    return;
  }

  if (!url) {
    showSiteError('请填写有效的网址，例如 example.com。');
    el.siteUrl.focus();
    return;
  }

  if (icon && !/^(https?:\/\/|data:image\/)/i.test(icon)) {
    showSiteError('图标需要是 http(s) 或 data 开头的图片地址。');
    el.siteIcon.focus();
    return;
  }

  if (id) {
    const site = state.sites.find(item => item.id === id);
    if (site) {
      site.name = name;
      site.url = url;
      site.cat = cat;
      site.icon = icon;
      if (!site.color) site.color = colorFor(name);
    }
  } else {
    state.sites.push({
      id: 's' + Date.now().toString(36),
      name: name,
      url: url,
      cat: cat,
      color: colorFor(name),
      aliases: [],
      icon: icon
    });
  }

  saveSites();
  state.filter = cat;
  renderTabs();
  renderGrid();
  el.siteDialog.close();
}

function removeSite(id) {
  const index = state.sites.findIndex(site => site.id === id);
  if (index < 0) return;

  const [site] = state.sites.splice(index, 1);
  saveSites();
  renderTabs();
  renderGrid();

  toast('已移除「' + site.name + '」', '撤销', () => {
    state.sites.splice(Math.min(index, state.sites.length), 0, site);
    saveSites();
    renderTabs();
    renderGrid();
  });
}

/* ---------------- 拖拽排序 ---------------- */

function onDragStart(event) {
  if (!state.editing) {
    event.preventDefault();
    return;
  }

  if (event.target.closest('.tile-remove')) {
    event.preventDefault();
    return;
  }

  const tile = event.target.closest('.tile[data-id]');
  if (!tile) {
    event.preventDefault();
    return;
  }

  dragId = tile.dataset.id;
  event.dataTransfer.effectAllowed = 'move';
  try {
    event.dataTransfer.setData('text/plain', dragId);
  } catch (err) {
    /* 忽略部分浏览器的限制 */
  }
  tile.classList.add('dragging');
  closeSuggest();
}

function onDragOver(event) {
  if (!dragId) return;

  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';

  const over = event.target.closest('.tile[data-id]');
  if (!over) return;

  const dragged = [...el.grid.querySelectorAll('.tile[data-id]')]
    .find(tile => tile.dataset.id === dragId);
  if (!dragged || over === dragged) return;

  const rect = over.getBoundingClientRect();
  if (event.clientX > rect.left + rect.width / 2) {
    over.after(dragged);
  } else {
    over.before(dragged);
  }
}

function onDragEnd() {
  const tile = el.grid.querySelector('.tile.dragging');
  if (tile) tile.classList.remove('dragging');

  if (dragId) commitOrder();
  dragId = null;
}

function commitOrder() {
  const ids = [...el.grid.querySelectorAll('.tile[data-id]')].map(tile => tile.dataset.id);
  if (!ids.length) return;

  const indexById = new Map(state.sites.map((site, index) => [site.id, index]));
  const siteById = new Map(state.sites.map(site => [site.id, site]));
  const slots = ids.map(id => indexById.get(id)).sort((a, b) => a - b);

  slots.forEach((slot, position) => {
    state.sites[slot] = siteById.get(ids[position]);
  });

  saveSites();
}

/* ---------------- 搜索建议 ---------------- */

function asNavigableUrl(value) {
  const query = value.trim();
  if (!query || /\s/.test(query)) return '';

  if (/^https?:\/\/\S+$/i.test(query)) {
    try {
      return new URL(query).href;
    } catch (err) {
      return '';
    }
  }

  if (/^localhost(:\d{1,5})?(\/\S*)?$/i.test(query)) {
    return 'http://' + query;
  }

  if (/^\d{1,3}(\.\d{1,3}){3}(:\d{1,5})?(\/\S*)?$/.test(query)) {
    return 'http://' + query;
  }

  const match = query.match(/^([\w-]+(?:\.[\w-]+)*)\.([a-z]{2,})(:\d{1,5})?([/?#]\S*)?$/i);
  if (!match) return '';

  const tld = match[2].toLowerCase();
  if (!/^(com|cn|net|org|io|dev|app|co|me|xyz|info|tv|cc|ai|edu|gov|top|site|online|tech|so|sh|ly|to|fm|gg|ink|design|cloud|wiki|pro|link|live|fun|vip|work|store|club|art|blog|page|run|tools|email|news|world|today|life|space|website|zone)$/.test(tld)) {
    return '';
  }

  try {
    return new URL('https://' + query).href;
  } catch (err) {
    return '';
  }
}

function siteScore(site, query) {
  const fields = [site.name, hostOf(site.url)].concat(site.aliases || []);
  let best = 0;

  for (const field of fields) {
    const value = String(field || '').toLowerCase();
    if (!value) continue;

    if (value === query) return 3;
    if (value.startsWith(query)) best = Math.max(best, 2);
    else if (value.includes(query)) best = Math.max(best, 1);
  }

  return best;
}

function buildSuggestions(raw) {
  const query = raw.trim();
  const lowered = query.toLowerCase();
  const items = [];
  const direct = asNavigableUrl(query);

  if (direct) items.push({ type: 'open', text: query, url: direct });

  const siteHits = state.sites
    .map(site => ({ site, score: siteScore(site, lowered) }))
    .filter(hit => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  siteHits.forEach(hit => items.push({ type: 'site', text: hit.site.name, site: hit.site }));

  state.history
    .filter(item => item.q.toLowerCase() !== lowered && item.q.toLowerCase().includes(lowered))
    .slice(0, 2)
    .forEach(item => items.push({ type: 'history', text: item.q, time: item.t }));

  const dictHits = DICT
    .map(term => ({
      term,
      score: term.toLowerCase().startsWith(lowered) ? 2 : (term.toLowerCase().includes(lowered) ? 1 : 0)
    }))
    .filter(hit => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  dictHits.forEach(hit => items.push({ type: 'term', text: hit.term }));

  if (!direct && query.length > 1 && items.length < 5) {
    ['官网', '教程', '下载'].forEach(suffix => {
      const text = query + ' ' + suffix;
      if (!items.some(item => item.text.toLowerCase() === text.toLowerCase())) {
        items.push({ type: 'term', text: text });
      }
    });
  }

  const seen = new Set();
  const unique = [];

  for (const item of items) {
    const key = item.text.trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }

  return unique.slice(0, 9);
}

function groupOf(item) {
  if (item.type === 'site' || item.type === 'open' || item.type === 'history') return item.type;
  return 'term';
}

function highlightText(text, query) {
  if (!query) return esc(text);

  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index < 0) return esc(text);

  return esc(text.slice(0, index)) +
    '<b>' + esc(text.slice(index, index + query.length)) + '</b>' +
    esc(text.slice(index + query.length));
}

function relativeTime(timestamp) {
  if (!timestamp) return '';

  const diff = Date.now() - timestamp;
  const minute = 60000;
  const hour = 3600000;
  const day = 86400000;

  if (diff < hour) return Math.max(1, Math.round(diff / minute)) + ' 分钟前';
  if (diff < day) return Math.round(diff / hour) + ' 小时前';
  if (diff < day * 7) return Math.round(diff / day) + ' 天前';

  const date = new Date(timestamp);
  return (date.getMonth() + 1) + '月' + date.getDate() + '日';
}

function renderSuggest(query, items) {
  if (!items.length) {
    closeSuggest();
    return;
  }

  let markup = '';
  let previousGroup = '';

  items.forEach((item, index) => {
    const group = groupOf(item);

    if (group !== previousGroup) {
      markup += '<div class="sg-head" role="presentation"><span>' + GROUP_LABELS[group] + '</span>' +
        (group === 'history' ? '<button type="button" class="sg-clear">清除</button>' : '') +
        '</div>';
      previousGroup = group;
    }

    let icon;
    if (item.type === 'site') {
      icon = iconHTML(item.site, 'sg-ico');
    } else {
      const iconId = item.type === 'history' ? 'i-clock' : (item.type === 'open' ? 'i-globe' : 'i-search');
      icon = '<svg class="sg-icon" aria-hidden="true"><use href="#' + iconId + '"></use></svg>';
    }

    let side = '';
    if (item.type === 'site') side = esc(hostOf(item.site.url));
    else if (item.type === 'history' && item.time) side = esc(relativeTime(item.time));
    else if (item.type === 'open') side = '打开';

    markup += '<div class="sg-item" role="option" id="sg-' + index + '" data-i="' + index + '" aria-selected="false">' +
      icon +
      '<span class="sg-text">' + highlightText(item.text, query) + '</span>' +
      (side ? '<span class="sg-side">' + side + '</span>' : '') +
      '</div>';
  });

  el.suggestPanel.innerHTML = markup;
  el.suggestPanel.hidden = false;
  el.suggestPanel.scrollTop = 0;
  el.searchInput.setAttribute('aria-expanded', 'true');
  el.searchInput.removeAttribute('aria-activedescendant');
}

function closeSuggest() {
  el.suggestPanel.hidden = true;
  el.suggestPanel.innerHTML = '';
  state.suggestItems = [];
  state.activeIndex = -1;
  el.searchInput.setAttribute('aria-expanded', 'false');
  el.searchInput.removeAttribute('aria-activedescendant');
}

function showHistory() {
  const items = state.history.slice(0, 8).map(item => ({
    type: 'history',
    text: item.q,
    time: item.t
  }));

  state.suggestItems = items;
  state.activeIndex = -1;

  if (items.length) renderSuggest('', items);
  else closeSuggest();
}

function refreshSuggest(allowComplete) {
  const value = el.searchInput.value;

  updateClearButton();

  if (!value.trim()) {
    showHistory();
    return;
  }

  const items = buildSuggestions(value);
  state.suggestItems = items;
  state.activeIndex = -1;
  renderSuggest(value, items);

  if (allowComplete) applyCompletion(value, items);
}

function applyCompletion(typed, items) {
  if (typed.length < 2 || !/^[\x20-\x7e]+$/.test(typed)) return;

  const lowered = typed.toLowerCase();
  const candidate = items.find(item => {
    if (item.type !== 'term' && item.type !== 'history') return false;
    if (item.text.length <= typed.length) return false;
    if (!item.text.toLowerCase().startsWith(lowered)) return false;
    return !item.text.slice(typed.length).includes(' ');
  });

  if (!candidate) return;

  ghostTyped = typed;
  el.searchInput.value = candidate.text;
  el.searchInput.setSelectionRange(typed.length, candidate.text.length);
}

function acceptGhost() {
  if (ghostTyped === null) return;
  const length = el.searchInput.value.length;
  el.searchInput.setSelectionRange(length, length);
  ghostTyped = null;
}

function revertGhost() {
  if (ghostTyped === null) return false;
  const typed = ghostTyped;
  ghostTyped = null;
  el.searchInput.value = typed;
  el.searchInput.setSelectionRange(typed.length, typed.length);
  refreshSuggest(false);
  return true;
}

function setActive(index) {
  state.activeIndex = index;

  el.suggestPanel.querySelectorAll('.sg-item').forEach(node => {
    const active = Number(node.dataset.i) === index;
    node.classList.toggle('is-active', active);
    node.setAttribute('aria-selected', String(active));
  });

  if (index >= 0) {
    el.searchInput.setAttribute('aria-activedescendant', 'sg-' + index);
    const activeNode = $('#sg-' + index, el.suggestPanel);
    if (activeNode) activeNode.scrollIntoView({ block: 'nearest' });
  } else {
    el.searchInput.removeAttribute('aria-activedescendant');
  }
}

function activateSuggestion(index, event) {
  const item = state.suggestItems[index];
  if (!item) return;

  closeSuggest();

  if (item.type === 'site') {
    openUrl(item.site.url, event);
  } else if (item.type === 'open') {
    openUrl(item.url, event);
  } else {
    el.searchInput.value = item.text;
    el.searchInput.setSelectionRange(item.text.length, item.text.length);
    runSearch(item.text, event);
  }
}

/* ---------------- 搜索动作 ---------------- */

function modifierPressed(event) {
  return !!(event && (event.ctrlKey || event.metaKey));
}

function navigate(url, newTab) {
  if (!url) return;
  if (newTab) window.open(url, '_blank', 'noopener');
  else window.location.href = url;
}

function openUrl(url, event) {
  navigate(url, state.settings.newTab || modifierPressed(event));
}

function addHistory(keyword) {
  const value = keyword.trim();
  if (!value) return;

  state.history = [{ q: value, t: Date.now() }]
    .concat(state.history.filter(item => item.q !== value))
    .slice(0, 12);

  store.set('history', state.history);
}

function runSearch(keyword, event) {
  const engine = ENGINES[state.settings.engine] || ENGINES.google;
  addHistory(keyword);
  navigate(engine.search.replace('%s', encodeURIComponent(keyword)), modifierPressed(event));
}

function onSearchSubmit(event) {
  event.preventDefault();

  const value = el.searchInput.value.trim();
  closeSuggest();

  if (!value) {
    navigate(ENGINES[state.settings.engine].home, modifierPressed(event));
    return;
  }

  const direct = asNavigableUrl(value);
  if (direct) {
    navigate(direct, state.settings.newTab || modifierPressed(event));
    return;
  }

  runSearch(value, event);
}

function clearInput() {
  el.searchInput.value = '';
  ghostTyped = null;
  suppressComplete = false;
  updateClearButton();
  el.searchInput.focus();
  showHistory();
}

function updateClearButton() {
  el.clearBtn.hidden = !el.searchInput.value;
}

/* ---------------- 搜索框事件 ---------------- */

function onInput() {
  if (composing) return;

  ghostTyped = null;
  const allowComplete = !suppressComplete;
  suppressComplete = false;
  refreshSuggest(allowComplete);
}

function onSearchFocus() {
  updateClearButton();

  if (el.searchInput.value.trim()) refreshSuggest(false);
  else showHistory();
}

function onSearchBlur() {
  window.setTimeout(() => {
    if (document.activeElement !== el.searchInput) closeSuggest();
  }, 120);
}

function onSearchKeydown(event) {
  if (event.isComposing) return;

  const open = !el.suggestPanel.hidden;

  if (event.key === 'ArrowDown') {
    if (open && state.suggestItems.length) {
      event.preventDefault();
      setActive((state.activeIndex + 1) % state.suggestItems.length);
      return;
    }

    if (el.searchInput.value.trim()) {
      event.preventDefault();
      refreshSuggest(false);
      if (state.suggestItems.length) setActive(0);
    }
    return;
  }

  if (event.key === 'ArrowUp') {
    if (!open || !state.suggestItems.length) return;
    event.preventDefault();
    setActive(state.activeIndex <= 0 ? state.suggestItems.length - 1 : state.activeIndex - 1);
    return;
  }

  if (event.key === 'Enter') {
    if (open && state.activeIndex >= 0) {
      event.preventDefault();
      activateSuggestion(state.activeIndex, event);
    }
    return;
  }

  if (event.key === 'Escape') {
    if (open) {
      event.preventDefault();
      closeSuggest();
      return;
    }

    if (ghostTyped !== null) {
      event.preventDefault();
      revertGhost();
      return;
    }

    if (el.searchInput.value) {
      event.preventDefault();
      clearInput();
    }
    return;
  }

  if (event.key === 'Tab') {
    if (ghostTyped !== null) {
      event.preventDefault();
      acceptGhost();
    }
    return;
  }

  if ((event.key === 'Backspace' || event.key === 'Delete') &&
    el.searchInput.selectionStart !== el.searchInput.selectionEnd) {
    suppressComplete = true;
  }
}

function onSuggestHover(event) {
  const item = event.target.closest('.sg-item');
  if (!item) return;

  const index = Number(item.dataset.i);
  if (index !== state.activeIndex) setActive(index);
}

function onSuggestClick(event) {
  const clearButton = event.target.closest('.sg-clear');
  if (clearButton) {
    clearHistory();
    return;
  }

  const item = event.target.closest('.sg-item');
  if (!item) return;

  activateSuggestion(Number(item.dataset.i), event);
}

function onDocumentPointerDown(event) {
  if (!el.searchArea.contains(event.target)) closeSuggest();
  if (!el.engineWrap.contains(event.target)) closeEngineMenu();
}

/* ---------------- 设置与数据 ---------------- */

function syncSettingsUI() {
  document.querySelectorAll('input[name="theme"]').forEach(radio => {
    radio.checked = radio.value === state.settings.theme;
  });
  el.defaultEngine.value = state.settings.engine;
  el.newTabToggle.checked = state.settings.newTab;
}

function openSettings() {
  closeSuggest();
  closeEngineMenu();
  syncSettingsUI();
  el.settingsDialog.showModal();
}

function clearHistory() {
  state.history = [];
  store.set('history', []);
  closeSuggest();
}

function exportConfig() {
  const data = {
    app: 'FastSearch',
    version: 1,
    exportedAt: new Date().toISOString(),
    sites: state.sites,
    settings: state.settings
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const now = new Date();

  link.href = url;
  link.download = 'fastsearch-' + now.getFullYear() +
    String(now.getMonth() + 1).padStart(2, '0') +
    String(now.getDate()).padStart(2, '0') + '.json';

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('配置已导出');
}

function onImportFile() {
  const file = el.importFile.files && el.importFile.files[0];
  el.importFile.value = '';
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      const incoming = Array.isArray(data) ? data : (data && data.sites);

      if (!Array.isArray(incoming)) throw new Error('文件格式不正确');

      const sites = incoming.map(cleanSite).filter(Boolean);
      if (!sites.length) throw new Error('没有找到可用的站点');

      if (!window.confirm('将导入 ' + sites.length + ' 个站点并覆盖当前配置，继续？')) return;

      state.sites = sites;
      if (data && !Array.isArray(data) && data.settings) {
        state.settings = normalizeSettings(data.settings);
      }

      saveSites();
      saveSettings();
      applyTheme();
      renderEngine();
      renderTabs();
      renderGrid();
      syncSettingsUI();
      toast('配置已导入');
    } catch (err) {
      window.alert('导入失败：' + (err.message || '文件格式不正确'));
    }
  };

  reader.onerror = () => window.alert('读取文件失败，请重试。');
  reader.readAsText(file);
}

function resetSites() {
  if (!window.confirm('恢复默认站点会覆盖当前所有站点，继续？')) return;

  state.sites = DEFAULT_SITES.map(cleanSite).filter(Boolean);
  state.filter = 'all';
  saveSites();
  renderTabs();
  renderGrid();
  toast('已恢复默认站点');
}

/* ---------------- 轻提示 ---------------- */

function toast(message, actionLabel, action) {
  window.clearTimeout(toastTimer);

  el.toast.innerHTML = '<span>' + esc(message) + '</span>';

  if (actionLabel) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'toast-action';
    button.textContent = actionLabel;
    button.addEventListener('click', () => {
      hideToast();
      if (typeof action === 'function') action();
    });
    el.toast.appendChild(button);
  }

  el.toast.hidden = false;
  requestAnimationFrame(() => el.toast.classList.add('is-show'));

  toastTimer = window.setTimeout(hideToast, 4500);
}

function hideToast() {
  window.clearTimeout(toastTimer);
  el.toast.classList.remove('is-show');

  toastTimer = window.setTimeout(() => {
    el.toast.hidden = true;
    el.toast.innerHTML = '';
  }, 180);
}

/* ---------------- 事件绑定 ---------------- */

function bindEvents() {
  el.searchForm.addEventListener('submit', onSearchSubmit);
  el.searchInput.addEventListener('input', onInput);
  el.searchInput.addEventListener('keydown', onSearchKeydown);
  el.searchInput.addEventListener('focus', onSearchFocus);
  el.searchInput.addEventListener('blur', onSearchBlur);

  el.searchInput.addEventListener('compositionstart', () => {
    composing = true;
    ghostTyped = null;
  });

  el.searchInput.addEventListener('compositionend', () => {
    composing = false;
    onInput();
  });

  el.clearBtn.addEventListener('click', clearInput);

  el.engineBtn.addEventListener('click', toggleEngineMenu);
  el.engineMenu.addEventListener('click', event => {
    const button = event.target.closest('[data-engine]');
    if (button) setEngine(button.dataset.engine);
  });

  el.suggestPanel.addEventListener('pointerdown', event => {
    if (event.target.closest('.sg-item') || event.target.closest('.sg-clear')) {
      event.preventDefault();
    }
  });
  el.suggestPanel.addEventListener('click', onSuggestClick);
  el.suggestPanel.addEventListener('pointermove', onSuggestHover);

  el.tabs.addEventListener('click', event => {
    const button = event.target.closest('[data-cat]');
    if (!button) return;

    state.filter = button.dataset.cat;
    renderTabs();
    renderGrid();
  });

  el.editBtn.addEventListener('click', toggleEditing);

  el.grid.addEventListener('click', event => {
    const addButton = event.target.closest('[data-action="add"]');
    if (addButton) {
      openSiteDialog();
      return;
    }

    const removeButton = event.target.closest('.tile-remove');
    if (removeButton) {
      event.preventDefault();
      event.stopPropagation();
      removeSite(removeButton.dataset.id);
      return;
    }

    const tile = event.target.closest('.tile[data-id]');
    if (tile && state.editing) {
      event.preventDefault();
      openSiteDialog(tile.dataset.id);
    }
  });

  el.grid.addEventListener('keydown', event => {
    if (!state.editing) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (event.target.closest('.tile-remove')) return;

    const tile = event.target.closest('.tile[data-id]');
    if (!tile) return;

    event.preventDefault();
    openSiteDialog(tile.dataset.id);
  });

  el.grid.addEventListener('dragstart', onDragStart);
  el.grid.addEventListener('dragover', onDragOver);
  el.grid.addEventListener('drop', event => event.preventDefault());
  el.grid.addEventListener('dragend', onDragEnd);

  el.themeBtn.addEventListener('click', toggleTheme);
  el.settingsBtn.addEventListener('click', openSettings);

  document.querySelectorAll('[data-close]').forEach(button => {
    button.addEventListener('click', () => button.closest('dialog').close());
  });

  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  });

  el.siteForm.addEventListener('submit', onSiteSubmit);
  el.siteName.addEventListener('input', () => { el.siteError.hidden = true; });
  el.siteUrl.addEventListener('input', () => { el.siteError.hidden = true; });
  el.siteIcon.addEventListener('input', () => { el.siteError.hidden = true; });

  document.querySelectorAll('input[name="theme"]').forEach(radio => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      state.settings.theme = radio.value;
      saveSettings();
      applyTheme();
    });
  });

  el.defaultEngine.addEventListener('change', () => {
    if (!ENGINES[el.defaultEngine.value]) return;
    state.settings.engine = el.defaultEngine.value;
    saveSettings();
    renderEngine();
  });

  el.newTabToggle.addEventListener('change', () => {
    state.settings.newTab = el.newTabToggle.checked;
    saveSettings();
    renderGrid();
  });

  el.exportBtn.addEventListener('click', exportConfig);
  el.importBtn.addEventListener('click', () => el.importFile.click());
  el.importFile.addEventListener('change', onImportFile);
  el.resetBtn.addEventListener('click', resetSites);

  el.clearHistoryBtn.addEventListener('click', () => {
    clearHistory();
    toast('已清除搜索历史');
  });

  mediaQuery.addEventListener('change', () => {
    if (state.settings.theme === 'system') applyTheme();
  });

  document.addEventListener('pointerdown', onDocumentPointerDown);

  document.addEventListener('keydown', event => {
    if (document.querySelector('dialog[open]')) return;

    const target = event.target;
    const typing = target && (
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.tagName === 'SELECT' ||
      target.isContentEditable
    );

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      el.searchInput.focus();
      el.searchInput.select();
      return;
    }

    if (event.key === 'Escape' && !el.engineMenu.hidden) {
      closeEngineMenu();
      return;
    }

    if (event.key === '/' && !typing) {
      event.preventDefault();
      el.searchInput.focus();
    }
  });
}
