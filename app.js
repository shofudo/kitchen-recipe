// ============================================
// グローバル変数
// ============================================
let currentLanguage = 'ja'; // 'ja' または 'ne'
let currentSeason = 'spring'; // 'spring' | 'summer' | 'autumn' | 'winter'
let currentMenuIndex = 0;
let searchTerm = '';
let showAllUpdates = false;
let currentView = 'simple';

// 運用ルール:
// 新しい「変更のお知らせ」は必ず先頭に追加し、date は更新日を 'YYYY-MM-DD' で直接記入してください。
// これにより、アプリを開いた日ではなく「実際に変更した日」が常に表示されます。
const updateNotices = [
    {
        date: '2026-12-21',
        ja: '大晦日の献立に「盛り付け例」の写真を追加しました（蕎麦寿司・独活と鮑の天麩羅・とちぎ和牛フィレ塩焼き・御飯のお供）。📷のところをタップすると開きます。',
        ne: 'वर्षको अन्तिम दिनको मेनुमा “सजाउने उदाहरण” का फोटोहरू थपिएका छन् (सोबा सुशी, उदो र अबालोनको टेम्पुरा, तोचिगी वाग्यु फिलेको नुन ग्रिल, भातसँग खाने परिकार)। 📷 भएको ठाउँमा थिचेर खोल्न सकिन्छ।'
    },
    {
        date: '2026-12-11',
        ja: '冬の連泊極上懐石の刺身を「鯛と甘海老の合混ぜ」に変更し、分量・切り方と「調味料」（辛子醤油・三つ葉ポン酢の作り方）を追加しました。調味料はタップすると開きます。',
        ne: 'हिउँदको लगातार बस्ने पाहुनाको काइसेकीको सासिमी “ताइ र आमाएबीको मिश्रण” मा बदलिएको छ, र मात्रा, काट्ने तरिका र “मसला / सस” (तोरी सोया सस र मित्सुबा पोन्जु बनाउने तरिका) थपिएको छ। मसला / सस थिचेर खोल्न सकिन्छ।'
    },
    {
        date: '2026-12-11',
        ja: '大晦日の献立に「柚子味噌のレシピ」を追加しました。揚物のところをタップすると開きます。',
        ne: 'वर्षको अन्तिम दिनको मेनुमा “युजु मिसोको रेसिपी” थपिएको छ। तारेको परिकारको भागमा थिचेर खोल्न सकिन्छ।'
    },
    {
        date: '2026-12-02',
        ja: '「🎍 年末年始」ボタンを追加しました。大晦日・三が日・三が日朝食・三が日連泊朝食の献立が見られます。',
        ne: '“🎍 नयाँ वर्ष” बटन थपिएको छ। वर्षको अन्तिम दिन, नयाँ वर्षका ३ दिन, ३ दिनको बिहानको खाना र लगातार बस्ने पाहुनाको बिहानको खानाको मेनु हेर्न सकिन्छ।'
    },
    {
        date: '2026-11-30',
        ja: '「手袋と手洗いのルール」のページを追加しました。「食品衛生」タブのいちばん上から見られます。',
        ne: '“पन्जा र हात धुने नियम” पृष्ठ थपिएको छ। “खाद्य स्वच्छता” ट्याबको सबैभन्दा माथिबाट हेर्न सकिन्छ।'
    },
    {
        date: '2026-11-22',
        ja: '冬の季節のレシピに「胡桃の卯の花嶺岡和え」を追加しました。',
        ne: 'हिउँदको मौसमी रेसिपीमा “ओखर र ओकाराको मिनाओका शैलीको मिश्रण” थपिएको छ।'
    },
    {
        date: '2026-11-02',
        ja: '令和八年　冬の連泊極上懐石の献立を追加しました。',
        ne: 'रेइवा ८ (२०२६) को लगातार बस्ने पाहुनाका लागि हिउँदको विशेष काइसेकी मेनु थपिएको छ।'
    },
    {
        date: '2026-11-02',
        ja: '令和八年　冬のリピーター懐石の献立を追加しました。',
        ne: 'रेइवा ८ (२०२६) को पुनः आउने पाहुनाका लागि हिउँदको काइसेकी मेनु थपिएको छ।'
    },
    {
        date: '2026-11-02',
        ja: '令和八年　冬の極上懐石の献立を追加しました。',
        ne: 'रेइवा ८ (२०२६) को हिउँदको विशेष काइसेकी मेनु थपिएको छ।'
    },
    {
        date: '2026-10-26',
        ja: '冬の季節のレシピに「菊菜の胡麻和え」を追加しました。',
        ne: 'हिउँदको मौसमी रेसिपीमा “शुन्गिकु सागको तिल ड्रेसिङसँगको परिकार” थपिएको छ।'
    },
    {
        date: '2026-10-19',
        ja: '冬の季節のレシピに「いちごと人参のシャーベット〈冬〉」を追加しました。',
        ne: 'हिउँदको मौसमी रेसिपीमा “स्ट्रबेरी र गाजरको शरबत〈हिउँद〉” थपिएको छ।'
    },
    {
        date: '2026-07-27',
        ja: '秋の季節のレシピに「いちごと洋梨のシャーベット（秋仕様）」を追加しました。',
        ne: 'शरद ऋतुको रेसिपीमा “स्ट्रबेरी र नासपातीको शरबत（शरद संस्करण）” थपिएको छ।'
    },
    {
        date: '2026-07-21',
        ja: '令和八年　秋の極上懐石献立を追加しました。',
        ne: 'वि.सं. २०८३ शरदकालीन विशेष काइसेकी मेनु थपिएको छ।'
    },
    {
        date: '2026-04-12',
        ja: '令和八年　夏の極上懐石の献立を追加しました。',
        ne: 'वि.सं. २०८३ ग्रीष्मकालीन विशेष काइसेकी मेनु थपिएको छ।'
    },
    {
        date: '2026-03-23',
        ja: '苺×蜜柑のシャーベットのレシピを修正しました。（ver.3）',
        ne: 'स्ट्रबेरी र मन्दारिन जुसको शरबतको रेसिपी संशोधन गरिएको छ। (Ver.3)'
    },
    {
        date: '2026-03-10',
        ja: '鯛茶漬けの胡麻醤油のレシピを修正しました。',
        ne: 'मादाइ चाजुकेको तिल-सोया सस रेसिपी संशोधन गरिएको छ।'
    },
    {
        date: '2026-03-10',
        ja: '苺と蜜柑のシャーベットのレシピを修正しました。',
        ne: 'स्ट्रबेरी र सुन्तलाको शरबत रेसिपी संशोधन गरिएको छ।'
    }
];

// ============================================
// 初期化
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('キッチンマニュアルアプリを起動します...');
    
    // イベントリスナーの設定
    setupEventListeners();
    
    // 初期表示
    renderUpdateNotices();
    renderUpdateBanner();
    renderSeasonButtons();
    renderMenuButtons();
    displayMenu(0);
    displayRecipeGrid();
    displayFoodSafety();

    // 手袋ページの「戻る」ボタン（index.html#safety）から来たときは食品衛生タブを開く
    if (location.hash === '#safety') {
        switchTab('foodSafety');
    }
});

// ============================================
// イベントリスナーの設定
// ============================================
function setupEventListeners() {
    // タブの切り替え
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', (e) => {
            switchTab(e.target.dataset.tab);
        });
    });

    // レシピグリッドのイベントデリゲーション（アコーディオン＋カード）
    document.getElementById('recipeGrid').addEventListener('click', (e) => {
        const accordionBtn = e.target.closest('[data-accordion]');
        if (accordionBtn) {
            const type = accordionBtn.dataset.accordion;
            recipeAccordionState[type] = !recipeAccordionState[type];
            displayRecipeGrid();
            return;
        }
        const card = e.target.closest('[data-recipe-type]');
        if (card) {
            showRecipeDetail(card.dataset.recipeType, parseInt(card.dataset.recipeIndex, 10));
        }
    });
    
    // 言語切り替え
    document.getElementById('languageToggle').addEventListener('click', toggleLanguage);
    
    // 検索機能
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);
    
    document.getElementById('clearSearch').addEventListener('click', clearSearch);

    // シーズン切り替えボタン
    document.querySelectorAll('.season-btn').forEach(btn => {
        btn.addEventListener('click', () => switchSeason(btn.dataset.season));
    });

    const updateNoticeToggle = document.getElementById('updateNoticeToggle');
    if (updateNoticeToggle) {
        updateNoticeToggle.addEventListener('click', () => {
            showAllUpdates = !showAllUpdates;
            renderUpdateNotices();
        });
    }
    
    // モーダルを閉じる
    document.getElementById('closeModal').addEventListener('click', closeModal);
    
    // モーダルの背景をクリックしたら閉じる
    document.getElementById('recipeModal').addEventListener('click', (e) => {
        if (e.target.id === 'recipeModal') {
            closeModal();
        }
    });

    const closeFoodSafetyLightbox = document.getElementById('closeFoodSafetyLightbox');
    if (closeFoodSafetyLightbox) {
        closeFoodSafetyLightbox.addEventListener('click', closeFoodSafetyLightboxModal);
    }

    const foodSafetyLightbox = document.getElementById('foodSafetyLightbox');
    if (foodSafetyLightbox) {
        foodSafetyLightbox.addEventListener('click', (e) => {
            if (e.target.id === 'foodSafetyLightbox') {
                closeFoodSafetyLightboxModal();
            }
        });
    }

    const updateBanner = document.getElementById('updateBanner');
    if (updateBanner) {
        updateBanner.addEventListener('click', () => {
            switchTab('updates');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // 上に戻るボタン
    const scrollToTopBtn = document.getElementById('scrollToTop');
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // スムーズにスクロール
        });
    });
    
    // スクロールで上に戻るボタンの表示/非表示
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
}


function formatNoticeDate(dateValue) {
    if (!dateValue) return '';

    let date;

    // YYYY-MM-DD はローカル日付として扱い、タイムゾーン差で日付がズレるのを防ぐ
    if (typeof dateValue === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
        const [year, month, day] = dateValue.split('-').map(Number);
        date = new Date(year, month - 1, day);
    } else {
        date = new Date(dateValue);
    }

    if (Number.isNaN(date.getTime())) {
        return dateValue;
    }

    return date.toLocaleDateString(currentLanguage === 'ja' ? 'ja-JP' : 'ne-NP', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
}


function renderUpdateNotices() {
    const updateNoticeTitle = document.getElementById('updateNoticeTitle');
    const updateNoticeList = document.getElementById('updateNoticeList');
    const updateNoticeToggle = document.getElementById('updateNoticeToggle');

    if (!updateNoticeTitle || !updateNoticeList) return;

    updateNoticeTitle.textContent = currentLanguage === 'ja'
        ? '変更のお知らせ / परिवर्तन सूचना'
        : 'परिवर्तन सूचना / 変更のお知らせ';

    const visibleCount = showAllUpdates ? updateNotices.length : 3;
    const notices = updateNotices.slice(0, visibleCount);

    updateNoticeList.innerHTML = notices.map((notice, idx) => {
        const dateLabel = formatNoticeDate(notice.date);

        return `
            <li>
                ${dateLabel ? `<div class="update-date">${dateLabel}</div>` : ''}
                <div class="update-ja">${idx + 1}. ${notice.ja}</div>
                <div class="update-ne">${notice.ne}</div>
            </li>
        `;
    }).join('');

    if (!updateNoticeToggle) return;

    if (updateNotices.length <= 3) {
        updateNoticeToggle.hidden = true;
        return;
    }

    updateNoticeToggle.hidden = false;
    updateNoticeToggle.textContent = showAllUpdates
        ? (currentLanguage === 'ja' ? '閉じる' : 'Close')
        : (currentLanguage === 'ja' ? 'もっと見る' : 'View more');
}

function renderUpdateBanner() {
    const updateBanner = document.getElementById('updateBanner');
    const updateBannerLabel = document.getElementById('updateBannerLabel');
    const updateBannerDate = document.getElementById('updateBannerDate');
    const updateBannerText = document.getElementById('updateBannerText');
    const updateBannerAction = document.getElementById('updateBannerAction');

    if (!updateBanner || !updateBannerLabel || !updateBannerDate || !updateBannerText || !updateBannerAction) return;

    const latestNotice = updateNotices[0];

    if (!latestNotice) {
        updateBanner.hidden = true;
        return;
    }

    updateBanner.hidden = false;
    updateBannerLabel.textContent = currentLanguage === 'ja' ? '更新' : 'UPDATE';
    updateBannerDate.textContent = formatNoticeDate(latestNotice.date);
    updateBannerText.textContent = currentLanguage === 'ja' ? latestNotice.ja : latestNotice.ne;
    updateBannerAction.textContent = currentLanguage === 'ja' ? '一覧を見る' : 'View all';
}

// ============================================
// タブ切り替え
// ============================================
function switchTab(tabName) {
    // すべてのタブボタンとコンテンツから active クラスを削除
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // 選択されたタブに active クラスを追加
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(tabName).classList.add('active');
    
    // 検索をクリア
    clearSearch();
}

function displayFoodSafety() {
    displaySafetyPage(menuData.foodSafety, 'foodSafetyContent');
}

function displaySafetyPage(page, containerId) {
    const container = document.getElementById(containerId);

    if (!container || !page) return;

    const title = currentLanguage === 'ja' ? page.title_ja : page.title_ne || page.title_ja;
    const intro = currentLanguage === 'ja' ? page.intro_ja : page.intro_ne || page.intro_ja;
    const closingTitle = currentLanguage === 'ja' ? page.closing_title_ja : page.closing_title_ne || page.closing_title_ja;
    const closingMessage = currentLanguage === 'ja' ? page.closing_message_ja : page.closing_message_ne || page.closing_message_ja;

    let html = `
        <section class="food-safety-hero content-area">
            <span class="food-safety-eyebrow">Kitchen Safety</span>
            <h2 class="food-safety-title">${title}</h2>
            ${intro ? `<p class="food-safety-intro">${intro}</p>` : ''}
        </section>
        <div class="food-safety-rules">
    `;

    page.rules.forEach((rule, index) => {
        const heading = currentLanguage === 'ja' ? rule.heading_ja : rule.heading_ne || rule.heading_ja;
        const items = currentLanguage === 'ja' ? (rule.items_ja || []) : (rule.items_ne || []);
        const reason = currentLanguage === 'ja' ? rule.reason_ja : rule.reason_ne || rule.reason_ja;
        const warning = currentLanguage === 'ja' ? rule.warning_ja : rule.warning_ne || rule.warning_ja;
        const action = currentLanguage === 'ja' ? rule.action_ja : rule.action_ne || rule.action_ja;
        const subheading = currentLanguage === 'ja' ? rule.subheading_ja : rule.subheading_ne || rule.subheading_ja;
        const substeps = currentLanguage === 'ja' ? (rule.substeps_ja || []) : (rule.substeps_ne || []);
        const imageSrc = rule.image_src || '';
        const imageAlt = currentLanguage === 'ja' ? rule.image_alt_ja : rule.image_alt_ne || rule.image_alt_ja;
        const imageCaption = currentLanguage === 'ja' ? rule.image_caption_ja : rule.image_caption_ne || rule.image_caption_ja;

        html += `
            <article class="food-rule-card">
                <div class="food-rule-number">${String(index + 1).padStart(2, '0')}</div>
                <div class="food-rule-body">
                    <h3 class="food-rule-heading">${heading}</h3>
                    ${items.length ? `
                        <ul class="food-rule-list">
                            ${items.map((item) => `<li>${formatMenuAnnotations(item)}</li>`).join('')}
                        </ul>
                    ` : ''}
                    ${subheading ? `
                        <section class="food-rule-subsection">
                            <h4 class="food-rule-subheading">${subheading}</h4>
                            ${substeps.length ? `
                                <ul class="food-rule-list compact">
                                    ${substeps.map((item) => `<li>${formatMenuAnnotations(item)}</li>`).join('')}
                                </ul>
                            ` : ''}
                        </section>
                    ` : ''}
                    ${(rule.sections || []).map((section) => {
                        const sectionHeading = currentLanguage === 'ja' ? section.heading_ja : section.heading_ne || section.heading_ja;
                        const sectionItems = currentLanguage === 'ja' ? section.items_ja || [] : section.items_ne || [];
                        return `
                            <section class="food-rule-subsection">
                                <h4 class="food-rule-subheading">${sectionHeading}</h4>
                                <ul class="food-rule-list compact">
                                    ${sectionItems.map((item) => `<li>${formatMenuAnnotations(item)}</li>`).join('')}
                                </ul>
                            </section>
                        `;
                    }).join('')}
                    ${rule.detail_src ? `<p class="food-rule-action"><a href="${escapeHtmlAttribute(rule.detail_src)}">${currentLanguage === 'ja' ? 'ふりがな付き・日本語とネパール語で詳しく読む' : 'फुरिगानासहित जापानी र नेपालीमा विस्तृत नियम पढ्नुहोस्'}</a></p>` : ''}
                    ${imageSrc ? `
                        <button
                            class="food-safety-image-button"
                            type="button"
                            data-image-src="${imageSrc}"
                            data-image-alt="${escapeHtmlAttribute(imageAlt || '')}"
                            data-image-caption="${escapeHtmlAttribute(imageCaption || '')}"
                        >
                            <figure class="food-safety-image-card">
                                <img src="${imageSrc}" alt="${escapeHtmlAttribute(imageAlt || '')}" class="food-safety-inline-image">
                                ${imageCaption ? `<figcaption class="food-safety-inline-caption">${imageCaption}</figcaption>` : ''}
                            </figure>
                        </button>
                    ` : ''}
                    ${warning ? `<div class="food-rule-warning">${formatMenuAnnotations(warning)}</div>` : ''}
                    ${action ? `<div class="food-rule-action">${formatMenuAnnotations(action)}</div>` : ''}
                    ${reason ? `<div class="food-rule-reason">${formatMenuAnnotations(reason)}</div>` : ''}
                </div>
            </article>
        `;
    });

    html += `
        </div>
        <section class="food-safety-closing">
            <h3 class="food-safety-closing-title">${closingTitle}</h3>
            <p class="food-safety-closing-message">${closingMessage}</p>
        </section>
    `;

    container.innerHTML = html;
    bindFoodSafetyImageButtons();
}

function bindFoodSafetyImageButtons() {
    document.querySelectorAll('.food-safety-image-button').forEach((button) => {
        button.addEventListener('click', () => {
            openFoodSafetyLightbox({
                src: button.dataset.imageSrc,
                alt: button.dataset.imageAlt || '',
                caption: button.dataset.imageCaption || ''
            });
        });
    });
}

function openFoodSafetyLightbox({ src, alt, caption }) {
    const lightbox = document.getElementById('foodSafetyLightbox');
    const image = document.getElementById('foodSafetyLightboxImage');
    const captionElement = document.getElementById('foodSafetyLightboxCaption');

    if (!lightbox || !image || !captionElement || !src) return;

    image.src = src;
    image.alt = alt || '';
    captionElement.textContent = caption || '';
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
}

function closeFoodSafetyLightboxModal() {
    const lightbox = document.getElementById('foodSafetyLightbox');
    const image = document.getElementById('foodSafetyLightboxImage');
    const captionElement = document.getElementById('foodSafetyLightboxCaption');

    if (!lightbox || !image || !captionElement) return;

    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    image.removeAttribute('src');
    image.alt = '';
    captionElement.textContent = '';
    document.body.classList.remove('lightbox-open');
}

function escapeHtmlAttribute(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

// ============================================
// 献立ビュー切り替え
// ============================================
function setMenuView(view) {
    currentView = view;
    document.getElementById('viewDetailBtn').classList.toggle('active', view === 'detail');
    document.getElementById('viewSimpleBtn').classList.toggle('active', view === 'simple');
    displayMenu(currentMenuIndex);
}

// ============================================
// 献立の表示
// ============================================
function displayMenu(index) {
    if (currentView === 'simple') {
        displayMenuSimple(index);
        return;
    }
    const seasonData = menuData.seasons[currentSeason];
    const menuContent = document.getElementById('menuContent');
    if (!seasonData.menus || seasonData.menus.length === 0) {
        menuContent.innerHTML = `<div class="content-area" style="text-align:center;padding:40px;color:var(--text-light);">${currentLanguage === 'ja' ? '準備中です' : 'तयारी भइरहेको छ'}</div>`;
        return;
    }
    const menu = seasonData.menus[index];

    let html = `<h2 class="menu-title">${currentLanguage === 'ja' ? menu.title_ja : menu.title_ne || menu.title_ja}</h2>`;

    // カテゴリーごとにグループ化（順序を保持）
    const categories = {};
    const categoryOrder = [];
    menu.items.forEach(item => {
        const key = item.category_ja;
        if (!categories[key]) {
            categories[key] = { name_ja: item.category_ja, name_ne: item.category_ne, items: [] };
            categoryOrder.push(key);
        }
        categories[key].items.push(item);
    });

    // 「親キー・サブ名」パターンで親子関係を検出
    function findParentKey(key) {
        return categoryOrder.find(k => k !== key && key.startsWith(k + '・')) || null;
    }

    const processedKeys = new Set();

    categoryOrder.forEach(key => {
        if (processedKeys.has(key)) return;
        processedKeys.add(key);

        if (findParentKey(key)) return; // 子カテゴリーは親の中で処理

        // 子カテゴリーを収集（例：お造り・付け合せ、お造り・調味料）
        const childKeys = categoryOrder.filter(k => k !== key && k.startsWith(key + '・'));
        childKeys.forEach(k => processedKeys.add(k));

        const categoryName = currentLanguage === 'ja' ? categories[key].name_ja : categories[key].name_ne || categories[key].name_ja;

        // 検索中は表示アイテムが1件もないカテゴリをスキップ
        const visibleItems = categories[key].items.filter(item => isMenuItemVisible(item));
        const visibleChildItems = childKeys.some(childKey =>
            categories[childKey].items.some(item => isMenuItemVisible(item))
        );
        if (searchTerm && visibleItems.length === 0 && !visibleChildItems) return;

        html += `<div class="menu-category">
            <div class="category-header collapsible" onclick="toggleCategory(this)">
                <span>${categoryName}</span>
                <span class="category-toggle-icon">▾</span>
            </div>
            <div class="category-items">`;

        visibleItems.forEach(item => {
            html += renderMenuItemHtml(item);
        });

        // 子カテゴリーをサブグループとして表示
        childKeys.forEach(childKey => {
            const child = categories[childKey];
            const subLabel = currentLanguage === 'ja'
                ? childKey.slice(key.length + 1)
                : child.name_ne || childKey.slice(key.length + 1);

            const visibleSubItems = child.items.filter(item => isMenuItemVisible(item));
            if (visibleSubItems.length === 0 && searchTerm) return;

            html += `<div class="menu-sub-group">
                <div class="sub-group-label">${subLabel}</div>`;

            visibleSubItems.forEach(item => {
                html += renderMenuItemHtml(item, true);
            });

            html += `</div>`;
        });

        html += `</div></div>`;
    });

    menuContent.innerHTML = html;
}

function displayMenuSimple(index) {
    const seasonData = menuData.seasons[currentSeason];
    const menuContent = document.getElementById('menuContent');
    const isJa = currentLanguage === 'ja';
    if (!seasonData.menus || seasonData.menus.length === 0) {
        menuContent.innerHTML = `<div style="text-align:center;padding:40px;color:var(--text-light);">${isJa ? '準備中です' : 'तयारी भइरहेको छ'}</div>`;
        return;
    }
    const menu = seasonData.menus[index];

    const categories = {};
    const categoryOrder = [];
    menu.items.forEach(item => {
        const key = item.category_ja;
        if (!categories[key]) {
            categories[key] = { name_ne: item.category_ne, items: [] };
            categoryOrder.push(key);
        }
        categories[key].items.push(item);
    });

    function findParentKey(key) {
        return categoryOrder.find(k => k !== key && key.startsWith(k + '・')) || null;
    }

    // かな読みを取得するヘルパー（ネパール語表示時のみ）
    function getCatKana(key) {
        if (isJa) return '';
        return (kanaMap && kanaMap.categories && kanaMap.categories[key]) || '';
    }
    function getItemKana(nameJa) {
        if (isJa) return '';
        return (kanaMap && kanaMap.items && kanaMap.items[nameJa]) || '';
    }
    function kanaHtml(kana) {
        return kana ? `<span class="simple-kana">${kana}</span>` : '';
    }

    const title = isJa ? menu.title_ja : (menu.title_ne || menu.title_ja);
    const titleKana = (!isJa && kanaMap && kanaMap.menus && kanaMap.menus[menu.title_ja]) || '';
    const processedKeys = new Set();
    let html = `<div class="simple-menu"><h2 class="simple-menu-title">${title}${kanaHtml(titleKana)}</h2>`;

    categoryOrder.forEach(key => {
        if (processedKeys.has(key)) return;
        processedKeys.add(key);
        if (findParentKey(key)) return;

        const childKeys = categoryOrder.filter(k => k !== key && k.startsWith(key + '・'));
        childKeys.forEach(k => processedKeys.add(k));

        const catName = isJa ? key : (categories[key].name_ne || key);
        const catKana = getCatKana(key);
        html += `<div class="simple-category">
            <div class="simple-category-name">${catName}${kanaHtml(catKana)}</div>`;

        categories[key].items.forEach(item => {
            const name = isJa ? item.name_ja : (item.name_ne || item.name_ja);
            const kana = getItemKana(item.name_ja);
            if (item.recipe) {
                html += renderMenuItemRecipeHtml(item, `${item.recipe.icon || '🍋'} ${name}${kanaHtml(kana)}`, 'simple-item');
                return;
            }
            html += `<div class="simple-item">${formatMenuAnnotations(name)}${kanaHtml(kana)}</div>`;
        });

        childKeys.forEach(childKey => {
            const subLabelJa = childKey.slice(key.length + 1);
            const subLabel = isJa ? subLabelJa : (categories[childKey].name_ne || subLabelJa);
            const subKana = getCatKana(childKey);
            html += `<div class="simple-sub-label">${subLabel}${kanaHtml(subKana)}</div>`;
            categories[childKey].items.forEach(item => {
                const name = isJa ? item.name_ja : (item.name_ne || item.name_ja);
                const kana = getItemKana(item.name_ja);
                html += `<div class="simple-item simple-item-sub">${formatMenuAnnotations(name)}${kanaHtml(kana)}</div>`;
            });
        });

        html += `</div>`;
    });

    html += `</div>`;
    menuContent.innerHTML = html;
}

function isMenuItemVisible(item) {
    if (searchTerm === '') return true;
    return item.name_ja.toLowerCase().includes(searchTerm) ||
           (item.name_ne && item.name_ne.toLowerCase().includes(searchTerm)) ||
           item.category_ja.toLowerCase().includes(searchTerm) ||
           (item.category_ne && item.category_ne.toLowerCase().includes(searchTerm));
}

// データ内の改行（\n）は画面上で改行して表示する
function formatMenuAnnotations(text) {
    if (!text) return text;
    return formatMenuAnnotationsLine(text).replace(/\n/g, '<br>');
}

function formatMenuAnnotationsLine(text) {
    if (!text) return text;
    // ※ で始まる場合はテキスト全体を色付け
    if (text.startsWith('※')) {
        return '<span class="menu-note">' + text + '</span>';
    }
    // ※ が途中に現れる場合、※ 以降を色付け・それ以前は括弧処理
    const noteIdx = text.indexOf('※');
    if (noteIdx !== -1) {
        const before = text.slice(0, noteIdx).replace(/[（(]([^）)]+)[）)]/g, (match) => '<span class="menu-paren">' + match + '</span>');
        const note = text.slice(noteIdx);
        return before + '<span class="menu-note">' + note + '</span>';
    }
    // （...） の部分を色付け（全角・半角両対応）
    text = text.replace(/[（(]([^）)]+)[）)]/g, (match) => '<span class="menu-paren">' + match + '</span>');
    return text;
}

// 献立の項目に "recipe" があれば、タップで開く折りたたみ表示にする
function renderMenuItemRecipeHtml(item, summaryHtml, className) {
    const isJa = currentLanguage === 'ja';
    const sections = (item.recipe.sections || []).map(section => {
        const title = isJa ? section.title_ja : (section.title_ne || section.title_ja);
        const lines = isJa ? section.items_ja : (section.items_ne || section.items_ja);
        return `<section>
            <h4>${title}</h4>
            <ul>${lines.map(line => `<li>${formatMenuAnnotations(line)}</li>`).join('')}</ul>
        </section>`;
    }).join('');
    // "image" があれば写真を表示する（閉じている間は読み込まない）
    const imageAlt = isJa ? item.name_ja : (item.name_ne || item.name_ja);
    const image = item.recipe.image
        ? `<img src="${item.recipe.image}" alt="${escapeHtmlAttribute(imageAlt)}" class="menu-item-photo" loading="lazy">`
        : '';
    const hint = isJa ? '※タップで開く' : '※थिचेर खोल्ने';
    return `<details class="${className} menu-item-recipe">
        <summary>${summaryHtml}<span class="menu-item-recipe-hint">${hint}</span></summary>
        <div class="menu-item-recipe-body">${image}${sections}</div>
    </details>`;
}

function renderMenuItemHtml(item, isSub = false) {
    if (item.recipe) {
        const summary = `${item.recipe.icon || '🍋'} ${highlightText(currentLanguage === 'ja' ? item.name_ja : (item.name_ne || item.name_ja))}`;
        return renderMenuItemRecipeHtml(item, summary, `menu-item${isSub ? ' sub-item' : ''}`);
    }
    return `<div class="menu-item${isSub ? ' sub-item' : ''}">
        <div class="item-name-ja">${formatMenuAnnotations(highlightText(item.name_ja))}</div>
        ${item.name_ne ? `<div class="item-name-ne">${formatMenuAnnotations(highlightText(item.name_ne))}</div>` : ''}
    </div>`;
}

function toggleCategory(header) {
    const items = header.nextElementSibling;
    const icon = header.querySelector('.category-toggle-icon');
    const isOpen = !items.classList.contains('collapsed');
    items.classList.toggle('collapsed', isOpen);
    icon.textContent = isOpen ? '▸' : '▾';
}

// ============================================
// レシピグリッドの表示
// ============================================
// レシピセクションの開閉状態
const recipeAccordionState = { basic: false, seasonal: false };

function displayRecipeGrid() {
    const recipeGrid = document.getElementById('recipeGrid');
    const basicRecipes = menuData.basicRecipes || [];
    const seasonalRecipes = menuData.seasons[currentSeason].recipes || [];

    const basicOpen = recipeAccordionState.basic;
    const seasonalOpen = recipeAccordionState.seasonal;

    let html = '';

    // ── 基本のレシピ セクション ──
    const basicFiltered = basicRecipes.filter(recipe =>
        searchTerm === '' ||
        recipe.title_ja.toLowerCase().includes(searchTerm) ||
        (recipe.title_ne && recipe.title_ne.toLowerCase().includes(searchTerm)) ||
        recipe.name.toLowerCase().includes(searchTerm)
    );

    const basicLabel = currentLanguage === 'ja' ? '基本のレシピ' : 'आधारभूत रेसिपी';
    html += `
        <div class="recipe-accordion">
            <button class="recipe-accordion-header ${basicOpen ? 'open' : ''}" data-accordion="basic">
                <span>${basicLabel}</span>
                <span class="recipe-accordion-arrow">${basicOpen ? '▲' : '▼'}</span>
            </button>
            <div class="recipe-accordion-body ${basicOpen ? '' : 'recipe-accordion-body--closed'}">
    `;
    if (basicFiltered.length === 0) {
        html += `<p class="recipe-empty-msg">${currentLanguage === 'ja' ? '準備中です' : 'तयारी भइरहेको छ'}</p>`;
    } else {
        html += '<div class="recipe-grid-inner">';
        basicFiltered.forEach((recipe, index) => {
            const title = currentLanguage === 'ja' ? recipe.title_ja : recipe.title_ne || recipe.title_ja;
            html += `
                <div class="recipe-card" data-recipe-type="basic" data-recipe-index="${index}">
                    <div class="recipe-card-title">${highlightText(title)}</div>
                </div>
            `;
        });
        html += '</div>';
    }
    html += '</div></div>';

    // ── 季節のレシピ セクション ──
    const seasonLabel = currentLanguage === 'ja'
        ? menuData.seasons[currentSeason].label_ja
        : menuData.seasons[currentSeason].label_ne;
    const seasonalLabel = currentLanguage === 'ja'
        ? `季節のレシピ（${seasonLabel}）`
        : `मौसमी रेसिपी（${seasonLabel}）`;

    const seasonalFiltered = seasonalRecipes.filter(recipe =>
        searchTerm === '' ||
        recipe.title_ja.toLowerCase().includes(searchTerm) ||
        (recipe.title_ne && recipe.title_ne.toLowerCase().includes(searchTerm)) ||
        recipe.name.toLowerCase().includes(searchTerm)
    );

    html += `
        <div class="recipe-accordion">
            <button class="recipe-accordion-header ${seasonalOpen ? 'open' : ''}" data-accordion="seasonal">
                <span>${seasonalLabel}</span>
                <span class="recipe-accordion-arrow">${seasonalOpen ? '▲' : '▼'}</span>
            </button>
            <div class="recipe-accordion-body ${seasonalOpen ? '' : 'recipe-accordion-body--closed'}">
    `;
    if (seasonalFiltered.length === 0) {
        html += `<p class="recipe-empty-msg">${currentLanguage === 'ja' ? '準備中です' : 'तयारी भइरहेको छ'}</p>`;
    } else {
        html += '<div class="recipe-grid-inner">';
        seasonalFiltered.forEach((recipe, index) => {
            const title = currentLanguage === 'ja' ? recipe.title_ja : recipe.title_ne || recipe.title_ja;
            html += `
                <div class="recipe-card" data-recipe-type="seasonal" data-recipe-index="${index}">
                    <div class="recipe-card-title">${highlightText(title)}</div>
                </div>
            `;
        });
        html += '</div>';
    }
    html += '</div></div>';

    recipeGrid.innerHTML = html;
}

// ============================================
// レシピ詳細の表示
// ============================================
// --- ここから一番下まで貼り付け ---

// レシピ詳細の表示（ここからファイルの最後までを貼り替え）
function showRecipeDetail(type, index) {
    const recipe = type === 'basic'
        ? menuData.basicRecipes[index]
        : menuData.seasons[currentSeason].recipes[index];
    const modal = document.getElementById('recipeModal');
    const detailDiv = document.getElementById('recipeDetail');
    detailDiv.className = recipe.display_variant ? `recipe-detail--${recipe.display_variant}` : '';
    
    const title = currentLanguage === 'ja' ? recipe.title_ja : recipe.title_ne || recipe.title_ja;
    
    let html = `<h2 class="recipe-detail-title">${title}</h2>`;

    // レシピ固有の説明文がある場合は、各セクションの前に表示
    const description = currentLanguage === 'ja' ? recipe.description_ja : recipe.description_ne;
    if (description) {
        html += `<p class="recipe-detail-description">${formatMenuAnnotations(description)}</p>`;
    }
    
    // ⚖️ 計算ベースがある場合だけ、入力欄を表示
    if (recipe.calc_base_label_ja) {
        const label = currentLanguage === 'ja' ? recipe.calc_base_label_ja : recipe.calc_base_label_ne;
        const placeholder = currentLanguage === 'ja'
            ? (recipe.calc_placeholder_ja || '例: 1000')
            : (recipe.calc_placeholder_ne || 'उदाहरण: 1000');
        html += `
            <div class="calc-section">
                <label>${label}</label>
                <input type="number" id="baseWeight" placeholder="${placeholder}" oninput="updateCalculations('${type}', ${index})">
            </div>
        `;
    }

    // 数値をひと目で確認したいレシピの分量カード
    if (recipe.base_amounts && recipe.base_amounts.length > 0) {
        const intro = currentLanguage === 'ja' ? recipe.base_amount_intro_ja : recipe.base_amount_intro_ne;
        html += `
            <div class="recipe-section recipe-base-amounts">
                <h3 class="recipe-section-title">${currentLanguage === 'ja'
                    ? (recipe.ingredient_section_title_ja || '基本分量')
                    : (recipe.ingredient_section_title_ne || 'आधारभूत मात्रा')}</h3>
                <p class="recipe-base-intro">${intro}</p>
                <div class="recipe-amount-grid">
                    ${recipe.base_amounts.map(item => `
                        <div class="recipe-amount-card">
                            <span>${currentLanguage === 'ja' ? item.label_ja : item.label_ne}</span>
                            <strong>${currentLanguage === 'ja' ? item.value_ja : item.value_ne}</strong>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    // 📝 材料セクション
    if (recipe.ingredients && recipe.ingredients.length > 0) {
        html += `
            <div class="recipe-section">
                <h3 class="recipe-section-title">${currentLanguage === 'ja'
                    ? (recipe.ingredient_section_title_ja || '材料')
                    : (recipe.ingredient_section_title_ne || 'सामग्री')}</h3>
                <ul class="recipe-list">
        `;
        
        recipe.ingredients.forEach((item, i) => {
            // 計算ラベルがあるレシピの時だけ、計算用の赤文字スペースを作る
            const hasCalc = !!recipe.calc_base_label_ja;
            const itemClass = item.kind ? `recipe-list-item--${item.kind}` : '';

            html += `
                <li class="${itemClass}" style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <div class="recipe-text-ja">${formatMenuAnnotations(item.text_ja)}</div>
                        ${item.text_ne ? `<div class="recipe-text-ne">${formatMenuAnnotations(item.text_ne)}</div>` : ''}
                    </div>
                    ${hasCalc ? `<div class="calc-result" id="res-${i}">- g</div>` : ''}
                </li>
            `;
        });
        html += `</ul></div>`;
    }

    // 個数別の分量は、基本分量より控えめな早見表として分離
    if (recipe.dosage_examples && recipe.dosage_examples.length > 0) {
        const dosageNote = currentLanguage === 'ja' ? recipe.dosage_note_ja : recipe.dosage_note_ne;
        html += `
            <div class="recipe-dosage-guide">
                <p class="recipe-dosage-note">${dosageNote}</p>
                <ul>
                    ${recipe.dosage_examples.map(item => `
                        <li>${currentLanguage === 'ja' ? item.text_ja : item.text_ne}</li>
                    `).join('')}
                </ul>
            </div>
        `;
    }
    
    // 👨‍🍳 作り方セクション
    if (recipe.instructions && recipe.instructions.length > 0) {
        html += `
            <div class="recipe-section">
                <h3 class="recipe-section-title">${currentLanguage === 'ja' ? '作り方' : 'विधि'}</h3>
                <ul class="recipe-list">
        `;
        recipe.instructions.forEach(item => {
            html += `
                <li>
                    <div class="recipe-text-ja">${formatMenuAnnotations(item.text_ja)}</div>
                    <div class="recipe-text-ne">${formatMenuAnnotations(item.text_ne)}</div>
                </li>
            `;
        });
        html += `</ul></div>`;
    }

    // メイン手順を邪魔しない、折りたたみ式の詳しい補足
    if (recipe.additional_info) {
        const info = recipe.additional_info;
        const infoTitle = currentLanguage === 'ja' ? info.title_ja : info.title_ne;
        const infoText = item => currentLanguage === 'ja' ? item.text_ja : item.text_ne;
        html += `
            <details class="recipe-additional-info">
                <summary>${infoTitle}</summary>
                <div class="recipe-additional-info-body">
                    ${info.intro.map(item => `<p>${infoText(item)}</p>`).join('')}
                    ${info.sections.map(section => {
                        const sectionTitle = currentLanguage === 'ja' ? section.title_ja : section.title_ne;
                        const sectionItems = currentLanguage === 'ja' ? section.items_ja : section.items_ne;
                        const sectionNote = currentLanguage === 'ja' ? section.note_ja : section.note_ne;
                        const sectionExtraNote = currentLanguage === 'ja' ? section.extra_note_ja : section.extra_note_ne;
                        return `
                            <section>
                                <h4>${sectionTitle}</h4>
                                <ul>${sectionItems.map(item => `<li>${item}</li>`).join('')}</ul>
                                ${sectionNote ? `<p class="recipe-additional-note">${sectionNote}</p>` : ''}
                                ${sectionExtraNote ? `<p class="recipe-additional-note">${sectionExtraNote}</p>` : ''}
                            </section>
                        `;
                    }).join('')}
                </div>
            </details>
        `;
    }

    // ⚠️ 補足・備考セクション
    if (recipe.notes && recipe.notes.length > 0) {
        html += `
            <div class="recipe-section recipe-section--notes">
                <h3 class="recipe-section-title recipe-section-title--notes">${currentLanguage === 'ja' ? '補足' : 'नोट'}</h3>
                <ul class="recipe-list">
        `;
        recipe.notes.forEach(item => {
            html += `
                <li>
                    <div class="recipe-text-ja">${formatMenuAnnotations(item.text_ja)}</div>
                    <div class="recipe-text-ne">${formatMenuAnnotations(item.text_ne)}</div>
                </li>
            `;
        });
        html += `</ul></div>`;
    }
    
    detailDiv.innerHTML = html;
    modal.classList.add('active');
    document.querySelector('.modal-content').scrollTop = 0;
}

// 計算を実行する命令
function updateCalculations(type, index) {
    const weightInput = document.getElementById('baseWeight');
    if (!weightInput) return;

    const weight = weightInput.value;
    const recipe = type === 'basic'
        ? menuData.basicRecipes[index]
        : menuData.seasons[currentSeason].recipes[index];

    recipe.ingredients.forEach((item, i) => {
        const resultElement = document.getElementById(`res-${i}`);
        if (resultElement) {
            if (weight > 0 && item.ratio) {
                const calc = weight * item.ratio;
                resultElement.innerText = calc.toFixed(1) + ' g';
            } else {
                resultElement.innerText = '- g';
            }
        }
    });
}

// ============================================
// モーダルを閉じる
// ============================================
function closeModal() {
    const modal = document.getElementById('recipeModal');
    modal.classList.remove('active');
}

// ============================================
// 言語切り替え
// ============================================
// app.js の toggleLanguage 関数をパワーアップ！
function toggleLanguage() {
    currentLanguage = currentLanguage === 'ja' ? 'ne' : 'ja';
    
    // ボタンのテキスト更新
    document.getElementById('currentLanguage').textContent = currentLanguage === 'ja' ? '日本語' : 'नेपाली';
    document.getElementById('otherLanguage').textContent = currentLanguage === 'ja' ? 'नेपाली' : '日本語';
    
    // UIパーツの翻訳
    const ui = {
        ja: {
            title: "キッチンマニュアル",
            tabMenus: "献立",
            tabRecipes: "レシピ",
            tabFoodSafety: "食品衛生",
            search: "料理名やカテゴリーで検索..."
        },
        ne: {
            title: "किचन म्यानुअल",
            tabMenus: "मेनु",
            tabRecipes: "रेसिपी",
            tabFoodSafety: "खाद्य स्वच्छता",
            search: "परिकारको नाम वा श्रेणी खोज्नुहोस्..."
        }
    };

    const lang = ui[currentLanguage];
    const tabUpdatesLabel = currentLanguage === 'ja' ? '変更のお知らせ' : 'परिवर्तन सूचना';
    document.getElementById('mainTitle').textContent = lang.title;
    document.getElementById('tabMenus').textContent = lang.tabMenus;
    document.getElementById('tabRecipes').textContent = lang.tabRecipes;
    document.getElementById('tabFoodSafety').textContent = lang.tabFoodSafety;
    document.getElementById('tabUpdates').textContent = tabUpdatesLabel;
    document.getElementById('tabGloveRule').textContent = currentLanguage === 'ja' ? '手袋と手洗いのルール' : 'पन्जा र हात धुने नियम';
    document.getElementById('searchInput').placeholder = lang.search;
    renderSeasonButtons();
    renderMenuButtons();
    renderUpdateNotices();
    renderUpdateBanner();
    displayFoodSafety();
    
    // bodyクラスの切り替え
    if (currentLanguage === 'ne') {
        document.body.classList.add('lang-ne');
    } else {
        document.body.classList.remove('lang-ne');
    }
    
    displayMenu(currentMenuIndex);
    displayRecipeGrid();
}
// ============================================
// 検索機能
// ============================================
function handleSearch(e) {
    searchTerm = e.target.value.toLowerCase().trim();
    
    // クリアボタンの表示/非表示
    const clearButton = document.getElementById('clearSearch');
    if (searchTerm) {
        clearButton.style.display = 'block';
    } else {
        clearButton.style.display = 'none';
    }
    
    // 表示を更新
    const activeTab = document.querySelector('.tab-content.active').id;
    if (activeTab === 'menus') {
        displayMenu(currentMenuIndex);
    } else if (activeTab === 'recipes') {
        displayRecipeGrid();
    }
}

function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.value = '';
    searchTerm = '';
    document.getElementById('clearSearch').style.display = 'none';
    
    // 表示を更新
    const activeTab = document.querySelector('.tab-content.active').id;
    if (activeTab === 'menus') {
        displayMenu(currentMenuIndex);
    } else if (activeTab === 'recipes') {
        displayRecipeGrid();
    }
}

// ============================================
// テキストのハイライト
// ============================================
function highlightText(text) {
    if (!searchTerm || !text) return text;
    
    const regex = new RegExp(`(${escapeRegExp(searchTerm)})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ============================================
// キーボードショートカット
// ============================================
document.addEventListener('keydown', (e) => {
    // Escキーでモーダルを閉じる
    if (e.key === 'Escape') {
        closeModal();
        closeFoodSafetyLightboxModal();
    }
    
    // Ctrl + F で検索にフォーカス
    if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
});

console.log('✅ キッチンマニュアルアプリが正常に起動しました！');

// シーズンボタンを menu-data.js の seasons から動的生成する
function renderSeasonButtons() {
    const selector = document.getElementById('seasonSelector');
    const keys = Object.keys(menuData.seasons);
    const buttonHtml = key => {
        const season = menuData.seasons[key];
        const label = currentLanguage === 'ja' ? season.label_ja : season.label_ne;
        const isActive = key === currentSeason ? ' active' : '';
        const special = season.special ? ' season-btn--special' : '';
        return `<button class="season-btn${special}${isActive}" data-season="${key}" onclick="switchSeason('${key}')">${label}</button>`;
    };
    // 通常の季節（春夏秋冬）と、特別献立（年末年始など "special": true）を分けて表示
    const normalKeys = keys.filter(key => !menuData.seasons[key].special);
    const specialKeys = keys.filter(key => menuData.seasons[key].special);
    let html = normalKeys.map(buttonHtml).join('');
    if (specialKeys.length > 0) {
        html += `<span class="season-divider" aria-hidden="true"></span>`;
        html += specialKeys.map(buttonHtml).join('');
    }
    selector.innerHTML = html;
}

// メニューボタンを動的に生成する
function renderMenuButtons() {
    const seasonData = menuData.seasons[currentSeason];
    const menuSelector = document.getElementById('menuSelector');
    if (!seasonData.menus || seasonData.menus.length === 0) {
        menuSelector.innerHTML = '';
        return;
    }
    menuSelector.innerHTML = seasonData.menus.map((menu, index) => {
        const label = currentLanguage === 'ja' ? menu.name : (menu.name_ne || menu.name);
        const isActive = index === currentMenuIndex ? ' active' : '';
        return `<button class="menu-select-btn${isActive}" onclick="switchMenu(${index})">${label}</button>`;
    }).join('');
}

// シーズンを切り替える
function switchSeason(season) {
    currentSeason = season;
    currentMenuIndex = 0;
    document.querySelectorAll('.season-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.season === season);
    });
    renderMenuButtons();
    displayMenu(0);
    displayRecipeGrid();
}

// 献立を切り替える関数
function switchMenu(index) {
    currentMenuIndex = index;
    document.querySelectorAll('.menu-select-btn').forEach((btn, idx) => {
        btn.classList.toggle('active', idx === index);
    });
    displayMenu(index);
}

// 既存の toggleLanguage 関数内でも displayMenu(currentMenuIndex) が
// 呼ばれているため、連動して正しく切り替わります。
