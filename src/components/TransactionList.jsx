import React from "react";
import { useState } from "react";
export default function TransactionList() {
  // safe parse with fallback to empty array
  const allTransactions = JSON.parse(localStorage.getItem("transaction") || "[]");
 
    const [filter, setFilter] = useState("all");
  
  // Compute filtered transactions based on current filter
  const displayedTransactions = filter === "all" 
    ? allTransactions 
    : allTransactions.filter((trans) => trans.type === filter);


  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Transaction History</h2>
        <div className="flex gap-2">
          <select onChange={(e) => setFilter(e.target.value)}   className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
            <option value="all">All</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {displayedTransactions.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📊</div>
            <p className="text-gray-500 text-lg">No transactions yet</p>
            <p className="text-gray-400 text-sm mt-1">Add your first transaction to get started</p>
          </div>
        ) : (
          <>
            {displayedTransactions.reverse().map((trans, idx) => {
              const isIncome = trans.type === "Income" || trans.type === "income";
              // fallback values in case fields are missing
              const category = trans.category ?? "Unknown";
              const date = trans.date ?? "Unknown date";
              const amount = trans.amount ?? 0;
              const key = trans.id ?? idx;

              return isIncome ? (
                // Income card (green, +)
                <div key={key} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <div className="relative border-l-4 border-green-500 bg-gradient-to-r from-green-50 to-white p-5 rounded-r-xl hover:shadow-lg transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="bg-green-100 p-2 rounded-lg">
                            <span className="text-xl">💵</span>
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900">{category}</h3>
                            <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">{trans.type}</span>
                              <span>•</span>
                              <span>{date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-2xl font-bold text-green-600">+₹{amount}</span>
                        <button className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-lg">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                // Expense card (red, -)
                <div key={key} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-pink-400 rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <div className="relative border-l-4 border-red-500 bg-gradient-to-r from-red-50 to-white p-5 rounded-r-xl hover:shadow-lg transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="bg-red-100 p-2 rounded-lg">
                            <span className="text-xl">🛒</span>
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900">{category}</h3>
                            <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                              <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">{trans.type}</span>
                              <span>•</span>
                              <span>{date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-2xl font-bold text-red-600">-₹{amount}</span>
                        <button className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-lg">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}
