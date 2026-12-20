import React from 'react'

const Summary = ({balance , income , expense}) => {
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

            <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-sm">
                <p className="text-indigo-100">Total Balance</p>
                <h2 className="text-3xl font-bold mt-3">₹{balance}</h2>
                <p className="text-sm text-indigo-100 mt-2">
                    Available balance
                </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <p className="text-slate-500">Total Income</p>
                <h2 className="text-3xl font-bold text-green-600 mt-3">
                    ₹{income}
                </h2>
                <p className="text-sm text-slate-400 mt-2">
                    Your total earnings
                </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <p className="text-slate-500">Total Expense</p>
                <h2 className="text-3xl font-bold text-red-500 mt-3">
                    ₹{expense}
                </h2>
                <p className="text-sm text-slate-400 mt-2">
                    Your total spending
                </p>
            </div>

        </div>
    )
}

export default Summary
