import React from "react";


const UserInfo = () => {
      const user  = {
        name : "Nguyen Van A ",
        gioitinh : "Nam",
        ngay : "06" ,
        thang : "03" ,
        nam : "2024" ,
    }
// const : tại vì khi dùng let thay vì const thì có thể thay đổi được nội dung bên trong và ruturn sẽ lỗi 
    return (
        <div>
            <ul>
                <li>{user.name}</li>
                <li>{user.gioitinh}</li>
                <li>{user.ngay}</li>
                <li>{user.thang}</li>
                <li>{user.nam}</li>
            </ul>
        </div>
    )
}

export default UserInfo;