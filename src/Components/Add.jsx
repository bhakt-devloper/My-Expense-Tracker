import React, { useState } from 'react'

const Add = ({setToggle,setData,data,form,setForm,update,setUpdate}) => {
    
    let handleForm = (e)=>{
        let {name,value}= e.target
        setForm(pre=>({...pre,[name]:value}))
    }
    
    let handleSubmit = (e)=>{
        let newData = {
        ...form,
        id: crypto.randomUUID(),
        date: new Date().toLocaleDateString('en-IN')
    }
        setToggle(pre=>!pre)
        e.preventDefault();
        if(update!=null){
            let copy = [...data]
            copy[update]= form
            setData(copy)
            setUpdate(null)
        }else{
        setData(pre=>[...pre,newData])
        }
        setForm({
            title:'',
            amount:'',
            type:''
        }
        )
    }
    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className='flex items-center justify-between'>
            <h3 className="text-xl font-bold text-slate-800 mb-6">
                Add Transaction
            </h3>
            <h1 onClick={()=>setToggle(pre=>!pre)} className='text-2xl font-bold text-slate-800 mb-6 cursor-pointer'>✖</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                        Transaction Title
                    </label>
                    <input
                        onChange={handleForm}
                        value={form.title}
                        name='title'
                        type="text"
                        placeholder="Enter transaction title"
                        className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                        Amount
                    </label>
                    <input
                        onChange={handleForm}
                        value={form.amount}
                        name='amount'
                        type="number"
                        placeholder="Enter amount"
                        className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                        Transaction Type
                    </label>
                    <select onChange={handleForm} value={form.type} name='type' className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500">
                        <option value="">Select Type</option>
                        <option value="Income">Income</option>
                        <option value="Expense">Expense</option>
                    </select>
                </div>

            </div>

            <button  className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition">
                + Add Transaction
            </button>

        </form>
    )
}

export default Add
