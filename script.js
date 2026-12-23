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
            const field = document.createElement('input');
            field.type = 'text';
            field.className = 'table-cell-input';
            const lineNumber = i + 1;
            field.placeholder = t('第' + lineNumber + '行内容', 'Line ' + lineNumber);
            newRow.append(field);
            newRow.firstChild.value = lines[i];
            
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
            const field = document.createElement('input');
            field.type = 'text';
            field.className = 'table-cell-input';
            const lineNumber = i + 1;
            field.placeholder = t('第' + lineNumber + '行内容', 'Line ' + lineNumber);
            newRow.append(field);
            newRow.firstChild.value = lines[i];
            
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
            const field = document.createElement('input');
            field.type = 'text';
            field.className = 'table-cell-input';
            const lineNumber = rowCount + 1;
            field.placeholder = t('第' + lineNumber + '行内容', 'Line ' + lineNumber);
            newRow.append(field);
            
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
            const field = document.createElement('input');
            field.type = 'text';
            field.className = 'table-cell-input';
            const lineNumber = rowCount + 1;
            field.placeholder = t('第' + lineNumber + '行内容', 'Line ' + lineNumber);
            newRow.append(field);
            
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
    
    const $ = id => document.getElementById(id);
    const en = document.documentElement.lang.startsWith('en');
    const t = (zh, english) => en ? english : zh;
    const factors = {mm:1, cm:10, in:25.4};
    let unit = 'mm';
    const custom = [100,150];
    const fields = [customWidth,customHeight];
    const presets = new Map();
    const groups = [
        [t('快递面单','Shipping'), [
            ['express',76,130], ['express10x15',100,150], ['express15x15',150,150], ['waybill',100,180]]],
        [t('外箱唛头','Carton marks'), [
            ['square',100,100], ['medium',100,200], ['large',150,200], ['xl',200,200], ['xxl',200,300]]],
        [t('商品标签','Product labels'), [
            ['small',40,30], ['sku',50,30], ['barcode',60,40], ['box',70,50], ['pack',80,60]]],
        [t('英制标签','Inch labels'), [
            ['2x1',50.8,25.4,'2 × 1″'], ['3x2',76.2,50.8,'3 × 2″'], ['4x2',101.6,50.8,'4 × 2″'],
            ['4x4',101.6,101.6,'4 × 4″'], ['4x6',101.6,152.4,'4 × 6″'], ['4x8',101.6,203.2,'4 × 8″']]],
        [t('标准纸张','Paper'), [
            ['a4',210,297,'A4'], ['a5',148,210,'A5'], ['a6',105,148,'A6'], ['b5',176,250,'B5'],
            ['letter',215.9,279.4,'US Letter'], ['legal',215.9,355.6,'US Legal']]],
        [t('卡片','Cards'), [['businessCard',90,50,t('名片','Business card')], ['postcard',148,100,t('明信片','Postcard')]]]
    ];
    const display = n => Number((n/factors[unit]).toFixed(4));
    const sizeText = pair => pair.map(display).join(' × ')+' '+unit;
    function renderSizes(key) {
        paperSizeSelect.replaceChildren();
        for (const [title,items] of groups) {
            const group = document.createElement('optgroup');
            group.label = title;
            for (const [id,w,h,name] of items) {
                presets.set(id,[w,h]);
                const caption = unit==='in' && name?.includes('″') ? title : name || title;
                group.append(new Option(caption+'  ·  '+sizeText([w,h]),id));
            }
            paperSizeSelect.append(group);
        }
        paperSizeSelect.add(new Option(t('自定义尺寸','Custom size'),'custom'));
        paperSizeSelect.value = key;
        fields.forEach((field,i)=>{
            field.min = 10/factors[unit];
            field.max = 1000/factors[unit];
            field.value = custom[i] == null ? '' : Number((custom[i]/factors[unit]).toFixed(8));
            field.labels[0].textContent = (i?t('高度','Height'):t('宽度','Width'))+' ('+unit+')';
        });
        document.querySelectorAll('#units button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.unit===unit));
    }
    fields.forEach((field,i)=>field.oninput=()=>{
        custom[i] = field.value==='' ? null : Number((field.valueAsNumber*factors[unit]).toFixed(8));
        updatePreview();
    });
    $('units').onclick = event=>{
        if (!event.target.dataset.unit) return;
        unit = event.target.dataset.unit;
        renderSizes(paperSizeSelect.value);
        updatePreview();
    };
    for (const [id,text] of [['square','100×100 mm'],['express10x15','100×150 mm'],['4x6','4×6″'],['a4','A4'],['custom',t('自定义','Custom')]]) {
        const button = document.createElement('button');
        button.textContent = text;
        button.dataset.key = id;
        button.onclick = ()=>{
            paperSizeSelect.value = id;
            paperSizeSelect.dispatchEvent(new Event('change'));
        };
        $('quick').append(button);
    }
    renderSizes('express');
    const margins = [marginTopInput,marginRightInput,marginBottomInput,marginLeftInput];
    const pageStyle = document.createElement('style');
    document.head.append(pageStyle);
    const stage = document.querySelector('.preview-box');
    function scalePaper(){
        if(!labelPaper.offsetWidth) return;
        const scale = Math.min((stage.clientWidth-40)/labelPaper.offsetWidth,(stage.clientHeight-40)/labelPaper.offsetHeight,2);
        labelPaper.style.transform = 'scale('+scale+')';
        $('sheet').style.width = labelPaper.offsetWidth*scale+'px';
        $('sheet').style.height = labelPaper.offsetHeight*scale+'px';
    }
    new ResizeObserver(scalePaper).observe(stage);
    $('sample').onclick = ()=>{
        if(contentInput.value.trim() && !confirm(t('用示例替换当前文字？','Replace text with sample?'))) return;
        contentInput.value = 'NORTH BAY\nPO NO.  86201\nLOS ANGELES\nCTN NO.  01 / 20\nMADE IN CHINA';
        updatePreview();
    };
    function overflow(){
        const cell = labelPaper.firstElementChild;
        if (!cell) return false;
        const content = cell.firstElementChild;
        return cell.scrollWidth>cell.clientWidth || cell.scrollHeight>cell.clientHeight ||
            (content && (content.scrollWidth>cell.clientWidth || content.scrollHeight>cell.clientHeight));
    }
    $('fit').onclick = ()=>{
        if (!labelPaper.firstElementChild) return;
        let low=8, high=300;
        while(low<high){
            const mid=Math.ceil((low+high)/2);
            labelPaper.firstElementChild.style.fontSize=mid+'px';
            if(overflow()) high=mid-1;
            else low=mid;
        }
        fontSizeInput.value=low;
        updatePreview();
    };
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
    function updatePreview(){
        const key = paperSizeSelect.value;
        const isCustom = key==='custom';
        customSizeInputs.style.display = isCustom?'block':'none';
        document.querySelectorAll('#quick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===key));
        const [w,h] = isCustom ? custom : presets.get(key);
        const [width,height] = landscapeRadio.checked?[h,w]:[w,h];
        const rows = rowsInput.valueAsNumber, cols = colsInput.valueAsNumber;
        const gap = spacingInput.valueAsNumber;
        const [top,right,bottom,left] = margins.map(f=>f.valueAsNumber);
        const fontSize = fontSizeInput.value;
        fontSizeValue.textContent = fontSize+'px';
        const status = $('status');
        const cert = currentContentType==='certificate';
        $('fit').disabled = fontSizeInput.disabled = cert;
        labelPaper.replaceChildren();
        status.className='warning';
        printBtn.disabled=true;
        $('dimensions').textContent='';
        if(isCustom && custom.some(n=>!(n>=10 && n<=1000))){
            status.textContent=t('宽高范围为 ','Each side must be ')+display(10)+' – '+display(1000)+' '+unit;
            return;
        }
        $('dimensions').textContent=sizeText([width,height]);
        pageStyle.textContent='@page { size: '+width+'mm '+height+'mm; margin:0 }';
        if([rowsInput,colsInput,copiesInput,spacingInput,...margins].some(f=>!f.validity.valid)){
            status.textContent=t('请检查行列、间距、边距和份数。','Check grid, spacing, margins and copies.');
            return;
        }
        if(width-left-right-gap*(cols-1)<=0 || height-top-bottom-gap*(rows-1)<=0){
            status.textContent=t('纸张空间不足，请减小边距或间距。','Reduce margins or spacing.');
            return;
        }
        Object.assign(labelPaper.style,{
            width:width+'mm',height:height+'mm',
            gridTemplateColumns:'repeat('+cols+',minmax(0,1fr))',
            gridTemplateRows:'repeat('+rows+',minmax(0,1fr))',
            gap:gap+'mm',padding:margins.map(f=>f.value+'mm').join(' ')
        });
        // 创建单元格
        for (let i = 0; i < rows * cols; i++) {
            const cell = document.createElement('div');
            cell.className = 'label-cell '+currentContentType;
            cell.style.fontSize = fontSize+'px';
            
            switch(currentContentType) {
                case 'text':
                    const text = document.createElement('div');
                    text.textContent = contentInput.value;
                    if(text.textContent) cell.append(text);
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
        scalePaper();
        const empty = !cert && !labelPaper.textContent.trim() && !labelPaper.querySelector('img');
        $('fit').disabled = cert || empty || !labelPaper.textContent.trim();
        if(empty){
            status.textContent=t('输入内容后即可打印','Add content to print');
            status.className='';
            return;
        }
        if(overflow()){
            status.textContent=cert?t('合格证放不下，请增大纸张或减少行列。','Select larger paper.'):
                t('内容超出标签，请调整字号或排版。','Content exceeds label. Adjust font size or layout.');
            return;
        }
        status.className='';
        status.textContent=en ? rows*cols+' per page · '+rows*cols*copiesInput.value+(rows*cols*copiesInput.value===1?' label total':' labels total') :
            '每页 '+rows*cols+' 枚 · 共 '+rows*cols*copiesInput.value+' 枚';
        printBtn.disabled=false;
    }
    [contentInput,fontSizeInput,paperSizeSelect,rowsInput,colsInput,copiesInput,portraitRadio,landscapeRadio,
        spacingInput,...margins,imageTopRadio,imageBottomRadio,tableInputContainer].forEach(input=>{
        input.addEventListener('input',updatePreview);
        input.addEventListener('change',updatePreview);
    });
    resetMarginBtn.onclick=()=>{
        margins.forEach(f=>f.value=1);
        updatePreview();
    };
    function preparePrint(){
        const pages=$('printPages');
        pages.replaceChildren();
        if(printBtn.disabled) return;
        for(let i=0;i<copiesInput.valueAsNumber;i++){
            const page=labelPaper.cloneNode(true);
            page.removeAttribute('id');
            page.style.transform='none';
            pages.append(page);
        }
    }
    window.addEventListener('beforeprint',preparePrint);
    window.addEventListener('afterprint',()=>$('printPages').replaceChildren());
    printBtn.onclick=()=>{ if(!printBtn.disabled) window.print(); };
    updatePreview();

    function escapeText(value){
        const span=document.createElement('span');
        span.textContent=value;
        return span.innerHTML;
    }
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
            const dateObj = new Date(productionDateInput.value+'T00:00:00');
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
                            <span class="value">${escapeText(companyName)}</span>
                        </div>
                        <div class="certificate-row" style="margin: 3px 0; display: flex;">
                            <span class="label" style="min-width: 70px;">产品名称：</span>
                            <span class="value">${escapeText(productName)}</span>
                        </div>
                        <div class="certificate-row" style="margin: 3px 0; display: flex;">
                            <span class="label" style="min-width: 70px;">产品型号：</span>
                            <span class="value">${escapeText(productModel)}</span>
                        </div>
                        <div class="certificate-row" style="margin: 3px 0; display: flex;">
                            <span class="label" style="min-width: 70px;">材质：</span>
                            <span class="value">${escapeText(productMaterial)}</span>
                        </div>
                        <div class="certificate-row" style="margin: 3px 0; display: flex;">
                            <span class="label" style="min-width: 70px;">检验员：</span>
                            <span class="value">${escapeText(inspectorNumber)}</span>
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
                        <span>检验员：${escapeText(inspectorNumber)}</span>
                        <div class="stamp-circle" style="width: 60px; height: 60px; border: 2px solid rgba(255, 0, 0, 0.7); border-radius: 50%; display: flex; align-items: center; justify-content: center; transform: rotate(15deg); color: rgba(255, 0, 0, 0.8); font-weight: bold; font-size: 0.9em;">
                            <span>质量合格</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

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