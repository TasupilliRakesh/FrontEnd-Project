import React, { useRef, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import {
  postVerificationcodeType,
  resetVerificationcodeReducers,
} from "../../redux/reducers/verificationcodeTypeSlice";
import statusCodes from "../../utils/statusCodes";

const Verificationcode = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;
  const [error, setError] = useState("");
  const inputRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
  ];
  const { postData: postData2 } = useSelector(
    (state) => state.rootReducer.verificationCodeTypeReducer
  );
  const postStatus = postData2.verificationcodeTypeDataPostStatus;
  const handlesave = () => {
    const otp = inputRefs.map((ref) => ref.current.value).join("");

    dispatch(postVerificationcodeType({ otp, email }));
  };

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    e.target.value = value;

    if (value && index < inputRefs.length - 1) {
      inputRefs[index + 1].current.focus();
    }
  };
  useEffect(() => {
    if (postStatus === statusCodes.ERROR) {
      setError("Invalid otp");
    } else {
      setError("");
    }

    if (postStatus === statusCodes.SUCCESS) {
      alert("otp verified successful!");
      dispatch(resetVerificationcodeReducers());
      navigate("/resetpassword", { state: { email } });
    }
  }, [postStatus, navigate, dispatch]);

  return (
    <div className="w-full sm:pt-5 lg:pt-20 h-screen bg-[#1E2D2B]">
      <div className="w-full sm:w-[70%] m-auto lg::w-[50%] text-center p-3 sm:p-10 rounded-md">
        <h1 className="font-semibold text-[27px] sm:text-[39px] text-white">
          Forgot <span className="text-red-500">Password</span>
        </h1>
        <div className="mt-10">
          <p className="text-[11px] text-white">
            Check your registered Email for digit Code
          </p>
        </div>
      </div>

      <div className="w-[95%] sm:w-[80%] lg:w-[50%] mt-10 m-auto text-left">
        <h1 className="font-semibold text-[13px] w-[50%] text-center m-auto sm:text-[17px] text-white">
          Enter Your 6 digit Valid Code
        </h1>

        <div className="flex justify-center mt-5 mb-5 gap-3">
          <input
            type="text"
            maxLength="1"
            ref={inputRefs[0]}
            onChange={(e) => handleChange(e, 0)}
            className="w-10 h-12 text-center border border-gray-300 rounded text-black text-xl focus:outline-none focus:border-blue-500"
          />
          <input
            type="text"
            maxLength="1"
            ref={inputRefs[1]}
            onChange={(e) => handleChange(e, 1)}
            className="w-10 h-12 text-center border border-gray-300 rounded text-black text-xl focus:outline-none focus:border-blue-500"
          />
          <input
            type="text"
            maxLength="1"
            ref={inputRefs[2]}
            onChange={(e) => handleChange(e, 2)}
            className="w-10 h-12 text-center border border-gray-300 rounded text-black text-xl focus:outline-none focus:border-blue-500"
          />
          <input
            type="text"
            maxLength="1"
            ref={inputRefs[3]}
            onChange={(e) => handleChange(e, 3)}
            className="w-10 h-12 text-center border border-gray-300 rounded text-black text-xl focus:outline-none focus:border-blue-500"
          />
          <input
            type="text"
            maxLength="1"
            ref={inputRefs[4]}
            onChange={(e) => handleChange(e, 4)}
            className="w-10 h-12 text-center border border-gray-300 rounded text-black text-xl focus:outline-none focus:border-blue-500"
          />
          <input
            type="text"
            maxLength="1"
            ref={inputRefs[5]}
            onChange={(e) => handleChange(e, 5)}
            className="w-10 h-12 text-center border border-gray-300 rounded text-black text-xl focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="flex justify-center items-center">
          <button
            className="mt-10 text-white rounded-md text-[13px] sm:text-[17px] bg-red-500 py-1 px-5"
            onClick={handlesave}
          >
            Verify Code
          </button>
          {error && (
            <span className="text-red-500 text-sm mt-2 block">*{error}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Verificationcode;
