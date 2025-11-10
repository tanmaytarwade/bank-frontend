

// "use client";

// import { useEffect, useState } from "react";

// interface Customer {
//   customerId: number;
//   name: string;
//   email: string;
//   phone: string;
// }

// export default function CustomerListPage() {
//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");

//   const fetchCustomers = async () => {
//     try {
//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customers`);
//       if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//       const data = await res.json();
//       setCustomers(data);
//     } catch (err) {
//       console.error("Failed to fetch customers:", err);
//       alert("Cannot fetch customers. Check if backend is running and URL is correct.");
//     }
//   };

//   const addCustomer = async () => {
//     try {
//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customers`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ name, email, phone }),
//       });
//       if (!res.ok) throw new Error("Failed to create customer");
//       setName(""); setEmail(""); setPhone("");
//       fetchCustomers();
//     } catch (err) {
//       console.error(err);
//       alert("Error adding customer");
//     }
//   };

//   useEffect(() => { fetchCustomers(); }, []);

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Customers</h1>
//       <div>
//         <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
//         <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
//         <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
//         <button onClick={addCustomer}>Add</button>
//       </div>
//       <table border={1} cellPadding={8} style={{ marginTop: 20 }}>
//         <thead>
//           <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th></tr>
//         </thead>
//         <tbody>
//           {customers.map(c => (
//             <tr key={c.customerId}>
//               <td>{c.customerId}</td>
//               <td>{c.name}</td>
//               <td>{c.email}</td>
//               <td>{c.phone}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

//--------------------------------------------------------------------------------------------------------------------
"use client";

import { useEffect, useState } from "react";

interface Customer {
  customerId: number;
  name: string;
  email: string;
  phone: string;
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchId, setSearchId] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const fetchCustomers = async () => {
    try {
      const res = await fetch(`${API_URL}/customers`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setCustomers(data);
    } catch (err) {
      console.error("Failed to fetch customers:", err);
    }
  };

  const fetchCustomerById = async () => {
    if (!searchId) return;
    try {
      const res = await fetch(`${API_URL}/customers/${searchId}`);
      if (res.status === 404) {
        alert("Customer not found");
        return;
      }
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setCustomers([data]); // show only searched customer
    } catch (err) {
      console.error("Failed to fetch customer by ID:", err);
    }
  };

  const addOrUpdateCustomer = async () => {
    if (!name || !email || !phone) {
      alert("All fields are required!");
      return;
    }

    try {
      const method = editingId ? "PUT" : "POST";
      const body = editingId
        ? JSON.stringify({ customerId: editingId, name, email, phone })
        : JSON.stringify({ name, email, phone });

      const res = await fetch(`${API_URL}/customers${editingId ? "" : ""}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body,
      });

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      setName("");
      setEmail("");
      setPhone("");
      setEditingId(null);
      fetchCustomers();
    } catch (err) {
      console.error("Failed to add/update customer:", err);
    }
  };

  const editCustomer = (customer: Customer) => {
    setEditingId(customer.customerId);
    setName(customer.name);
    setEmail(customer.email);
    setPhone(customer.phone);
  };

  const deleteCustomer = async (id: number) => {
    if (!confirm("Are you sure you want to delete this customer?")) return;
    try {
      const res = await fetch(`${API_URL}/customers/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      fetchCustomers();
    } catch (err) {
      console.error("Failed to delete customer:", err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div>
      <h2>Customers</h2>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Search by ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <button onClick={fetchCustomerById}>Search</button>
        <button
          onClick={() => {
            setSearchId("");
            fetchCustomers();
          }}
          style={{ marginLeft: 8 }}
        >
          Reset
        </button>
      </div>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <button onClick={addOrUpdateCustomer}>{editingId ? "Update" : "Add"}</button>
        {editingId && (
          <button
            onClick={() => {
              setEditingId(null);
              setName("");
              setEmail("");
              setPhone("");
            }}
            style={{ marginLeft: 8 }}
          >
            Cancel
          </button>
        )}
      </div>

      <table border={1} cellPadding={8} style={{ width: "100%", textAlign: "left" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.customerId}>
              <td>{c.customerId}</td>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>
                <button onClick={() => editCustomer(c)}>Edit</button>
                <button onClick={() => deleteCustomer(c.customerId)} style={{ marginLeft: 8 }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {customers.length === 0 && (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>
                No customers found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}