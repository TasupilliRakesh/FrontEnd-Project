import { MdEdit } from "react-icons/md";
import PP from "../../assets/profilepicture.png";

import { MdDeleteOutline } from "react-icons/md";
import Nopicture from "../../assets/zondicons_user.png";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllUser } from "../../redux/reducers/getUserReducer";
//import GetAllUser  from  "../../redux/reducers/getUserReducer"
import { deleteUserAdd } from "../../redux/reducers/deleteuserReducer";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPermissions } from "../../utils/permissions";
export default function Userlist() {
  const userli = [
    {
      name: "one ",
      role: "Programmer ",
      signin: "2025-04-09 17:14:16 ",
      signout: "2025-04-09 17:14:16 ",
      active: "Active ",
      pp: PP,
    },
    {
      name: "one ",
      role: "Programmer ",
      signin: "2025-04-09 17:14:16 ",
      signup: "2025-04-09 17:14:16 ",
      active: "In Active ",
      pp: Nopicture,
    },
  ];
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { usersPagePermissions } = getPermissions();
  useEffect(() => {
    dispatch(fetchAllUser());
  }, []);
  const { getAllUserDetails, getAllCouponsVouchersStatus } = useSelector(
    (states) => states.rootReducer.getUserReducer
  );
  const onDelete = (userda) => {
    const result = confirm(
      `Do you want to delete ${userda.username} from room types?`
    );
    if (result) {
      dispatch(deleteUserAdd(userda.username));
    }
  };
  const [edit, setEdit] = useState([]);
  const onEdit = (userDetails) => {
    navigate("/updateuser", { state: { userDetails } });
  };

  return (
    <div className="w-[80%] 3xl:w-[37%] bg-[#252525] h-fit rounded-md px-3">
      <p className="text-white  text-xl  font-bold text-center">
        User
        <span className="text-[#F6002F]"> List </span>
      </p>
      <div className="grid overflow-x-auto  p-2 ">
        <table className="table text-sm text-left text-gray-500 dark:text-gray-400 overflow-y-auto ">
          {/* <div style ={{paddingTop :"",paddingBottom :"",paddingLeft :"",paddingRight :""}}className  =" " >  */}
          <thead className="text-[#FFFFFF] uppercase m-4 bg-gray-50 ">
            <tr className="bg-[#1E2D2B] w-[20px] rounded-lg ">
              <th className="pl-3 sm:px-6 py-3  font-semibold rounded-l-full  text-[12px] md:text-sm ">
                <input className=" " type="checkbox" />
              </th>
              <th className="pl-2 sm:px-6 py-3 font-semibold  text-[12px] md:text-sm ">
                SL{" "}
              </th>
              <th className="px-2 sm:px-6 py-3 font-semibold  text-[12px] md:text-sm ">
                Images{" "}
              </th>
              <th className="px-2 sm:px-6 py-3 font-semibold text-sm  text-[12px] md:text-sm ">
                Username
              </th>
              <th className="sm:px-6 py-3 font-semibold text-sm  text-[12px] md:text-sm ">
                Role{" "}
              </th>
              <th className="px-3 sm:px-6 py-3 font-semibold text-sm  text-[12px] md:text-sm ">
                Last Login{" "}
              </th>
              <th className="px-3 sm:px-6 py-3 font-semibold text-sm  text-[12px] md:text-sm ">
                Last Logout{" "}
              </th>
              <th className="px-3 sm:px-6 py-3 font-semibold text-sm  text-[12px] md:text-sm ">
                Status{" "}
              </th>

              {(usersPagePermissions.editPermission ||
                usersPagePermissions.deletePermission) && (
                <th className="px-6 py-3 font-semibold text-sm  rounded-r-full ">
                  Action{" "}
                </th>
              )}
            </tr>
          </thead>

          <tbody>
            {Array.isArray(getAllUserDetails) &&
              getAllUserDetails.length > 0 &&
              getAllUserDetails.map((userda, i) => {
                const { lastLogin } = userda;
                const lastLoginFormattedUp =
                  lastLogin &&
                  `${lastLogin[0]} - ${lastLogin[1]} - ${lastLogin[2]} `;
                const lastLoginFormattedDown =
                  lastLogin &&
                  `${lastLogin[3]}:${lastLogin[4]}:${lastLogin[5]}`;
                return (
                  <tr className="text-black bg-white">
                    <td className="px-4 sm:px-6 py-3">
                      <input className="" type="checkbox" />{" "}
                    </td>
                    <td className="px-2 sm:px-6 py-3  ">{i + 1}</td>
                    <td className="px-4 sm:px-6 py-3  ">
                      <img
                        className="w-[40px] sm:w-[60px]  border px-2 "
                        src={userda.imagePath}
                      />{" "}
                    </td>
                    <td className="px-2 sm:px-6 py-3">{userda.username} </td>
                    <td className="sm:px-6 py-3">{userda.role} </td>
                    <td className="px-6 py-3 text-xs ">
                      {lastLoginFormattedUp}
                      <br /> {lastLoginFormattedDown}{" "}
                    </td>
                    <td className="px-6 py-3 text-xs  ">
                      {userda.lastLogout}{" "}
                    </td>
                    <td className="px-6 py-3 text-xs ">{userda.status} </td>
                    <td className="px-6 py-3 flex  justify-center align-center items-center ">
                      {usersPagePermissions.editPermission && (
                        <MdEdit onClick={() => onEdit(userda)} />
                      )}
                      {usersPagePermissions.deletePermission && (
                        <MdDeleteOutline
                          className="text-[#F6002F] "
                          size={16}
                          onClick={() => onDelete(userda)}
                        />
                      )}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
        {/* </div >  */}
      </div>
    </div>

    // <div className  ="rounded-2xl overflow-hidden bg-gray-800 text-white " >
    // <thead className ="rounded-2xl bg-gray-800 text-white border-4 border-red-600 ">
    // <tr className ="bg-gray-800 text-white ">
    // <th className ="py-2 px-4 text-left  rounded-tl-2xl ">
    // <input type ="checkbox" />
    // </th >
    // <th className ="py-2 px-4 text-left">SL</th>
    // <th className ="py-2 px-4 text-left">Image</th>
    // <th className ="py-2 px-4 text-left">Username</th>
    // <th className ="py-2 px-4 text-left">Role</th>
    // <th className ="py-2 px-4 text-left">Last Login</th>
    // <th className ="py-2 px-4 text-left">Last Logout</th>
    // <th className ="py-2 px-4 text-left">Status</th>
    // <th className ="py-2 px-4 text-left ">Action</th>
    // </tr >
    // </thead >
    // </div >
  );
}
