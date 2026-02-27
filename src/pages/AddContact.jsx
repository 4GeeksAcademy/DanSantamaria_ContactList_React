import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

export const AddContact = () => {
    const { dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newContact = {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            agenda_slug: "daniel"
        };

        await fetch("https://playground.4geeks.com/contact/agendas/danielSantamaria/contacts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newContact)
        });

        navigate("/");
    };

    return (
        <div>
            <h1 className="text-center m-2">Add New Contact</h1>
            <form className="m-auto d-flex flex-column" onSubmit={handleSubmit}
                style={{ maxWidth: '500px' }}>

                <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Full name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Address</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <button type="submit" className="btn btn-primary" >Save</button>
                </div>
                <Link to="/">
                    <p>Or get back to contacts</p>
                </Link>
            </form>
        </div>
    );
};

