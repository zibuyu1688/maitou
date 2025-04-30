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
    
    // 合格证相关元素
    const companyNameInput = document.getElementById('companyName');
    const productNameInput = document.getElementById('productName');
    const productModelInput = document.getElementById('productModel');
    const productMaterialInput = document.getElementById('productMaterial');
    const inspectorNumberInput = document.getElementById('inspectorNumber');
    const productionDateInput = document.getElementById('productionDate');
    
    // 设置当前日期为默认出厂日期
    if (productionDateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        productionDateInput.value = `${yyyy}-${mm}-${dd}`;
    }
    
    // 设置初始字体大小显示值
    fontSizeValue.textContent = fontSizeInput.value + 'px';
    
    // 用于存储上传的图片
    let uploadedImage = null;
    
    // 当前内容类型（text、table、image-text或certificate）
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
    
    // 页边距和行间距功能
    const spacingInput = document.getElementById('spacing');
    
    // 获取边距输入
    const marginTopInput = document.getElementById('marginTop');
    const marginRightInput = document.getElementById('marginRight');
    const marginBottomInput = document.getElementById('marginBottom');
    const marginLeftInput = document.getElementById('marginLeft');
    
    // 重置边距按钮
    const resetMarginBtn = document.getElementById('resetMarginBtn');
    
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
    
    // 标签切换
    contentTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 移除所有标签和面板的active类
            contentTabs.forEach(t => t.classList.remove('active'));
            contentPanels.forEach(p => p.classList.remove('active'));
            
            // 为当前标签添加active类
            this.classList.add('active');
            
            // 获取当前标签对应的内容类型
            currentContentType = this.getAttribute('data-content-type');
            
            // 显示对应的面板
            const targetPanel = document.getElementById(`${currentContentType}-content-panel`);
            if (targetPanel) {
                targetPanel.classList.add('active');
                targetPanel.style.display = 'block';
            }
            
            // 隐藏其他面板
            contentPanels.forEach(panel => {
                if (panel.id !== `${currentContentType}-content-panel`) {
                    panel.style.display = 'none';
                }
            });
            
            // 如果是合格证，自动设置边距为5mm和字体大小为16px
            if (currentContentType === 'certificate') {
                marginTopInput.value = 5;
                marginRightInput.value = 5;
                marginBottomInput.value = 5;
                marginLeftInput.value = 5;
                fontSizeInput.value = 16;
                fontSizeValue.textContent = '16px';
            }
            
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
        // 快递面单尺寸
        express: { width: '76mm', height: '130mm' },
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

    // 监听方向切换操作
    portraitRadio.addEventListener('change', function() {
        if (this.checked) {
            updatePreview();
            console.log('切换到竖版:', getPaperSize());
        }
    });

    landscapeRadio.addEventListener('change', function() {
        if (this.checked) {
            updatePreview();
            console.log('切换到横版:', getPaperSize());
        }
    });

    // 监听纸张尺寸选择变化
    paperSizeSelect.addEventListener('change', function() {
        // 显示/隐藏自定义尺寸输入
        if (this.value === 'custom') {
            customSizeInputs.style.display = 'block';
        } else {
            customSizeInputs.style.display = 'none';
        }
        
        // 根据纸张类型设置默认边距
        const isStandardPaper = ['a4', 'a5', 'a6', 'b5'].includes(this.value);
        const defaultMargin = isStandardPaper ? 20 : 10; // 标准纸张20mm，其他10mm
        
        marginTopInput.value = defaultMargin;
        marginRightInput.value = defaultMargin;
        marginBottomInput.value = defaultMargin;
        marginLeftInput.value = defaultMargin;
        
        // 更新预览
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
    
    // 解析尺寸，去除单位并返回数值
    function parseSize(size) {
        return parseFloat(size.replace(/[^0-9.]/g, ''));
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
    
    // 获取当前内容
    function getContent() {
        switch(currentContentType) {
            case 'text':
                return contentInput.value || '';
                
            case 'table':
                const tableContent = getTableContent();
                return tableContent.join('\n');
                
            case 'image-text':
                const imageTextContent = getImageTextContent();
                return imageTextContent.join('\n');
                
            case 'certificate':
                return getCertificateContent();
                
            default:
                return '';
        }
    }
    
    // 更新预览功能
    function updatePreview() {
        const paperStyle = labelPaper.style;
        const rows = parseInt(rowsInput.value);
        const cols = parseInt(colsInput.value);
        const spacing = parseFloat(spacingInput.value);
        const fontSize = fontSizeInput.value;
        const orientation = portraitRadio.checked ? 'portrait' : 'landscape';
        
        // 获取纸张尺寸
        const paperSize = getPaperSize();
        const paperWidth = orientation === 'portrait' ? paperSize.width : paperSize.height;
        const paperHeight = orientation === 'portrait' ? paperSize.height : paperSize.width;
        
        // 设置预览窗口的尺寸和样式
        paperStyle.width = paperWidth;
        paperStyle.height = paperHeight;
        paperStyle.display = 'grid';
        paperStyle.gridTemplateColumns = `repeat(${cols}, 1fr)`;
        paperStyle.gridTemplateRows = `repeat(${rows}, 1fr)`;
        paperStyle.gap = `${spacing}mm`;
        paperStyle.padding = `${marginTopInput.value}mm ${marginRightInput.value}mm ${marginBottomInput.value}mm ${marginLeftInput.value}mm`;
        paperStyle.boxSizing = 'border-box';
        paperStyle.backgroundColor = 'white';
        paperStyle.margin = '0 auto';
        
        // 计算预览窗口的缩放比例
        const previewBox = document.querySelector('.preview-box');
        if (previewBox) {
            const previewWidth = previewBox.offsetWidth;
            const paperWidthInPx = parseFloat(paperWidth) * (paperWidth.includes('cm') ? 37.8 : 3.78);
            const scale = Math.min(1, (previewWidth - 40) / paperWidthInPx);
            
            // 设置缩放原点为左上角
            paperStyle.transformOrigin = 'top left';
            paperStyle.transform = `scale(${scale})`;
            
            // 调整预览框的高度以适应缩放后的内容
            const paperHeightInPx = parseFloat(paperHeight) * (paperHeight.includes('cm') ? 37.8 : 3.78);
            previewBox.style.height = `${paperHeightInPx * scale + 40}px`;
        }
        
        // 清空现有内容
        labelPaper.innerHTML = '';
        
        // 创建单元格
        for (let i = 0; i < rows * cols; i++) {
            const cell = document.createElement('div');
            cell.className = 'label-cell';
            
            cell.style.cssText = `
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                text-align: center;
                font-size: ${fontSize}px;
                white-space: nowrap;
                overflow: visible;
                box-sizing: border-box;
                padding: 0;
                margin: 0;
            `;
            
            // 根据内容类型添加内容
            switch(currentContentType) {
                case 'text':
                    cell.textContent = contentInput.value || '';
                    break;
                    
                case 'table':
                    const tableContent = getTableContent();
                    const tableDiv = document.createElement('div');
                    tableDiv.className = 'table-content';
                    tableContent.forEach(rowText => {
                        const rowDiv = document.createElement('div');
                        rowDiv.className = 'table-content-row';
                        rowDiv.textContent = rowText;
                        tableDiv.appendChild(rowDiv);
                    });
                    cell.appendChild(tableDiv);
                    break;
                    
                case 'image-text':
                    const imageTextContent = getImageTextContent();
                    const imagePosition = imageBottomRadio.checked ? 'bottom' : 'top';
                    
                    if (imagePosition === 'top' && uploadedImage) {
                        // 添加图片
                        const imgContainer = document.createElement('div');
                        imgContainer.className = 'image-container';
                        const img = document.createElement('img');
                        img.src = uploadedImage;
                        img.className = 'label-image';
                        imgContainer.appendChild(img);
                        cell.appendChild(imgContainer);
                    }
                    
                    // 添加文本内容
                    const textDiv = document.createElement('div');
                    textDiv.className = 'table-content';
                    imageTextContent.forEach(rowText => {
                        const rowDiv = document.createElement('div');
                        rowDiv.className = 'table-content-row';
                        rowDiv.textContent = rowText;
                        textDiv.appendChild(rowDiv);
                    });
                    cell.appendChild(textDiv);
                    
                    if (imagePosition === 'bottom' && uploadedImage) {
                        // 添加图片
                        const imgContainer = document.createElement('div');
                        imgContainer.className = 'image-container';
                        const img = document.createElement('img');
                        img.src = uploadedImage;
                        img.className = 'label-image';
                        imgContainer.appendChild(img);
                        cell.appendChild(imgContainer);
                    }
                    break;
                    
                case 'certificate':
                    // 直接插入合格证HTML内容
                    cell.innerHTML = getCertificateContent();
                    // 调整合格证单元格样式
                    cell.style.cssText = `
                        width: 100%;
                        height: 100%;
                        display: block;
                        box-sizing: border-box;
                        padding: 10px;
                        overflow: visible;
                    `;
                    break;
            }
            
            labelPaper.appendChild(cell);
        }
    }

    // 监听所有表格输入变化
    tableInputContainer.addEventListener('input', updatePreview);
    
    // 监听所有输入变化
    [contentInput, fontSizeInput, paperSizeSelect, rowsInput, colsInput, 
     portraitRadio, landscapeRadio, 
     spacingInput, marginTopInput, marginRightInput, marginBottomInput, marginLeftInput
    ].forEach(input => {
        input.addEventListener('input', updatePreview);
        input.addEventListener('change', updatePreview);
    });

    // 字体大小滑块值变化时更新显示的字体大小数值
    fontSizeInput.addEventListener('input', function() {
        fontSizeValue.textContent = this.value + 'px';
    });

    // 打印功能
    printBtn.addEventListener('click', function() {
        const rows = parseInt(rowsInput.value);
        const cols = parseInt(colsInput.value);
        const copies = parseInt(copiesInput.value);
        const isLandscape = landscapeRadio.checked;
        const size = getPaperSize();
        const spacing = parseFloat(spacingInput.value) || 0;
        const fontSize = fontSizeInput.value;
        
        // 创建打印窗口
        const printWindow = window.open('', '_blank');
        if (!printWindow) {
            alert('请允许弹出窗口以继续打印');
            return;
        }
        
        // 将尺寸单位统一转换为毫米
        const convertToMM = (size) => {
            const value = parseFloat(size);
            if (size.includes('cm')) {
                return value * 10;
            }
            return value;
        };
        
        const paperWidth = convertToMM(isLandscape ? size.height : size.width);
        const paperHeight = convertToMM(isLandscape ? size.width : size.height);
        
        let html = `
            <html>
            <head>
                <meta charset="UTF-8">
                <title>打印</title>
                <style>
                    @page {
                        size: ${paperWidth}mm ${paperHeight}mm;
                        margin: 0;
                    }
                    body {
                        margin: 0;
                        padding: 0;
                        width: ${paperWidth}mm;
                        height: ${paperHeight}mm;
                    }
                    .page {
                        width: ${paperWidth}mm;
                        height: ${paperHeight}mm;
                        display: grid;
                        grid-template-columns: repeat(${cols}, 1fr);
                        grid-template-rows: repeat(${rows}, 1fr);
                        gap: ${spacing}mm;
                        padding: ${marginTopInput.value}mm ${marginRightInput.value}mm ${marginBottomInput.value}mm ${marginLeftInput.value}mm;
                        box-sizing: border-box;
                        page-break-after: always;
                        background-color: white;
                    }
                    .cell {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        text-align: center;
                        font-size: ${fontSize}px;
                        padding: 0;
                        margin: 0;
                        box-sizing: border-box;
                        overflow: visible;
                        white-space: nowrap;
                    }
                    .certificate-preview {
                        border: 1px solid #000;
                        padding: 5px;
                        width: 100%;
                        height: 100%;
                        display: flex;
                        flex-direction: column;
                        box-sizing: border-box;
                    }
                    .certificate-header {
                        text-align: center;
                        margin-bottom: 5px;
                    }
                    .certificate-header h3 {
                        margin: 5px 0;
                        font-size: 1.2em;
                        font-weight: bold;
                    }
                    .certificate-body {
                        flex: 1;
                        display: flex;
                        flex-direction: column;
                        justify-content: space-between;
                        font-size: 0.9em;
                    }
                    .certificate-row {
                        margin: 3px 0;
                        display: flex;
                    }
                    .certificate-row .label {
                        min-width: 70px;
                    }
                    .stamp-circle {
                        width: 60px;
                        height: 60px;
                        border: 2px solid rgba(255, 0, 0, 0.7);
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transform: rotate(15deg);
                        color: rgba(255, 0, 0, 0.8);
                        font-weight: bold;
                        font-size: 0.9em;
                    }
                    @media print {
                        html, body {
                            margin: 0 !important;
                            padding: 0 !important;
                            width: ${paperWidth}mm !important;
                            height: ${paperHeight}mm !important;
                        }
                        .page {
                            margin: 0 !important;
                            padding: ${marginTopInput.value}mm ${marginRightInput.value}mm ${marginBottomInput.value}mm ${marginLeftInput.value}mm !important;
                            width: ${paperWidth}mm !important;
                            height: ${paperHeight}mm !important;
                            page-break-after: avoid !important;
                        }
                        .cell {
                            page-break-inside: avoid !important;
                            break-inside: avoid !important;
                        }
                        .certificate-preview {
                            page-break-inside: avoid !important;
                            break-inside: avoid !important;
                        }
                    }
                </style>
            </head>
            <body>`;

        // 添加打印内容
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
                    const imagePosition = imageBottomRadio.checked ? 'bottom' : 'top';
                    
                    for (let i = 0; i < rows * cols; i++) {
                        html += `<div class="cell">`;
                        
                        if (imagePosition === 'top' && uploadedImage) {
                            html += `<div class="image-container">
                                <img src="${uploadedImage}" alt="Label Image" style="max-width: 100%; max-height: 50%;">
                            </div>`;
                        }
                        
                        html += `<div class="table-content">`;
                        imageTextContent.forEach(rowText => {
                            html += `<div class="table-content-row">${rowText}</div>`;
                        });
                        html += `</div>`;
                        
                        if (imagePosition === 'bottom' && uploadedImage) {
                            html += `<div class="image-container">
                                <img src="${uploadedImage}" alt="Label Image" style="max-width: 100%; max-height: 50%;">
                            </div>`;
                        }
                        
                        html += `</div>`;
                    }
                    break;
                    
                case 'certificate':
                    // 合格证打印
                    for (let i = 0; i < rows * cols; i++) {
                        html += `<div class="cell" style="display: block; height: 100%;">${getCertificateContent()}</div>`;
                    }
                    break;
            }
            
            html += '</div>';
        }

        html += `
            <script>
                window.onload = function() {
                    window.print();
                    setTimeout(function() {
                        window.close();
                    }, 500);
                };
            </script>
            </body>
            </html>`;

        // 写入打印窗口内容并关闭文档
        printWindow.document.write(html);
        printWindow.document.close();
    });

    // 初始化预览
    updatePreview();

    // 设置默认边距值，根据纸张类型
    function setDefaultMargins(paperSize) {
        let defaultMargin = 1; // 默认边距设为1mm
        
        marginTopInput.value = defaultMargin;
        marginRightInput.value = defaultMargin;
        marginBottomInput.value = defaultMargin;
        marginLeftInput.value = defaultMargin;
        
        // 更新预览
        updatePreview();
    }
    
    // 更新行间距，根据行列数
    function updateSpacing() {
        const rows = parseInt(rowsInput.value);
        const cols = parseInt(colsInput.value);
        
        // 如果只有一行一列，间距设为0，否则为1mm
        if (rows === 1 && cols === 1) {
            spacingInput.value = 0;
        } else {
            spacingInput.value = 1;
        }
    }
    
    // 监听纸张尺寸变化
    paperSizeSelect.addEventListener('change', function() {
        setDefaultMargins(this.value);
    });
    
    // 监听行列数变化
    rowsInput.addEventListener('change', updateSpacing);
    colsInput.addEventListener('change', updateSpacing);
    
    // 重置边距按钮点击事件
    resetMarginBtn.addEventListener('click', function() {
        setDefaultMargins(paperSizeSelect.value);
    });
    
    // 初始化设置
    setDefaultMargins(paperSizeSelect.value);
    updateSpacing();

    // 获取合格证内容
    function getCertificateContent() {
        // 获取合格证各输入字段的值
        const companyName = companyNameInput ? companyNameInput.value : '义乌市黄丰包装制品有限公司';
        const productName = productNameInput ? productNameInput.value : '';
        const productModel = productModelInput ? productModelInput.value : '';
        const productMaterial = productMaterialInput ? productMaterialInput.value : '';
        const inspectorNumber = inspectorNumberInput ? inspectorNumberInput.value : '01';
        
        // 格式化日期
        let formattedDate = '';
        if (productionDateInput && productionDateInput.value) {
            const dateObj = new Date(productionDateInput.value);
            const yyyy = dateObj.getFullYear();
            const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
            const dd = String(dateObj.getDate()).padStart(2, '0');
            formattedDate = `${yyyy}-${mm}-${dd}`;
        }
        
        // 构建合格证HTML，调整样式确保打印时一页显示完整
        return `
            <div class="certificate-preview" style="border: 1px solid #000; padding: 5px; width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box;">
                <div class="certificate-header" style="text-align: center; margin-bottom: 5px;">
                    <h3 style="margin: 5px 0; font-size: 1.2em; font-weight: bold;">合格证</h3>
                    <div style="border-bottom: 1px solid #000; margin: 5px 0;"></div>
                </div>
                <div class="certificate-body" style="flex: 1; display: flex; flex-direction: column; justify-content: space-between; font-size: 0.9em;">
                    <div class="certificate-info" style="flex: 1;">
                        <div class="certificate-row" style="margin: 3px 0; display: flex;">
                            <span class="label" style="min-width: 70px;">公司名称：</span>
                            <span class="value">${companyName}</span>
                        </div>
                        <div class="certificate-row" style="margin: 3px 0; display: flex;">
                            <span class="label" style="min-width: 70px;">产品名称：</span>
                            <span class="value">${productName}</span>
                        </div>
                        <div class="certificate-row" style="margin: 3px 0; display: flex;">
                            <span class="label" style="min-width: 70px;">产品型号：</span>
                            <span class="value">${productModel}</span>
                        </div>
                        <div class="certificate-row" style="margin: 3px 0; display: flex;">
                            <span class="label" style="min-width: 70px;">材质：</span>
                            <span class="value">${productMaterial}</span>
                        </div>
                        <div class="certificate-row" style="margin: 3px 0; display: flex;">
                            <span class="label" style="min-width: 70px;">检验员：</span>
                            <span class="value">${inspectorNumber}</span>
                        </div>
                        <div class="certificate-row" style="margin: 3px 0; display: flex;">
                            <span class="label" style="min-width: 70px;">出厂日期：</span>
                            <span class="value">${formattedDate}</span>
                        </div>
                    </div>
                    <div style="margin: 5px 0;">
                        <p style="margin: 5px 0; text-align: left;">本产品经过检验，符合相关标准，准予出厂。</p>
                    </div>
                    <div class="inspector-signature" style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 5px;">
                        <span>检验员：${inspectorNumber}</span>
                        <div class="stamp-circle" style="width: 60px; height: 60px; border: 2px solid rgba(255, 0, 0, 0.7); border-radius: 50%; display: flex; align-items: center; justify-content: center; transform: rotate(15deg); color: rgba(255, 0, 0, 0.8); font-weight: bold; font-size: 0.9em;">
                            <span>质量合格</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // 处理表格内容显示
    function formatTableContent(content) {
        let html = '<div class="table-content">';
        content.forEach(rowText => {
            html += `<div class="table-content-row">${rowText}</div>`;
        });
        html += '</div>';
        return html;
    }

    // 修改打印样式
    const printStyles = `
        @media print {
            .label-cell {
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                text-align: center !important;
            }
            .label-cell > div {
                width: 100% !important;
                text-align: center !important;
                display: flex !important;
                justify-content: center !important;
                align-items: center !important;
            }
        }
    `;

    // 添加打印样式到页面
    const styleSheet = document.createElement('style');
    styleSheet.textContent = printStyles;
    document.head.appendChild(styleSheet);

    // 合格证相关元素的输入监听
    if (companyNameInput) {
        companyNameInput.addEventListener('input', updatePreview);
    }
    if (productNameInput) {
        productNameInput.addEventListener('input', updatePreview);
    }
    if (productModelInput) {
        productModelInput.addEventListener('input', updatePreview);
    }
    if (productMaterialInput) {
        productMaterialInput.addEventListener('input', updatePreview);
    }
    if (inspectorNumberInput) {
        inspectorNumberInput.addEventListener('input', updatePreview);
    }
    if (productionDateInput) {
        productionDateInput.addEventListener('input', updatePreview);
    }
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