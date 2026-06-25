
import React, { useReducer } from "react";

const emptyData = {
  name: "",
  password: "",
  email: "",
  city: "",
  address: "",
};

const reducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "RESET":
      return emptyData;

    default:
      return state;
  }
};

export const Use_ReduceHooks = () => {
  const [state, dispatch] = useReducer(reducer, emptyData);

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(state);
    alert("Form Submitted");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">
          useReducer Form
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={state.name}
            onChange={handleChange}
            placeholder="Enter Name"
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="password"
            name="password"
            value={state.password}
            onChange={handleChange}
            placeholder="Enter Password"
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="email"
            name="email"
            value={state.email}
            onChange={handleChange}
            placeholder="Enter Email"
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="text"
            name="city"
            value={state.city}
            onChange={handleChange}
            placeholder="Enter City"
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="text"
            name="address"
            value={state.address}
            onChange={handleChange}
            placeholder="Enter Address"
            className="w-full border p-3 rounded mb-6"
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded"
            >
              Submit
            </button>

            <button
              type="button"
              onClick={() => dispatch({ type: "RESET" })}
              className="bg-red-600 text-white px-6 py-2 rounded"
            >
              Reset
            </button>
          </div>
        </form>

        <div className="mt-6 p-4 bg-slate-100 rounded">
          <h2 className="font-bold mb-2">Current State:</h2>
          <pre>{JSON.stringify(state, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
};