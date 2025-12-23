console.log("Thể tích (gọi trước): " + tinhTheTichHinhHop(5, 3, 2));

function tinhTheTichHinhHop(chieuDai, chieuRong, chieuCao) {
    if (isNaN(chieuDai) || isNaN(chieuRong) || isNaN(chieuCao) || 
        chieuDai <= 0 || chieuRong <= 0 || chieuCao <= 0) {
        return "Thông số sai, vui lòng nhập lại số dương!";
    }
    return chieuDai * chieuRong * chieuCao;
}
const tinhTheTichArrow = (d, r, c) => (d > 0 && r > 0 && c > 0) ? d * r * c : "Nhập lại!";

console.log("Thể tích (Arrow): " + tinhTheTichArrow(10, 2, 5));