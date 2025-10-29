import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  postForgotType,
  resetEmailReducers,
} from "../../redux/reducers/forgotemailTypeSlice";
import statusCodes from "../../utils/statusCodes";

const Forgotpassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState();
  const [error, setError] = useState("");
  const { postData: postData4 } = useSelector(
    (state) => state.rootReducer.forgotemailTypeReducer
  );
  const postStatus = postData4.emailTypeDataPostStatus;
  const handlesave = () => {
    dispatch(postForgotType({ email }));
  };
  useEffect(() => {
    if (postStatus === statusCodes.ERROR) {
      setError("Invalid Email");
    } else {
      setError("");
    }

    if (postStatus === statusCodes.SUCCESS) {
      alert("verification sent to your email!");
      dispatch(resetEmailReducers()); // Reset immediately after success
      navigate("/verifypassword", { state: { email } });
    }
  }, [postStatus, navigate, dispatch]);
  return (
    <div className="w-full sm:pt-5 lg:pt-20 h-screen bg-[#1E2D2B]">
      <div className="w-full sm:w-[70%] m-auto lg::w-[50%] text-center p-3 sm:p-10 rounded-md">
        <h1 className="font-semibold text-[27px] sm:text-[39px] text-white">
          Email <span className="text-red-500">Verification</span>
        </h1>
        <div className="mt-10">
          <p className="text-[11px] text-white">
            Enter your registered email to reset your password
          </p>
        </div>
        <div className="w-[95%] sm:w-[80%] lg:w-[50%] mt-10 m-auto text-left">
          <h1 className="font-semibold text-[13px] sm:text-[17px] text-white">
            Enter Your Email
          </h1>
          <input
            className="border-2 border-gray-300 w-full px-2 py-2 mt-3 rounded outline-none"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>
        <button
          className="mt-10 text-white rounded-md text-[13px] sm:text-[17px] bg-red-500 py-1 px-5"
          onClick={handlesave}
        >
          Send Code
        </button>
        {error && (
          <span className="text-red-500 text-sm mt-2 block">*{error}</span>
        )}
      </div>
    </div>
  );
};

export default Forgotpassword;
