var dulieuHinh = [
    "https://placehold.co/800x400/5233FF/FFFFFF?text=Cong+Nghe+AI+Moi", // Bài 1
    "https://placehold.co/800x400/964B00/FFFFFF?text=Dien+Toan+Dam+May", // Bài 2
    "https://placehold.co/800x400/1E88E5/FFFFFF?text=Khoa+Hoc+Du+Lieu", // Bài 3
    "https://placehold.co/800x400/FF5733/FFFFFF?text=Bao+Mat+Mang", // Bài 4
    "https://placehold.co/800x400/33FF57/FFFFFF?text=Game+Moi+Ra+Mat", // Bài 5
    "https://placehold.co/800x400/3357FF/FFFFFF?text=Review+Gadget", // Bài 6
];
var dulieuBaiViet = [
    `
        <p>Trí tuệ nhân tạo (AI) đang trải qua một cuộc cách mạng lớn với sự ra đời của các mô hình ngôn ngữ lớn (LLM) và các thuật toán học sâu tiên tiến.</p>
        <p>Nhiều chuyên gia tin rằng, trong vòng 5 năm tới, AI sẽ thay đổi hoàn toàn cách chúng ta làm việc và tương tác. Các ứng dụng như tự động hóa, phân tích dữ liệu và ra quyết định sẽ được cải thiện đáng kể.</p>
        <p>Tuy nhiên, những lo ngại về đạo đức, an ninh mạng và việc làm vẫn là những thách thức lớn mà ngành công nghiệp cần phải giải quyết.</p>
    `, // Bài 1
    `
        <p>Điện toán đám mây (Cloud Computing) tiếp tục là xương sống của hạ tầng công nghệ hiện đại. Xu hướng Multi-cloud và Hybrid-cloud đang ngày càng trở nên phổ biến.</p>
        <p>Các công ty lớn đang chuyển dịch sang các giải pháp không máy chủ (Serverless) để tối ưu hóa chi phí và tăng tốc độ phát triển ứng dụng.</p>
    `, // Bài 2
    `
        <p>Khoa học dữ liệu (Data Science) đang tập trung vào việc xử lý dữ liệu lớn theo thời gian thực (Real-time Big Data). Các công cụ phân tích dữ liệu mới giúp doanh nghiệp đưa ra quyết định nhanh hơn.</p>
        <p>Vai trò của các Kỹ sư Dữ liệu (Data Engineer) ngày càng quan trọng trong việc xây dựng các pipeline dữ liệu hiệu quả.</p>
    `, // Bài 3
    `
        <p>Bảo mật mạng (Cybersecurity) đang đối mặt với những thách thức từ các cuộc tấn công tinh vi hơn. Phòng thủ chủ động (Proactive Defense) và Zero Trust Architecture là những xu hướng chính.</p>
        <p>Đặc biệt, sự bùng nổ của các thiết bị IoT làm tăng bề mặt tấn công, đòi hỏi các giải pháp bảo mật toàn diện hơn.</p>
    `, // Bài 4
    `
        <p>Thị trường game đang chứng kiến sự trỗi dậy của các trò chơi di động và game dựa trên công nghệ Blockchain (GameFi).</p>
        <p>Đồ họa ngày càng chân thực và lối chơi sáng tạo là yếu tố thu hút người dùng trong năm nay.</p>
    `, // Bài 5
    `
        <p>Bài review chuyên sâu về chiếc điện thoại mới nhất của hãng X. Thiết kế đột phá và hiệu năng vượt trội là điểm nhấn.</p>
        <p>Tuy nhiên, thời lượng pin và giá thành vẫn là những điểm trừ cần cân nhắc.</p>
    ` // Bài 6
];
var dulieuTenBaiViet = [
    "AI Đang Thay Đổi Thế Giới Như Thế Nào?", // Bài 1
    "Tương Lai Của Điện Toán Đám Mây", // Bài 2
    "Xu Hướng Mới Trong Khoa Học Dữ Liệu", // Bài 3
    "Các Thách Thức Bảo Mật Mạng Hiện Đại", // Bài 4
    "Điểm Mặt Các Game Nổi Bật Ra Mắt", // Bài 5
    "Đánh Giá Chi Tiết Gadget Mới", // Bài 6
];

// ----------------------------------------------------
// LOGIC ĐĂNG NHẬP (loginUser)
// ----------------------------------------------------
function loginUser() {
    // Lưu ý: Các input này phải nằm trong index.html
    var taiKhapNhapVao = document.getElementById("input-taiKhoan").value.trim();
    var matKhauNhapVao = document.getElementById("input-matKhau").value;
    
    if (taiKhapNhapVao === "" || matKhauNhapVao === "") {
        alert("Vui lòng nhập đầy đủ Tên tài khoản và Mật khẩu.");
        return;
    }

    var layDuLieu = localStorage.getItem("taiKhoan_" + taiKhapNhapVao); 
    
    if (layDuLieu == null) {
        alert("Tài khoản không tồn tại. Vui lòng kiểm tra lại tên tài khoản hoặc đăng ký.");
        return;
    }
    
    var duLieuObject = JSON.parse(layDuLieu);
    var matKhauChinhXac = duLieuObject.matkhau;
    
    if (matKhauNhapVao != matKhauChinhXac) {
        alert("Mật khẩu không chính xác.");
        return;
    }
    
    alert("Đăng nhập thành công!");
    localStorage.setItem("phiendangnhap", taiKhapNhapVao);
    
    // Cập nhật giao diện sau khi đăng nhập (ví dụ: tên người dùng)
    if (document.getElementById("loggedInUser")) {
        document.getElementById("loggedInUser").textContent = taiKhapNhapVao;
    }
}


/**
 * Chuyển hướng sang trang baiviet.html và lưu dữ liệu bài viết
 * @param {number} idbaiviet ID của bài viết (index trong mảng)
 */
function mobaiviet(idbaiviet) {
    if (idbaiviet < 0 || idbaiviet >= dulieuTenBaiViet.length) {
        alert("Lỗi: Bài viết không tồn tại.");
        return;
    }
    
    // Lưu dữ liệu bài viết đã click vào localStorage để baiviet.html hiển thị
    localStorage.setItem("TenBaiViet", dulieuTenBaiViet[idbaiviet]);
    localStorage.setItem("BaiViet", dulieuBaiViet[idbaiviet]);
    localStorage.setItem("HinhBaiViet", dulieuHinh[idbaiviet]);
    
    // Chuyển hướng sang trang baiviet.html
    window.location.href = "baiviet.html";
}

// --- LOGIC TÍNH NĂNG ĐĂNG BÀI MỚI VÀ ẢNH (GIỮ NGUYÊN) ---

const STORAGE_KEY = 'socialMediaPosts';
let selectedImageBase64 = null; // Biến toàn cục cho ảnh

function loadPosts() {
    const postsJSON = localStorage.getItem(STORAGE_KEY);
    return postsJSON ? JSON.parse(postsJSON) : [];
}

function savePosts(posts) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function createPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';

    const date = new Date(post.timestamp);
    const timeString = date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) +
        " ngày " +
        date.toLocaleDateString('vi-VN');
    
    // Thêm thẻ <img> nếu có ảnh
    const imageHtml = post.image ? `<img src="${post.image}" class="post-image" alt="Post Image">` : '';

    postDiv.innerHTML = `
        <div class="post-meta">
            <strong>Tác giả: Bạn</strong> - Đăng lúc: ${timeString}
        </div>
        <p>${post.content.replace(/\n/g, '<br>')}</p>
        ${imageHtml}
    `;
    return postDiv;
}

function renderTimeline() {
    const timeline = document.getElementById('timeline');
    if (!timeline) return;

    timeline.innerHTML = '';
    const posts = loadPosts();

    posts.reverse().forEach(post => {
        const postElement = createPostElement(post);
        timeline.appendChild(postElement);
    });
}

function handlePost() {
    const postContentInput = document.getElementById('postContent');
    const postImageInput = document.getElementById('postImageInput');
    const imagePreview = document.getElementById('imagePreview');

    const content = postContentInput ? postContentInput.value.trim() : "";

    if (content === "" && !selectedImageBase64) {
        alert("Vui lòng nhập nội dung hoặc chọn ảnh trước khi đăng!");
        return;
    }

    const newPost = {
        id: Date.now(),
        content: content,
        timestamp: new Date().toISOString(),
        userId: 1,
        image: selectedImageBase64 // Lưu ảnh (Base64)
    };

    const posts = loadPosts();
    posts.push(newPost);
    savePosts(posts);

    renderTimeline();

    // Reset form
    if (postContentInput) postContentInput.value = '';
    if (postImageInput) postImageInput.value = '';
    if (imagePreview) imagePreview.style.display = 'none';
    selectedImageBase64 = null;
}

function initializePostingFeature() {
    const postButton = document.getElementById('postButton');
    const postImageInput = document.getElementById('postImageInput');
    const imagePreview = document.getElementById('imagePreview');

    if (postButton) {
        postButton.addEventListener('click', handlePost);
    }
    
    if (postImageInput && imagePreview) {
        postImageInput.addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    imagePreview.src = e.target.result;
                    imagePreview.style.display = 'block'; 
                    selectedImageBase64 = e.target.result;
                };
                reader.readAsDataURL(file);
            } else {
                imagePreview.src = '#';
                imagePreview.style.display = 'none'; 
                selectedImageBase64 = null;
            }
        });
    }

    // Chỉ render timeline nếu có phần tử timeline trên trang (trang index.html)
    if (document.getElementById('timeline')) {
         renderTimeline();
    }
}

document.addEventListener('DOMContentLoaded', initializePostingFeature);
