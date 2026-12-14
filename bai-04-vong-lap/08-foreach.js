const browsers = ['chromium', 'firefox', 'webkit'];

browsers.forEach((browser, index) => { //ko cần khai báo thêm biến
  console.log(`${index + 1}. Chạy test trên ${browser}`); //index để nắm bắt vị trí
});