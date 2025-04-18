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

    // 更新纸张尺寸配置
    const paperSizes = {
        // 快递面单尺寸
        express: { width: '7cm', height: '16cm' },
        express10x15: { width: '10cm', height: '15cm' },
        express15x15: { width: '15cm', height: '15cm' },
        
        // 标准纸张尺寸
        a4: { width: '21cm', height: '29.7cm' },
        a5: { width: '14.8cm', height: '21cm' },
        a6: { width: '10.5cm', height: '14.8cm' },
        b5: { width: '17.6cm', height: '25cm' },
        
        // 常用卡片尺寸
        businessCard: { width: '9cm', height: '5cm' },
        postcard: { width: '14.8cm', height: '10cm' }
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
    
    // 更新预览功能
    function updatePreview() {
        const rows = parseInt(rowsInput.value) || 1;
        const cols = parseInt(colsInput.value) || 1;
        const content = contentInput.value;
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
        for (let i = 0; i < rows * cols; i++) {
            const cell = document.createElement('div');
            cell.className = 'label-cell';
            cell.style.fontSize = fontSize;
            cell.textContent = content;
            labelPaper.appendChild(cell);
        }

        // 更新字体大小显示
        fontSizeValue.textContent = fontSize;
    }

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
        
        const printWindow = window.open('', '_blank');
        const content = contentInput.value;
        const fontSize = fontSizeInput.value;

        let html = `
            <html>
            <head>
                <style>
                    @page {
                        size: ${isLandscape ? size.height : size.width} ${isLandscape ? size.width : size.height};
                        margin: 0;
                    }
                    body {
                        margin: 0;
                        padding: 0;
                    }
                    .page {
                        width: ${isLandscape ? size.height : size.width};
                        height: ${isLandscape ? size.width : size.height};
                        display: grid;
                        grid-template-columns: repeat(${cols}, 1fr);
                        grid-template-rows: repeat(${rows}, 1fr);
                        page-break-after: always;
                    }
                    .cell {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        text-align: center;
                        font-size: ${fontSize}px;
                        padding: 5px;
                    }
                </style>
            </head>
            <body>`;

        for (let copy = 0; copy < copies; copy++) {
            html += '<div class="page">';
            for (let i = 0; i < rows * cols; i++) {
                html += `<div class="cell">${content}</div>`;
            }
            html += '</div>';
        }

        html += '</body></html>';
        printWindow.document.write(html);
        printWindow.document.close();
        
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 250);
    });

    // 初始化预览
    updatePreview();
}); 