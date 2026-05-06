import { useState } from 'react';
import { Link } from 'react-router-dom';

function ContactList({ contacts, deleteContact, updateContact }) {
  const [editingId, setEditingId] = useState(null);
  const [editedContact, setEditedContact] = useState({
    name: "",
    phone: "",
    email: "",
    address: ""
  });

  const startEditing = (contact) => {
    setEditingId(contact.id);
    setEditedContact({
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
      address: contact.address
    });
  };

  const handleEditChange = (e) => {
    setEditedContact({ ...editedContact, [e.target.name]: e.target.value });
  };

  const saveEdit = () => {
    updateContact(editingId, editedContact);
    setEditingId(null);
  };

  return (
    <div className="page-box contact-list">
      <h3>Contact List</h3>

      {contacts.length === 0 ? (
        <p>No contacts available.</p>
      ) : (
        <ul style={styles.list}>
          {contacts.map((contact) => (
            <li key={contact.id} style={styles.item}>

              {/* EDIT MODE */}
              {editingId === contact.id ? (
                <div style={styles.editBox}>

                  <label style={styles.label}>Name</label>
                  <input
                    name="name"
                    value={editedContact.name}
                    onChange={handleEditChange}
                    style={styles.input}
                  />

                  <label style={styles.label}>Phone</label>
                  <input
                    name="phone"
                    value={editedContact.phone}
                    onChange={handleEditChange}
                    style={styles.input}
                  />

                  <label style={styles.label}>Email</label>
                  <input
                    name="email"
                    value={editedContact.email}
                    onChange={handleEditChange}
                    style={styles.input}
                  />

                  <label style={styles.label}>Address</label>
                  <input
                    name="address"
                    value={editedContact.address}
                    onChange={handleEditChange}
                    style={styles.input}
                  />

                  <button onClick={saveEdit} style={styles.saveBtn}>Save</button>
                  <button onClick={() => setEditingId(null)} style={styles.cancelBtn}>Cancel</button>
                </div>
              ) : (
                /* NORMAL MODE */
                <>
                  <div style={styles.info}>
                    <Link to={`/contacts/${contact.id}`} style={styles.nameLink}>
                      {contact.name}
                    </Link>
                    <span style={styles.phone}>{contact.phone}</span>
                  </div>

                  <div style={styles.actions}>
                    <button
                      onClick={() => startEditing(contact)}
                      style={styles.editButton}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteContact(contact.id)}
                      style={styles.deleteButton}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}

            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  list: { listStyle: "none", padding: 0 },

  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 0",
    borderBottom: "1px solid #ddd",
  },

  info: { display: "flex", flexDirection: "column" },

  nameLink: {
    fontWeight: "bold",
    color: "#0078ff",
    textDecoration: "none",
    marginBottom: "4px",
  },

  phone: { color: "#555" },

  actions: { display: "flex", gap: "8px" },

  editButton: {
    background: "#ffaa00",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    cursor: "pointer",
    color: "white",
  },

  deleteButton: {
    background: "#ff4d4d",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    cursor: "pointer",
    color: "white",
  },

  editBox: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    width: "100%",
  },

  label: {
    fontWeight: "bold",
    marginTop: "8px",
    marginBottom: "2px",
  },

  input: {
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },

  saveBtn: {
    background: "#28a745",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    cursor: "pointer",
    width: "80px",
    marginTop: "10px",
  },

  cancelBtn: {
    background: "#777",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    cursor: "pointer",
    width: "80px",
  },
};

export default ContactList;





