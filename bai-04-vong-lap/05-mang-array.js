// Mảng - nhiều giá trị trong một biến.
// Mảng - một kiểu dữ liệu.
// Mảng - truy xuất từ mảng dữ liệu. 
// Giỏ đi chợ: nhiều món nằm trong một biến.
let basket = ['rau cải', 'cà chua', 'trứng']; //mảng [], gồm 3 phần tử, phần tử này ở dạng chuỗi.
                                                //tạo mảng thay vì khai báo 3 biến.

console.log(basket.length);              // số món trong giỏ                //bao nhiêu phần tử
console.log(basket[0]);                  // món đầu tiên: chỉ số 0
console.log(basket[basket.length - 1]);  // món cuối cùng                   //lấy độ dài mảng đó - đi 1     //phần tử cuối cùng
console.log(basket[3]);                  // chỉ số không tồn tại

basket.push('hành lá');                  // thêm vào cuối giỏ
console.log(basket);

const removed = basket.pop();            // lấy món cuối ra khỏi giỏ
console.log(removed);
console.log(basket);

//vị trí: 0 1 2
//độ dài: 3

//basket.splice(1, 1); //vị trí phần tử, số lượng phần tử muốn xóa 
                     //xóa phần tử thứ 2 (chỉ số 1) trong giỏ - cà chua


                    // const number = 5;
                    // number = 10 // lỗi vì khi sử dụng const ko gán lại giá trị mới.

//include()

basket[1] = "thịt" //thay thế giá trị trong mảng. //sao ko thay dc??

//so sánh hai mảng có đúng vị trí và giá trị ko.