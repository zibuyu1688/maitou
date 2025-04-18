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