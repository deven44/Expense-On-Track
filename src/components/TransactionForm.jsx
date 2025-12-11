import { useState } from "react";

export default function TransactionForm() {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  // Safe lazy init: parse once, fallback to [] and filter invalid items
  const [allTransactions, setAllTransactions] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("transaction") || "[]");
      // ensure it's an array and remove null/invalid entries
      return Array.isArray(raw) ? raw.filter(t => t && typeof t === "object") : [];
    } catch {
      return [];
    }
  });

  const submitHandler = (e) => {
    // e.preventDefault();
    if (!desc || !amount || !type || !category || !date) {
      alert("Please fill all the fields...");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      desc,
      amount: Number(amount), // store as number
      type,
      category,
      date,
    };

    const currentTransaction = [...allTransactions, newTransaction];

    // persist and update state (single source of truth)
    localStorage.setItem("transaction", JSON.stringify(currentTransaction));
    setAllTransactions(currentTransaction);

  
    setDesc("");
    setAmount("");
    setType("Expense");
    setCategory("");
    setDate("");
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Add Transaction</h2>
      <form onSubmit={submitHandler} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <input required value={desc} onChange={(e) => setDesc(e.target.value)}
            type="text" placeholder="Enter description..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
          <input required value={amount} onChange={(e) => setAmount(e.target.value)}
            type="number" placeholder="0.00"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <div className="flex gap-4">
            <label className="flex items-center cursor-pointer">
              <input value="Income" checked={type === "Income"} onChange={(e) => setType(e.target.value)} type="radio" name="type" className="mr-2" />
              <span className="text-sm text-gray-700">Income</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input value="Expense" checked={type === "Expense"} onChange={(e) => setType(e.target.value)} type="radio" name="type" className="mr-2" />
              <span className="text-sm text-gray-700">Expense</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select required value={category} onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">Select category</option>
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="shopping">Shopping</option>
            <option value="entertainment">Entertainment</option>
            <option value="bills">Bills</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input required value={date} onChange={(e) => setDate(e.target.value)} type="date"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
          Add Transaction
        </button>
      </form>
    </div>
  );
}
