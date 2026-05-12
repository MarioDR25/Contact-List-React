import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import ContactCard from "../components/ContactCard.jsx";
import { useEffect } from "react";

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    getContacts();
  }, []);

  const getContacts = async () => {
    const response = await fetch("https://playground.4geeks.com/contact/agendas/userTest");
    const data = await response.json();
    console.log(data);
    dispatch({ type: "get_contacts", payload: data.contacts });
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`https://playground.4geeks.com/contact/agendas/userTest/contacts/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        dispatch({ type: "delete_contact", payload: id });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-5 w-100 d-flex justify-content-center ">
      <div className="d-flex flex-column w-50">
        <div className="mb-2 ms-auto">
          <Link to="/form">
            <button className=" btn btn-success ">Add new Contact</button>
          </Link>
        </div>
        <section>
          {store.contacts.map((c) => {
            return <ContactCard data={c} key={c.id} onDelete={handleDelete} />;
          })}
        </section>
      </div>
    </div>
  );
};
