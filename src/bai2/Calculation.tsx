import React from "react";
import "./Calculation.css"
import { cong, tru, nhan, chia } from "./math";

const Calculation = () =>{
    return (
       <div>
            <h3>danh sach ket qua </h3>
            <ul>
                <li> 10 + 10 = {cong(10,10)}</li>
                <li> 10 - 10 = {tru(10,10)}</li>
                <li> 10 x 10 = {nhan(10,10)}</li>
                <li> 10 / 10 = {chia(10,10)}</li>
            </ul>
       </div> 
    )
}

export default Calculation;
