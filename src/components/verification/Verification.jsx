import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import {
  fetchVerificationType,
  resetVerificationReducers,
} from "../../redux/reducers/verificationTypeSlice";
import statusCodes from "../../utils/statusCodes";

const Verification = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialToken = queryParams.get("token") || "";

  const [token, setToken] = useState(initialToken);
  const [error, setError] = useState("");
  const { fetchData: fetechData4 } = useSelector(
    (state) => state.rootReducer.verificationTypeReducer
  );
  const postStatus = fetechData4.verificationTypeDataFetchStatus;
  useEffect(() => {
    if (initialToken) {
      // dispatch(fetchVerificationType(initialToken));
    }
  }, [initialToken, dispatch]);
  // const handlesave = () => {
  //     console.log("saved", token);
  //     dispatch(fetchVerificationType(token))
  //     setToken("");
  // }
  const handlesave = () => {
    if (!token) {
      setError("Please enter a valid code.");
      return;
    }
    dispatch(fetchVerificationType(token));
    setToken("");
  };

  // useEffect(() => {
  //   if (postStatus === statusCodes.SUCCESS) {
  //     console.log("successfully data posting")
  //     navigate("/");
  //   }
  // }, [postStatus, navigate]);
  // useEffect(() => {
  //   if (postStatus === statusCodes.ERROR) {
  //     setError("Invalid verification code. Please try again.");
  //   } else {
  //     setError("");
  //   }

  //   if (postStatus === statusCodes.SUCCESS) {
  //     // navigate("/");
  //     alert("Verification successful!");
  // setTimeout(() => {
  //   // navigate("/");
  //   navigate("/payment");
  // }, 100);
  //   }
  //   return () => {dispatch(resetVerificationReducers())}
  // }, [postStatus, navigate]);
  useEffect(() => {
    if (postStatus === statusCodes.ERROR) {
      setError("Invalid verification code. Please try again.");
    } else {
      setError("");
    }

    if (postStatus === statusCodes.SUCCESS) {
      alert("Verification successful!");
      dispatch(resetVerificationReducers()); // Reset immediately after success
      navigate("/payment");
    }
  }, [postStatus, navigate, dispatch]);

  return (
    <div className="w-full h-screen bg-[#1E2D2B] flex items-center justify-center">
      <div className="w-full sm:w-[70%] lg::w-[50%] text-center p-3 sm:p-10 rounded-md">
        <h1 className="font-semibold text-[27px] sm:text-[39px] text-white">
          Code <span className="text-red-500">Verification</span>
        </h1>

        <div className="mt-10">
          <p className="text-[11px] text-white">
            We’ve sent a verification code to your email:{" "}
            <strong>@gmail.com</strong>.
          </p>

          <div className="w-[95%] sm:w-[80%] lg:w-[50%] mt-10 m-auto text-left">
            <h1 className="font-semibold text-[17px] sm:text-[20px] text-white">
              Code
            </h1>
            <input
              className="border-2 border-gray-300 w-full px-2 py-2 mt-3 rounded"
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Enter the valid code"
            />
          </div>

          <button
            className="mt-5 text-white rounded-md text-[13px] sm:text-[19px] bg-red-500 py-2 px-5"
            onClick={handlesave}
          >
            Verify
          </button>
          {error && (
            <span className="text-red-500 text-sm mt-2 block">*{error}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Verification;
