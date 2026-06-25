import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router'

export const UserList = () => {

  const[userData, setUserData]=useState([])
  const[loading,setLoading]=useState(false)
  const navigate = useNavigate();

  const url="http://localhost:3000/users"
  useEffect(()=>{
    setLoading(true)
    getUserData();
  },[])

    const getUserData = async()=>{
        
        let response = await fetch(url);
        response = await response.json();
        console.log(response);
        setUserData(response)
        setLoading(false)

    }

    const deleteUser = async(id)=>{
      let response = await fetch(url+"/"+id,{
        method:'delete'
      })
      response = await response.json();
      if(response){
        alert("Record deleted")
        getUserData()
      }
    }

    const editUser=(id) =>{
      navigate("/edit/"+id)
    }


  return (
    <div className="min-h-screen bg-slate-100 p-8">

        <h1 className="text-4xl font-bold text-slate-800 mb-8">
    Make Routes and Pages for Add User and user List 
  </h1>


  {
    !loading?
    userData.map((user) => (

      <ul key={user.name} className="bg-white rounded-xl shadow-md p-5 mb-4 border border-gray-200 hover:shadow-lg hover:border-[#06B28B] transition-all duration-300">

        <li className="text-xl font-semibold text-slate-800 mb-2">
          Name: {user.name}
        </li>

        <li className="text-gray-600 mb-2">
          Age: {user.age}
        </li>

        <li className="text-[#06B28B] font-medium">
          Email: {user.email}
        </li>
        <li className='mt-5'>
          <button
            onClick={() => deleteUser(user.id)}
            className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-5 py-2 rounded-xl font-semibold transition-all duration-300"
          >
            Delete User
          </button>
          <button
          onClick={() => editUser(user.id)}
          className="bg-blue-500 ml-10 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md transition duration-300"
          >
         Edit
          </button>
        </li>
      </ul>

    ))
    :<h1 className="text-4xl font-bold text-slate-800 mb-8">Data Loading ....</h1>
  }

</div>
  )
}
