/* trang dang nhap */
document.addEventListener("DOMContentLoaded", function(){
    const ten_da_luu = localStorage.getItem("ten_nguoi_dung");
    const chuyen_ten = document.getElementById("ten_avata");

    if(ten_da_luu && chuyen_ten){
        chuyen_ten.textContent = ten_da_luu;
    }
});