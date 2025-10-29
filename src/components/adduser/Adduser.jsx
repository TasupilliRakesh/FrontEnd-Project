import React, { useState, useEffect } from "react";
import { postUserAdd } from "../../redux/reducers/addUserReducer";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getAuthData } from "../../utils/userData";
export default function Adduser() {
  const [user, setUser] = useState();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [position, setPosition] = useState();
  const dispatch = useDispatch();
  const [file, setFile] = useState();
  const navigate = useNavigate();
  const clearData = () => {
    setUser("");
    setEmail("");
    setPassword("");
    setPosition("");
    setFile("");
  };
  const submitForm = (e) => {
    e.preventDefault();
    // const userDetailsJSON   = {
    //   user   :user   ,
    //   email :email ,

    //   password :password ,
    //   position :position ,
    //   file  :file  ,
    // }
    // dispatch (postUserAdd   (userDetailsJSON   ))
    //const ContactInformation = {user   ,email ,password ,position };
    //console.log ("Contact ", ContactInformation )
    const { hotelId } = getAuthData();
    const formData = new FormData();
    formData.append("username", user);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("role", position);
    formData.append("image", file);
    formData.append("hotelId", hotelId);
    if (!window.confirm("Are you sure you want to save this record?")) return;
    dispatch(postUserAdd(formData));
    clearData("");
  };
  return (
    <div className="w-[80%] 3xl:w-[37%] flex  flex-col text-white h-[670px] bg-[#252525]">
      <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mt-5 md:mt-16  mb-6">
        Add <span className="text-red-500">User </span>
      </p>
      <form
        className="w-[99%] ml-auto mr-auto pl-2 pr-2 lg:w-[55%] sm:w-[60%] md:w-[80%] "
        onSubmit={submitForm}
      >
        <div className="sm:flex   mt-4 justify-between gap-y-4 ">
          <p className="flex  text-[10px] md:text-[15px] text-center">
            User Name <span className="sm:mr-6  text-[#F5002F] ">* </span>
          </p>
          <input
            className="border-2 rounded-md border-[#6E6E6E] text-xs  w-full md:w-[70%] sm:w-[69%] h-[30px] px-1   text-[#000000]   "
            placeholder="Eg: Abc  "
            required
            onChange={(e) => {
              setUser(e.target.value);
            }}
          />
        </div>
        <div className="sm:flex mt-3 sm:mt-4   lg:mt-8 justify-center gap-y-4 ">
          <p className="flex    text-[10px] md:text-[15px]  sm:w-[141px] w-[121px] ">
            Email <span className="text-[#F5002F]  mr-6   ">* </span>
          </p>

          <input
            className=" border-2 rounded-md border-[#6E6E6E] text-xs  w-full md:w-[70%] sm:w-[69%] h-[30px] px-2  text-[#000000] "
            placeholder=" Eg: abc@gmail.com "
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="sm:flex mt-3 sm:mt-4    lg:mt-8 justify-center gap-y-4 ">
          <p className="flex    text-[10px] md:text-[15px]  sm:w-[141px] w-[121px] ">
            Password <span className="text-[#F5002F]  mr-6   ">* </span>
          </p>
          <input
            className="border-2 rounded-md border-[#6E6E6E] text-xs  h-[30px] px-3  w-full md:w-[70%] sm:w-[69%] text-[#000000]   "
            placeholder="Eg: Abc@123 "
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="sm:flex mt-3 sm:mt-4    lg:mt-8 justify-center gap-y-4 ">
          <p className="flex    text-[10px] md:text-[15px]  sm:w-[141px] w-[121px] ">
            Role <span className="text-[#F5002F]  mr-6   ">* </span>
          </p>
          <div className="relative w-full md:w-[70%] sm:w-[69%] ">
            <select
              className="appearance-none border-2 rounded-md text-black border-[#6E6E6E] text-[11px] sm:text-xs w-full h-[30px] px-3 bg-white  "
              onChange={(e) => setPosition(e.target.value)}
            >
              <option value="">--Select a Role--</option>
              <option value="ROLE_ADMIN">Admin</option>
              <option value="FRONTDESK">Frontdesk</option>
              <option value="SUPER_ADMIN">Super Admin</option>
              <option value="Manager">Manager</option>
              <option value="User">User</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-black">
              ▼
            </div>
          </div>
        </div>
        <div className="sm:flex mt-3 sm:mt-4   lg:mt-8 justify-center gap-y-4 ">
          <p className="flex    text-[10px] md:text-[15px]  sm:w-[141px] w-[121px] ">
            Image <span className="text-[#F5002F]  mr-6   ">* </span>
          </p>
          <input
            className="border-2 rounded-md border-[#6E6E6E] text-black text-xs  h-[30px] bg-white px-3 py-0.5 w-full md:w-[70%] sm:w-[69%] "
            type="file"
            onChange={(e) => {
              setFile(e.target.files[0]);
            }}
          />
        </div>
        <div className="flex flex-wrap  justify-center gap-6 mt-3 sm:mt-4 md:mt-8   ">
          <button
            className="bg-[#F28096] effect-btn p-1 px-4 rounded-md"
            type="submit"
            //onClick ={console.log (email )}
          >
            Save{" "}
          </button>
          <button
            type="submit"
            className="bg-[#FF0000] effect-btn p-1 px-4 rounded-md"
            onClick={() => {
              navigate("/dashboardCalender");
            }}
          >
            Close
          </button>
        </div>
      </form>
    </div>
  );
}
