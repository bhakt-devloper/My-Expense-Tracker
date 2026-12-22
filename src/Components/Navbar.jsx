import React from 'react'

const Navbar = ({ setToggle, setForm }) => {
  return (
    <nav className="bg-white px-6 py-4 shadow-sm fixed w-full">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">
          ExpenseFlow
        </h1>

        <button onClick={() => {
          setToggle(pre => !pre)
          setForm({
            title: '',
            amount: '',
            type: ''
          })
        }} className="bg-indigo-600 text-white px-5 py-2 rounded-lg">
          + Add
        </button>
      </div>
    </nav>
  )
}

export default Navbar
