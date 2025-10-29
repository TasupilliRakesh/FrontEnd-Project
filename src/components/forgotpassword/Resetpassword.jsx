import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import {
  postResetpasswordType,
  resetPasswordReducers,
} from "../../redux/reducers/resetpasswordTypeSlice";
import statusCodes from "../../utils/statusCodes";

const Resetpassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [newPassword, setnewPassword] = useState();
  const [password1, setPassword1] = useState();
  const [error1, setError1] = useState("");
  const location = useLocation();
  const email = location.state?.email;
  const { postData: postData1 } = useSelector(
    (state) => state.rootReducer.resetpasswordTypeReducer
  );
  const postStatus = postData1.passwordTypeDataPostStatus;
  const handlesave = () => {
    if (newPassword == password1) {
      dispatch(postResetpasswordType({ email, newPassword }));
    } else {
      alert("password and confirm password are not same");
    }
  };
  useEffect(() => {
    if (postStatus === statusCodes.ERROR) {
      setError1("Invalid Password");
    } else {
      setError1("");
    }

    if (postStatus === statusCodes.SUCCESS) {
      alert("Password updated successfully!");
      dispatch(resetPasswordReducers());
      navigate("/login");
    }
  }, [postStatus, navigate, dispatch]);
  return (
    <div className="w-full sm:pt-5 lg:pt-20 h-screen bg-[#1E2D2B]">
      <div className="w-full sm:w-[70%] m-auto lg::w-[50%] text-center p-3 sm:p-10 rounded-md">
        <h1 className="font-semibold text-[27px] sm:text-[39px] text-white">
          Reset <span className="text-red-500">Password</span>
        </h1>
        <div className="mt-8">
          <p className="text-[11px] text-white">Must be atleast 8 characters</p>
        </div>
        <div className="w-[95%] space-y-5 sm:w-[80%] lg:w-[50%] mt-10 m-auto text-left">
          <div>
            <h1 className="font-semibold text-[13px] sm:text-[17px] text-white">
              Create Password
            </h1>
            <input
              className="border-2 border-gray-300 w-full px-2 py-2 mt-3 rounded outline-none"
              type="password"
              value={newPassword}
              onChange={(e) => setnewPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          <div>
            <h1 className="font-semibold text-[13px] sm:text-[17px] text-white">
              Confirm Password
            </h1>
            <input
              className="border-2 border-gray-300 w-full px-2 py-2 mt-3 rounded outline-none"
              type="password"
              value={password1}
              onChange={(e) => setPassword1(e.target.value)}
              placeholder="Enter your confirm password"
            />
          </div>
        </div>
        <button
          className="mt-10 text-white rounded-md text-[13px] sm:text-[17px] bg-red-500 py-1 px-5"
          onClick={handlesave}
        >
          Update Password
        </button>
        {error1 && (
          <span className="text-red-500 text-sm mt-2 block">*{error1}</span>
        )}
      </div>
    </div>
  );
};

export default Resetpassword;
