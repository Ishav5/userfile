import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'

export const UserEdit = () => {

  const { id } = useParams();

      const[name,setName]=useState('')
      const[age,setAge]=useState('')
      const[email,setEmail]=useState('')
      const url = "http://localhost:3000/users/" + id;
      const navigate = useNavigate();


  console.log(id)

  useEffect(()=>{
    getUserData(id)
  },[id])

  const getUserData= async (id)=>{
  
 
    let response = await fetch(url);
    response = await response.json();
    console.log(response)
    setName(response.name)
    setEmail(response.email)
    setAge(response.age)

  }

  const updateUserData= async ()=>{
    console.log(name,age,email)
    let response = await fetch(url,{
      method:'put',
      body:JSON.stringify({name,age,email})
    });

    response = await response.json();
    console.log(response)
    if(response){
      alert("User Data updated")
      navigate('/')
    }

  }

  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
  <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
    Edit User Details
  </h1>

  <input
    type="text"
    value={name}
    onChange={(event)=>setName(event.target.value)}
    placeholder="user name"
    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  />
  <br /><br />

  <input
    type="text"
    value={email}
    onChange={(event)=>setEmail(event.target.value)}
    placeholder="user email"
    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  />
  <br /><br />

  <input
    type="text"
    value={age} 
    onChange={(event)=>setAge(event.target.value)}
    placeholder="user age"
    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  />
  <br /><br />

  <button
    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-md hover:shadow-lg"
   onClick={updateUserData}>
    Update User
  </button>
</div>
  )
}




