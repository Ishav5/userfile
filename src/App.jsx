import React from 'react'
import { Api } from '../components/Api'
import { BrowserRouter, NavLink } from 'react-router'
import { UserList } from '../components/UserList'
import { UserAdd } from '../components/UserAdd'
import { Routes, Route } from 'react-router'
import { UserEdit } from '../components/UserEdit'
import { Validation } from '../components/Validation'
import { Adv_Validation } from '../components/Adv_Validation'
import { Use_ReduceHooks } from '../components/Use_ReduceHooks'
import { Lazy_Loading } from '../components/Lazy_Loading'
import { Use_Api } from '../components/Use_Api'

function App() {

  return (
    <>

          <div className="mt-8 mb-10">
        <ul className="flex gap-4">

          <li>
            <NavLink
              to="/"
              className="bg-[#06B28B] m-10 hover:bg-[#059474] text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
            >
              List
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/add"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
            >
              Add User
            </NavLink>
          </li>

          
          <li>
            <NavLink
              to="/validation"
              className="bg-[#06B28B] m-10 hover:bg-[#059474] text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
            >
              Validation
            </NavLink>
          </li>


          <li>
            <NavLink
              to="/Adv/validation"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
            >
              Adv Validation
            </NavLink>
          </li>


          <li>
            <NavLink
              to="/UseReduceHooks"
              className="bg-[#06B28B] m-10 hover:bg-[#059474] text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
            >
              Use ReduceHooks
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/LazyLoading"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
            >
              Lazy Loading
            </NavLink>
          </li>

           <li>
            <NavLink
              to="/UseApi"
              className="bg-[#06B28B] m-10 hover:bg-[#059474] text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
            >
              Use Api
            </NavLink>
          </li>

        </ul>
      </div>

      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/add" element={<UserAdd />} />
        <Route path="/edit/:id" element={<UserEdit />} />
        <Route path="/validation" element={<Validation />} />
        <Route path="/Adv/validation" element={<Adv_Validation />} />
        <Route path="/UseReduceHooks" element={<Use_ReduceHooks />} />
        <Route path="/LazyLoading" element={<Lazy_Loading />} />
        <Route path="/UseApi" element={<Use_Api />} />

      </Routes>
    
    </>
  )
}

export default App
