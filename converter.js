document.addEventListener('DOMContentLoaded', function() {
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
    
    let currentInput = '';
    let currentOperation = null;
    let firstOperand = null;

    if (calculatorDisplay) {
        calcButtons.forEach(button => {
            button.addEventListener('click', () => {
                const buttonType = button.getAttribute('data-type');
                const buttonValue = button.textContent;
                
                switch(buttonType) {
                    case 'number':
                        currentInput += buttonValue;
                        break;
                    case 'decimal':
                        if (!currentInput.includes('.')) {
                            currentInput += '.';
                        }
                        break;
                    case 'operator':
                        if (currentInput !== '') {
                            if (firstOperand === null) {
                                firstOperand = parseFloat(currentInput);
                            } else {
                                const secondOperand = parseFloat(currentInput);
                                firstOperand = performCalculation(firstOperand, secondOperand, currentOperation);
                            }
                            currentOperation = buttonValue;
                            calculatorDisplay.value += ` ${buttonValue} `;
                            currentInput = '';
                            return;
                        }
                        break;
                    case 'equal':
                        if (currentInput !== '' && firstOperand !== null) {
                            const secondOperand = parseFloat(currentInput);
                            const result = performCalculation(firstOperand, secondOperand, currentOperation);
                            calculatorDisplay.value = result;
                            firstOperand = result;
                            currentInput = result.toString();
                            currentOperation = null;
                            return;
                        }
                        break;
                    case 'clear':
                        currentInput = '';
                        firstOperand = null;
                        currentOperation = null;
                        calculatorDisplay.value = '';
                        return;
                    case 'backspace':
                        currentInput = currentInput.slice(0, -1);
                        break;
                    case 'percent':
                        currentInput = (parseFloat(currentInput) / 100).toString();
                        break;
                }
                
                calculatorDisplay.value = currentInput;
            });
        });
    }

    // 计算函数
    function performCalculation(a, b, operation) {
        switch(operation) {
            case '+':
                return a + b;
            case '-':
                return a - b;
            case '*':
                return a * b;
            case '/':
                if (b === 0) return 'Error';
                return a / b;
            default:
                return b;
        }
    }
}); 