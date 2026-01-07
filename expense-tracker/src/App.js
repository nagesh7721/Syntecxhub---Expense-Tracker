import { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const addExpense = () => {
    if (title === "" || amount === "") {
      alert("Please enter title and amount");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount)
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const totalExpense = expenses.reduce(
    (total, e) => total + e.amount,
    0
  );

  return (
    <div className="container">
      <h2>Expense Tracker</h2>

      <input
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount (₹)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={addExpense}>Add Expense</button>

      <div className="total">Total: ₹{totalExpense}</div>

      <div className="expense-list">
        {expenses.map((expense) => (
          <div className="expense-item" key={expense.id}>
            <span>
              {expense.title} - ₹{expense.amount}
            </span>
            <button
              className="delete-btn"
              onClick={() => deleteExpense(expense.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;