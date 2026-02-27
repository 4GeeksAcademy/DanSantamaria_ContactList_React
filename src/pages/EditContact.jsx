import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";

export const EditContact = () => {
  const { store, dispatch } = useGlobalReducer();
  const { id } = useParams();
  const navigate = useNavigate();

  const contact = store.contacts.find(c => c.id === Number(id));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  useEffect(() => {
    if (contact) {
      setFormData(contact);
    }
  }, [contact]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const updatedContact = {
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    address: formData.address,
    agenda_slug: "danielSantamaria"
  };

  await fetch(`https://playground.4geeks.com/contact/agendas/danielSantamaria/contacts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updatedContact)
  });

  navigate("/");
};

  if (!contact) return <p>Contact not found</p>;

  return (
    <div>
      <h1 className="text-center m-2">Edit Contact</h1>
      <form className=" m-auto d-flex flex-column" onSubmit={handleSubmit}
        style={{ maxWidth: '500px' }}>
        <input className="form-label" name="name" value={formData.name} onChange={handleChange} />
        <input className="form-label" name="email" value={formData.email} onChange={handleChange} />
        <input className="form-label" name="phone" value={formData.phone} onChange={handleChange} />
        <input className="form-label" name="address" value={formData.address} onChange={handleChange} />
        <button className="btn btn-primary" type="submit">Update</button>
      </form>
      <Link to="/">
        <p className="text-center m-2">Or get back to contacts</p>
      </Link>
    </div>
  );
};