// const: giá trị không gán lại
const URL = 'https://anhtester.com/';
//URL = 'https://book.anhtester.com/';

console.log(URL); //TypeError: Assignment to constant variable. //Xảy ra lỗi dòng này, dòng dưới sẽ ko ra kết quả.

// let: giá trị sẽ thay đổi trong lúc chạy
let EMAIL = 'huongha@gmail.com';
EMAIL = 'test@mail.com';

console.log(EMAIL);


const baseUrl = 'https://crm.anhtester.com';
console.log('Trước khi gán lại:', baseUrl);

baseUrl = 'https://google.com';
console.log('Dòng này không bao giờ chạy tới');