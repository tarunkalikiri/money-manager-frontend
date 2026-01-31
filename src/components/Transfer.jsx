import { useEffect, useState } from "react";
import axios from "axios";

export default function Transfer({ onDone }) {
  const [accounts, setAccounts] = useState([]);
  const [fromId, setFromId] = useState("");
  const [toId, setToId] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/transactions/accounts/list")
      .then(r => setAccounts(r.data));
  }, []);

  const submit = async () => {
    await axios.post(
      "http://localhost:5000/transactions/accounts/transfer",
      { fromId, toId, amount }
    );
    onDone();
  };

  return (
    <div className="bg-white rounded shadow p-4 mb-6">
      <h2 className="font-semibold mb-3">Transfer Between Accounts</h2>

      <div className="flex gap-2 mb-2">
        <select onChange={e=>setFromId(e.target.value)} className="border p-1">
          <option value="">From</option>
          {accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>

        <select onChange={e=>setToId(e.target.value)} className="border p-1">
          <option value="">To</option>
          {accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>

        <input
          placeholder="Amount"
          type="number"
          className="border p-1"
          onChange={e=>setAmount(e.target.value)}
        />

        <button
          onClick={submit}
          className="bg-purple-600 text-white px-3 rounded"
        >
          Transfer
        </button>
      </div>

      <div className="text-sm text-gray-600">
        {accounts.map(a => (
          <div key={a.id}>
            {a.name}: ₹{a.balance}
          </div>
        ))}
      </div>
    </div>
  );
}
