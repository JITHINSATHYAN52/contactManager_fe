




import React, { useEffect, useState } from "react";
import { createContact, deleteContact, editContact, getContact } from "../services/AllApi";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { Form } from "react-bootstrap";

const Home = () => {
  const [inputVal, setInputVal] = useState({
    Id: "0",
    Name: "",
    Email: "",
    PhoneNumber: "",
  });

  const [editVal, setEditVal] = useState({
    Id: "",
    Name: "",
    Email: "",
    PhoneNumber: "",
  });

  const [editId, setEditId] = useState(null);
  const [show, setShow] = useState(false);
  const [contactData, setContactData] = useState([]);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    let apiResponse = await getContact();
    console.log(apiResponse.data);
    setContactData(apiResponse.data);
  };

  const createClick = async () => {
    let reqBody = { contacts: inputVal };
    await createContact(reqBody);
    setInputVal({ Id: "0", Name: "", Email: "", PhoneNumber: "" });
    loadContacts();
  };

  const onDeleteClick = async (id) => {
    await deleteContact(id);
    loadContacts();
  };

  
  const handleShow = (contact) => {
    setEditId(contact.id);
    setEditVal(contact.contacts); 
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setEditId(null);
    setEditVal({ Id: "", Name: "", Email: "", PhoneNumber: "" });
  };

  const handleUpdate = async () => {
    const reqBody = { contacts: editVal };
    await editContact(editId, reqBody);
    handleClose();
    loadContacts();
  };

  return (
    <>
      <div className="text">
        <h1>
          Contact Manager <i className="fa-solid fa-address-card fa-beat-fade"></i>
        </h1>

        {/* Create Section  */}
        <table className="contact-table">
          <thead>
            <tr>
              <th>Contact ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone Number</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <input
                  value={inputVal.Id}
                  onChange={(e) =>
                    setInputVal({ ...inputVal, Id: e.target.value })
                  }
                  placeholder="enter id"
                  type="text"
                />
              </td>
              <td>
                <input
                  value={inputVal.Name}
                  onChange={(e) =>
                    setInputVal({ ...inputVal, Name: e.target.value })
                  }
                  placeholder="enter name"
                  type="text"
                />
              </td>
              <td>
                <input
                  value={inputVal.Email}
                  onChange={(e) =>
                    setInputVal({ ...inputVal, Email: e.target.value })
                  }
                  placeholder="enter your email"
                  type="email"
                />
              </td>
              <td>
                <input
                  value={inputVal.PhoneNumber}
                  onChange={(e) =>
                    setInputVal({ ...inputVal, PhoneNumber: e.target.value })
                  }
                  placeholder="enter phone num"
                  type="number"
                />
              </td>
            </tr>
          </tbody>
        </table>

        <button onClick={createClick} className="create-button">
          Create
        </button>

        {/* Contact List */}
        {contactData.map((eachContact) => (
          <div key={eachContact.id} className="contact-box">
            <h2>User id={eachContact.contacts.Id}</h2>
            <h2>Name={eachContact.contacts.Name}</h2>
            <h2>Email={eachContact.contacts.Email}</h2>
            <h2>PhNum={eachContact.contacts.PhoneNumber}</h2>
            <div className="button-group">
              <button
                onClick={() => handleShow(eachContact)}
                className="edit-button"
              >
                Edit
              </button>
              <button
                onClick={() => onDeleteClick(eachContact.id)}
                className="delete-button"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {/* Modal for Editing  */}
        <Modal show={show} onHide={handleClose} centered>
          <Modal.Header closeButton>
            <Modal.Title>Edit Contact</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>ID</Form.Label>
                <Form.Control
                  type="text"
                  value={editVal.Id}
                  onChange={(e) =>
                    setEditVal({ ...editVal, Id: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  value={editVal.Name}
                  onChange={(e) =>
                    setEditVal({ ...editVal, Name: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={editVal.Email}
                  onChange={(e) =>
                    setEditVal({ ...editVal, Email: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  type="number"
                  value={editVal.PhoneNumber}
                  onChange={(e) =>
                    setEditVal({ ...editVal, PhoneNumber: e.target.value })
                  }
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant="primary" onClick={handleUpdate}>
              Save Changes
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
};

export default Home;
