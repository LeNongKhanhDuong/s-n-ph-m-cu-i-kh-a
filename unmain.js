document.getElementById("tenbaiviet").innerHTML = localStorage.getItem("TenBaiViet");
document.getElementById("noidungbaiviet").innerHTML = localStorage.getItem("BaiViet");
document.getElementById("hinhbaiviet").src = localStorage.getItem("HinhBaiViet");

document.addEventListener('DOMContentLoaded', function() {
    // Lấy dữ liệu từ localStorage
    const tenBaiViet = localStorage.getItem("TenBaiViet");
    const noiDungBaiViet = localStorage.getItem("BaiViet");
    const hinhBaiViet = localStorage.getItem("HinhBaiViet");

    // Hiển thị dữ liệu lên trang
    document.getElementById("tenbaiviet").innerHTML = tenBaiViet || "Không tìm thấy tiêu đề";
    document.getElementById("noidungbaiviet").innerHTML = noiDungBaiViet || "Không tìm thấy nội dung bài viết.";
    
    // Đặt tiêu đề trang
    document.getElementById("pageTitle").textContent = tenBaiViet || "Bài viết";

    const hinhElement = document.getElementById("hinhbaiviet");
    if (hinhBaiViet) {
        hinhElement.src = hinhBaiViet;
        hinhElement.style.display = 'block'; // Hiển thị ảnh
    } else {
        hinhElement.style.display = 'none'; // Ẩn ảnh nếu không có
    }
});