// 在页面顶部添加立即执行的初始化，确保语言设置始终可用
(function() {
    // 初始化全局变量
    window.translations = window.translations || {
        'zh-CN': {
            'home': '首页',
            'converter': '度量衡转换',
            'scys': '生财有术',
            'ai365': 'AI365 导航',
            'title': '多功能标签打印工具 | 唛头侠',
            'subtitle': '快速创建、自定义和打印唛头、快递标签、产品标签及各类商业标签',
            'settings': '参数设置',
            'customizeParams': '自定义您的标签打印参数',
            'contentPaper': '内容与纸张',
            'textVer': '文字版',
            'tableVer': '表格版',
            'imgTextVer': '图文版',
            'labelContent': '标签内容：',
            'labelTip': '(适用于唛头、产品说明、价格标签等)',
            'contentExample': '请在此输入标签内容...\n- 唛头示例: ABC123\n- 产品标签示例: 商品名称: 纯棉T恤 规格: XL \n- 快递标签示例: 收件人: 王五 快递单号: SF1234567890',
            'contentPlaceholder': '请在此输入标签内容...\n- 唛头示例: ABC123\n- 产品标签示例: 商品名称: 纯棉T恤 规格: XL \n- 快递标签示例: 收件人: 王五 快递单号: SF1234567890',
            'tableContent': '表格版标签内容：',
            'tableTip': '(适用于产品参数、价格表、商品编号等)',
            'bulkPastePlaceholder': '在此粘贴多行标签内容，点击下方按钮自动处理...\n- 商品编号示例: \nSKU: A12345\n品名: 苹果手机\n规格: 128G\n颜色: 黑色\n价格: ¥5999',
            'labelSize': '标签尺寸：',
            'rows': '每页行数：',
            'columns': '每页列数：',
            'copies': '打印份数：',
            'fontSize': '字体大小：',
            'print': '打印',
            'preview': '预览效果',
            'previewSubtitle': '实时查看打印效果',
            'layoutSettings': '布局设置',
            'fontSettings': '字体设置',
            'labelDimension': '标签尺寸：',
            'portrait': '竖版',
            'landscape': '横版'
        },
        'en-US': {
            'home': 'Home',
            'converter': 'Unit Converter',
            'scys': 'Business Growth',
            'ai365': 'AI365 Directory',
            'title': 'Multi-function Label Printing Tool | Mark Print',
            'subtitle': 'Quickly create, customize and print marks, express labels, product labels and various business labels',
            'settings': 'Parameters',
            'customizeParams': 'Customize your label printing parameters',
            'contentPaper': 'Content & Paper',
            'textVer': 'Text Version',
            'tableVer': 'Table Version',
            'imgTextVer': 'Image & Text',
            'labelContent': 'Label Content:',
            'labelTip': '(For mark labels, product descriptions, price tags, etc.)',
            'contentExample': 'Enter your label content here...\n- Mark example: ABC123\n- Product label example: Product: Cotton T-shirt Size: XL \n- Express label example: Recipient: John Smith Tracking No: SF1234567890',
            'contentPlaceholder': 'Enter your label content here...\n- Mark example: ABC123\n- Product label example: Product: Cotton T-shirt Size: XL \n- Express label example: Recipient: John Smith Tracking No: SF1234567890',
            'tableContent': 'Table Label Content:',
            'tableTip': '(For product parameters, price lists, product codes, etc.)',
            'bulkPastePlaceholder': 'Paste multi-line content here, click the button below to process...\n- Product code example: \nSKU: A12345\nName: iPhone\nSpec: 128G\nColor: Black\nPrice: $599',
            'labelSize': 'Label Size:',
            'rows': 'Rows per Page:',
            'columns': 'Columns per Page:',
            'copies': 'Copies:',
            'fontSize': 'Font Size:',
            'print': 'Print',
            'preview': 'Preview',
            'previewSubtitle': 'Real-time print preview',
            'layoutSettings': 'Layout Settings',
            'fontSettings': 'Font Settings',
            'labelDimension': 'Label Dimension:',
            'portrait': 'Portrait',
            'landscape': 'Landscape'
        }
    };
    
    window.currentLang = window.currentLang || 'zh-CN';
    
    // 简化版全局语言切换函数，避免内容消失
    window.switchLanguage = function(lang) {
        if (!lang || (lang !== 'zh-CN' && lang !== 'en-US')) return false;
        
        console.log("切换语言到: " + lang);
        window.currentLang = lang;
        
        // 保存用户选择
        localStorage.setItem('preferredLanguage', lang);
        
        // 设置文档语言
        document.documentElement.lang = lang;
        const htmlRoot = document.getElementById('htmlRoot');
        if (htmlRoot) htmlRoot.lang = lang;
        
        // 选择器设置
        const langSelect = document.getElementById('languageSelect');
        if (langSelect) langSelect.value = lang;
        
        const texts = window.translations[lang];
        if (!texts) {
            console.error("未找到语言包：" + lang);
            return false;
        }
        
        // 更新带有i18n属性的元素
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (texts[key]) {
                el.textContent = texts[key];
            }
        });
        
        // 更新标题
        document.title = texts['title'] || document.title;
        
        // 更新固定元素
        const navElements = [
            {selector: '.navbar-link', icon: 'fa-home', key: 'home'},
            {selector: '.converter-btn', icon: 'fa-exchange-alt', key: 'converter'},
            {selector: '.scys-btn', icon: 'fa-gem', key: 'scys'},
            {selector: '.ai365-link', icon: 'fa-robot', key: 'ai365'}
        ];
        
        navElements.forEach(item => {
            const el = document.querySelector(item.selector);
            if (el && texts[item.key]) {
                el.innerHTML = `<i class="fas ${item.icon}"></i> ${texts[item.key]}`;
            }
        });
        
        // 更新占位符
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (texts[key]) {
                el.placeholder = texts[key];
            }
        });
        
        console.log("语言切换完成");
        return true;
    };
    
    // 简化的页面更新函数
    function updateElements() {
        const lang = window.currentLang;
        const texts = window.translations[lang];
        if (!texts) return;
        
        console.log("更新页面文本为:", lang);
        
        // 1. 更新标题和HTML语言标签
        document.title = texts['title'] || document.title;
        document.documentElement.lang = lang;
        
        // 2. 更新所有带data-i18n属性的元素
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (texts[key]) el.textContent = texts[key];
        });
        
        // 3. 更新所有占位符
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (texts[key]) el.placeholder = texts[key];
        });
        
        // 4. 更新固定导航元素
        const navHome = document.querySelector('.navbar-link');
        if (navHome) navHome.innerHTML = `<i class="fas fa-home"></i> ${texts['home'] || '首页'}`;
        
        const converter = document.querySelector('.converter-btn');
        if (converter) converter.innerHTML = `<i class="fas fa-exchange-alt"></i> ${texts['converter'] || '度量衡转换'}`;
        
        const scys = document.querySelector('.scys-btn');
        if (scys) scys.innerHTML = `<i class="fas fa-gem"></i> ${texts['scys'] || '生财有术'}`;
        
        const ai365 = document.querySelector('.ai365-link');
        if (ai365) ai365.innerHTML = `<i class="fas fa-robot"></i> ${texts['ai365'] || 'AI365 导航'}`;
        
        // 5. 特殊处理 - 文本输入框
        const contentTextarea = document.getElementById('content');
        if (contentTextarea && texts['contentExample']) {
            contentTextarea.placeholder = texts['contentExample'];
        }
        
        // 6. 清理未处理的混合语言标签
        if (lang === 'en-US') {
            // 找出所有仍然包含中文的元素
            const elementsToCheck = document.querySelectorAll('label, span, div, h1, h2, h3, h4, h5, p, button, a, textarea, select, option');
            elementsToCheck.forEach(el => {
                // 如果元素已经有i18n属性，我们跳过它
                if (el.hasAttribute('data-i18n')) return;
                
                // 检查混合型标签
                if (el.textContent.includes(' | ')) {
                    const parts = el.textContent.split(' | ');
                    if (parts.length > 1) {
                        el.textContent = parts[0];
                    }
                }
                
                // 查找特定的已知标签并替换
                const labelText = el.textContent.trim();
                if (labelText === '标签内容：') {
                    el.textContent = texts['labelContent'] || 'Label Content:';
                } 
                else if (labelText === '标签尺寸：') {
                    el.textContent = texts['labelDimension'] || 'Label Dimension:';
                }
                else if (labelText === '每页行数：') {
                    el.textContent = texts['rows'] || 'Rows per Page:';
                }
                else if (labelText === '每页列数：') {
                    el.textContent = texts['columns'] || 'Columns per Page:';
                }
                else if (labelText === '打印份数：') {
                    el.textContent = texts['copies'] || 'Copies:';
                }
                else if (labelText === '字体大小：') {
                    el.textContent = texts['fontSize'] || 'Font Size:';
                }
                else if (labelText === '布局设置') {
                    el.textContent = texts['layoutSettings'] || 'Layout Settings';
                }
                else if (labelText === '字体设置') {
                    el.textContent = texts['fontSettings'] || 'Font Settings';
                }
                else if (labelText === '竖版') {
                    el.textContent = texts['portrait'] || 'Portrait';
                }
                else if (labelText === '横版') {
                    el.textContent = texts['landscape'] || 'Landscape';
                }
            });
            
            // 7. 替换所有textarea的内容
            document.querySelectorAll('textarea').forEach(textarea => {
                // 根据特定提示内容识别不同的文本区域
                if (textarea.placeholder && textarea.placeholder.includes('唛头示例')) {
                    textarea.placeholder = texts['contentExample'];
                }
                else if (textarea.placeholder && textarea.placeholder.includes('在此粘贴多行标签内容')) {
                    textarea.placeholder = texts['bulkPastePlaceholder'];
                }
            });
            
            // 8. 更新页面上所有带有中文的固定文本
            // 检查显示在页面上的中文内容并替换
            document.querySelectorAll('*').forEach(el => {
                // 跳过已处理的元素
                if (el.hasAttribute('data-processed-i18n')) return;
                
                // 跳过脚本和样式元素
                if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
                
                // 检查元素是否只包含文本，没有子元素
                if (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3) {
                    const text = el.textContent.trim();
                    
                    // 特别处理一些常见文本
                    if (text === '标签内容：') {
                        el.textContent = texts['labelContent'];
                        el.setAttribute('data-processed-i18n', 'true');
                    }
                    else if (text === '(适用于唛头、产品说明、价格标签等)') {
                        el.textContent = texts['labelTip'];
                        el.setAttribute('data-processed-i18n', 'true');
                    }
                    else if (text === '标签尺寸：') {
                        el.textContent = texts['labelSize'];
                        el.setAttribute('data-processed-i18n', 'true');
                    }
                    else if (text === '请在此输入标签内容...') {
                        el.textContent = texts['contentPlaceholder'].split('\n')[0];
                        el.setAttribute('data-processed-i18n', 'true');
                    }
                }
            });
        }
        
        console.log("页面文本已更新完成");
    }
    
    // 在DOM加载后应用保存的语言设置
    document.addEventListener('DOMContentLoaded', function() {
        console.log("准备初始化语言设置");
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang) {
            console.log("应用保存的语言:", savedLang);
            window.switchLanguage(savedLang);
        }
        
        // 设置语言切换器
        const langSelect = document.getElementById('languageSelect');
        if (langSelect) {
            langSelect.addEventListener('change', function() {
                window.switchLanguage(this.value);
            });
        }
    });
})();

document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const contentInput = document.getElementById('content');
    const fontSizeInput = document.getElementById('fontSize');
    const fontSizeValue = document.getElementById('fontSizeValue');
    const printBtn = document.getElementById('printBtn');
    const paperSizeSelect = document.getElementById('paperSize');
    const labelPaper = document.getElementById('labelPaper');
    const rowsInput = document.getElementById('rows');
    const colsInput = document.getElementById('cols');
    const copiesInput = document.getElementById('copies');
    
    // 表格版相关元素
    const contentTabs = document.querySelectorAll('.content-tab');
    const contentPanels = document.querySelectorAll('.content-panel');
    const tableInputContainer = document.querySelector('.table-input-container');
    const addRowBtn = document.getElementById('addRowBtn');
    const removeRowBtn = document.getElementById('removeRowBtn');
    
    // 表格版批量粘贴处理
    const bulkPasteArea = document.getElementById('bulkPasteArea');
    const processBulkBtn = document.getElementById('processBulkBtn');
    
    // 图文版批量粘贴处理
    const imageTextBulkPasteArea = document.getElementById('imageTextBulkPasteArea');
    const processImageTextBulkBtn = document.getElementById('processImageTextBulkBtn');
    
    // 图文版相关元素
    const imageUpload = document.getElementById('imageUpload');
    const previewImage = document.getElementById('previewImage');
    const uploadPlaceholder = document.getElementById('uploadPlaceholder');
    const removeImageBtn = document.getElementById('removeImageBtn');
    const addImageTextRowBtn = document.getElementById('addImageTextRowBtn');
    const removeImageTextRowBtn = document.getElementById('removeImageTextRowBtn');
    const imageTextContainer = document.querySelector('#image-text-content-panel .table-input-container');
    const imageTopRadio = document.getElementById('imageTop');
    const imageBottomRadio = document.getElementById('imageBottom');
    
    // 用于存储上传的图片
    let uploadedImage = null;
    
    // 当前内容类型（text、table或image-text）
    let currentContentType = 'text';
    
    // 当前图片位置
    let imagePosition = 'top'; // 默认图片在上方
    
    // 下拉框相关元素
    const rowsDropdownBtn = document.getElementById('rowsDropdownBtn');
    const colsDropdownBtn = document.getElementById('colsDropdownBtn');
    const copiesDropdownBtn = document.getElementById('copiesDropdownBtn');
    const rowsDropdown = document.getElementById('rowsDropdown');
    const colsDropdown = document.getElementById('colsDropdown');
    const copiesDropdown = document.getElementById('copiesDropdown');
    
    // 纸张方向相关元素
    const portraitRadio = document.getElementById('portrait');
    const landscapeRadio = document.getElementById('landscape');

    // 自定义尺寸相关元素
    const customSizeInputs = document.getElementById('customSizeInputs');
    const customWidth = document.getElementById('customWidth');
    const customHeight = document.getElementById('customHeight');

    // 生财有术模态框
    const scysLink = document.getElementById('scysLink');
    const scysModal = document.getElementById('scysModal');
    const closeModal = document.getElementById('closeModal');
    
    // 条款模态框功能
    const privacyLink = document.getElementById('privacyLink');
    const privacyModal = document.getElementById('privacyModal');
    const closePrivacyModal = document.getElementById('closePrivacyModal');
    
    // 获取使用条款相关元素
    const termsLink = document.getElementById('termsLink');
    const termsModal = document.getElementById('termsModal');
    const closeTermsModal = document.getElementById('closeTermsModal');
    
    // 多语言支持 - 语言文本对象
    const translations = {
        'zh-CN': {
            'home': '首页',
            'converter': '度量衡转换',
            'scys': '生财有术',
            'ai365': 'AI365 导航',
            'title': '多功能标签打印工具 | 唛头侠',
            'subtitle': '快速创建、自定义和打印唛头、快递标签、产品标签及各类商业标签',
            'settings': '参数设置',
            'customizeParams': '自定义您的标签打印参数',
            'contentPaper': '内容与纸张',
            'textVer': '文字版',
            'tableVer': '表格版',
            'imgTextVer': '图文版',
            'labelContent': '标签内容：',
            'labelTip': '(适用于唛头、产品说明、价格标签等)',
            'contentPlaceholder': '请在此输入标签内容...\n- 唛头示例: ABC123\n- 产品标签示例: 商品名称: 纯棉T恤 规格: XL \n- 快递标签示例: 收件人: 王五 快递单号: SF1234567890',
            'tableContent': '表格版标签内容：',
            'tableTip': '(适用于产品参数、价格表、商品编号等)',
            'bulkPastePlaceholder': '在此粘贴多行标签内容，点击下方按钮自动处理...\n- 商品编号示例: \nSKU: A12345\n品名: 苹果手机\n规格: 128G\n颜色: 黑色\n价格: ¥5999',
            'labelSize': '标签尺寸：',
            'rows': '每页行数：',
            'columns': '每页列数：',
            'copies': '打印份数：',
            'fontSize': '字体大小：',
            'print': '打印',
            'preview': '预览效果',
            'previewSubtitle': '实时查看打印效果'
        },
        'en-US': {
            'home': 'Home',
            'converter': 'Unit Converter',
            'scys': 'Business Growth',
            'ai365': 'AI365 Directory',
            'title': 'Multi-function Label Printing Tool | Mark Print',
            'subtitle': 'Quickly create, customize and print marks, express labels, product labels and various business labels',
            'settings': 'Parameters',
            'customizeParams': 'Customize your label printing parameters',
            'contentPaper': 'Content & Paper',
            'textVer': 'Text Version',
            'tableVer': 'Table Version',
            'imgTextVer': 'Image & Text',
            'labelContent': 'Label Content:',
            'labelTip': '(For mark labels, product descriptions, price tags, etc.)',
            'contentPlaceholder': 'Enter your label content here...\n- Mark example: ABC123\n- Product label example: Product: Cotton T-shirt Size: XL \n- Express label example: Recipient: John Smith Tracking No: SF1234567890',
            'tableContent': 'Table Label Content:',
            'tableTip': '(For product parameters, price lists, product codes, etc.)',
            'bulkPastePlaceholder': 'Paste multi-line content here, click the button below to process...\n- Product code example: \nSKU: A12345\nName: iPhone\nSpec: 128G\nColor: Black\nPrice: $599',
            'labelSize': 'Label Size:',
            'rows': 'Rows per Page:',
            'columns': 'Columns per Page:',
            'copies': 'Copies:',
            'fontSize': 'Font Size:',
            'print': 'Print',
            'preview': 'Preview',
            'previewSubtitle': 'Real-time print preview'
        }
    };

    // 当前语言
    let currentLang = 'zh-CN';

    // 检测用户IP并设置默认语言
    function detectUserLanguage() {
        fetch('https://ipapi.co/json/')
            .then(response => response.json())
            .then(data => {
                const countryCode = data.country;
                const browserLang = navigator.language || navigator.userLanguage;
                
                // 如果是英语国家或浏览器语言为英语，则设置为英语
                if (['US', 'GB', 'CA', 'AU', 'NZ'].includes(countryCode) || 
                    browserLang.startsWith('en')) {
                    setLanguage('en-US');
                } else {
                    setLanguage('zh-CN');
                }
            })
            .catch(error => {
                console.error('Error detecting language:', error);
                // 默认使用浏览器语言
                const browserLang = navigator.language || navigator.userLanguage;
                if (browserLang.startsWith('en')) {
                    setLanguage('en-US');
                } else {
                    setLanguage('zh-CN');
                }
            });
    }

    // 设置语言
    function setLanguage(lang) {
        currentLang = lang;
        document.getElementById('htmlRoot').lang = lang;
        document.getElementById('languageSelect').value = lang;
        localStorage.setItem('preferredLanguage', lang);
        
        // 直接更新页面文本，而不是重载页面
        updatePageText();
        
        console.log("语言已切换为: " + lang);
    }

    // 更新页面文本
    function updatePageText() {
        // 更新特定元素
        updateSpecificElements();
        
        // 更新有data-i18n属性的元素
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[currentLang][key]) {
                if (element.tagName === 'INPUT' && element.type === 'text') {
                    element.placeholder = translations[currentLang][key];
                } else {
                    element.textContent = translations[currentLang][key];
                }
            }
        });
    }

    // 更新特定元素
    function updateSpecificElements() {
        // 页面标题
        document.title = translations[currentLang]['title'];
        
        // 导航链接
        const navHomeLink = document.querySelector('.navbar-link');
        if (navHomeLink) navHomeLink.innerHTML = `<i class="fas fa-home"></i> ${translations[currentLang]['home']}`;
        
        const converterBtn = document.querySelector('.converter-btn');
        if (converterBtn) converterBtn.innerHTML = `<i class="fas fa-exchange-alt"></i> ${translations[currentLang]['converter']}`;
        
        const scysBtn = document.querySelector('.scys-btn');
        if (scysBtn) scysBtn.innerHTML = `<i class="fas fa-gem"></i> ${translations[currentLang]['scys']}`;
        
        const ai365Link = document.querySelector('.ai365-link');
        if (ai365Link) ai365Link.innerHTML = `<i class="fas fa-robot"></i> ${translations[currentLang]['ai365']}`;
        
        // 应用头部
        const appHeader = document.querySelector('.app-header');
        if (appHeader) {
            const h1 = appHeader.querySelector('h1');
            if (h1) h1.textContent = translations[currentLang]['title'];
            
            const subtitle = appHeader.querySelector('.app-subtitle');
            if (subtitle) subtitle.textContent = translations[currentLang]['subtitle'];
        }
        
        // 卡片标题和副标题
        const cardTitles = document.querySelectorAll('.card-title');
        cardTitles.forEach(title => {
            if (title.textContent.includes('参数设置') || title.textContent.includes('Parameters')) {
                title.textContent = translations[currentLang]['settings'];
            } else if (title.textContent.includes('预览效果') || title.textContent.includes('Preview')) {
                title.textContent = translations[currentLang]['preview'];
            }
        });
        
        const sectionSubtitles = document.querySelectorAll('.section-subtitle');
        sectionSubtitles.forEach(subtitle => {
            if (subtitle.textContent.includes('自定义') || subtitle.textContent.includes('Customize')) {
                subtitle.textContent = translations[currentLang]['customizeParams'];
            } else if (subtitle.textContent.includes('实时查看') || subtitle.textContent.includes('Real-time')) {
                subtitle.textContent = translations[currentLang]['previewSubtitle'];
            }
        });
        
        // 设置组标题
        const settingsGroupTitles = document.querySelectorAll('.settings-group-title');
        settingsGroupTitles.forEach(title => {
            const titleText = title.textContent.trim();
            if (titleText.includes('内容与纸张') || titleText.includes('Content & Paper')) {
                title.innerHTML = `<i class="fas fa-file-alt"></i> ${translations[currentLang]['contentPaper']}`;
            } else if (titleText.includes('布局设置') || titleText.includes('Layout Settings')) {
                title.innerHTML = `<i class="fas fa-th"></i> ${translations[currentLang]['layoutSettings']}`;
            } else if (titleText.includes('字体设置') || titleText.includes('Font Settings')) {
                title.innerHTML = `<i class="fas fa-font"></i> ${translations[currentLang]['fontSettings']}`;
            }
        });
        
        // 标签和输入框
        const labels = document.querySelectorAll('label');
        labels.forEach(label => {
            const labelText = label.textContent.trim();
            if (labelText.includes('标签内容') || labelText.includes('Label Content')) {
                label.innerHTML = `${translations[currentLang]['labelContent']}<span class="label-tip">${translations[currentLang]['labelTip']}</span>`;
            } else if (labelText.includes('表格版标签内容') || labelText.includes('Table Label Content')) {
                label.innerHTML = `${translations[currentLang]['tableContent']}<span class="label-tip">${translations[currentLang]['tableTip']}</span>`;
            } else if (labelText.includes('标签尺寸') || labelText.includes('Label Size')) {
                label.textContent = translations[currentLang]['labelSize'];
            } else if (labelText.includes('每页行数') || labelText.includes('Rows per Page')) {
                label.textContent = `Rows | ${translations[currentLang]['rows']}`;
            } else if (labelText.includes('每页列数') || labelText.includes('Columns per Page')) {
                label.textContent = `Columns | ${translations[currentLang]['columns']}`;
            } else if (labelText.includes('打印份数') || labelText.includes('Number of Copies')) {
                label.textContent = `Copies | ${translations[currentLang]['copies']}`;
            } else if (labelText.includes('字体大小') || labelText.includes('Font Size')) {
                label.textContent = `Font Size | ${translations[currentLang]['fontSize']}`;
            }
        });
        
        // 内容选项卡
        const contentTabs = document.querySelectorAll('.content-tab');
        if (contentTabs.length > 0) {
            contentTabs[0].textContent = translations[currentLang]['textVer'];
            if (contentTabs.length > 1) contentTabs[1].textContent = translations[currentLang]['tableVer'];
            if (contentTabs.length > 2) contentTabs[2].textContent = translations[currentLang]['imgTextVer'];
        }
        
        // 自动处理按钮
        const processBtns = document.querySelectorAll('.btn-primary');
        processBtns.forEach(btn => {
            if (btn.textContent.includes('自动处理') || btn.textContent.includes('Auto Process')) {
                btn.innerHTML = `<i class="fas fa-magic"></i> ${translations[currentLang]['autoProcess']}`;
            }
        });
        
        // 表格控制按钮
        const addRowBtns = document.querySelectorAll('#addRowBtn, #addImageTextRowBtn');
        addRowBtns.forEach(btn => {
            btn.innerHTML = `<i class="fas fa-plus"></i> ${translations[currentLang]['addRow']}`;
        });
        
        const removeRowBtns = document.querySelectorAll('#removeRowBtn, #removeImageTextRowBtn');
        removeRowBtns.forEach(btn => {
            btn.innerHTML = `<i class="fas fa-minus"></i> ${translations[currentLang]['removeRow']}`;
        });
        
        // 图片位置文本
        const imgPositionSpan = document.querySelector('.image-position-toggle span');
        if (imgPositionSpan) imgPositionSpan.textContent = translations[currentLang]['imgPosition'];
        
        const imgTopLabel = document.querySelector('label[for="imageTop"]');
        if (imgTopLabel) imgTopLabel.textContent = translations[currentLang]['imgTop'];
        
        const imgBottomLabel = document.querySelector('label[for="imageBottom"]');
        if (imgBottomLabel) imgBottomLabel.textContent = translations[currentLang]['imgBottom'];
        
        // 上传图片文本
        const uploadPlaceholder = document.querySelector('#uploadPlaceholder span');
        if (uploadPlaceholder) uploadPlaceholder.textContent = translations[currentLang]['uploadImg'];
        
        const removeImgBtn = document.querySelector('#removeImageBtn');
        if (removeImgBtn) removeImgBtn.innerHTML = `<i class="fas fa-trash"></i> ${translations[currentLang]['deleteImg']}`;
        
        // 纸张方向
        const portraitLabel = document.querySelector('label[for="portrait"]');
        if (portraitLabel) portraitLabel.textContent = translations[currentLang]['portrait'];
        
        const landscapeLabel = document.querySelector('label[for="landscape"]');
        if (landscapeLabel) landscapeLabel.textContent = translations[currentLang]['landscape'];
        
        // 输入框占位符
        const contentTextarea = document.querySelector('#content');
        if (contentTextarea) contentTextarea.placeholder = translations[currentLang]['contentPlaceholder'];
        
        const bulkPasteArea = document.querySelector('#bulkPasteArea');
        if (bulkPasteArea) bulkPasteArea.placeholder = translations[currentLang]['bulkPastePlaceholder'];
        
        const imageTextBulkPasteArea = document.querySelector('#imageTextBulkPasteArea');
        if (imageTextBulkPasteArea) imageTextBulkPasteArea.placeholder = translations[currentLang]['bulkPastePlaceholder'];
        
        // 更新表格行输入框占位符
        const tableCellInputs = document.querySelectorAll('.table-cell-input');
        tableCellInputs.forEach((input, index) => {
            const rowNum = index + 1;
            let placeholder = translations[currentLang]['rowNPlaceholder'].replace('$', rowNum);
            if (input.placeholder.includes('图文版') || input.placeholder.includes('image text row')) {
                placeholder = translations[currentLang]['imgTextRowPlaceholder'].replace('$', rowNum);
            }
            input.placeholder = placeholder;
        });
        
        // 打印按钮
        const printBtn = document.querySelector('#printBtn');
        if (printBtn) printBtn.innerHTML = `<i class="fas fa-print"></i> Print | ${translations[currentLang]['print']}`;
        
        // 更新页脚
        updateFooter();
    }

    // 更新页脚内容
    function updateFooter() {
        // 联系我们
        const footerSections = document.querySelectorAll('.footer-section h4');
        footerSections.forEach(section => {
            if (section.textContent.includes('联系我们') || section.textContent.includes('Contact Us')) {
                section.textContent = translations[currentLang]['contact'];
            } else if (section.textContent.includes('条款') || section.textContent.includes('Terms')) {
                section.textContent = translations[currentLang]['terms'];
            } else if (section.textContent.includes('关于') || section.textContent.includes('About')) {
                section.textContent = translations[currentLang]['about'];
            }
        });
        
        // 页脚链接
        const privacyLink = document.querySelector('#privacyLink');
        if (privacyLink) privacyLink.textContent = translations[currentLang]['privacy'];
        
        const termsLink = document.querySelector('#termsLink');
        if (termsLink) termsLink.textContent = translations[currentLang]['termsOfUse'];
        
        // 关于文本
        const aboutText = document.querySelector('.footer-section:nth-child(3) p');
        if (aboutText) aboutText.textContent = translations[currentLang]['aboutText'];
        
        // 版权信息
        const copyright = document.querySelector('.footer-bottom p');
        if (copyright) copyright.textContent = translations[currentLang]['copyright'];
    }

    // 为页面元素添加i18n属性
    function addI18nAttributes() {
        // 设置参数
        const settingsTitle = document.querySelector('.card-title');
        if (settingsTitle && settingsTitle.textContent.includes('参数设置')) {
            settingsTitle.setAttribute('data-i18n', 'settings');
        }
        
        const customizeParams = document.querySelector('.section-subtitle');
        if (customizeParams && customizeParams.textContent.includes('自定义您的')) {
            customizeParams.setAttribute('data-i18n', 'customizeParams');
        }
        
        // 设置组标题
        const settingsGroupTitles = document.querySelectorAll('.settings-group-title');
        settingsGroupTitles.forEach(title => {
            if (title.textContent.includes('内容与纸张')) {
                title.setAttribute('data-i18n', 'contentPaper');
            } else if (title.textContent.includes('布局设置')) {
                title.setAttribute('data-i18n', 'layoutSettings');
            } else if (title.textContent.includes('字体设置')) {
                title.setAttribute('data-i18n', 'fontSettings');
            }
        });
        
        // 标签和按钮
        const contentTabs = document.querySelectorAll('.content-tab');
        if (contentTabs.length >= 3) {
            contentTabs[0].setAttribute('data-i18n', 'textVer');
            contentTabs[1].setAttribute('data-i18n', 'tableVer');
            contentTabs[2].setAttribute('data-i18n', 'imgTextVer');
        }
        
        // 添加其他元素的i18n属性...
    }

    // 初始化语言选择器
    function initLanguageSelector() {
        const langSelect = document.getElementById('languageSelect');
        if (langSelect) {
            // 检查localStorage中是否有语言偏好
            const savedLang = localStorage.getItem('preferredLanguage');
            if (savedLang) {
                currentLang = savedLang;
                document.getElementById('htmlRoot').lang = savedLang;
                langSelect.value = savedLang;
                
                // 应用保存的语言设置
                console.log("从localStorage加载语言偏好: " + savedLang);
                try {
                    // 直接调用更新文本函数
                    updatePageText();
                } catch (e) {
                    console.error("更新文本时出错:", e);
                }
            } else {
                // 没有保存的语言偏好，则根据IP检测
                console.log("没有保存的语言偏好，采用默认中文");
                // 默认使用中文
                currentLang = 'zh-CN';
            }
            
            // 我们不在这里添加change事件监听器，因为已在内联脚本中处理
        }
    }

    // DOM加载完成后初始化
    document.addEventListener('DOMContentLoaded', function() {
        // 初始化语言选择器
        initLanguageSelector();
        
        // 添加i18n属性
        addI18nAttributes();
        
        // 将关键函数暴露给window对象，使其可以在各页面中共享
        window.setLanguage = setLanguage;
        window.updatePageText = updatePageText;
        window.updateSpecificElements = updateSpecificElements;
        window.translations = translations;
        window.currentLang = currentLang;
        
        // 处理粘贴的多行唛头
        processBulkBtn.addEventListener('click', function() {
            const pastedText = bulkPasteArea.value.trim();
            if (!pastedText) return;
            
            // 按行拆分文本
            const lines = pastedText.split(/\r?\n/).filter(line => line.trim() !== '');
            
            // 移除现有的所有行，只保留第一行
            const tableRows = tableInputContainer.querySelectorAll('.table-row');
            for (let i = 1; i < tableRows.length; i++) {
                tableRows[i].remove();
            }
            
            // 如果还有第一行，先设置第一行的值
            if (tableRows.length > 0 && lines.length > 0) {
                const firstInput = tableRows[0].querySelector('.table-cell-input');
                if (firstInput) {
                    firstInput.value = lines[0];
                }
            }
            
            // 添加其余的行
            for (let i = 1; i < lines.length; i++) {
                // 创建新行
                const newRow = document.createElement('div');
                newRow.className = 'table-row';
                newRow.innerHTML = `<input type="text" class="table-cell-input" placeholder="请输入第${i + 1}行内容..." maxlength="20" value="${lines[i]}">`;
                
                // 将新行添加到表格中，放在按钮控制区前面
                tableInputContainer.insertBefore(newRow, tableInputContainer.querySelector('.table-controls'));
            }
            
            // 清空粘贴区域
            bulkPasteArea.value = '';
            
            // 更新预览
            updatePreview();
        });
        
        // 处理图文版粘贴的多行唛头
        processImageTextBulkBtn.addEventListener('click', function() {
            const pastedText = imageTextBulkPasteArea.value.trim();
            if (!pastedText) return;
            
            // 按行拆分文本
            const lines = pastedText.split(/\r?\n/).filter(line => line.trim() !== '');
            
            // 移除现有的所有行，只保留第一行
            const tableRows = imageTextContainer.querySelectorAll('.table-row');
            for (let i = 1; i < tableRows.length; i++) {
                tableRows[i].remove();
            }
            
            // 如果还有第一行，先设置第一行的值
            if (tableRows.length > 0 && lines.length > 0) {
                const firstInput = tableRows[0].querySelector('.table-cell-input');
                if (firstInput) {
                    firstInput.value = lines[0];
                }
            }
            
            // 添加其余的行
            for (let i = 1; i < lines.length; i++) {
                // 创建新行
                const newRow = document.createElement('div');
                newRow.className = 'table-row';
                newRow.innerHTML = `<input type="text" class="table-cell-input" placeholder="请输入图文版第${i + 1}行内容..." maxlength="20" value="${lines[i]}">`;
                
                // 将新行添加到表格中，放在按钮控制区前面
                imageTextContainer.insertBefore(newRow, imageTextContainer.querySelector('.table-controls'));
            }
            
            // 清空粘贴区域
            imageTextBulkPasteArea.value = '';
            
            // 更新预览
            updatePreview();
        });
        
        // 图片上传处理
        imageUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file && file.type.match('image.*')) {
                const reader = new FileReader();
                
                reader.onload = function(event) {
                    // 保存图片数据
                    uploadedImage = event.target.result;
                    
                    // 显示预览图片
                    previewImage.src = uploadedImage;
                    previewImage.style.display = 'block';
                    uploadPlaceholder.style.display = 'none';
                    removeImageBtn.style.display = 'block';
                    
                    // 更新预览
                    updatePreview();
                };
                
                reader.readAsDataURL(file);
            }
        });
        
        // 删除图片
        removeImageBtn.addEventListener('click', function() {
            uploadedImage = null;
            previewImage.src = '';
            previewImage.style.display = 'none';
            uploadPlaceholder.style.display = 'flex';
            removeImageBtn.style.display = 'none';
            imageUpload.value = '';
            
            // 更新预览
            updatePreview();
        });
        
        // 图文版行操作
        addImageTextRowBtn.addEventListener('click', function() {
            const rowCount = imageTextContainer.querySelectorAll('.table-row').length;
            if (rowCount < 10) { // 最多允许10行
                const newRow = document.createElement('div');
                newRow.className = 'table-row';
                newRow.innerHTML = `<input type="text" class="table-cell-input" placeholder="图文版第${rowCount + 1}行内容" maxlength="20">`;
                
                // 将新行插入到按钮前面
                imageTextContainer.insertBefore(newRow, imageTextContainer.querySelector('.table-controls'));
                
                // 更新预览
                updatePreview();
            }
        });
        
        removeImageTextRowBtn.addEventListener('click', function() {
            const rows = imageTextContainer.querySelectorAll('.table-row');
            if (rows.length > 1) { // 至少保留1行
                rows[rows.length - 1].remove();
                
                // 更新预览
                updatePreview();
            }
        });
        
        // 切换内容选项卡
        contentTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // 移除所有选项卡的active类
                contentTabs.forEach(t => t.classList.remove('active'));
                // 移除所有面板的active类
                contentPanels.forEach(p => {
                    p.classList.remove('active');
                    p.style.display = 'none';
                });
                
                // 添加active类到当前选项卡
                tab.classList.add('active');
                
                // 显示对应的面板
                currentContentType = tab.dataset.contentType;
                const targetPanel = document.getElementById(`${currentContentType}-content-panel`);
                targetPanel.classList.add('active');
                targetPanel.style.display = 'block';
                
                // 更新预览
                updatePreview();
            });
        });
        
        // 表格行操作
        addRowBtn.addEventListener('click', () => {
            const rowCount = tableInputContainer.querySelectorAll('.table-row').length;
            if (rowCount < 10) { // 最多允许10行
                const newRow = document.createElement('div');
                newRow.className = 'table-row';
                newRow.innerHTML = `<input type="text" class="table-cell-input" placeholder="第${rowCount + 1}行内容" maxlength="20">`;
                
                // 将新行插入到按钮前面
                tableInputContainer.insertBefore(newRow, tableInputContainer.querySelector('.table-controls'));
                
                // 更新预览
                updatePreview();
            }
        });
        
        removeRowBtn.addEventListener('click', () => {
            const rows = tableInputContainer.querySelectorAll('.table-row');
            if (rows.length > 1) { // 至少保留1行
                rows[rows.length - 1].remove();
                
                // 更新预览
                updatePreview();
            }
        });
        
        // 更新纸张尺寸配置
        const paperSizes = {
            // 常用标签尺寸
            express: { width: '7cm', height: '16cm' },
            express10x15: { width: '10cm', height: '15cm' },
            express15x15: { width: '15cm', height: '15cm' },
            product: { width: '5cm', height: '8cm' },
            price: { width: '3cm', height: '5cm' },
            
            // 标准纸张尺寸
            a4: { width: '21cm', height: '29.7cm' },
            a5: { width: '14.8cm', height: '21cm' },
            a6: { width: '10.5cm', height: '14.8cm' },
            b5: { width: '17.6cm', height: '25cm' },
            
            // 商业卡片尺寸
            businessCard: { width: '9cm', height: '5cm' },
            postcard: { width: '14.8cm', height: '10cm' },
            smallCard: { width: '7cm', height: '4cm' }
        };

        // 打开模态框
        scysLink.addEventListener('click', function() {
            scysModal.classList.add('show');
            document.body.style.overflow = 'hidden'; // 防止背景滚动
        });

        // 关闭模态框
        closeModal.addEventListener('click', function() {
            scysModal.classList.remove('show');
            document.body.style.overflow = '';
        });

        // 点击模态框外部关闭
        scysModal.addEventListener('click', function(e) {
            if (e.target === scysModal) {
                scysModal.classList.remove('show');
                document.body.style.overflow = '';
            }
        });

        // ESC键关闭模态框
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && scysModal.classList.contains('show')) {
                scysModal.classList.remove('show');
                document.body.style.overflow = '';
            }
        });

        // 显示/隐藏下拉菜单
        function toggleDropdown(dropdown) {
            // 先关闭所有其他下拉菜单
            [rowsDropdown, colsDropdown, copiesDropdown].forEach(dd => {
                if (dd !== dropdown) dd.classList.remove('show');
            });
            // 切换当前下拉菜单
            dropdown.classList.toggle('show');
        }

        // 点击下拉按钮
        rowsDropdownBtn.addEventListener('click', () => toggleDropdown(rowsDropdown));
        colsDropdownBtn.addEventListener('click', () => toggleDropdown(colsDropdown));
        copiesDropdownBtn.addEventListener('click', () => toggleDropdown(copiesDropdown));

        // 点击下拉项
        function setupDropdownItems(dropdown, input) {
            const items = dropdown.querySelectorAll('.number-dropdown-item');
            items.forEach(item => {
                item.addEventListener('click', () => {
                    input.value = item.dataset.value;
                    dropdown.classList.remove('show');
                    // 触发input的change事件，以更新预览
                    input.dispatchEvent(new Event('change'));
                });
            });
        }

        setupDropdownItems(rowsDropdown, rowsInput);
        setupDropdownItems(colsDropdown, colsInput);
        setupDropdownItems(copiesDropdown, copiesInput);

        // 点击外部关闭所有下拉菜单
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.number-input-wrapper')) {
                [rowsDropdown, colsDropdown, copiesDropdown].forEach(dd => {
                    dd.classList.remove('show');
                });
            }
        });

        // 监听纸张尺寸选择变化
        paperSizeSelect.addEventListener('change', function() {
            if (this.value === 'custom') {
                customSizeInputs.style.display = 'block';
            } else {
                customSizeInputs.style.display = 'none';
            }
            updatePreview();
        });

        // 监听自定义尺寸输入变化
        [customWidth, customHeight].forEach(input => {
            input.addEventListener('input', updatePreview);
            input.addEventListener('change', updatePreview);
        });

        // 获取当前纸张尺寸
        function getPaperSize() {
            const paperSizeKey = paperSizeSelect.value;
            if (paperSizeKey === 'custom') {
                return {
                    width: customWidth.value + 'cm',
                    height: customHeight.value + 'cm'
                };
            }
            return paperSizes[paperSizeKey];
        }
        
        // 获取表格版内容
        function getTableContent() {
            const tableRows = tableInputContainer.querySelectorAll('.table-row');
            const tableContent = Array.from(tableRows).map(row => {
                return row.querySelector('.table-cell-input').value || ' ';
            });
            return tableContent;
        }
        
        // 获取图文版内容
        function getImageTextContent() {
            const tableRows = imageTextContainer.querySelectorAll('.table-row');
            const tableContent = Array.from(tableRows).map(row => {
                return row.querySelector('.table-cell-input').value || ' ';
            });
            return tableContent;
        }
        
        // 监听图文版输入变化
        imageTextContainer.addEventListener('input', updatePreview);
        
        // 更新预览功能
        function updatePreview() {
            const rows = parseInt(rowsInput.value) || 1;
            const cols = parseInt(colsInput.value) || 1;
            const fontSize = fontSizeInput.value + 'px';
            
            // 获取纸张尺寸并根据方向调整
            const isLandscape = landscapeRadio.checked;
            const size = getPaperSize();
            
            // 更新预览纸张尺寸（根据方向调整宽高）
            if (isLandscape) {
                labelPaper.style.width = size.height;
                labelPaper.style.height = size.width;
            } else {
                labelPaper.style.width = size.width;
                labelPaper.style.height = size.height;
            }

            // 设置网格布局
            labelPaper.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
            labelPaper.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
            labelPaper.style.gap = '1px';

            // 清空并重新创建单元格
            labelPaper.innerHTML = '';
            
            // 根据内容类型处理不同的预览
            switch(currentContentType) {
                case 'text':
                    // 文字版 - 原有的自由文本预览
                    const content = contentInput.value;
                    for (let i = 0; i < rows * cols; i++) {
                        const cell = document.createElement('div');
                        cell.className = 'label-cell';
                        cell.style.fontSize = fontSize;
                        cell.textContent = content;
                        labelPaper.appendChild(cell);
                    }
                    break;
                    
                case 'table':
                    // 表格版 - 固定行预览
                    const tableContent = getTableContent();
                    
                    for (let i = 0; i < rows * cols; i++) {
                        const cell = document.createElement('div');
                        cell.className = 'label-cell table-label-cell';
                        cell.style.fontSize = fontSize;
                        
                        // 创建表格内容
                        const tableElement = document.createElement('div');
                        tableElement.className = 'table-content';
                        
                        // 添加每一行
                        tableContent.forEach(rowText => {
                            const rowElement = document.createElement('div');
                            rowElement.className = 'table-content-row';
                            rowElement.textContent = rowText;
                            tableElement.appendChild(rowElement);
                        });
                        
                        cell.appendChild(tableElement);
                        labelPaper.appendChild(cell);
                    }
                    break;
                    
                case 'image-text':
                    // 图文版 - 图片+固定行文本
                    const imageTextContent = getImageTextContent();
                    imagePosition = imageBottomRadio.checked ? 'bottom' : 'top';
                    
                    for (let i = 0; i < rows * cols; i++) {
                        const cell = document.createElement('div');
                        cell.className = 'label-cell image-text-label-cell';
                        cell.style.fontSize = fontSize;
                        
                        // 创建文本内容
                        const textElement = document.createElement('div');
                        textElement.className = 'table-content';
                        
                        // 添加每一行文本
                        imageTextContent.forEach(rowText => {
                            const rowElement = document.createElement('div');
                            rowElement.className = 'table-content-row';
                            rowElement.textContent = rowText;
                            textElement.appendChild(rowElement);
                        });
                        
                        // 根据选择的位置添加图片和文字
                        if (imagePosition === 'top' && uploadedImage) {
                            // 图片在上方
                            const imageContainer = document.createElement('div');
                            imageContainer.className = 'image-container';
                            
                            const image = document.createElement('img');
                            image.className = 'label-image';
                            image.src = uploadedImage;
                            image.alt = 'Label Image';
                            
                            imageContainer.appendChild(image);
                            cell.appendChild(imageContainer);
                            cell.appendChild(textElement);
                        } else {
                            // 文字在上方或没有图片
                            cell.appendChild(textElement);
                            
                            if (uploadedImage) {
                                const imageContainer = document.createElement('div');
                                imageContainer.className = 'image-container';
                                
                                const image = document.createElement('img');
                                image.className = 'label-image';
                                image.src = uploadedImage;
                                image.alt = 'Label Image';
                                
                                imageContainer.appendChild(image);
                                cell.appendChild(imageContainer);
                            }
                        }
                        
                        labelPaper.appendChild(cell);
                    }
                    break;
            }

            // 更新字体大小显示
            fontSizeValue.textContent = fontSize;
        }

        // 监听所有表格输入变化
        tableInputContainer.addEventListener('input', updatePreview);
        
        // 监听所有输入变化
        [contentInput, fontSizeInput, paperSizeSelect, rowsInput, colsInput, 
         portraitRadio, landscapeRadio].forEach(input => {
            input.addEventListener('input', updatePreview);
            input.addEventListener('change', updatePreview);
        });

        // 打印功能
        printBtn.addEventListener('click', function() {
            const rows = parseInt(rowsInput.value);
            const cols = parseInt(colsInput.value);
            const copies = parseInt(copiesInput.value);
            const isLandscape = landscapeRadio.checked;
            const size = getPaperSize();
            const fontSize = fontSizeInput.value;
            
            // 检测是否为移动设备
            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            
            if (isMobile) {
                // 移动设备显示预览窗口
                const printWindow = window.open('', '_blank');
                let html = generateLabelHtml(rows, cols, copies, isLandscape, size, fontSize);
                printWindow.document.write(html);
                printWindow.document.close();
            } else {
                // 桌面设备直接调用打印
                const printFrame = document.createElement('iframe');
                printFrame.style.position = 'fixed';
                printFrame.style.right = '0';
                printFrame.style.bottom = '0';
                printFrame.style.width = '0';
                printFrame.style.height = '0';
                printFrame.style.border = '0';
                
                document.body.appendChild(printFrame);
                
                const frameWindow = printFrame.contentWindow;
                const frameDoc = frameWindow.document;
                
                // 生成不带控制区的HTML
                frameDoc.open();
                frameDoc.write(generatePrintHtml(rows, cols, copies, isLandscape, size, fontSize));
                frameDoc.close();
                
                // 等待图片和样式加载完成后打印
                setTimeout(function() {
                    try {
                        frameWindow.focus();
                        frameWindow.print();
                        
                        // 打印完成后移除iframe
                        setTimeout(function() {
                            document.body.removeChild(printFrame);
                        }, 1000);
                    } catch (e) {
                        console.error('打印调用失败:', e);
                        // 如果直接打印失败，回退到新窗口打印
                        const printWindow = window.open('', '_blank');
                        let html = generateLabelHtml(rows, cols, copies, isLandscape, size, fontSize);
                        printWindow.document.write(html);
                        printWindow.document.close();
                    }
                }, 500);
            }
        });

        // 生成不带控制UI的纯打印HTML
        function generatePrintHtml(rows, cols, copies, isLandscape, size, fontSize) {
            let html = `
                <html>
                <head>
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>打印标签</title>
                    <style>
                        @page {
                            size: ${isLandscape ? size.height : size.width} ${isLandscape ? size.width : size.height};
                            margin: 0;
                        }
                        body {
                            margin: 0;
                            padding: 0;
                            background-color: white;
                            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif;
                        }
                        .container {
                            padding: 0;
                            max-width: 100%;
                        }
                        .page {
                            width: ${isLandscape ? size.height : size.width};
                            height: ${isLandscape ? size.width : size.height};
                            display: grid;
                            grid-template-columns: repeat(${cols}, 1fr);
                            grid-template-rows: repeat(${rows}, 1fr);
                            page-break-after: always;
                            margin: 0;
                        }
                        .cell {
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            text-align: center;
                            font-size: ${fontSize}px;
                            padding: 5px;
                            border: 1px dashed #ddd;
                        }
                        .table-content {
                            width: 100%;
                            display: flex;
                            flex-direction: column;
                        }
                        .table-content-row {
                            padding: 3px 0;
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                        }
                        .image-container {
                            width: 100%;
                            margin-bottom: 0.5rem;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                        }
                        .label-image {
                            max-width: 90%;
                            max-height: 120px;
                            object-fit: contain;
                        }
                        .image-text-cell {
                            flex-direction: column;
                        }
                    </style>
                </head>
                <body>
                <div class="container">`;

            for (let copy = 0; copy < copies; copy++) {
                html += '<div class="page">';
                
                switch(currentContentType) {
                    case 'text':
                        // 文字版打印
                        const content = contentInput.value;
                        for (let i = 0; i < rows * cols; i++) {
                            html += `<div class="cell">${content}</div>`;
                        }
                        break;
                        
                    case 'table':
                        // 表格版打印
                        const tableContent = getTableContent();
                        for (let i = 0; i < rows * cols; i++) {
                            html += `<div class="cell"><div class="table-content">`;
                            
                            tableContent.forEach(rowText => {
                                html += `<div class="table-content-row">${rowText}</div>`;
                            });
                            
                            html += `</div></div>`;
                        }
                        break;
                        
                    case 'image-text':
                        // 图文版打印
                        const imageTextContent = getImageTextContent();
                        imagePosition = imageBottomRadio.checked ? 'bottom' : 'top';
                        
                        for (let i = 0; i < rows * cols; i++) {
                            html += `<div class="cell image-text-cell">`;
                            
                            // 根据选择的位置添加图片和文字
                            if (imagePosition === 'top' && uploadedImage) {
                                // 图片在上方
                                html += `<div class="image-container">
                                    <img src="${uploadedImage}" alt="Label Image" class="label-image">
                                </div>`;
                                
                                // 添加文本内容
                                html += `<div class="table-content">`;
                                imageTextContent.forEach(rowText => {
                                    html += `<div class="table-content-row">${rowText}</div>`;
                                });
                                html += `</div>`;
                            } else {
                                // 文字在上方或没有图片
                                html += `<div class="table-content">`;
                                imageTextContent.forEach(rowText => {
                                    html += `<div class="table-content-row">${rowText}</div>`;
                                });
                                html += `</div>`;
                                
                                if (uploadedImage) {
                                    html += `<div class="image-container">
                                        <img src="${uploadedImage}" alt="Label Image" class="label-image">
                                    </div>`;
                                }
                            }
                            
                            html += `</div>`;
                        }
                        break;
                }
                
                html += '</div>';
            }

            html += '</div></body></html>';
            return html;
        }

        // 生成带控制UI的HTML（为移动设备准备）
        function generateLabelHtml(rows, cols, copies, isLandscape, size, fontSize) {
            let html = `
                <html>
                <head>
                    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
                    <title>标签打印</title>
                    <style>
                        @page {
                            size: ${isLandscape ? size.height : size.width} ${isLandscape ? size.width : size.height};
                            margin: 0;
                        }
                        @media print {
                            body {
                                margin: 0;
                                padding: 0;
                            }
                            .no-print {
                                display: none !important;
                            }
                        }
                        body {
                            margin: 0;
                            padding: 0;
                            background-color: white;
                            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif;
                        }
                        .container {
                            padding: 0;
                            max-width: 100%;
                        }
                        .print-controls {
                            position: fixed;
                            top: 0;
                            left: 0;
                            right: 0;
                            background-color: #2563eb;
                            color: white;
                            padding: 10px;
                            text-align: center;
                            z-index: 9999;
                            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                        }
                        .print-btn {
                            background-color: white;
                            color: #2563eb;
                            border: none;
                            border-radius: 5px;
                            padding: 10px 20px;
                            margin: 5px;
                            cursor: pointer;
                            font-weight: bold;
                            font-size: 16px;
                        }
                        .back-btn {
                            background-color: rgba(255,255,255,0.2);
                            color: white;
                            border: 1px solid white;
                            border-radius: 5px;
                            padding: 10px 20px;
                            margin: 5px;
                            cursor: pointer;
                            font-size: 16px;
                        }
                        .content-area {
                            margin-top: 60px;
                        }
                        .page {
                            width: ${isLandscape ? size.height : size.width};
                            height: ${isLandscape ? size.width : size.height};
                            display: grid;
                            grid-template-columns: repeat(${cols}, 1fr);
                            grid-template-rows: repeat(${rows}, 1fr);
                            page-break-after: always;
                            margin: 0 auto 20px;
                            border: 1px solid #eee;
                        }
                        .cell {
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            text-align: center;
                            font-size: ${fontSize}px;
                            padding: 5px;
                            border: 1px dashed #ddd;
                        }
                        .table-content {
                            width: 100%;
                            display: flex;
                            flex-direction: column;
                        }
                        .table-content-row {
                            padding: 3px 0;
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                        }
                        .image-container {
                            width: 100%;
                            margin-bottom: 0.5rem;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                        }
                        .label-image {
                            max-width: 90%;
                            max-height: 120px;
                            object-fit: contain;
                        }
                        .image-text-cell {
                            flex-direction: column;
                        }
                        .print-tips {
                            padding: 10px;
                            background-color: #f8f9fa;
                            margin: 10px auto;
                            max-width: 600px;
                            border-radius: 5px;
                            text-align: center;
                            font-size: 14px;
                            color: #555;
                        }
                    </style>
                </head>
                <body>
                <div class="print-controls no-print">
                    <button class="print-btn" id="printButton">点击打印标签</button>
                    <button class="back-btn" id="backButton">返回编辑</button>
                    <div class="print-tips">如果点击打印按钮无响应，请尝试使用浏览器的打印功能（通常在菜单中）</div>
                </div>
                <div class="container">
                <div class="content-area">`;

            for (let copy = 0; copy < copies; copy++) {
                html += '<div class="page">';
                
                switch(currentContentType) {
                    case 'text':
                        // 文字版打印
                        const content = contentInput.value;
                        for (let i = 0; i < rows * cols; i++) {
                            html += `<div class="cell">${content}</div>`;
                        }
                        break;
                        
                    case 'table':
                        // 表格版打印
                        const tableContent = getTableContent();
                        for (let i = 0; i < rows * cols; i++) {
                            html += `<div class="cell"><div class="table-content">`;
                            
                            tableContent.forEach(rowText => {
                                html += `<div class="table-content-row">${rowText}</div>`;
                            });
                            
                            html += `</div></div>`;
                        }
                        break;
                        
                    case 'image-text':
                        // 图文版打印
                        const imageTextContent = getImageTextContent();
                        imagePosition = imageBottomRadio.checked ? 'bottom' : 'top';
                        
                        for (let i = 0; i < rows * cols; i++) {
                            html += `<div class="cell image-text-cell">`;
                            
                            // 根据选择的位置添加图片和文字
                            if (imagePosition === 'top' && uploadedImage) {
                                // 图片在上方
                                html += `<div class="image-container">
                                    <img src="${uploadedImage}" alt="Label Image" class="label-image">
                                </div>`;
                                
                                // 添加文本内容
                                html += `<div class="table-content">`;
                                imageTextContent.forEach(rowText => {
                                    html += `<div class="table-content-row">${rowText}</div>`;
                                });
                                html += `</div>`;
                            } else {
                                // 文字在上方或没有图片
                                html += `<div class="table-content">`;
                                imageTextContent.forEach(rowText => {
                                    html += `<div class="table-content-row">${rowText}</div>`;
                                });
                                html += `</div>`;
                                
                                if (uploadedImage) {
                                    html += `<div class="image-container">
                                        <img src="${uploadedImage}" alt="Label Image" class="label-image">
                                    </div>`;
                                }
                            }
                            
                            html += `</div>`;
                        }
                        break;
                }
                
                html += '</div>';
            }

            html += `</div></div>
            <script>
                // 等待页面完全加载后绑定事件
                document.addEventListener('DOMContentLoaded', function() {
                    document.getElementById('printButton').addEventListener('click', function() {
                        // 尝试多种打印方法
                        setTimeout(function() {
                            window.print();
                        }, 300);
                    });
                    
                    document.getElementById('backButton').addEventListener('click', function() {
                        window.close();
                    });
                    
                    // 自动触发打印对话框（仅桌面设备）
                    if (!(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent))) {
                        // 在桌面设备上短暂延迟后自动打印
                        setTimeout(function() {
                            window.print();
                        }, 500);
                    }
                });
            </script>
            </body></html>`;
            return html;
        }

        // 初始化预览
        updatePreview();

        // 打开隐私条款模态框
        privacyLink.addEventListener('click', function(e) {
            e.preventDefault();
            privacyModal.classList.add('show');
            document.body.style.overflow = 'hidden'; // 防止背景滚动
        });
        
        // 关闭隐私条款模态框
        closePrivacyModal.addEventListener('click', function() {
            privacyModal.classList.remove('show');
            document.body.style.overflow = '';
        });
        
        // 点击隐私条款模态框外部关闭
        privacyModal.addEventListener('click', function(e) {
            if (e.target === privacyModal) {
                privacyModal.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
        
        // 打开使用条款模态框
        termsLink.addEventListener('click', function(e) {
            e.preventDefault();
            termsModal.classList.add('show');
            document.body.style.overflow = 'hidden'; // 防止背景滚动
        });
        
        // 关闭使用条款模态框
        closeTermsModal.addEventListener('click', function() {
            termsModal.classList.remove('show');
            document.body.style.overflow = '';
        });
        
        // 点击使用条款模态框外部关闭
        termsModal.addEventListener('click', function(e) {
            if (e.target === termsModal) {
                termsModal.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
        
        // ESC键关闭所有模态框
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                if (privacyModal.classList.contains('show')) {
                    privacyModal.classList.remove('show');
                    document.body.style.overflow = '';
                }
                if (termsModal.classList.contains('show')) {
                    termsModal.classList.remove('show');
                    document.body.style.overflow = '';
                }
                if (scysModal.classList.contains('show')) {
                    scysModal.classList.remove('show');
                    document.body.style.overflow = '';
                }
            }
        });
    });
});

// 计算器功能
document.addEventListener('DOMContentLoaded', function() {
  const calculatorDisplay = document.querySelector('.calculator-display');
  const calculatorButtons = document.querySelectorAll('.calc-btn');
  
  if (!calculatorDisplay || calculatorButtons.length === 0) return;
  
  let currentInput = '0';
  let previousInput = '';
  let operation = null;
  let shouldResetScreen = false;
  
  // 初始化显示
  updateDisplay();
  
  // 添加按钮点击事件
  calculatorButtons.forEach(button => {
    button.addEventListener('click', () => {
      // 获取按钮值
      const value = button.textContent;
      
      if (!isNaN(value) || value === '.') {
        inputNumber(value);
      } else if (['+', '-', '×', '÷'].includes(value)) {
        handleOperator(value);
      } else if (value === '=') {
        calculate();
      } else if (value === 'C') {
        clear();
      } else if (value === '⌫') {
        backspace();
      }
      
      updateDisplay();
    });
  });
  
  // 处理数字输入
  function inputNumber(number) {
    if (currentInput === '0' || shouldResetScreen) {
      currentInput = number;
      shouldResetScreen = false;
    } else {
      // 避免多个小数点
      if (number === '.' && currentInput.includes('.')) return;
      currentInput += number;
    }
  }
  
  // 处理运算符
  function handleOperator(op) {
    if (operation !== null) calculate();
    
    previousInput = currentInput;
    operation = op;
    shouldResetScreen = true;
  }
  
  // 执行计算
  function calculate() {
    if (operation === null || shouldResetScreen) return;
    
    let result = 0;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    switch (operation) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '×':
        result = prev * current;
        break;
      case '÷':
        result = prev / current;
        break;
      default:
        return;
    }
    
    // 处理特殊情况如除以零
    if (!isFinite(result)) {
      currentInput = '错误';
    } else {
      // 限制小数位数，避免浮点精度问题
      currentInput = result.toString().length > 12 ? result.toFixed(8) : result.toString();
    }
    
    operation = null;
    shouldResetScreen = true;
  }
  
  // 清空计算器
  function clear() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    shouldResetScreen = false;
  }
  
  // 退格功能
  function backspace() {
    if (currentInput.length === 1 || currentInput === '错误') {
      currentInput = '0';
    } else {
      currentInput = currentInput.slice(0, -1);
    }
  }
  
  // 更新显示
  function updateDisplay() {
    // 限制显示长度，避免溢出
    let displayValue = currentInput;
    if (displayValue.length > 10) {
      displayValue = parseFloat(displayValue).toExponential(6);
    }
    calculatorDisplay.value = displayValue;
  }
  
  // 添加键盘支持
  document.addEventListener('keydown', function(event) {
    // 检查计算器是否可见
    if (!calculatorDisplay.closest('.calculator-container').offsetParent) return;
    
    const key = event.key;
    
    // 数字和小数点
    if (!isNaN(key) || key === '.') {
      event.preventDefault();
      inputNumber(key);
      updateDisplay();
    }
    
    // 运算符
    if (['+', '-'].includes(key)) {
      event.preventDefault();
      handleOperator(key);
      updateDisplay();
    }
    
    if (key === '*') {
      event.preventDefault();
      handleOperator('×');
      updateDisplay();
    }
    
    if (key === '/') {
      event.preventDefault();
      handleOperator('÷');
      updateDisplay();
    }
    
    // 计算结果 (Enter 键)
    if (key === 'Enter' || key === '=') {
      event.preventDefault();
      calculate();
      updateDisplay();
    }
    
    // 清空 (Escape 键)
    if (key === 'Escape') {
      event.preventDefault();
      clear();
      updateDisplay();
    }
    
    // 退格
    if (key === 'Backspace') {
      event.preventDefault();
      backspace();
      updateDisplay();
    }
  });
});

// 语音控制功能
document.addEventListener('DOMContentLoaded', function() {
  const speechToggle = document.querySelector('.speech-toggle');
  const volumeSlider = document.querySelector('.volume-slider');
  const languageSelect = document.querySelector('.language-select');
  
  if (!speechToggle || !volumeSlider || !languageSelect) return;
  
  let speechEnabled = false;
  let volume = 1;
  let language = 'zh-CN';
  let synthesis = window.speechSynthesis;
  let recognition = null;
  
  // 初始化语音识别功能
  if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
    recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = language;
    
    recognition.onresult = function(event) {
      const transcript = Array.from(event.results)
        .map(result => result[0])
        .map(result => result.transcript)
        .join('');
      
      // 处理语音命令
      processVoiceCommand(transcript.toLowerCase());
    };
    
    recognition.onerror = function(event) {
      console.error('语音识别错误:', event.error);
      // 如果出错，尝试重新启动识别
      if (speechEnabled) {
        setTimeout(() => {
          try {
            recognition.start();
          } catch(e) {}
        }, 1000);
      }
    };
  }
  
  // 切换语音功能
  speechToggle.addEventListener('change', function() {
    speechEnabled = this.checked;
    
    if (speechEnabled && recognition) {
      try {
        recognition.start();
        speak('语音控制已启动');
      } catch(e) {
        console.log('语音识别已经启动');
      }
    } else if (recognition) {
      try {
        recognition.stop();
        speak('语音控制已关闭');
      } catch(e) {
        console.log('语音识别已经停止');
      }
    }
  });
  
  // 调整音量
  volumeSlider.addEventListener('input', function() {
    volume = this.value;
  });
  
  // 更改语言
  languageSelect.addEventListener('change', function() {
    language = this.value;
    if (recognition) {
      recognition.lang = language;
      
      // 需要重启语音识别以应用新语言
      if (speechEnabled) {
        try {
          recognition.stop();
          setTimeout(() => recognition.start(), 100);
        } catch(e) {}
      }
    }
  });
  
  // 播放语音
  function speak(text) {
    if (!synthesis) return;
    
    // 取消当前正在播放的语音
    synthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.volume = volume;
    utterance.lang = language;
    
    // 根据不同语言选择合适的声音
    const voices = synthesis.getVoices();
    for (let voice of voices) {
      if (voice.lang.includes(language.substring(0, 2))) {
        utterance.voice = voice;
        break;
      }
    }
    
    synthesis.speak(utterance);
  }
  
  // 处理语音命令
  function processVoiceCommand(command) {
    // 打印命令
    const calculatorContainer = document.querySelector('.calculator-container');
    const calculatorDisplay = document.querySelector('.calculator-display');
    
    if (!calculatorContainer || !calculatorDisplay) return;
    
    // 简单的计算器命令处理
    if (command.includes('打开计算器') || command.includes('显示计算器')) {
      calculatorContainer.style.display = 'block';
      speak('计算器已打开');
    } else if (command.includes('关闭计算器') || command.includes('隐藏计算器')) {
      calculatorContainer.style.display = 'none';
      speak('计算器已关闭');
    } else if (command.includes('清空计算器') || command.includes('重置计算器')) {
      // 触发清除按钮点击
      document.querySelector('.calc-btn[data-action="clear"]')?.click();
      speak('计算器已重置');
    } else if (command.includes('计算') || command.includes('等于')) {
      // 触发等于按钮点击
      document.querySelector('.calc-btn.equal')?.click();
      speak('计算结果是' + calculatorDisplay.value);
    }
    
    // 示例：允许通过语音输入数字和操作
    // 数字识别
    const numbers = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '点'];
    const numberMap = {
      '零': '0', '一': '1', '二': '2', '三': '3', '四': '4',
      '五': '5', '六': '6', '七': '7', '八': '8', '九': '9',
      '点': '.'
    };
    
    for (let num of numbers) {
      if (command.includes(num)) {
        // 触发对应数字按钮点击
        document.querySelector(`.calc-btn[data-value="${numberMap[num]}"]`)?.click();
      }
    }
    
    // 运算符识别
    if (command.includes('加') || command.includes('加上')) {
      document.querySelector('.calc-btn[data-value="+"]')?.click();
    } else if (command.includes('减') || command.includes('减去')) {
      document.querySelector('.calc-btn[data-value="-"]')?.click();
    } else if (command.includes('乘') || command.includes('乘以')) {
      document.querySelector('.calc-btn[data-value="×"]')?.click();
    } else if (command.includes('除') || command.includes('除以')) {
      document.querySelector('.calc-btn[data-value="÷"]')?.click();
    }
  }
  
  // 语音合成初始化
  if (synthesis) {
    // 在某些浏览器中需要等待语音列表加载
    if (synthesis.getVoices().length === 0) {
      synthesis.addEventListener('voiceschanged', function() {
        // 语音列表已加载
      });
    }
  }
});

// 直接在页面加载时应用翻译并添加调试信息
document.addEventListener('DOMContentLoaded', function() {
    console.log("===DEBUG=== 页面加载，准备设置语言");
    
    // 检查保存的语言设置
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang) {
        console.log("===DEBUG=== 发现保存的语言设置:", savedLang);
        console.log("===DEBUG=== 当前文档语言:", document.documentElement.lang);
        
        try {
            // 设置当前语言变量
            window.currentLang = savedLang;
            
            // 更新HTML标签
            const htmlRoot = document.getElementById('htmlRoot');
            if (htmlRoot) {
                htmlRoot.lang = savedLang;
                console.log("===DEBUG=== 已设置HTML语言为:", savedLang);
            }
            
            // 更新选择框
            const langSelect = document.getElementById('languageSelect');
            if (langSelect) {
                langSelect.value = savedLang;
                console.log("===DEBUG=== 已设置语言选择器值为:", savedLang);
            }
            
            // 查看translations对象
            console.log("===DEBUG=== translations对象可用:", !!window.translations);
            if (window.translations) {
                console.log("===DEBUG=== 可用语言:", Object.keys(window.translations));
            }
            
            // 尝试应用翻译
            console.log("===DEBUG=== 正在应用翻译...");
            if (typeof updatePageText === 'function') {
                updatePageText();
                console.log("===DEBUG=== 调用updatePageText()成功");
            } else if (typeof applyTranslations === 'function') {
                applyTranslations();
                console.log("===DEBUG=== 调用applyTranslations()成功");
            } else {
                console.error("===DEBUG=== 无可用的翻译函数");
            }
        } catch(e) {
            console.error("===DEBUG=== 应用翻译失败:", e);
        }
    } else {
        console.log("===DEBUG=== 没有保存的语言设置，使用默认中文");
    }
});

// 语言切换功能
function setupLanguageSwitcher() {
    const langSelect = document.getElementById('languageSelect');
    if (!langSelect) return;
    
    langSelect.addEventListener('change', function() {
        const selectedLang = this.value;
        console.log("用户选择了语言:", selectedLang);
        
        // 保存语言偏好
        localStorage.setItem('preferredLanguage', selectedLang);
        
        // 设置当前语言
        currentLang = selectedLang;
        document.getElementById('htmlRoot').lang = selectedLang;
        
        // 直接应用翻译
        applyTranslations();
    });
}

// 应用翻译到页面元素
function applyTranslations() {
    if (!translations || !translations[currentLang]) {
        console.error("翻译数据不可用");
        return;
    }
    
    // 直接更新所有带data-i18n属性的元素
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });
    
    // 更新标题
    document.title = translations[currentLang]['title'] || document.title;
    
    // 更新导航链接
    const homeLink = document.querySelector('.navbar-link');
    if (homeLink) {
        homeLink.innerHTML = `<i class="fas fa-home"></i> ${translations[currentLang]['home']}`;
    }
    
    const converterBtn = document.querySelector('.converter-btn');
    if (converterBtn) {
        converterBtn.innerHTML = `<i class="fas fa-exchange-alt"></i> ${translations[currentLang]['converter']}`;
    }
    
    const scysBtn = document.querySelector('.scys-btn');
    if (scysBtn) {
        scysBtn.innerHTML = `<i class="fas fa-gem"></i> ${translations[currentLang]['scys']}`;
    }
    
    const ai365Link = document.querySelector('.ai365-link');
    if (ai365Link) {
        ai365Link.innerHTML = `<i class="fas fa-robot"></i> ${translations[currentLang]['ai365']}`;
    }
    
    console.log("翻译应用完成");
}

// 在页面加载完成后初始化语言切换器
document.addEventListener('DOMContentLoaded', function() {
    setupLanguageSwitcher();
}); 