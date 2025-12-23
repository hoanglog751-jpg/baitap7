console.log("Tổng tiền (Declaration): " + tinhLaiKep(1000, 0.07, 2));

function tinhLaiKep(vonGoc, laiSuat = 0.05, soNam = 1) {
    if (vonGoc < 0 || laiSuat < 0 || soNam < 0) {
        return "Dữ liệu không hợp lệ!";
    }
    let tongTien = vonGoc * Math.pow((1 + laiSuat), soNam);
    return tongTien.toFixed(2); 
}