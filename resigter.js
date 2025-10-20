function isPasswordValid(password) {
    if (password.length < 8) {
        return false;
    }
    // Chứa ít nhất 1 chữ hoa
    if (!/[A-Z]/.test(password)) {
        return false;
    }
    // Chứa ít nhất 1 chữ thường
    if (!/[a-z]/.test(password)) {
        return false;
    }
    // Chứa ít nhất 1 ký tự đặc biệt (non-alphanumeric, ví dụ: !, @, #, $, %)
    if (!/[^A-Za-z0-9]/.test(password)) {
        return false;
    }
    return true;
}

// ----------------------------------------------------
// LOGIC ĐĂNG KÝ (registerUser)
// ----------------------------------------------------
function registerUser() {
    var taiKhapNhapVao = document.getElementById("input-taiKhoan").value.trim();
    var matKhauNhapVao = document.getElementById("input-matKhau").value;
    var matKhauNhapLai = document.getElementById("input-nhapLai").value;

    if (taiKhapNhapVao === "") {
        alert("Vui lòng nhập Tên tài khoản.");
        return;
    }

    if (matKhauNhapVao != matKhauNhapLai) {
        alert("Mật khẩu không trùng khớp. Vui lòng nhập lại!");
        return;
    }
    
    // Kiểm tra điều kiện bảo mật mật khẩu
    if (!isPasswordValid(matKhauNhapVao)) {
        alert("Mật khẩu không đáp ứng yêu cầu bảo mật:\n- Tối thiểu 8 ký tự.\n- Chứa ít nhất 1 chữ hoa.\n- Chứa ít nhất 1 chữ thường.\n- Chứa ít nhất 1 ký tự đặc biệt.");
        return;
    }

    // Kiểm tra tài khoản đã tồn tại chưa
    if (localStorage.getItem("taiKhoan_" + taiKhapNhapVao)) {
        alert("Tên tài khoản đã tồn tại. Vui lòng chọn tên khác!");
        return;
    }

    var duLieuObject = {
        tenTaiKhoan: taiKhapNhapVao,
        matkhau: matKhauNhapVao
    };
    var duLieuJSON = JSON.stringify(duLieuObject);
    localStorage.setItem("taiKhoan_" + taiKhapNhapVao, duLieuJSON);
    alert("Đăng ký thành công! Bạn có thể đăng nhập ngay bây giờ.");
    
    // Chuyển hướng về trang chủ để đăng nhập
    window.location.href = "index.html#contact"; 
}
