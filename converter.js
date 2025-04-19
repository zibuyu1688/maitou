document.addEventListener('DOMContentLoaded', function() {
    // 初始化语言选择器
    initLanguageSelector();

    // 获取模态框相关元素
    const scysLink = document.getElementById('scysLink');
    const scysModal = document.getElementById('scysModal');
    const closeModal = document.getElementById('closeModal');

    // 打开模态框
    if (scysLink) {
        scysLink.addEventListener('click', function() {
            scysModal.classList.add('show');
            document.body.style.overflow = 'hidden'; // 防止背景滚动
        });
    }

    // 关闭模态框
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            scysModal.classList.remove('show');
            document.body.style.overflow = '';
        });
    }

    // 点击模态框外部关闭
    if (scysModal) {
        scysModal.addEventListener('click', function(e) {
            if (e.target === scysModal) {
                scysModal.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
    }

    // ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && scysModal && scysModal.classList.contains('show')) {
            scysModal.classList.remove('show');
            document.body.style.overflow = '';
        }
    });

    // 选项卡切换功能
    const tabBtns = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.converter-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // 移除所有活动状态
            tabBtns.forEach(b => b.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            
            // 添加当前活动状态
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(`${tabId}-panel`).classList.add('active');
        });
    });

    // 数字大小写转换功能
    const numberInput = document.getElementById('numberInput');
    const numberResult = document.getElementById('numberResult');
    const convertNumberBtn = document.getElementById('convertNumberBtn');

    if (convertNumberBtn) {
        convertNumberBtn.addEventListener('click', () => {
            const value = numberInput.value.trim();
            if (value) {
                const result = convertToChinese(parseFloat(value));
                numberResult.textContent = result;
            }
        });
    }

    // 中文大写数字转换函数
    function convertToChinese(num) {
        if (isNaN(num)) return '请输入有效数字';
        if (num >= 1000000000000) return '数字太大，无法转换';
        
        const digitCN = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
        const unitCN = ['', '拾', '佰', '仟', '万', '拾', '佰', '仟', '亿', '拾', '佰', '仟'];
        
        // 处理整数部分
        const integerPart = Math.floor(num);
        let result = '';
        
        if (integerPart === 0) {
            result = '零元';
        } else {
            const intStr = integerPart.toString();
            let zeroFlag = false;
            
            for (let i = 0; i < intStr.length; i++) {
                const digit = parseInt(intStr[i]);
                const unit = unitCN[intStr.length - 1 - i];
                
                if (digit === 0) {
                    zeroFlag = true;
                } else {
                    if (zeroFlag) {
                        result += '零';
                        zeroFlag = false;
                    }
                    result += digitCN[digit] + unit;
                }
                
                // 处理万和亿
                if (unit === '万' || unit === '亿') {
                    zeroFlag = false;
                }
            }
            
            result += '元';
        }
        
        // 处理小数部分
        const decimalPart = Math.round((num - integerPart) * 100);
        if (decimalPart === 0) {
            result += '整';
        } else {
            const jiao = Math.floor(decimalPart / 10);
            const fen = decimalPart % 10;
            
            if (jiao !== 0) {
                result += digitCN[jiao] + '角';
            }
            
            if (fen !== 0) {
                result += digitCN[fen] + '分';
            }
        }
        
        return result;
    }

    // 长度转换功能
    const lengthInput = document.getElementById('lengthInput');
    const lengthFrom = document.getElementById('lengthFrom');
    const lengthTo = document.getElementById('lengthTo');
    const lengthResult = document.getElementById('lengthResult');
    const convertLengthBtn = document.getElementById('convertLengthBtn');

    const lengthFactors = {
        mm: 0.001,
        cm: 0.01,
        m: 1,
        km: 1000,
        inch: 0.0254,
        ft: 0.3048,
        yd: 0.9144,
        mile: 1609.34
    };

    const lengthLabels = {
        mm: '毫米',
        cm: '厘米',
        m: '米',
        km: '千米',
        inch: '英寸',
        ft: '英尺',
        yd: '码',
        mile: '英里'
    };

    if (convertLengthBtn) {
        convertLengthBtn.addEventListener('click', () => {
            const value = parseFloat(lengthInput.value);
            if (isNaN(value)) {
                lengthResult.textContent = '请输入有效数字';
                return;
            }
            
            const fromUnit = lengthFrom.value;
            const toUnit = lengthTo.value;
            
            // 转换为基本单位（米），再转换为目标单位
            const inMeters = value * lengthFactors[fromUnit];
            const result = inMeters / lengthFactors[toUnit];
            
            lengthResult.textContent = `${result.toLocaleString()} ${lengthLabels[toUnit]}`;
        });
    }

    // 重量转换功能
    const weightInput = document.getElementById('weightInput');
    const weightFrom = document.getElementById('weightFrom');
    const weightTo = document.getElementById('weightTo');
    const weightResult = document.getElementById('weightResult');
    const convertWeightBtn = document.getElementById('convertWeightBtn');

    const weightFactors = {
        mg: 0.001,
        g: 1,
        kg: 1000,
        t: 1000000,
        oz: 28.3495,
        lb: 453.592,
        jin: 500,    // 1斤 = 500克
        liang: 50    // 1两 = 50克
    };

    const weightLabels = {
        mg: '毫克',
        g: '克',
        kg: '千克',
        t: '吨',
        oz: '盎司',
        lb: '磅',
        jin: '斤',
        liang: '两'
    };

    if (convertWeightBtn) {
        convertWeightBtn.addEventListener('click', () => {
            const value = parseFloat(weightInput.value);
            if (isNaN(value)) {
                weightResult.textContent = '请输入有效数字';
                return;
            }
            
            const fromUnit = weightFrom.value;
            const toUnit = weightTo.value;
            
            // 转换为基本单位（克），再转换为目标单位
            const inGrams = value * weightFactors[fromUnit];
            const result = inGrams / weightFactors[toUnit];
            
            weightResult.textContent = `${result.toLocaleString()} ${weightLabels[toUnit]}`;
        });
    }

    // 面积转换功能
    const areaInput = document.getElementById('areaInput');
    const areaFrom = document.getElementById('areaFrom');
    const areaTo = document.getElementById('areaTo');
    const areaResult = document.getElementById('areaResult');
    const convertAreaBtn = document.getElementById('convertAreaBtn');

    const areaFactors = {
        sqmm: 0.000001,
        sqcm: 0.0001,
        sqm: 1,
        hectare: 10000,
        sqkm: 1000000,
        sqin: 0.00064516,
        sqft: 0.092903,
        sqyd: 0.836127,
        acre: 4046.86,
        mu: 666.667    // 1亩 = 666.67平方米
    };

    const areaLabels = {
        sqmm: '平方毫米',
        sqcm: '平方厘米',
        sqm: '平方米',
        hectare: '公顷',
        sqkm: '平方千米',
        sqin: '平方英寸',
        sqft: '平方英尺',
        sqyd: '平方码',
        acre: '英亩',
        mu: '亩'
    };

    if (convertAreaBtn) {
        convertAreaBtn.addEventListener('click', () => {
            const value = parseFloat(areaInput.value);
            if (isNaN(value)) {
                areaResult.textContent = '请输入有效数字';
                return;
            }
            
            const fromUnit = areaFrom.value;
            const toUnit = areaTo.value;
            
            // 转换为基本单位（平方米），再转换为目标单位
            const inSquareMeters = value * areaFactors[fromUnit];
            const result = inSquareMeters / areaFactors[toUnit];
            
            areaResult.textContent = `${result.toLocaleString()} ${areaLabels[toUnit]}`;
        });
    }

    // 体积转换功能
    const volumeInput = document.getElementById('volumeInput');
    const volumeFrom = document.getElementById('volumeFrom');
    const volumeTo = document.getElementById('volumeTo');
    const volumeResult = document.getElementById('volumeResult');
    const convertVolumeBtn = document.getElementById('convertVolumeBtn');

    const volumeFactors = {
        ml: 0.001,
        cl: 0.01,
        l: 1,
        cubicm: 1000,
        cubiccm: 0.001,
        cubicmm: 0.000001,
        floz: 0.0295735,
        pint: 0.473176,
        gallon: 3.78541
    };

    const volumeLabels = {
        ml: '毫升',
        cl: '厘升',
        l: '升',
        cubicm: '立方米',
        cubiccm: '立方厘米',
        cubicmm: '立方毫米',
        floz: '液量盎司',
        pint: '品脱',
        gallon: '加仑'
    };

    if (convertVolumeBtn) {
        convertVolumeBtn.addEventListener('click', () => {
            const value = parseFloat(volumeInput.value);
            if (isNaN(value)) {
                volumeResult.textContent = '请输入有效数字';
                return;
            }
            
            const fromUnit = volumeFrom.value;
            const toUnit = volumeTo.value;
            
            // 转换为基本单位（升），再转换为目标单位
            const inLiters = value * volumeFactors[fromUnit];
            const result = inLiters / volumeFactors[toUnit];
            
            volumeResult.textContent = `${result.toLocaleString()} ${volumeLabels[toUnit]}`;
        });
    }

    // 计算器功能
    const calculatorDisplay = document.getElementById('calculatorDisplay');
    const calcButtons = document.querySelectorAll('.calc-btn');
    
    // 语音控制相关变量
    const voiceToggle = document.getElementById('voiceToggle');
    const voiceVolume = document.getElementById('voiceVolume');
    const voiceLanguage = document.getElementById('voiceLanguage');
    let speechSynthesis = window.speechSynthesis;
    let isSpeaking = false;

    let currentInput = '0';
    let operator = null;
    let previousInput = null;
    let shouldResetDisplay = false;
    
    function updateDisplay() {
        calculatorDisplay.value = currentInput;
    }
    
    function handleNumber(num) {
        if (currentInput === '0' || shouldResetDisplay) {
            currentInput = num;
            shouldResetDisplay = false;
        } else {
            currentInput += num;
        }
        updateDisplay();
        
        // 如果启用了语音控制，报读按下的数字
        if (voiceToggle.checked) {
            speakText(num);
        }
    }
    
    function handleOperator(op) {
        if (operator !== null && !shouldResetDisplay) {
            calculate();
        }
        
        previousInput = currentInput;
        operator = op;
        shouldResetDisplay = true;
        
        // 如果启用了语音控制，报读操作符
        if (voiceToggle.checked) {
            let operatorText = '';
            switch(op) {
                case '+': operatorText = '加'; break;
                case '-': operatorText = '减'; break;
                case '*': operatorText = '乘'; break;
                case '/': operatorText = '除'; break;
                default: operatorText = op;
            }
            speakText(operatorText);
        }
    }
    
    function calculate() {
        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch(operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    result = '错误：除数不能为零';
                    if (voiceToggle.checked) {
                        speakText('错误，除数不能为零');
                    }
                } else {
                    result = prev / current;
                }
                break;
            default:
                return;
        }
        
        // 处理结果
        if (typeof result === 'number') {
            // 限制小数位数，避免JavaScript浮点数精度问题
            result = parseFloat(result.toFixed(10)).toString();
        }
        
        currentInput = result;
        operator = null;
        previousInput = null;
        updateDisplay();
        
        // 如果启用了语音控制，报读计算结果
        if (voiceToggle.checked && typeof result === 'number') {
            speakText('等于' + result);
        }
    }
    
    function handleDecimal() {
        if (shouldResetDisplay) {
            currentInput = '0.';
            shouldResetDisplay = false;
        } else if (!currentInput.includes('.')) {
            currentInput += '.';
        }
        updateDisplay();
        
        // 如果启用了语音控制，报读小数点
        if (voiceToggle.checked) {
            speakText('点');
        }
    }
    
    function handleClear() {
        currentInput = '0';
        previousInput = null;
        operator = null;
        shouldResetDisplay = false;
        updateDisplay();
        
        // 如果启用了语音控制，报读清除
        if (voiceToggle.checked) {
            speakText('清除');
        }
    }
    
    function handleBackspace() {
        if (currentInput.length === 1 || currentInput === '错误：除数不能为零') {
            currentInput = '0';
        } else {
            currentInput = currentInput.slice(0, -1);
        }
        updateDisplay();
        
        // 如果启用了语音控制，报读退格
        if (voiceToggle.checked) {
            speakText('退格');
        }
    }
    
    function handlePercent() {
        if (currentInput !== '0') {
            currentInput = (parseFloat(currentInput) / 100).toString();
            updateDisplay();
            
            // 如果启用了语音控制，报读百分比
            if (voiceToggle.checked) {
                speakText('百分之' + currentInput);
            }
        }
    }
    
    // 语音报读功能
    function speakText(text) {
        // 如果当前正在发声，则取消
        if (isSpeaking) {
            speechSynthesis.cancel();
        }
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.volume = voiceVolume.value;
        
        // 设置语言
        utterance.lang = voiceLanguage.value;
        
        // 选择合适的语音
        let voices = speechSynthesis.getVoices();
        if (voices.length > 0) {
            // 尝试找到与所选语言匹配的声音
            let voice = voices.find(v => v.lang.includes(voiceLanguage.value.substring(0, 2)));
            if (voice) {
                utterance.voice = voice;
            }
        }
        
        // 开始朗读
        isSpeaking = true;
        utterance.onend = function() {
            isSpeaking = false;
        };
        
        speechSynthesis.speak(utterance);
    }
    
    // 事件监听器
    calcButtons.forEach(button => {
        button.addEventListener('click', () => {
            const buttonType = button.getAttribute('data-type');
            const buttonValue = button.getAttribute('data-value');
            
            switch(buttonType) {
                case 'number':
                    handleNumber(buttonValue);
                    break;
                case 'operator':
                    handleOperator(buttonValue);
                    break;
                case 'equal':
                    calculate();
                    break;
                case 'decimal':
                    handleDecimal();
                    break;
                case 'clear':
                    handleClear();
                    break;
                case 'backspace':
                    handleBackspace();
                    break;
                case 'percent':
                    handlePercent();
                    break;
            }
        });
    });
    
    // 确保语音引擎加载
    if (speechSynthesis) {
        // 某些浏览器需要手动触发一次getVoices()来加载语音
        speechSynthesis.getVoices();
        
        // Chrome需要等待voiceschanged事件
        speechSynthesis.onvoiceschanged = function() {
            speechSynthesis.getVoices();
        };
    } else {
        // 如果不支持语音合成，禁用相关控件
        if (voiceToggle) {
            voiceToggle.disabled = true;
            voiceToggle.parentNode.title = "您的浏览器不支持语音合成";
        }
    }
    
    // 初始化显示
    updateDisplay();
});

// 初始化语言选择器
function initLanguageSelector() {
    const langSelect = document.getElementById('languageSelect');
    if (langSelect) {
        // 检查localStorage中是否有语言偏好
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang) {
            document.getElementById('htmlRoot').lang = savedLang;
            langSelect.value = savedLang;
        } else {
            // 没有保存的语言偏好，默认使用中文
            document.getElementById('htmlRoot').lang = 'zh-CN';
            langSelect.value = 'zh-CN';
        }
        
        // 添加语言切换事件
        langSelect.addEventListener('change', function() {
            const selectedLang = this.value;
            document.getElementById('htmlRoot').lang = selectedLang;
            localStorage.setItem('preferredLanguage', selectedLang);
            
            // 尝试安全调用setLanguage函数
            try {
                if (window.setLanguage && typeof window.setLanguage === 'function') {
                    window.setLanguage(selectedLang);
                    console.log("使用window.setLanguage成功切换语言");
                } else {
                    console.log("window.setLanguage不可用，重载页面应用语言");
                    window.location.reload();
                }
            } catch (error) {
                console.error("语言切换出错:", error);
                // 发生错误时回退到页面重载
                window.location.reload();
            }
        });
    }
} 