import React, { useState } from 'react'

export const UserAdd = () => {

    const[name,setName]=useState('')
    const[age,setAge]=useState('')
    const[email,setEmail]=useState('')

    const createUser=async()=>{
        console.log(name,age,email);
        const url ="http://localhost:3000/users"
        let response = await fetch(url,{
            method:'Post',
            body:JSON.stringify({name,email,age})
        });

        response= await response.json() 
        if(response){
            alert("new user added")
        }

    }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">

  <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">

    <h1 className="text-3xl font-bold text-slate-800 mb-6 text-center">
      Add New User
    </h1>

    <input
      type='text'
      onChange={(event)=>setName(event.target.value)}
      placeholder='Enter name'
      className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-[#06B28B] focus:border-transparent"
    ></input>

    <br></br>

    <input
      type='text'
      onChange={(event)=>setAge(event.target.value)}
      placeholder='Enter age'
      className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-[#06B28B] focus:border-transparent"
    ></input>

    <br></br>

    <input
      type='text'
      onChange={(event)=>setEmail(event.target.value)}
      placeholder='Enter email'
      className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-[#06B28B] focus:border-transparent"
    ></input>

    <br></br>

    <button
      onClick={createUser}
      className="w-full bg-[#06B28B] hover:bg-[#059474] text-white font-semibold py-3 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl"
    >
      Add User
    </button>

  </div>

</div>
  )
}
