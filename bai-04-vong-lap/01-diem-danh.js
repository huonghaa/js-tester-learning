//cùng một việc, làm nhiều lần cho mảng dữ liệu, vòng lặp for.
//Điểm danh lớp có 5 bạn: cùng một việc, làm 5 lần
//i++ nghĩa là tăng i lên 1 đơn vị sau mỗi lần lặp
//i+=2 nghĩa là tăng 2 lên 1 đơn vị sau mỗi lần lặp
for (let i = 1; i <= 5; i++) { //tham sô 1: khởi tạo một điểm xuất phát ban đầu = 1 (let i =1)
                               //tham số 2: khai báo một điểm dừng (i<=5)
                               //tham số 3: đơn vị tăng / lùi cho mỗi lần lặp (i++) = (i=i+1)
  console.log(`Điểm danh bạn số ${i}`); //gọi biến i trong vòng lặp for, ${} để gọi biến vào trong chuỗi, hoặc `` + i
}
console.log('\n Điểm danh xong'); //\n là xuống dòng

//for (var i = 1; i <= 5; i++) //to tìm hiểu??

for (let i = 1; i <= 10; i++) {
  //kiểm tra số chẳn
  if (i % 2 ===0) {
    console.log(`Số chẳn: ` + i);
  }
}