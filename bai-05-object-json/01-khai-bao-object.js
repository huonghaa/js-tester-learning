//Object {}, lưu trữ một đối tượng có nhiều thuộc tính.
//Muốn truy xuất thuộc tính, 
// Thẻ nhân viên: nhiều thông tin của MỘT người gom vào một Object
const nhanVien = {
  ten: 'An',
  tuoi: 25,
  soDienThoai: '0901234567',
  daKyHopDong: true,
};

console.log(nhanVien);
console.log(nhanVien.ten);
console.log(`${nhanVien.ten} ${nhanVien.tuoi} tuổi, SĐT ${nhanVien.soDienThoai}`);
//Muốn truy xuất thuộc tính của đối tượng:              đối tượng . thuộc tính 
//Muốn truy xuất giá trị/ phần tử của mảng:             đối tượng [vị trí (index)]

//trong mảng, chỉ cho phép cùng kiểu dữ liệu
//trong object, cho phép lưu được nhiều thuộc tính, khác kiểu dữ liệu
//ko ký tự đặc biệt, ko khoảng trắng, ko dấu, ko trùng tên.