//thoát khỏi vòng lặp để tránh mất thời gian
//let có ngưỡng giới hạn

// Chạy lần lượt 5 test case, đánh số từ 1 đến 5
for (let testNumber = 1; testNumber <= 5; testNumber++) {
  if (testNumber === 2) {
    console.log(`TC${testNumber}: đang tạm tắt, bỏ qua`);
    continue; // nhảy sang lượt kế tiếp của vòng lặp for, bỏ qua các câu lệnh bên dưới.
              // thỏa mới chạy dk bên trong
  }
  if (testNumber === 4) {
    console.log(`TC${testNumber}: trang đăng nhập không mở được, dừng chạy`);
    break; // thoát hẳn vòng lặp
  }
  console.log(`TC${testNumber}: PASS`);
}
console.log('Kết thúc');

// [Running] node "c:\Users\hha2_mantu\Documents\js-ts-for-tester\bai-04-vong-lap\02-break and continue.js"
// TC1: PASS
// TC2: đang tạm tắt, bỏ qua
// TC3: PASS
// TC4: trang đăng nhập không mở được, dừng chạy
// Kết thúc

for (let i=1; i<=10; i++) {
    //chờ đợi phần tử đến khi xuất hiện ổn định
    console.log(`chờ đợi giây thứ: ` +i);
    if (i === 5) {
        console.log(`đã tìm thấy phần tử, dừng chờ đợi`);
        break; //thoát hẳn vòng lặp
    }//if else là đặt điểu kiện đủ, if thôi thì thỏa mới làm, ko thỏa thì thôi.
}