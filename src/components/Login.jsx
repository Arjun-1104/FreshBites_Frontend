import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setSignIn } from "../app/featuresSlice";
// import { handleLogin } from "../data/logic";
import { loginUserData } from "../data/data";
import { setIsMember, setSignUp } from "../app/featuresSlice";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { userData } = useSelector((state) => state.feature);
  // const navigate = useNavigate();
  const dispatch = useDispatch();
  // # use local storage not store the manually
  const onSubmit = ({ email, password }) => {
    const user = userData.find(
      (u) => u.email == email && u.password == password
    );
    console.log(user);
    if (user) {
      console.log("login");
      dispatch(setIsMember(true));
      alert("SignIn successfully");
    } else {
      alert("please signup");
    }
    dispatch(setSignIn(false));
  };

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 fixed inset-0 z-50 bg-black/50">
      <div className="border w-full sm:w-100 sm:mx-auto bg-white p-5 rounded-2xl shadow-2xl relative">
        {/* close button */}
        <button
          onClick={() => dispatch(setSignIn(false))}
          className="cursor-pointer text-3xl absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          &times;
        </button>
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            alt="Fresh Bites"
            src="freshBite_Image.png"
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-5 text-center text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>
        </div>

        <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
          <form
            onSubmit={handleSubmit(onSubmit)}
            action="#"
            method="POST"
            className="space-y-6"
          >
            <div>
              <label
                htmlFor="email"
                className="block text-sm/6 font-medium text-gray-900"
              >
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  {...register("email", { required: "Email is required" })}
                  autoComplete="email"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Password
                </label>
                <div className="text-sm">
                  <a
                    href="#"
                    className="font-semibold text-indigo-600 hover:text-indigo-500"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  {...register("password", {
                    required: "Password is required",
                  })}
                  autoComplete="current-password"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
                {errors.password && (
                  <p className="text-sm text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                // onClick={()=> handleLogin()}
              >
                Sign in
              </button>
            </div>
          </form>

          <p className="mt-2 sm:mt-10 text-center text-sm/6 text-gray-500">
            Don't have an account?{" "}
            <button
              className="font-semibold text-indigo-600 hover:text-indigo-500"
              onClick={() => dispatch(setSignUp(true))}
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
