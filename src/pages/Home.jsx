import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()
	const navigate = useNavigate()

	useEffect(() => {
		fetch("https://playground.4geeks.com/contact/agendas/danielSantamaria/contacts")
			.then(res => res.json())
			.then(data => {
				dispatch({
					type: "SET_CONTACTS",
					payload: data.contacts
				});
			})
			.catch(err => console.log(err));
	}, [dispatch]);

	const deleteContact = async (id) => {

		await fetch(`https://playground.4geeks.com/contact/agendas/danielSantamaria/contacts/${id}`, {
			method: "DELETE"
		});

		dispatch({
			type: "DELETE_CONTACT",
			payload: id
		});
	};

	return (
		<div className="m-4">

			{store.contacts?.map(contact => (
				<div className="d-flex justify-content-between border p-4 m-auto" key={contact.id}
					style={{ maxWidth: '800px' }}
				>
					<div className="">
						<img style={{ width: '150px', height: '150px' }} className="rounded-circle"
							src="https://images.pexels.com/photos/730896/pexels-photo-730896.jpeg" alt="Profile Picture" />
					</div>

					<div style={{ color: 'gray' }}>
						<h4 style={{ color: 'black' }}>{contact.name}</h4>
						<p> <i className="fa-solid fa-location-dot"></i> {contact.address}</p>
						<p> <i className="fa-solid fa-phone"></i> {contact.phone}</p>
						<p> <i className="fa-solid fa-envelope"></i> {contact.email}</p>
					</div>
					<div className="d-flex gap-3">
						<button
							className="btn btn-outline-secondary"
							onClick={() => navigate(`/edit/${contact.id}`)}
							style={{ height: '40px', width: '45px' }}
						>
							<i className="fas fa-pencil-alt"></i>
						</button>

						<button
							className="btn btn-outline-danger"
							style={{ height: '40px', width: '45px' }}
							onClick={() => deleteContact(contact.id)}
						>
							<i className="fas fa-trash"></i>
						</button>
					</div>

				</div>
			))}
		</div>
	);
}; 