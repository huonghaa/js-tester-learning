//mọi thông tin hiển thị từ màn hình đều là chuỗi
//Total = 1000 (chuỗi số)
//1000 + 20 = 100020 (ghép chuỗi số)
//1000 + 20 = 1020 (số) sau khi đã xử lí chuỗi lấy tuwg Automation Playwright

//" Login " => xử lí thành "Login"
//so sánh được với giá trị Expected chuẩn bị sẳn "Login" === "Login"

//các hàm xử lí chuỗi hay dùng


//làm sạch chuỗi
// Chuỗi thật lấy từ thẻ <h1> của trang đăng nhập Admin CRM (\n là ký tự xuống dòng)
const rawHeading = '\n Login '; //"/n" là enter

console.log(rawHeading.length); //hàm lấy length //8
console.log(rawHeading === 'Login'); //so sánh bằng, == là gán

const heading = rawHeading.trim(); //hàm loại bỏ khoảng trắng

console.log(heading);
console.log(heading.length); //5
console.log(heading === 'Login'); //true




console.log("==============================================")
/////
const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';

console.log(pageTitle.length);
console.log(pageTitle.toLowerCase());
console.log(pageTitle.toUpperCase());
console.log(pageTitle.includes('Login'));
console.log(pageTitle.includes('login'));
console.log(pageTitle.toLowerCase().includes('login'));
console.log(pageTitle.startsWith('Perfex CRM'));
console.log(pageTitle.endsWith('Login'));
console.log(pageTitle.replace('Login', 'Dashboard'));
console.log(pageTitle.split(' - '));
console.log(pageTitle.split(' - ')[1]);
console.log(pageTitle);

//phân biệt ghép chuỗi và cộng số
//ghép chuỗi dùng dấu cộng (+) hoặc template string (``)
let firstName = 'Huong'
let lastName = 'Ha'
let fullName = firstName + '' + lastName
let fullName2 = `${firstName} ${lastName}` //${text}: để "chèn biến" vô một chuỗi

console.log(`Họ và tên: ` + firstName)//chuỗi + với biến
console.log(`Họ và tên: ${firstName} ${lastName}`)


//vị trí đầu tiên của một mảng (một chuỗi giá trị) là 0
//tách chuỗi dùng split() và lấy phần tử trong mảng kết quả

console.log(`=======split`);
let str1 = `Showing 1 to 25 of 4,000 entries`; //từ automation lấy dc
let total = str1.split(' ')[5]; // khoảng trắng sẽ dc tách ra khỏi chuỗi str1, thành mảng và phần tử thứ 5 là (4,000)
console.log(total);

console.log(`=======split and sum`);
//chuyển chuỗi thành number để xử lí tính toán tiếp.
let totalNumber = parseInt(total.replace(',','')); //chuyển chuỗi `4000` thành số, nên sử dụng Number().
console.log(totalNumber);
console.log(totalNumber === 4000);
console.log(totalNumber + 16 === 4016);

//phân biệt parseInt() và number()
//parseInt đọc trái sang phải, lấy phần số nguyên đầu tiên và dừng lại khi gặp kí tự ko hợp lệ