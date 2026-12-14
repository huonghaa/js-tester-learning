//toán tử gán => = gán giá trị biến
//toán tử so sánh => === so sánh cùng kiểu dữ liệu, == so sánh ký tự latin


const tuoi = 25;
const giaCam = 40000;
const giaTao = 65000;

console.log(tuoi >= 18);        // đủ 18 tuổi chưa?
console.log(giaCam < giaTao);   // cam rẻ hơn táo?
console.log(giaCam > giaTao);   // cam đắt hơn táo?
console.log(giaCam === giaTao); // hai món bằng giá?
console.log(giaCam !== giaTao); // hai món khác giá?

// Phiếu giao hàng ghi chữ '5', còn bạn đếm được số 5
const soQuaTrenPhieu = '5';
const soQuaDemDuoc = 5;
console.log(soQuaTrenPhieu == soQuaDemDuoc); // so sánh ép kiểu
console.log(soQuaTrenPhieu === soQuaDemDuoc); // so sánh chặt chẽ cả giá trị lẫn kiểu dữ liệu


