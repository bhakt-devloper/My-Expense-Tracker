import React from 'react'

const Search = ({setHandleCategory,setHandleSearch}) => {
  let handleChange = (e)=>{
    if(e.target.value!=='Select Category') setHandleCategory(e.target.value)
      else setHandleCategory(null)
  }
  let search =(e)=>{
    setHandleSearch(e.target.value)
  }
    return (
    <div className='flex flex-col gap-4 justify-between mb-8 sm:flex-row sm:gap-8'>
      <input onChange={search} className='p-3 outline-none border-gray-400 border rounded-xl sm:w-full' type="text" placeholder='All Search'/>
      <select onChange={handleChange} className='p-3.5 outline-none text-gray-700 border-gray-400 border rounded-xl' name="" id="">
        <option className='text-gray-500' >Select Category</option>
        <option value="Expense">Expense</option>
        <option value="Income">Income</option>
      </select>
    </div>
  )
}

export default Search
