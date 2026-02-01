// khai báo  các biến cần thiết
let password="";
let count=0;
let isloginSuccessfull=false;
do {

password=prompt("vui lòng nhập mật khẩu");
    if (password!=="admin123") {
        count++;//nếu sai thì tăng 1 lần
        if (count===3) {
            console.log("tài khoản bị khóa");
        
        }
        
    }else{
        alert("đăng nhập thành công");
        isloginSuccessfull=true;

       
        break;

    }
} while (password!=="admin123"&&count<3);

if (isloginSuccessfull) {
    let choice;
    let quantity;
    let totalPrice=0;//tổng giá tiền các cuốn
// xử lí các case

do {
    choice=+prompt("vui lòng nhập lựa chọn");
    switch (choice) {
    case 1:
        quantity=+prompt("vui lòng nhập số lượng sách");
        // tiến hành nhập thông tin cuẩ từng cuốn sách
        for (let i=1;i<quantity;i++){
           let price= +prompt( `nhập giá tiền của cuốn sách thứ ${i} `);

        //    kiểm tra điều kiện
        if(price<=0|| isNaN(price)){
            console.log("giá tiền không hợp lệ");
            continue;//bỏ qua bước cộng tiền 
            
        }
        //    cộng dồn giá tiền;
        totalPrice+=price;

        }
        console.log("tổng số tiền:",totalPrice);
        
        
        break;
    case 2:
         console.log("liuawj chọn 2");

         for(let i=1;i<=3;i++){
            for(let j=1;j<=5;j++){

                if(i===2&&j===3){
                    console.log("đang sửa chữa");
                    continue;
                    
                }
                console.log(`khu vực${i}-kệ sách số ${j}`);
                
            }
         }
        break;
    case 3:
         console.log("Kết thúc chương trình");
        break;

    default:
         console.log("nhập sai lựa chọn");
        break;
}
} while (choice!=3);

    
}