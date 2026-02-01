let n = +(prompt("Hôm nay có bao nhiêu lượt trả sách"));
let count = 0;
let late = 0;

for (let i = 0; i < n; i++) {
    let name = prompt("Nhập tên người trả sách");
    let nameBook = prompt("Nhập tên sách");

    let date;
    do {
        date =+(prompt("Nhập số ngày mượn sách (>=1)"));
        if (date < 1 || isNaN(date)) {
            alert("Số ngày không hợp lệ, nhập lại!");
        }
    } while (date < 1 || isNaN(date));

    if (date <= 14) {
        console.log("Trả đúng hạn");
    } else if (date <= 20) {
        console.log("Trả muộn nhẹ – Phạt nhắc nhở");
        late++;
    } else {
        console.log("Quá nghiêm trọng – Cần ghi biên bản phạt");
        late++;
    }

    count++;
}

console.log("Tổng số lượt trả sách:", count);
console.log("Số lượt trả muộn:", late);
