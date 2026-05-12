import { useState, useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link, useParams } from "react-router-dom";

const FormContact = () => {
  const { dispatch, store } = useGlobalReducer();
  const { id } = useParams();
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });

  useEffect(() => {
    if (id) {
      const contact = store.contacts.find((c) => c.id == id);
      if (contact) {
        setForm({
          name: contact.name,
          phone: contact.phone,
          email: contact.email,
          address: contact.address,
        });
      }
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = id
      ? `https://playground.4geeks.com/contact/agendas/userTest/contacts/${id}`
      : "https://playground.4geeks.com/contact/agendas/userTest/contacts";

    const method = id ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        body: JSON.stringify(form),
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        const data = await response.json();
        dispatch({ type: id ? "update_contact" : "add_contact", payload: data });
        setForm({ name: "", phone: "", email: "", address: "" });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="d-flex justify-content-center w-100">
      <form onSubmit={handleSubmit} className="p-5 w-50">
        <h2 className="text-center mb-3">{id ? "Edit contact" : "Add a new contact"}</h2>

        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Full Name
          </label>
          <input
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            type="text"
            className="form-control"
            id="name"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            type="email"
            className="form-control"
            id="email"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label">
            Phone
          </label>
          <input
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            type="text"
            className="form-control"
            id="phone"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="address" className="form-label">
            Address
          </label>
          <input
            value={form.address}
            onChange={(e) => handleChange("address", e.target.value)}
            type="text"
            className="form-control"
            id="address"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Save
        </button>
        <Link to={"/"}>
          <p>or get back to contacts</p>
        </Link>
      </form>
    </div>
  );
};

export default FormContact;
