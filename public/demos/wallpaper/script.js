const resultWallpapers = [
  {
    id: "bright",
    image: "./assets/ocean-bright.png",
    title: "大海绝美壁纸",
    source: "图虫创意",
    likes: 20000,
  },
  {
    id: "rocks",
    image: "./assets/ocean-rocks.png",
    title: "最热与最冷的海",
    source: "国家地理",
    likes: 14000,
  },
  {
    id: "soft",
    image: "./assets/ocean-soft.png",
    title: "一座拥有福气的城市",
    source: "好看",
    likes: 14000,
  },
  {
    id: "coast",
    image: "./assets/ocean-coast.png",
    title: "海边",
    source: "品鉴阅读",
    likes: 16000,
  },
  {
    id: "sunset",
    image: "./assets/grid-sunset.png",
    title: "落日把海染成了粉色",
    source: "旅行精选",
    likes: 12000,
  },
  {
    id: "island",
    image: "./assets/grid-island.png",
    title: "俯瞰无人海岛",
    source: "航拍地球",
    likes: 18000,
  },
];

const feedWallpapers = [...resultWallpapers,
  {
    id: "aurora",
    image: "./assets/feed-aurora.png",
    title: "极光落进北冰洋",
    source: "国家地理",
    likes: 24000,
  },
  {
    id: "storm",
    image: "./assets/feed-storm.png",
    title: "风暴来临前的海",
    source: "自然影像",
    likes: 19000,
  },
  {
    id: "cliffs",
    image: "./assets/feed-cliffs.png",
    title: "消失在雾里的海岸",
    source: "地球旅行者",
    likes: 16000,
  },
  {
    id: "bioluminescent",
    image: "./assets/feed-bioluminescent.png",
    title: "会发光的蓝眼泪",
    source: "星球研究所",
    likes: 28000,
  },
];

const suggestions = [
  "大海",
  "动漫人物壁纸",
  "酷炫风格桌面壁纸",
  "风景壁纸",
  "适合女生的主题",
  "可爱风桌面背景",
  "3D立体效果壁纸",
  "海边日落",
];

const pages = {
  home: document.querySelector("#homePage"),
  results: document.querySelector("#resultsPage"),
  detail: document.querySelector("#detailPage"),
};

const suggestionGrid = document.querySelector("#suggestionGrid");
const resultGrid = document.querySelector("#resultGrid");
const homeSearch = document.querySelector("#homeSearch");
const homeSearchInput = document.querySelector("#homeSearchInput");
const resultSearch = document.querySelector("#resultSearch");
const resultSearchInput = document.querySelector("#resultSearchInput");
const clearSearch = document.querySelector("#clearSearch");
const cancelSearch = document.querySelector("#cancelSearch");
const detailBack = document.querySelector("#detailBack");
const detailSearch = document.querySelector("#detailSearch");
const detailFeed = document.querySelector("#detailFeed");
const detailTitle = document.querySelector("#detailTitle");
const detailSource = document.querySelector("#detailSource");
const detailLike = document.querySelector("#detailLike");
const detailLikeCount = document.querySelector("#detailLikeCount");
const setWallpaper = document.querySelector("#setWallpaper");
const toast = document.querySelector("#toast");

const state = {
  page: "home",
  selectedId: "aurora",
  liked: new Set(),
  likes: Object.fromEntries(
    [...resultWallpapers, ...feedWallpapers].map((item) => [item.id, item.likes]),
  ),
};

let toastTimer;
let feedFrame;

function formatLikes(value) {
  return value >= 10000 ? `${(value / 10000).toFixed(1)}W` : String(value);
}

function showPage(name) {
  state.page = name;
  Object.entries(pages).forEach(([key, page]) => {
    page.classList.toggle("active", key === name);
  });
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1500);
}

function search(query) {
  const nextQuery = query.trim() || "大海";
  resultSearchInput.value = nextQuery;
  resultGrid.scrollTop = 0;
  showPage("results");
}

function renderSuggestions() {
  suggestions.forEach((label) => {
    const button = document.createElement("button");
    button.className = "suggestion-chip";
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => search(label.includes("风景") ? "大海" : label));
    suggestionGrid.appendChild(button);
  });
}

function renderCards() {
  resultGrid.innerHTML = "";

  resultWallpapers.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "wallpaper-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `查看${item.title}`);
    card.innerHTML = `
      <img class="card-image" src="${item.image}" alt="${item.title}" />
      <div class="card-copy">
        <h2>${item.title}</h2>
        <div class="card-meta">
          <span>${item.source}</span>
          <span class="card-like">${formatLikes(state.likes[item.id])}</span>
        </div>
      </div>
    `;

    const open = () => openDetail(index);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") open();
    });
    resultGrid.appendChild(card);
  });
}

function renderDetailFeed() {
  detailFeed.innerHTML = feedWallpapers
    .map(
      (item) => `
        <article class="detail-slide" data-wallpaper-id="${item.id}">
          <img src="${item.image}" alt="${item.title}" />
        </article>
      `,
    )
    .join("");
}

function syncDetail(id) {
  const item = feedWallpapers.find((wallpaper) => wallpaper.id === id);
  if (!item) return;

  state.selectedId = id;
  detailTitle.textContent = item.title;
  detailSource.textContent = `@${item.source}`;
  detailLikeCount.textContent = formatLikes(state.likes[id]);
  detailLike.classList.toggle("liked", state.liked.has(id));
}

function openDetail(index) {
  const item = feedWallpapers[index];
  if (!item) return;

  syncDetail(item.id);
  showPage("detail");
  window.requestAnimationFrame(() => {
    detailFeed.scrollTop = index * detailFeed.clientHeight;
  });
}

function toggleLike() {
  const id = state.selectedId;
  const wasLiked = state.liked.has(id);

  if (wasLiked) state.liked.delete(id);
  else state.liked.add(id);

  state.likes[id] += wasLiked ? -1 : 1;
  detailLike.classList.toggle("liked", !wasLiked);
  detailLikeCount.textContent = formatLikes(state.likes[id]);
}

homeSearch.addEventListener("submit", (event) => {
  event.preventDefault();
  search(homeSearchInput.value);
});

resultSearch.addEventListener("submit", (event) => {
  event.preventDefault();
  search(resultSearchInput.value);
});

resultSearchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") search(resultSearchInput.value);
});

clearSearch.addEventListener("click", () => {
  resultSearchInput.value = "";
  resultSearchInput.focus();
});

cancelSearch.addEventListener("click", () => showPage("home"));
detailBack.addEventListener("click", () => showPage("results"));
detailSearch.addEventListener("click", () => showPage("home"));
detailLike.addEventListener("click", toggleLike);

detailFeed.addEventListener("scroll", () => {
  window.cancelAnimationFrame(feedFrame);
  feedFrame = window.requestAnimationFrame(() => {
    const index = Math.max(
      0,
      Math.min(
        feedWallpapers.length - 1,
        Math.round(detailFeed.scrollTop / detailFeed.clientHeight),
      ),
    );
    syncDetail(feedWallpapers[index].id);
  });
});

setWallpaper.addEventListener("click", () => {
  const selected = feedWallpapers.find(item => item.id === state.selectedId);
  document.querySelector('.home-wallpaper').src = selected.image;
  setWallpaper.textContent = "设置成功";
  setWallpaper.classList.add("success");
  showToast("已应用到演示首页");
  window.setTimeout(() => showPage('home'), 900);

  window.setTimeout(() => {
    setWallpaper.textContent = "设为壁纸";
    setWallpaper.classList.remove("success");
  }, 1600);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (state.page === "detail") showPage("results");
  else if (state.page === "results") showPage("home");
});

renderSuggestions();
renderCards();
renderDetailFeed();
showPage("home");
