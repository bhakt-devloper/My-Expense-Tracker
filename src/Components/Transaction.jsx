import React from 'react'

const Transaction = ({ val,deletefn,index,updatefn}) => {
    return (


        <div
            className="flex justify-between items-center border-b border-slate-100 pb-4 last:border-0"
        >
            <div>
                <h4 className="font-semibold text-slate-700">
                    {val.title}
                </h4>
                <p className="text-sm text-slate-400 mt-1">
                    {val.date}
                </p>
            </div>

            <div className="flex items-center gap-4">
                <span className={`font-bold ${val.type === "Income"
                    ? "text-green-600"
                    : "text-red-500"
                    }`}>
                    {val.amount}
                </span>

                <button onClick={()=>updatefn(index)} className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Edit
                </button>

                <button onClick={()=>deletefn(index)} className="text-red-500 hover:text-red-700 text-sm font-medium">
                    Delete
                </button>
            </div>
        </div>

    )
}

export default Transaction
