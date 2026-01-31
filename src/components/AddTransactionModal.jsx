import axios from "axios";
import { useState } from "react";

export default function AddTransactionModal({ onClose }) {
  const [tab, setTab] = useState("income");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [division, setDivision] = useState("Personal");
  const [description, setDescription] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/transactions", {
      type: tab,
      amount,
      category,
      division,
      description,
      accountId: 1
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-[380px] rounded-lg shadow p-5">

        <div className="flex justify-between mb-3">
          <h2 className="font-semibold">Add Transaction</h2>
          <button onClick={onClose}>✕</button>
        </div>

        <div className="flex mb-3">
          <button
            type="button"
            onClick={() => setTab("income")}
            className={`flex-1 py-1 ${tab==="income" ? "bg-green-500 text-white" : "bg-gray-200"}`}
          >
            Income
          </button>

          <button
            type="button"
            onClick={() => setTab("expense")}
            className={`flex-1 py-1 ${tab==="expense" ? "bg-red-500 text-white" : "bg-gray-200"}`}
          >
            Expense
          </button>
        </div>

        <form onSubmit={submit} className="space-y-3">

          <input
            required
            type="number"
            placeholder="Amount"
            className="w-full border p-2 rounded"
            onChange={e=>setAmount(e.target.value)}
          />

          <input
            placeholder="Category"
            className="w-full border p-2 rounded"
            onChange={e=>setCategory(e.target.value)}
          />

          <select
            className="w-full border p-2 rounded"
            onChange={e=>setDivision(e.target.value)}
          >
            <option>Personal</option>
            <option>Office</option>
          </select>

          <input
            placeholder="Description"
            className="w-full border p-2 rounded"
            onChange={e=>setDescription(e.target.value)}
          />

          <button className="w-full bg-blue-600 text-white p-2 rounded">
            Save {tab}
          </button>

        </form>
      </div>
    </div>
  );
}
