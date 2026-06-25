import React, { useState } from 'react'

export const Validation = () => {

    const [name, setName] = useState()
    const [nameErr, setNameErr] = useState()

    const [password, setPassword] = useState()
    const [passErr, setPassErr] = useState()

    const handleName=(event)=>{
        console.log(event.target.value)
        if(event.target.value.length>5){
            setNameErr("please enter Valid user name. Only 5 Character allowed")
        }else{
            setNameErr('')
        }
    }

    const handlePassword = (event) => {
  const value = event.target.value;
  setPassword(value);

  // Hide error when input is empty
  if (value === "") {
    setPassErr("");
    return;
  }

  const regex = /^[a-zA-Z0-9]+$/;

  if (regex.test(value)) {
    setPassErr("");
  } else {
    setPassErr(
      "Please enter Valid Password. Only number and alphabets allowed"
    );
  }
};

  return (
  <div className="min-h-screen flex items-center justify-center bg-slate-100">
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
      
      <h1 className="text-3xl font-bold text-center text-slate-800 mb-6">
        Login Form
      </h1>

      <div className="mb-5">
        <input
          type="text"
          onChange={handleName}
          placeholder="Enter Name"
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {nameErr && (
          <p className="text-red-500 text-sm mt-2">
            {nameErr}
          </p>
        )}
      </div>

      <div className="mb-5">
        <input
          type="text"
          value={password}
          onChange={handlePassword}
          placeholder="Enter Password"
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {passErr && (
          <p className="text-red-500 text-sm mt-2">
            {passErr}
          </p>
        )}
      </div>

      <button
        disabled={!!passErr || nameErr}
        className={`w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 ${
          !!passErr || nameErr
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        Login
      </button>
    </div>
  </div>
);
}