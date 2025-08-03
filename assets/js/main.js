// 主题切换功能
const themeToggle = document.getElementById('themeToggle');

// 更新语言切换按钮文本
function updateLangToggleText() {
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.textContent = document.documentElement.lang === 'zh' ? 'EN' : '中文';
    }
}

// 切换主题
themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    const newTheme = isDark ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    
    // 同步更新导航栏主题
    const nav = document.querySelector('nav');
    if (nav) {
        nav.classList.toggle('dark', isDark);
    }
});

// 立即执行主题初始化
(function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    document.getElementById('themeToggle').textContent = savedTheme === 'dark' ? '☀️' : '🌙';
})();

// DOM加载完成后初始化语言切换功能
document.addEventListener('DOMContentLoaded', function() {
    // console.log('main.js listener registered');  // 调试信息
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', function() {
            const currentLang = localStorage.getItem('lang') || 'zh';
            const newLang = currentLang === 'zh' ? 'en' : 'zh';
            localStorage.setItem('lang', newLang);
            document.documentElement.lang = newLang;
            updateLanguage();
            updateLangToggleText();
        });
    }
});

// 获取画廊类型的通用函数
function getGalleryType() {
    const path = window.location.pathname;
    // 匹配类似hk-gallery.html等格式
    const matches = path.match(/([a-z]+)-?gallery/i);  // 用正则提取“gallery”前面的字母部分
    return matches ? matches[1] : 'default';  // 如果匹配成功，返回类型（如 'hk'），否则返回 'default'
}

// 带边界检查的页码读取函数
function getSavedPage(totalPages) {
    const galleryType = getGalleryType();
    const pageKey = `galleryPage_${galleryType}`;  // 构造本地存储的键名，如 'galleryPage_hk'
    const saved = parseInt(localStorage.getItem(pageKey));  // 从本地存储读取保存的页码，并转为数字
    return saved && saved <= totalPages && saved > 0 ? saved : 1;  // 如果 saved 有效且在合法范围内，则返回 saved，否则返回 1
}

// 确保translations对象在全局可用
window.translations = {
    'zh': {
        'home': '首页',
        'gallery': '作品集', 
        'about': '关于',
        'contact': '联系',
        'welcome': '欢迎来到我的摄影世界',
        'featured': '精选作品',
        'about-photographer': '关于摄影师',
        'view-more': '查看更多',
        'prev-page': '上一页',
        'next-page': '下一页',
        'hk-gallery-title': '香港作品集',
        'jp-gallery-title': '日本作品集', 
        'hk-gallery-desc': '记录香港的城市风貌与人文景观。',
        'jp-gallery-desc': '展现日本的传统文化与现代风情。',
        'xj-gallery-title': '新疆作品集',
        'xj-gallery-desc': '记录新疆壮丽的自然风光与多元文化。',
        'footer-text': '© 2025 YIYANG TSAO. 保留所有权利.',
        'bio-intro': '我是一名专注于风景摄影的摄影师，热爱探索自然中的光影变化与构图之美。对我而言，摄影不拘泥于器材——无论是相机还是手机，只要用心，都能拍出动人的画面。',
        'philosophy-title': '摄影理念',
        'philosophy-content': '我喜欢捕捉光影的变换，摄影对我来说，是关于光与影的对话，是构图中蕴含的节奏与秩序。它不仅是一种记录方式，更是一种感知世界、表达自我的方式。',
        'gear-title': '器材观念',
        'gear-content': '我不执着于器材本身，相机也好，手机也好，关键在于使用者的眼光和感受力。摄影从来不是设备的竞争，而是对光、影和瞬间的理解与表达。'
    },
    'en': {
        'home': 'Home',
        'gallery': 'Gallery',
        'about': 'About',
        'contact': 'Contact',
        'welcome': 'Welcome to My Photography World',
        'featured': 'Featured Works',
        'about-photographer': 'About the Photographer',
        'view-more': 'View More',
        'prev-page': 'Previous',
        'next-page': 'Next',
        'hk-gallery-title': 'Hong Kong Portfolio',
        'jp-gallery-title': 'Japan Portfolio',
        'hk-gallery-desc': 'Documenting the urban landscape and cultural scenes of Hong Kong.',
        'jp-gallery-desc': 'Showcasing traditional culture and modern charm of Japan.',
        'xj-gallery-title': 'Xinjiang Portfolio',
        'xj-gallery-desc': 'Documenting the magnificent natural landscapes and multicultural diversity of Xinjiang.',
        'footer-text': '© 2025 YIYANG TSAO. All Rights Reserved',
        'bio-intro': 'I am a photographer specializing in landscape photography, passionate about exploring the beauty of light, shadow and composition in nature. For me, photography is not about equipment - whether it\'s a camera or a smartphone, with heart, you can capture moving images.',
        'philosophy-title': 'Photography Philosophy',
        'philosophy-content': 'I love capturing the play of light and shadow. For me, photography is a dialogue between light and shadow, the rhythm and order inherent in composition. It\'s not just a way of recording, but a way of perceiving the world and expressing myself.',
        'gear-title': 'Equipment Philosophy',
        'gear-content': 'I don\'t obsess over equipment itself. Whether it\'s a camera or smartphone, what matters is the user\'s vision and sensitivity. Photography has never been about equipment competition, but about understanding and expressing light, shadow and moments.'
    }
};

function updateLanguage() {
    const lang = document.documentElement.lang || 'zh';
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

// 确保DOM加载完成后初始化语言
document.addEventListener('DOMContentLoaded', function() {
    // 设置初始语言（如果未设置）
    if (!localStorage.getItem('lang')) {
        localStorage.setItem('lang', 'zh');
    }
    document.documentElement.lang = localStorage.getItem('lang');
    updateLanguage();
    updateLangToggleText();
});

// Lightbox2 配置
if (typeof lightbox !== 'undefined') {
    lightbox.option({
        'resizeDuration': 200,
        'wrapAround': true,
        'alwaysShowNavOnTouchDevices': true,
        'showImageNumberLabel': false,
        'disableScrolling': true,
        'fadeDuration': 300,
        'imageFadeDuration': 300,
        'albumLabel': '图片 %1 / %2',
        'positionFromTop': 100
    });
}

// 图片懒加载观察器
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach((img) => {
        imageObserver.observe(img);
    });
}
