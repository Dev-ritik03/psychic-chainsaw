(function () {
  const cfg = window.PORTAL_CONFIG;
  const params = new URLSearchParams(window.location.search);
  const requestedSlug = params.get("shop");

  // DOM Elements
  const directoryView = document.getElementById("directoryView");
  const shopList = document.getElementById("shopList");
  const dirFeedback = document.getElementById("dirFeedback");

  const menuView = document.getElementById("menuView");
  const itemsView = document.getElementById("itemsView");
  const reviewView = document.getElementById("reviewView");

  // --- 0. SHOW ALL SHOPS DIRECTORY IF NO ?shop= IN URL ---
  if (!requestedSlug || !cfg.businesses[requestedSlug]) {
    document.title = "Available Shops";
    directoryView.classList.remove("hidden");

    const baseUrl = window.location.origin + window.location.pathname;

    Object.entries(cfg.businesses).forEach(([slug, business]) => {
      const shopUrl = `${baseUrl}?shop=${encodeURIComponent(slug)}`;

      const row = document.createElement("div");
      row.className = "shop-row";

      const openLink = document.createElement("a");
      openLink.className = "shop-open-btn";
      openLink.href = shopUrl;
      openLink.textContent = business.name;

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "shop-copy-btn";
      copyBtn.textContent = "Copy NFC Link";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(shopUrl);
          dirFeedback.textContent = `Copied NFC link for ${business.name}`;
          dirFeedback.classList.remove("hidden");
        } catch (_) {
          window.prompt("Copy this NFC/QR link:", shopUrl);
        }
      });

      row.appendChild(openLink);
      row.appendChild(copyBtn);
      shopList.appendChild(row);
    });

    return;
  }

  // --- SPECIFIC SHOP MODE (?shop=slug) ---
  const shopKey = requestedSlug;
  const shop = cfg.businesses[shopKey];
  const shopCategory = shop.category || "ice_supplier";

  menuView.classList.remove("hidden");

  const bizLogo = document.getElementById("bizLogo");
  const bizName = document.getElementById("bizName");
  const itemsBizName = document.getElementById("itemsBizName");
  const reviewBizName = document.getElementById("reviewBizName");
  const menuButtons = document.getElementById("menuButtons");
  const itemsList = document.getElementById("itemsList");

  const backFromItemsBtn = document.getElementById("backFromItemsBtn");
  const backToMenuBtn = document.getElementById("backToMenuBtn");
  const stars = document.querySelectorAll(".star");
  const optionalDetail = document.getElementById("optionalDetail");

  const suggestionArea = document.getElementById("suggestionArea");
  const suggestionCounter = document.getElementById("suggestionCounter");
  const suggestionInput = document.getElementById("suggestionInput");
  const prevSuggestionBtn = document.getElementById("prevSuggestionBtn");
  const nextSuggestionBtn = document.getElementById("nextSuggestionBtn");

  const copyFeedback = document.getElementById("copyFeedback");
  const copyAndOpenBtn = document.getElementById("copyAndOpenBtn");
  const straightToGoogleBtn = document.getElementById("straightToGoogleBtn");
  const reviewConfirmation = document.getElementById("reviewConfirmation");
  const confirmReviewBtn = document.getElementById("confirmReviewBtn");
  const thankYouVideoView = document.getElementById("thankYouVideoView");
  const thankYouVideo = document.getElementById("thankYouVideo");

  // State
  const LANGUAGES = ["en", "hinglish", "hi", "mr"];
  const SUGGESTION_COUNT = 6;

  let selectedRating = 0;
  let activeSuggestions = [];
  let currentSuggestionIdx = 0;
  let usedReviewIds = new Set();

  const LOCAL_STORAGE_KEY = `used_reviews_${shopKey}`;
  const PENDING_REVIEW_KEY = `pending_google_review_${shopKey}`;

  // --- 1. INITIALIZE MENU PAGE ---
  document.title = shop.name;
  bizName.textContent = shop.name;
  itemsBizName.textContent = shop.name;
  reviewBizName.textContent = shop.name;

  if (shop.logo) {
    bizLogo.src = shop.logo;
    bizLogo.alt = `${shop.name} logo`;
  } else {
    bizLogo.classList.add("hidden");
  }

  function buildMenuButtons() {
    menuButtons.innerHTML = "";

    const reviewBtn = document.createElement("button");
    reviewBtn.type = "button";
    reviewBtn.className = "menu-btn";
    reviewBtn.textContent = "Google Review";
    reviewBtn.addEventListener("click", () => {
      menuView.classList.add("hidden");
      reviewView.classList.remove("hidden");
    });
    menuButtons.appendChild(reviewBtn);

    if (shop.whatsappNumber && shop.whatsappNumber.trim() !== "") {
      const waLink = document.createElement("a");
      waLink.className = "menu-btn";
      waLink.href = `https://wa.me/${shop.whatsappNumber.replace(/\D/g, "")}`;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.textContent = "WhatsApp";
      menuButtons.appendChild(waLink);
    }

    if (shop.menuUrl && shop.menuUrl.trim() !== "") {
      const menuLink = document.createElement("a");
      menuLink.className = "menu-btn";
      menuLink.href = shop.menuUrl;
      menuLink.target = "_blank";
      menuLink.rel = "noopener noreferrer";
      menuLink.textContent = "Menu";
      menuButtons.appendChild(menuLink);
    } else if (Array.isArray(shop.menuItems) && shop.menuItems.length > 0) {
      const menuBtn = document.createElement("button");
      menuBtn.type = "button";
      menuBtn.className = "menu-btn";
      menuBtn.textContent = "Menu";
      menuBtn.addEventListener("click", () => {
        itemsList.innerHTML = "";
        shop.menuItems.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          itemsList.appendChild(li);
        });
        menuView.classList.add("hidden");
        itemsView.classList.remove("hidden");
      });
      menuButtons.appendChild(menuBtn);
    }

    if (shop.instagramUrl && shop.instagramUrl.trim() !== "") {
      const igLink = document.createElement("a");
      igLink.className = "menu-btn";
      igLink.href = shop.instagramUrl;
      igLink.target = "_blank";
      igLink.rel = "noopener noreferrer";
      igLink.textContent = "Instagram";
      menuButtons.appendChild(igLink);
    }
  }

  backFromItemsBtn.addEventListener("click", () => {
    itemsView.classList.add("hidden");
    menuView.classList.remove("hidden");
  });

  backToMenuBtn.addEventListener("click", () => {
    clearReviewConfirmation();
    reviewView.classList.add("hidden");
    menuView.classList.remove("hidden");
  });

  // --- 2. USED-REVIEW TRACKING (SUPABASE + LOCAL FALLBACK) ---
  async function loadUsedReviews() {
    try {
      const local = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "[]");
      local.forEach((id) => usedReviewIds.add(id));
    } catch (_) {}

    if (cfg.supabaseUrl && cfg.supabaseAnonKey) {
      try {
        const res = await fetch(
          `${cfg.supabaseUrl}/rest/v1/used_reviews?shop_slug=eq.${encodeURIComponent(shopKey)}&select=review_id`,
          {
            headers: {
              apikey: cfg.supabaseAnonKey,
              Authorization: `Bearer ${cfg.supabaseAnonKey}`
            }
          }
        );
        if (res.ok) {
          const rows = await res.json();
          rows.forEach((r) => usedReviewIds.add(r.review_id));
        }
      } catch (_) {}
    }
  }

  async function markReviewAsUsed(reviewId) {
    if (!reviewId) return;
    usedReviewIds.add(reviewId);

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([...usedReviewIds]));
    } catch (_) {}

    if (cfg.supabaseUrl && cfg.supabaseAnonKey) {
      try {
        await fetch(`${cfg.supabaseUrl}/rest/v1/used_reviews`, {
          method: "POST",
          keepalive: true,
          headers: {
            "Content-Type": "application/json",
            apikey: cfg.supabaseAnonKey,
            Authorization: `Bearer ${cfg.supabaseAnonKey}`,
            Prefer: "return=minimal"
          },
          body: JSON.stringify({
            shop_slug: shopKey,
            review_id: reviewId
          })
        });
      } catch (_) {}
    }
  }

  // --- 3. MIXED-LANGUAGE SUGGESTION ENGINE (6 MIXED REVIEWS) ---
  function formatWithOptionalDetail(item) {
    const detail = optionalDetail.value.trim();
    if (!detail) return item.text;
    if (item.lang === "hi") return `${item.text} (${detail} के बारे में खास तौर पर।)`;
    if (item.lang === "mr") return `${item.text} (${detail} बद्दल विशेषतः.)`;
    return `${item.text} Especially ${detail}.`;
  }

  function refreshSuggestions() {
    if (!selectedRating) {
      suggestionArea.classList.add("hidden");
      return;
    }

    const bank = window.REVIEW_BANKS[shopCategory] || window.REVIEW_BANKS.ice_supplier;
    const perLangUnused = {};

    LANGUAGES.forEach((lang) => {
      const pool = (bank[lang] && bank[lang][selectedRating]) || [];
      perLangUnused[lang] = pool
        .filter((item) => !usedReviewIds.has(item.id))
        .map((item) => ({ ...item, lang }));
    });

    const mixed = [];
    let round = 0;
    while (mixed.length < SUGGESTION_COUNT && round < 10) {
      for (const lang of LANGUAGES) {
        if (mixed.length >= SUGGESTION_COUNT) break;
        if (perLangUnused[lang][round]) {
          mixed.push(perLangUnused[lang][round]);
        }
      }
      round++;
    }

    let seed = usedReviewIds.size + 1;
    let langIdx = 0;
    while (mixed.length < SUGGESTION_COUNT) {
      const lang = LANGUAGES[langIdx % LANGUAGES.length];
      const fresh = window.generateFreshVariation(shopCategory, lang, selectedRating, seed++);
      if (!usedReviewIds.has(fresh.id)) {
        mixed.push({ ...fresh, lang });
      }
      langIdx++;
    }

    activeSuggestions = mixed;
    currentSuggestionIdx = 0;
    renderCurrentSuggestion();
    suggestionArea.classList.remove("hidden");
  }

  function renderCurrentSuggestion() {
    if (!activeSuggestions.length) return;
    const item = activeSuggestions[currentSuggestionIdx];
    suggestionCounter.textContent = `Suggestion ${currentSuggestionIdx + 1} of ${activeSuggestions.length}`;
    suggestionInput.value = formatWithOptionalDetail(item);
    copyFeedback.classList.add("hidden");
  }

  // --- 4. EVENT LISTENERS ---
  stars.forEach((star) => {
    star.addEventListener("click", () => {
      selectedRating = Number(star.dataset.val);
      stars.forEach((s) => s.classList.toggle("active", Number(s.dataset.val) <= selectedRating));
      refreshSuggestions();
    });
  });

  optionalDetail.addEventListener("input", () => {
    if (selectedRating) renderCurrentSuggestion();
  });

  prevSuggestionBtn.addEventListener("click", () => {
    if (!activeSuggestions.length) return;
    currentSuggestionIdx = (currentSuggestionIdx - 1 + activeSuggestions.length) % activeSuggestions.length;
    renderCurrentSuggestion();
  });

  nextSuggestionBtn.addEventListener("click", () => {
    if (!activeSuggestions.length) return;
    currentSuggestionIdx = (currentSuggestionIdx + 1) % activeSuggestions.length;
    renderCurrentSuggestion();
  });

  // --- 5. DIRECT COPY & OPEN GOOGLE ---
  async function copyDraftText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    try {
      suggestionInput.focus();
      suggestionInput.select();
      return document.execCommand("copy");
    } catch (_) {
      return false;
    }
  }

  function openGoogleReview() {
    if (cfg.thankYouVideo) {
      reviewConfirmation.classList.remove("hidden");
      try {
        sessionStorage.setItem(PENDING_REVIEW_KEY, "1");
      } catch (_) {}
    }

    const googleTab = window.open("about:blank", "_blank");
    if (googleTab) {
      googleTab.opener = null;
      googleTab.location.replace(shop.googleReviewUrl);
    } else {
      window.location.assign(shop.googleReviewUrl);
    }
  }

  function clearReviewConfirmation() {
    reviewConfirmation.classList.add("hidden");
    try {
      sessionStorage.removeItem(PENDING_REVIEW_KEY);
    } catch (_) {}
  }

  copyAndOpenBtn.addEventListener("click", async () => {
    const text = suggestionInput.value.trim();
    const currentItem = activeSuggestions[currentSuggestionIdx];

    if (text) {
      const copied = await copyDraftText(text);
      if (copied) {
        if (currentItem) {
          void markReviewAsUsed(currentItem.id);
          refreshSuggestions();
        }
        copyFeedback.textContent = "Copied! Paste it on Google, pick your stars, and tap Post.";
        copyFeedback.className = "copy-feedback success";
      } else {
        copyFeedback.textContent = "Could not auto-copy. Please select and copy the text above manually.";
        copyFeedback.className = "copy-feedback fallback";
        suggestionInput.focus();
        suggestionInput.select();
        return;
      }
    }

    openGoogleReview();
  });

  straightToGoogleBtn.addEventListener("click", openGoogleReview);

  // --- 6. THANK-YOU VIDEO ---
  confirmReviewBtn.addEventListener("click", () => {
    if (!cfg.thankYouVideo || reviewConfirmation.classList.contains("hidden")) return;
    clearReviewConfirmation();
    thankYouVideo.src = cfg.thankYouVideo;
    reviewView.classList.add("hidden");
    thankYouVideoView.classList.remove("hidden");
    thankYouVideo.focus();
    thankYouVideo.play().catch(() => {});
  });

  // Restore the confirmation if the browser reloads the portal on return.
  try {
    if (cfg.thankYouVideo && sessionStorage.getItem(PENDING_REVIEW_KEY) === "1") {
      menuView.classList.add("hidden");
      reviewView.classList.remove("hidden");
      reviewConfirmation.classList.remove("hidden");
    }
  } catch (_) {}

  // Boot
  buildMenuButtons();
  loadUsedReviews();
})();
