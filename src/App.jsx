import React, { useState,useEffect } from 'react'
import Navbar from './Components/Navbar'
import Dashboard from './Components/Dashboard'
import Summary from './Components/Summary'
import Transaction from './Components/Transaction'
import Add from './Components/Add'

const App = () => {
  const [data, setData] = useState(()=>{
    let saveData = localStorage.getItem('transaction')
    return saveData ? JSON.parse(saveData) : []
  })
  useEffect(()=>{
    localStorage.setItem('transaction',JSON.stringify(data))
  },[data])
  const [form,setForm] = useState({
          title:'',
          amount:'',
          type:''
      })
  const [update, setUpdate] = useState(null)
  const [toggle, setToggle] = useState(true);
  let income = data.filter(val => val.type === "Income").reduce((sum, val) => sum + Number(val.amount), 0) || 0
  let expense = data.filter(val => val.type === "Expense").reduce((sum, val) => sum + Number(val.amount), 0) || 0
  let balance = income - expense;
  let deletefn = (index)=>{
    data.splice(index,1);
    setData([...data])
  }
  let updatefn = (index) =>{
    setToggle(pre=>!pre)
    setForm(data[index])
    setUpdate(index)
  }
  return (
    <div className="min-h-screen bg-slate-100">
      {
        toggle ?
          <>
            <Navbar setToggle={setToggle} setForm={setForm}/>

            <main className="max-w-6xl mx-auto p-6">

              <Dashboard />

              <Summary balance={balance} income={income} expense={expense} />
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-slate-800">
                    Recent Transactions
                  </h3>
                  <span className="text-indigo-600 text-sm font-medium">
                    View All
                  </span>
                </div>

                <div className="space-y-4 h-fit max-h-100 overflow-auto">
                  {
                    data.length!==0?
                    data.map((val, index) => <Transaction key={index} val={val} index={index} deletefn={deletefn} updatefn={updatefn}/>):<h1 className="text-slate-500 mt-2">No Transation Yet</h1>

                  }
                </div>
              </div>
            </main>
          </>
          :
          <div className='flex items-center justify-center min-h-screen bg-indigo-600'>
          <Add setToggle={setToggle} setData={setData} data={data} form={form} setForm={setForm} update={update} setUpdate={setUpdate}/>
          </div>
      }
    </div >
  )
}

export default App
