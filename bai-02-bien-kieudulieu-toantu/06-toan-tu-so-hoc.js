//toán tử số học
// Đi chợ: 3 kg cam giá 40.000/kg, 1 túi gạo 150.000, được giảm 20.000
const tienCam = 3 * 40000;
const tongTien = tienCam + 150000 - 20000;
console.log(tienCam);
console.log(tongTien);

// 4 người chia đều hoá đơn
console.log(tongTien / 4); //chia lấy phần nguyên
console.log(tongTien % 4); //chia lấy phần dư, 10/5 dư 0

// Tiết kiệm cộng dồn mỗi tháng 2.000.000
let tietKiem = 0;
tietKiem += 2000000; //viết tắt => tietKiem = tietKiem + 2000000, = chính nó +-*/ với số phía sau
tietKiem += 2000000;
console.log(tietKiem); //4000000

//** là lũy thừa 2**3 = 8
console.log(`Dau Ngoac: ` + Number((0.1 + 0.2).toFixed(4))); //0.3
console.log(`Dau Ngoac: ` + Number((0.1 + 0.2)).toFixed(4)); //0.3000, để ý thứ tự dấu ()

//biến đếm, hỗ trợ việc đánh dấu:
let count = 10;
count ++ // count = count + 1 = 11
console.log(count) // = 11
console.log(count++) // = 11, in tại thời điểm chưa xử lí, sẽ chưa có hiệu lực
//giờ count đã = 12
console.log(count) // = 12

//ví dụ: đếm số chẳn trong một mảng số, sử dụng biến đếm
let numbers = [1,2,3,4,5,6,7,8,9,10];
let soChan = 0

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        soChan++
    }
}

console.log(soChan)


// Ba giá trị lấy từ một dòng của bảng đơn hàng: đều là chuỗi
const unitPriceText = '250.000 ₫';
const quantityText = '3';
const totalText = '700.000 ₫₫';
const discount = 50000;

// Làm sạch và đổi ra số
const unitPrice = Number(unitPriceText.replaceAll('.', '').replace('₫', '').trim()); 
//gọi hàm replace "." and "đ" => 250000 chuỗi => chuyển chuỗi thành số
//gọi hàm replaceAll là thay thế tất cả, performance => vòng lặp để tìm liên tục cho hết chuỗi
//gọi replace là thay thế ký tự đầu tiên tìm dc từ trái sang
//có () là một hàm

const quantity = Number(quantityText);
const actualTotal = Number(totalText.replaceAll('.', '').replaceAll('₫', '').trim());

// Tự tính lại rồi so với con số trên trang
const expectedTotal = unitPrice * quantity - discount;
console.log(expectedTotal);
console.log(actualTotal === expectedTotal);



