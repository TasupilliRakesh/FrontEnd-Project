import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Eye, EyeOff } from "lucide-react";
import signin from "../../assets/signin.png";
import {
  postLoginData,
  resetSignInReducers,
} from "../../redux/reducers/signinreducer";

const Signin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({ username: "", password: "" });
  const { isSuccess, error } = useSelector(
    (state) => state.rootReducer.postLoginData
  );

  useEffect(() => {
    if (isSuccess) {
      navigate("/dashboardCalender");
      window.location.reload();
    }
  }, [isSuccess, navigate]);

  useEffect(() => {
    if (error) {
      alert(error);
    }
    return () => {
      dispatch(resetSignInReducers());
    };
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
  const handleclick = () => {
    navigate("/dashboardCalender");
  };
  // const handleclick1 = () => {
  //   navigate("/adduser")
  // }

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = (e) => {
    // e.preventDefault();
    // console.log('Form submitted:', form);
    // dispatch(postLoginData(form))
    e.preventDefault();
    const { username, password } = form;
    dispatch(postLoginData({ username, password }));
  };

  const handleregister = () => {
    navigate("/");
  };
  const handleforgot = () => {
    navigate("/forgotpassword");
  };
  const handlepay = () => {
    navigate("/payment", { state: "loginPage" });
  };
  return (
    <>
      <section className="m-auto flex w-full h-[100vh]">
        <div className="hidden lg:h-full bg-[#1E2D2B] sm:flex justify-center items-center sm:w-[50%] lg:w-[50%]">
          <img
            src={signin}
            alt=""
            className="lg:h-[470px] lg:w-[470px] m-auto bg-[#1E2D2B]"
          />
        </div>
        <div className="flex justify-center items-center w-[99%] sm:w-[50%] lg:w-[50%]">
          <form
            onSubmit={handleSubmit}
            className="bg-white w-[95%] sm:w-[90%] lg:w-[60%] lg:h-[67%] m-auto"
          >
            <h2 className="text-[31px] font-semibold text-center mt-3">
              Sign <span className="text-red-500">In</span>
            </h2>
            <p className="text-center text-gray-500 mb-6 mt-3">
              sign in using your email Address
            </p>
            <div className="mb-4 mt-3">
              <label className="w-fit flex items-start" htmlFor="name">
                Name
              </label>
              <input
                id="username"
                name="username"
                type="text"
                value={form.username}
                onChange={handleChange}
                placeholder="Name"
                required
                className="normal-case w-full border border-gray-300 rounded px-3 py-2 focus:outline-none"
                // focus:outline-none focus:ring-2 focus:ring-gray-400
              />
            </div>
            <div className="mb-4 relative">
              <label className="w-fit flex items-start" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                required
                className="normal-case w-full border border-gray-300 rounded px-3 py-2 pr-10 focus:outline-none"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-3 top-9 text-gray-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <div className="mt-1 flex justify-end">
              <button
                type="button"
                className="text-[11px]"
                onClick={handleforgot}
              >
                Forgot Password?
              </button>
            </div>
            {/* <div className="mb-4 mt-7 flex items-center">
              <input
                id="remember"
                name="remember"
                type="checkbox"
                required
                checked={form.remember}
                onChange={handleChange}
                className="mr-2"
              />
              <label htmlFor="remember" className="text-sm">
                Remember Me
              </label>
            </div>
             */}
            <button
              type="submit"
              className="border border-black w-full bg-red-500 mt-7 text-white py-2 rounded effect-btn"
            >
              Log In
            </button>
            {error && <span className="text-red-500">*{error}</span>}
            <div className="flex mt-5 w-[200px] justify-between">
              {/* <button
                onClick={handleclick}
                className="border-2 border-blue-500 bg-blue-500 text-white"
              >
                Dashboard
              </button> */}
              {/* <button onClick={handleclick1} className="border-2 border-blue-500 bg-blue-500 text-white">Add User</button> */}
            </div>
            <div className="pt-3">
              <p className="text-black text-[11px] text-center">
                Already you have an account?
                <button
                  type="button"
                  className="text-[13px] font-semibold text-[#FF3B30]"
                  onClick={handleregister}
                >
                  Register Here
                </button>
              </p>
            </div>
            <div className="pt-3 flex justify-center items-center">
              <button
                type="button"
                className="text-[13px] font-semibold text-white bg-green-500 px-5 py-2 rounded-lg"
                onClick={handlepay}
              >
                Payment
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

export default Signin;
