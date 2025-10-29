import React, { useState, useEffect } from "react";
import { updatereservation } from "../../redux/reducers/updateUserReducer";

import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
export default function Updateuser() {
  const location = useLocation();
  const upgradingData = location.state.userDetails;

  const [user, setUser] = useState(upgradingData?.username);
  const [email, setEmail] = useState(upgradingData?.email);
  const [password, setPassword] = useState(upgradingData?.password);
  const [position, setPosition] = useState(upgradingData?.role);
  const dispatch = useDispatch();
  const [file, setFile] = useState(upgradingData?.imagePath);
  const [userID, setuserId] = useState(upgradingData?.userListId);
  // const location =useLocation ();
  // const upgradingData =location .state .userDetails ;

  // console .log ("latest data ",upgradingData )
  const submitForm = (e) => {
    e.preventDefault();

    const formData = new FormData();
    const update = confirm(
      "Please confirm that  you want  to update  user  data "
    );
    if (update) {
      formData.append("username", user);
      if (password !== "") {
        formData.append("password", password);
      }

      formData.append("role", position);
      formData.append("email", email);
      formData.append("image", file);
      formData.append("userListId", userID);

      // for (const pair of formData.entries()) {
      //   // For files, 'pair [1]' will be a File object. You can log its properties .
      //   if (pair[1] instanceof File) {
      //     console.log(`${pair[0]}: File (Name: ${pair[1].name}, Size: ${pair[1].size} bytes, Type: ${pair[1].type})`);
      //   } else {
      //     console.log(`${pair[0]}: ${pair[1]}`);
      //   }
      // }
      // console.log("before dispatch ",)
      dispatch(updatereservation({ data: formData, username: user }));
    }
    //alert ("Updated succesfully ")
    setEmail("");
    setUser("");

    setuserId("");
    setPosition("");
    setPassword("");
    setFile("");
  };
  return (
    <div className="w-[80%] 3xl:w-[37%] flex  flex-col text-white h-[670px] bg-[#252525] ">
      <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mt-5 md:mt-16  mb-6 ">
        Update <span className="text-red-500">User </span>
      </p>
      <form
        className="w-[99%] ml-auto mr-auto pl-2 pr-2 lg:w-[55%] sm:w-[60%] md:w-[80%]  "
        onSubmit={submitForm}
      >
        <div className="sm:flex mt-3 sm:mt-4 lg:mt-8 justify-center gap-y-4 ">
          <p className="flex  text-[10px] md:text-[15px]  sm:w-[141px] w-[121px] ">
            User Name <span className="text-[#F5002F]  mr-6 ">* </span>
          </p>

          {/* <input
  className=" border-2 rounded-md border-[#6E6E6E] text-xs  w-[50%] md:w-[70%] sm:w-[69%] h-[30px] px-2  text-[#000000] "
  placeholder=" Eg: abc@gmail.com "
  required
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  />  */}
          <input
            className="border-2 rounded-md border-[#6E6E6E] text-xs  w-full md:w-[70%] sm:w-[69%] h-[30px] px-1 text-[#000000] "
            placeholder="Eg: Abc  "
            required
            onChange={(e) => {
              setUser(e.target.value);
            }}
            value={user}
          />
        </div>
        {/* <div className="flex mt-4 justify-center gap-y-4 "> 
  <p className="flex font-semibold text-[15px] text-center">
  User Name <span className="mr-6  text-[#F5002F] ">* </span>
  </p>
  <input
  className="border-2 rounded-md border-[#6E6E6E] text-xs  w-[50%] md:w-[70%] sm:w-[69%] h-[30px] px-1 text-[#000000] "
  placeholder="Eg: Abc  "
  required
  onChange={(e) => {
  setUser(e.target.value);
  }} 
  /> 
  </div >  */}
        <div className="sm:flex mt-3 sm:mt-4 lg:mt-8 justify-center gap-y-4 ">
          <p className="flex  text-[10px] md:text-[15px]  sm:w-[141px] w-[121px] ">
            Email <span className="text-[#F5002F]  mr-6 ">* </span>
          </p>

          <input
            className=" border-2 rounded-md border-[#6E6E6E] text-xs  w-full md:w-[70%] sm:w-[69%] h-[30px] px-2  text-[#000000] "
            placeholder=" Eg: abc@gmail.com "
            //required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="sm:flex mt-3 sm:mt-4  lg:mt-8 justify-center gap-y-4 ">
          <p className="flex  text-[10px] md:text-[15px]  sm:w-[141px] w-[121px] ">
            Password <span className="text-[#F5002F]  mr-6 ">* </span>
          </p>
          <input
            className="border-2 rounded-md border-[#6E6E6E] text-xs  h-[30px] px-3  w-full md:w-[70%] sm:w-[69%] text-[#000000]  "
            placeholder="Eg: Abc@123 "
            type="password"
            //required
            //value ={password }
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="sm:flex mt-3 sm:mt-4  lg:mt-8 justify-center gap-y-4 ">
          <p className="flex  text-[10px] md:text-[15px]  sm:w-[141px] w-[121px] ">
            Role <span className="text-[#F5002F]  mr-6 ">* </span>
          </p>
          <div className="relative w-full   md:w-[70%] sm:w-[69%] ">
            <select
              className="appearance-none border-2 rounded-md text-black border-[#6E6E6E] text-[11px] sm:text-xs w-full h-[30px] px-3 bg-white "
              onChange={(e) => setPosition(e.target.value)}
              value={position}
            >
              <option value="">Select </option>
              <option>SUPER ADMIN </option>
              <option>ADMIN </option>
              <option>MANAGER </option>
              <option>USER </option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-black ">
              ▼
            </div>
          </div>
        </div>
        <div className="sm:flex mt-3 sm:mt-4 lg:mt-8 justify-center gap-y-4 ">
          <p className="flex  text-[10px] md:text-[15px]  sm:w-[141px] w-[121px] ">
            Image <span className="text-[#F5002F]  mr-6 ">* </span>
          </p>
          <input
            className="border-2 rounded-md border-[#6E6E6E] text-black text-xs  h-[30px] bg-white px-3 py-0.5 w-full md:w-[70%] sm:w-[69%] "
            type="file"
            onChange={(e) => {
              setFile(e.target.files[0]);
            }}
            //value ={file }
          />
        </div>
        {/*{file &&<p >{file }</p >}  */}
        <div className="flex flex-wrap  justify-center gap-6 mt-3 sm:mt-4 md:mt-8 ">
          <button
            className="bg-gradient-to-b from-green-700 to-green-500  p-1 px-4 "
            type="submit"
            //onClick ={console.log (email )}
          >
            Update
          </button>
          <button className="bg-gradient-to-b from-blue-700 to-blue-500 p-1 px-4 ">
            Cancel{" "}
          </button>
        </div>
      </form>
    </div>
  );
}
