import React, { useEffect, useState } from 'react'

export const Api = () => {

    const [usersData,setUserData]=useState([])

    useEffect(()=> {
        getUsersData();

    },[])

    async function getUsersData() {
        const url ="https://dummyjson.com/users"
        let response = await fetch(url)
        response = await response.json()

        setUserData(response.users)

    }

    console.log(usersData)

  return (


    <div className="min-h-screen bg-slate-100 p-8">

  {/* Page Title */}
  <h1 className="text-4xl font-bold text-slate-800 mb-8">
    Fetch Data From API
  </h1>

  {/* Table Container */}
  <div className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">

    {/* Header */}
    <ul className="grid grid-cols-3 bg-slate-800 text-white font-semibold text-lg py-4 px-6">
      <li className="text-left">First Name</li>
      <li className="text-left">Last Name</li>
      <li className="text-left">Age</li>
    </ul>

    {/* Data Rows */}
    {usersData &&
      usersData.map((user, index) => (
        <ul
          key={index}
          className="grid grid-cols-3 py-4 px-6 border-b border-gray-200 hover:bg-slate-50 transition-all duration-300"
        >
          <li className="text-left text-slate-700 font-medium">
            {user.firstName}
          </li>

          <li className="text-left text-slate-700 font-medium">
            {user.lastName}
          </li>

          <li className="text-left text-[#06B28B] font-semibold">
            {user.age}
          </li>
        </ul>
      ))}
  </div>

</div>
  )
}