import { useState, useEffect } from "react";
import { postAadharType } from "../../redux/reducers/aadharTypeSlice";
import { postPanType } from "../../redux/reducers/panTypeSlice";
import { postGSTType } from "../../redux/reducers/gstnumberTypeSlice";
import signin from "../../assets/signin.png";
import { useDispatch, useSelector } from "react-redux";
import {
  postRegistrationType,
  fetchRegistrationType,
  resetRegister,
} from "../../redux/reducers/registrationTypeSlice";
import statusCodes from "../../utils/statusCodes";
import { useNavigate } from "react-router-dom";

const RegistrationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { postData: postData1 } = useSelector(
    (state) => state.rootReducer.aadharTypeReducer
  );
  const { postAadharTypeData, aadharTypeDataPostStatus: aadharStatus } =
    postData1;

  const { postData: postData2 } = useSelector(
    (state) => state.rootReducer.panTypeReducer
  );
  const { postPanTypeData, panTypeDataPostStatus: panStatus } = postData2;

  const { postData: postData3 } = useSelector(
    (state) => state.rootReducer.gstnumberTypeReducer
  );
  const { postGstTypeData, gstTypeDataPostStatus: gstStatus } = postData3;
  const { fetchData: fetechData4, postData: postData4 } = useSelector(
    (state) => state.rootReducer.registrationTypeReducer
  );
  const postStatus = postData4.registrationTypeDataPostStatus;
  useEffect(() => {
    getData5();
  }, [dispatch]);
  const getData5 = () => dispatch(fetchRegistrationType());
  // useEffect(() => {
  //   if (postStatus === statusCodes.SUCCESS) {
  //     console.log("successfully data posting")
  //     navigate("/api/verify");
  //   }
  //   return () => {dispatch(resetRegister())}
  // }, [postStatus, navigate]);
  useEffect(() => {
    if (postStatus === statusCodes.SUCCESS) {
      navigate("/api/verify");
    }
    return () => {
      dispatch(resetRegister());
    };
  }, [postStatus, navigate]);

  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    dob: "",
    hotelName: "",
    branchName: "",
    address: "",
    city: "",
    pincode: "",
    dashboardTheme: "",
    userName: "",
    password: "",
    confirmPassword: "",
    Aadhar: "",
    aadharfile: "",
    pan: "",
    panfile: "",
    gst: "",
    gstfile: "",
    termsAccepted: true,
  });

  // const handleChange = (e) => {
  //   setFormData(prev => ({
  //     ...prev,
  //     [e.target.name]: e.target.value,
  //   }));
  // };
  // const handleChange = (e) => {
  //   const { name, value, files } = e.target;

  //   setFormData((prev) => ({
  //     ...prev,
  //     [name]: files ? files[0] : value,
  //   }));
  // };
  const handleChange = (e) => {
    const { name, value, files, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (aadharStatus !== statusCodes.SUCCESS) {
      alert("Please verify Aadhar before submitting the form.");
      return;
    }
    if (panStatus !== statusCodes.SUCCESS) {
      alert("Please verify Pan before submitting the form.");
      return;
    }
    // if (gstStatus !== statusCodes.SUCCESS) {
    //   alert("Please verify gst number before submitting the form.");
    //   return;
    // }
    // localStorage.setItem("registration data", JSON.stringify(formData));
    const form = new FormData();
    form.append("fullName", formData.fullName);
    form.append("phoneNo", formData.phoneNumber);
    form.append("emailId", formData.email);
    form.append("aadharNo", formData.Aadhar);
    form.append("aadharImage", formData.aadharfile);
    form.append("panCard", formData.pan);
    form.append("panCardImage", formData.panfile);
    form.append("gstNo", formData.gst);
    form.append("gstImage", formData.gstfile);
    form.append("hotelName", formData.hotelName);
    form.append("branchName", formData.branchName);
    form.append("address", formData.address);
    form.append("city", formData.city);
    form.append("pincode", formData.pincode);
    form.append("dashboardTheme", formData.dashboardTheme);
    form.append("username", formData.userName);
    form.append("password", formData.password);
    form.append("confirmPassword", formData.confirmPassword);
    form.append("dob", formData.dob);
    form.append("termsAccepted", formData.termsAccepted);
    // form.append("")
    dispatch(postRegistrationType(form));
    setFormData({
      fullName: "",
      phoneNumber: "",
      email: "",
      dob: "",
      hotelName: "",
      branchName: "",
      address: "",
      city: "",
      pincode: "",
      dashboardTheme: "",
      userName: "",
      password: "",
      confirmPassword: "",
      Aadhar: "",
      aadharfile: "",
      pan: "",
      panfile: "",
      gst: "",
      gstfile: "",
      termsAccepted: false,
    });
  };

  const handleverify1 = () => {
    const form = new FormData();
    form.append("enteredAadhar", formData.Aadhar);
    form.append("aadharImage", formData.aadharfile);

    const finalJSON = {
      formDataitem: form,
    };
    // for (let pair of form.entries()) {
    //   console.log(`${pair[0]}:`, pair[1]);
    // }
    dispatch(postAadharType(form));
  };

  const handleverify2 = () => {
    const form = new FormData();
    form.append("enteredPan", formData.pan);
    form.append("panImage", formData.panfile);
    // console.log("posting the pan data", form);
    // for (let pair of form.entries()) {
    //   console.log(`${pair[0]}:`, pair[1]);
    // }
    dispatch(postPanType(form));
  };

  const handleverify3 = () => {
    const form = new FormData();
    form.append("enteredGst", formData.gst);
    form.append("gstImage", formData.gstfile);
    // console.log("posting the gst data", form);
    const finalJSON1 = {
      formDataitem1: form,
    };
    // for (let pair of form.entries()) {
    //   console.log(`${pair[0]}:`, pair[1]);
    // }
    dispatch(postGSTType(form));
  };

  const handlelogin = () => {
    navigate("/login");
  };

  return (
    <div className="bg-[#252525] mx-auto w-full">
      <div className="flex">
        <div className="hidden bg-[#252525] sm:flex justify-center items-center sm:w-[40%] lg:w-[50%]">
          <img src={signin} alt="" className=" m-auto bg-[#252525]" />
        </div>
        <div className="w-full sm:w-[60%] h-screen overflow-y-auto lg:w-[50%] m-auto">
          <h1 className="text-lg text-white pt-5 sm:pt-2 lg:pt-5 sm:text-xl lg:text-[29px] font-bold text-center mb-6">
            Registration <span className="text-red-500">Page</span>
          </h1>
          <form
            onSubmit={handleSubmit}
            className="w-full px-3 sm:w-[90%] lg:w-[95%] sm:px-3 py-3 space-y-5 sm:space-y-2"
          >
            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                Full Name <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="text"
                placeholder="Eg:- ABCD"
                required
              />
            </div>

            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                Phone No <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="phoneNumber"
                value={formData.phoneNumber}
                //   onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="text"
                onChange={(e) => {
                  const onlyNums = e.target.value.replace(/\D/g, ""); // Remove non-digits
                  setFormData((prev) => ({ ...prev, phoneNumber: onlyNums }));
                }}
                placeholder="Eg:- 123456789"
                maxLength={10}
                required
              />
            </div>

            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                Email ID <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="text"
                placeholder="Eg:- abc@gmail.com"
                required
              />
            </div>

            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                DOB <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="date"
                required
                //   placeholder='Eg:- r@gmail.com'
              />
            </div>
            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                Hotel/Business Name{" "}
                <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="hotelName"
                value={formData.hotelName}
                onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="text"
                required
                //   placeholder='Eg:- Treebo'
              />
            </div>
            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                Branch Name <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="branchName"
                value={formData.branchName}
                onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="text"
                required
                //   placeholder='Eg:- Treebo'
              />
            </div>

            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                Address <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="text"
                required
                //   placeholder='Eg:- Treebo'
              />
            </div>

            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                City <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="text"
                required
                //   placeholder='Eg:- Visakhapatam'
              />
            </div>

            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                Pincode <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="text"
                required
                //   placeholder='Eg:- 533341'
              />
            </div>
            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                Dashboard Theme <span className="text-red-500 ml-1"> *</span>
              </label>
              <div className="relative w-full sm:w-[50%]">
                <input
                  type="text"
                  name="dashboardTheme"
                  value={formData.dashboardTheme}
                  onChange={handleChange}
                  className="w-full h-[30px] px-10 rounded-md text-black border border-gray-300"
                  placeholder="#533341"
                  required
                />
                <input
                  type="color"
                  name="dashboardTheme"
                  value={formData.dashboardTheme}
                  onChange={handleChange}
                  // required
                  className="absolute left-1 top-0.5 w-7 h-7 border-none p-0 cursor-pointer bg-transparent"
                  style={{ appearance: "none" }}
                />
              </div>
            </div>

            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                User Name <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="text"
                placeholder=""
                required
              />
            </div>

            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                Password <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="password"
                placeholder=""
                required
              />
            </div>
            <div className="sm:flex justify-between">
              <label className="font-medium lg:h-[30px] text-[13px] lg:text-[16px] text-white w-full sm:w-[30%] lg:w-[40%] flex items-center">
                Confirm Password <span className="text-red-500 ml-1"> *</span>
              </label>
              <input
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full sm:w-[50%] lg:h-[30px] text-black px-3 rounded-[5px]"
                type="password"
                placeholder=""
                required
              />
            </div>
            <div className="sm:flex justify-between mb-4">
              <label className="font-medium text-white w-full sm:w-[30%] lg:w-[40%] text-[13px] lg:text-[16px] items-center">
                Aadhar No <span className="text-red-500 ml-1"> *</span>
              </label>
              <div className="w-full sm:w-[50%] ">
                <div className="w-full flex items-center gap-2">
                  <input
                    type="text"
                    name="Aadhar"
                    value={formData.Aadhar}
                    onChange={handleChange}
                    className="flex-1 h-[30px] px-2 w-[69%] rounded-md text-black border border-gray-300"
                    //   placeholder="#533341"
                    required
                  />
                </div>
                <div className="w-full flex mt-3 items-center gap-2">
                  <input
                    type="file"
                    name="aadharfile"
                    // value={formData.aadharfile}
                    onChange={handleChange}
                    className="flex-1 h-[30px] w-[10%] px-1 rounded-md text-white border border-gray-300"
                    //   placeholder="#533341"
                    // required
                  />
                  <button
                    // className='text-white border-2 px-3 py-1'
                    className={`px-3 py-1 ${
                      aadharStatus === statusCodes.SUCCESS
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white effect-btn"
                    }`}
                    type="button"
                    onClick={handleverify1}
                  >
                    {aadharStatus === statusCodes.SUCCESS
                      ? "Verified ✔"
                      : "Verify"}
                  </button>
                </div>
              </div>
            </div>
            <div className="sm:flex justify-between mb-4">
              <label className="font-medium text-white w-full sm:w-[30%] lg:w-[40%] text-[13px] lg:text-[16px] items-center">
                Pan No <span className="text-red-500 ml-1"> *</span>
              </label>
              <div className="w-full sm:w-[50%] ">
                <div className="w-full flex items-center gap-2">
                  <input
                    type="text"
                    name="pan"
                    value={formData.pan}
                    onChange={handleChange}
                    className="flex-1 h-[30px] px-2 w-[69%] rounded-md text-black border border-gray-300"
                    //   placeholder="#533341"
                    // required
                  />
                </div>
                <div className="w-full flex mt-3 items-center gap-2">
                  <input
                    type="file"
                    name="panfile"
                    // value={formData.panfile}
                    onChange={handleChange}
                    className="flex-1 h-[30px] w-[10%] px-1 rounded-md text-white border border-gray-300"
                    //   placeholder="#533341"
                    // required
                  />
                  <button
                    // className='text-white border-2 px-3 py-1'
                    className={`px-3 py-1 ${
                      panStatus === statusCodes.SUCCESS
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white effect-btn"
                    }`}
                    type="button"
                    onClick={handleverify2}
                  >
                    {panStatus === statusCodes.SUCCESS
                      ? "Verified ✔"
                      : "Verify"}
                  </button>
                </div>
              </div>
            </div>

            <div className="sm:flex justify-between mb-4">
              <label className="font-medium text-white w-full sm:w-[30%] lg:w-[40%] text-[13px] lg:text-[16px] items-center">
                GST No <span className="text-gray-500">( Optional )</span>
              </label>

              <div className="w-full sm:w-[50%] ">
                <div className="w-full flex items-center gap-2">
                  <input
                    type="text"
                    name="gst"
                    value={formData.gst}
                    onChange={handleChange}
                    className="flex-1 h-[30px] px-2 w-[69%] rounded-md text-black border border-gray-300"
                    //   placeholder="#533341"
                  />
                </div>
                <div className="w-full flex mt-3 items-center gap-2">
                  <input
                    type="file"
                    name="gstfile"
                    // value={formData.gstfile}
                    onChange={handleChange}
                    className="flex-1 h-[30px] w-[10%] px-1 rounded-md text-white border border-gray-300"
                    //   placeholder="#533341"
                  />
                  <button
                    // className='text-white border-2 px-3 py-1'
                    className={`px-3 py-1 ${
                      gstStatus === statusCodes.SUCCESS
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white effect-btn"
                    }`}
                    type="button"
                    onClick={handleverify3}
                  >
                    {gstStatus === statusCodes.SUCCESS
                      ? "Verified ✔"
                      : "Verify"}
                  </button>
                </div>
              </div>
            </div>

            {/* <div className='flex gap-5 pl-3 pt-5'>
    <input type="checkbox"
    //  required
      />
    <p className='text-white text-[9px] sm:text-[11px]'>I agree to the Terms and Conditions</p>
</div> */}
            <div className="flex gap-5 pl-3 pt-5">
              <input
                type="checkbox"
                name="termsAccepted"
                checked={formData.termsAccepted}
                onChange={handleChange}
                required
              />
              <p className="text-white text-[9px] sm:text-[11px]">
                I agree to the Terms and Conditions
              </p>
            </div>
            <div className="flex justify-center">
              <button
                type="submit"
                className="text-white rounded-md px-3 py-2 mt-6 w-[60%] sm:w-[30%] bg-red-500"
              >
                SignUp
              </button>
            </div>

            <div className="pt-3">
              <p className="text-white text-[11px] text-center">
                Already you have an account?
                <button
                  className="text-[13px] font-semibold text-[#FF3B30]"
                  type="button"
                  onClick={handlelogin}
                >
                  Sign in
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPage;
