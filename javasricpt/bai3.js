// Khởi tạo mảng danh sách sinh viên rỗng
const dsSinhVien = [];

// 1. Hàm nhapSinhVien: Trả về một đối tượng sinh viên
const nhapSinhVien = (ten, tuoi, diaChi, sdt) => ({
    ten,
    tuoi,
    diaChi,
    sdt
});

// 2. Hàm xayDungChuoi: Trả về chuỗi mô tả dùng template literals
const xayDungChuoi = (sv) => 
    `Tên: ${sv.ten}, Tuổi: ${sv.tuoi}, Địa chỉ: ${sv.diaChi}, SĐT: ${sv.sdt}`;

// 3. Hàm inDanhSachSV: In toàn bộ danh sách ra console
const inDanhSachSV = (danhSach) => {
    console.log("--- DANH SÁCH SINH VIÊN ---");
    danhSach.forEach(sv => console.log(xayDungChuoi(sv)));
};

// 4. Hàm xapXepDanhSachSV: Sắp xếp theo tên từ A-Z
const xapXepDanhSachSV = (danhSach) => 
    [...danhSach].sort((a, b) => a.ten.localeCompare(b.ten));

// 5. Hàm timSinhVienTheoSDT: Tìm sinh viên theo số điện thoại
const timSinhVienTheoSDT = (danhSach, sdtCanTim) => {
    const ketQua = danhSach.find(sv => sv.sdt === sdtCanTim);
    return ketQua ? ketQua : "Không tìm thấy sinh viên";
};

// 6. Hàm locSinhVienTheoTuoi: Lọc danh sách theo tuổi
const locSinhVienTheoTuoi = (danhSach, tuoiCanTim) => 
    danhSach.filter(sv => sv.tuoi === tuoiCanTim);

// --- CHẠY THỬ KIỂM TRA ---

// Thêm sinh viên vào mảng
dsSinhVien.push(nhapSinhVien("Nguyen Van B", 20, "Hà Nội", "0912"));
dsSinhVien.push(nhapSinhVien("An Nhien", 19, "Đà Nẵng", "0988"));
dsSinhVien.push(nhapSinhVien("Tran Van C", 20, "TP HCM", "0555"));

// In danh sách gốc
inDanhSachSV(dsSinhVien);

// Sắp xếp và in ra
console.log("\n--- SAU KHI SẮP XẾP A-Z ---");
const dsDaSapXep = xapXepDanhSachSV(dsSinhVien);
inDanhSachSV(dsDaSapXep);

// Tìm kiếm
console.log("\n--- TÌM SĐT 0555 ---");
console.log(timSinhVienTheoSDT(dsSinhVien, "0555"));

// Lọc tuổi
console.log("\n--- SINH VIÊN 20 TUỔI ---");
console.log(locSinhVienTheoTuoi(dsSinhVien, 20));