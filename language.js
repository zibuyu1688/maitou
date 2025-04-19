// 语言切换功能
document.addEventListener('DOMContentLoaded', function() {
    // 获取当前语言偏好
    let currentLang = localStorage.getItem('preferredLanguage') || 'zh-CN';
    
    // 自动检测用户位置并设置语言（仅当用户没有显式选择语言时）
    if (!localStorage.getItem('preferredLanguage')) {
        detectUserLanguage();
    }
    
    // 初始化语言切换器
    initLanguageSwitcher();
    
    // 初始化页面语言
    updateLanguageUI();
    
    /**
     * 检测用户语言
     */
    function detectUserLanguage() {
        // 使用浏览器的navigator.language作为备选方案
        const browserLang = navigator.language || navigator.userLanguage;
        
        // 判断是否为英文国家/地区的语言设置
        if (browserLang.startsWith('en')) {
            currentLang = 'en';
            localStorage.setItem('preferredLanguage', currentLang);
        } else {
            currentLang = 'zh-CN';
            localStorage.setItem('preferredLanguage', currentLang);
        }
    }
    
    /**
     * 初始化语言切换器
     */
    function initLanguageSwitcher() {
        // 获取语言切换按钮元素
        const langSwitcher = document.getElementById('langSwitcher');
        if (!langSwitcher) return;
        
        // 设置当前选中的语言
        const langOptions = langSwitcher.querySelectorAll('.lang-option');
        langOptions.forEach(option => {
            if (option.getAttribute('data-lang') === currentLang) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
            
            // 添加点击事件
            option.addEventListener('click', function() {
                const lang = this.getAttribute('data-lang');
                
                // 切换到对应的语言页面
                switchLanguage(lang);
                
                // 更新UI
                langOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
    
    /**
     * 切换语言
     * @param {string} lang - 目标语言代码
     */
    function switchLanguage(lang) {
        // 保存语言偏好
        localStorage.setItem('preferredLanguage', lang);
        currentLang = lang;
        
        // 获取当前页面URL
        const currentPath = window.location.pathname;
        let targetPath;
        
        // 根据当前页面和目标语言确定重定向URL
        if (lang === 'zh-CN') {
            // 切换到中文
            if (currentPath.includes('-en.html')) {
                // 当前是英文页面，需要切换到中文
                targetPath = currentPath.replace('-en.html', '.html');
            } else {
                // 已经是中文页面，无需切换
                updateLanguageUI();
                return;
            }
        } else if (lang === 'en') {
            // 切换到英文
            if (currentPath.includes('-en.html')) {
                // 已经是英文页面，无需切换
                updateLanguageUI();
                return;
            } else if (currentPath.endsWith('.html')) {
                // 当前是中文页面，需要切换到英文
                targetPath = currentPath.replace('.html', '-en.html');
            } else {
                // 默认页面（如index.html）
                targetPath = '/index-en.html';
            }
        }
        
        // 重定向到新页面
        if (targetPath) {
            window.location.href = targetPath;
        }
    }
    
    /**
     * 更新语言相关UI元素
     */
    function updateLanguageUI() {
        // 获取语言切换器并更新当前选中状态
        const langSwitcher = document.getElementById('langSwitcher');
        if (!langSwitcher) return;
        
        const langOptions = langSwitcher.querySelectorAll('.lang-option');
        langOptions.forEach(option => {
            if (option.getAttribute('data-lang') === currentLang) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
    }
}); 