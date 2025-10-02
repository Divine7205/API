import React from "react";

const ContactList = ({ contacts, updateContact, updateCallback }) => {

    const onDelete = async (Id) => {
        try{
            const option = {
                method: "DELETE",
            }
            const response = await fetch(`http://localhost:5000/delete/${Id}`, option);
            if(response.status === 200){
                updateCallback();
            }else{
                console.error("Failed to delete contact");
            }
        }catch(error){
            console.error("Error deleting contact:", error);
        }
    }
  return <div>
    <h2>Contacts</h2>
    <table>
        <thead>
            <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            {contacts.map((contact) => (
                <tr key={contact.id}>
                    <td>{contact.firstName}</td>
                    <td>{contact.lastName}</td>
                    <td>{contact.email}</td>
                    <td>
                        <button onClick={() => updateContact(contact)}>Update</button>
                        <button onClick={() => onDelete(contact.id)}>Delete</button>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
  </div>
};

export default ContactList;
