const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const openBtn = document.getElementById('openBtn');
const testBtn = document.getElementById('testBtn');
const productLink = document.getElementById('productLink');
const affiliateLink = document.getElementById('affiliateLink');
const testResult = document.getElementById('testResult');

// Thay bằng mã affiliate của bạn
const AFFILIATE_ID = "17353990153";

generateBtn.addEventListener('click', () => {
    const url = productLink.value.trim();
    if (!url) {
        alert("Vui lòng nhập link sản phẩm Shopee!");
        return;
    }

    // Kiểm tra xem có phải link Shopee không
    if (!url.includes('shopee.vn') && !url.includes('shope.ee')) {
        alert("Link không hợp lệ! Vui lòng nhập link Shopee.");
        return;
    }

    // Bước 1: Mã hóa link gốc
    let encodedUrl = encodeURIComponent(url);
    
    // Bước 2: Tạo link affiliate theo format chính thức của Shopee với sub_id mặc định
    let finalLink = `https://s.shopee.vn/an_redir?origin_link=${encodedUrl}&affiliate_id=${AFFILIATE_ID}&sub_id=Personal`;
    
    affiliateLink.value = finalLink;
});

copyBtn.addEventListener('click', () => {
    const link = affiliateLink.value.trim();
    if (!link) {
        alert("Vui lòng tạo link affiliate trước!");
        return;
    }
    affiliateLink.select();
    affiliateLink.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(link)
        .then(() => alert("Đã copy link affiliate!"))
        .catch(err => alert("Copy thất bại: " + err));
});

openBtn.addEventListener('click', () => {
    const link = affiliateLink.value.trim();
    if (!link) {
        alert("Vui lòng tạo link affiliate trước!");
        return;
    }
    // Mở link trong tab mới
    window.open(link, '_blank');
});

testBtn.addEventListener('click', () => {
    const link = affiliateLink.value.trim();
    if (!link) {
        alert("Vui lòng tạo link affiliate trước!");
        return;
    }
    
    // Phân tích link
    try {
        const url = new URL(link);
        const affiliateId = url.searchParams.get('affiliate_id');
        const subId = url.searchParams.get('sub_id');
        const originLink = url.searchParams.get('origin_link');
        
        let result = '<h3>📊 Thông tin Link Affiliate:</h3>';
        result += `<p><strong>✅ Affiliate ID:</strong> ${affiliateId || 'KHÔNG CÓ ❌'}</p>`;
        result += `<p><strong>✅ Sub ID:</strong> ${subId || 'Không có'}</p>`;
        result += `<p><strong>✅ Link gốc:</strong> ${decodeURIComponent(originLink || 'N/A')}</p>`;
        result += '<br><p><strong>🔍 Cách test:</strong></p>';
        result += '<ol>';
        result += '<li>Mở link trong chế độ ẩn danh (Incognito)</li>';
        result += '<li>Kiểm tra URL cuối có chứa: <code>utm_source=an_' + AFFILIATE_ID + '</code></li>';
        result += '<li>Vào Shopee Affiliate Portal → Report → Click Report</li>';
        result += '<li>Nếu thấy click được tracking → Link ĐÚNG ✅</li>';
        result += '</ol>';
        
        testResult.innerHTML = result;
        testResult.style.display = 'block';
    } catch (e) {
        testResult.innerHTML = '<p style="color: red;">❌ Link không hợp lệ!</p>';
        testResult.style.display = 'block';
    }
});
