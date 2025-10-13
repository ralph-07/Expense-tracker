import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    amount: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.amount) return;
    onAddExpense(form);
    setForm({ name: "", description: "", category: "", amount: "", date: "" });
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>Add Expense</h2>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Expense name" required />
      <input name="description" value={form.description} onChange={handleChange} placeholder="Description" />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category" />
      <input name="amount" value={form.amount} onChange={handleChange} type="number" placeholder="Amount" required />
      <input name="date" value={form.date} onChange={handleChange} type="date" />
      <button type="submit">Submit</button>
    </form>
  );
}

export default ExpenseForm;
