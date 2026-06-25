import React, { useActionState } from "react";

export const Adv_Validation = () => {

  const handleLogin = async (prevData, formData) => {

    const name = formData.get("name");
    const password = formData.get("password");

    let errors = {};

    if (!name) {
      errors.name = "Username is required";
    } else if (name.length > 5) {
      errors.name = "Only 5 characters allowed";
    }

    if (!password) {
      errors.password = "Password is required";
    } else if (!/^[a-zA-Z0-9]+$/.test(password)) {
      errors.password =
        "Only alphabets and numbers are allowed";
    }

    if (Object.keys(errors).length > 0) {
      return {
        success: false,
        errors,
      };
    }

    console.log("Login Success:", name, password);

    return {
      success: true,
      errors: {},
    };
  };

  const [data, action, pending] = useActionState(handleLogin, {
    success: false,
    errors: {},
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-6 text-slate-800">
          Login Form
        </h1>

        <form action={action} className="space-y-5">

          <div>
            <input
              type="text"
              name="name"
              placeholder="Enter User Name"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {data?.errors?.name && (
              <p className="text-red-500 text-sm mt-1">
                {data.errors.name}
              </p>
            )}
          </div>

          <div>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {data?.errors?.password && (
              <p className="text-red-500 text-sm mt-1">
                {data.errors.password}
              </p>
            )}
          </div>

          <button
            disabled={pending}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400"
          >
            {pending ? "Logging in..." : "Login"}
          </button>

          {data?.success && (
            <p className="text-green-600 text-center font-medium">
              Login Successful ✅
            </p>
          )}
        </form>
      </div>
    </div>
  );
};