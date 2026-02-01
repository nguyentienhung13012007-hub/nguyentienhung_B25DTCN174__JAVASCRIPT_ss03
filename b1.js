let n=+prompt("Hôm nay có bao nhiêu lượt mượn sách: ");
let count=0;
for (let i = 0; i < n; i++) {
    let name=prompt("nhập tên người mượn sách");
    let nameBook=prompt("nhập tên  sách");
    let date=+prompt("nhập số ngày mượn sách");

  if(date>14){
    console.error("Thời gian mượn vượt quy định (tối đa 14 ngày");
    
  }else{
    console.log("mượn thành công");
    count++;
  }
}

console.log("tổng số lượt mượn: ",count);
