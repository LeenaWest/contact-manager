import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddContact({ addContact }) {
  const [contact, setContact] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addContact(contact);

    setContact({
      name: '',
      phone: '',
      email: '',
      address: ''
    });

    navigate('/contacts');
  };

  return (
    <div className="page-box" style={styles.container}>
      <h3 style={styles.title}>Add Contact</h3>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          name="name"
          placeholder="Name"
          value={contact.name}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          name="phone"
          placeholder="Phone"
          value={contact.phone}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          name="email"
          placeholder="Email"
          value={contact.email}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="address"
          placeholder="Address"
          value={contact.address}
          onChange={handleChange}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>Add Contact</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    background: "#fafafa",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  },
  title: {
    marginBottom: "20px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "1rem"
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    background: "#0078ff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "1rem"
  }
};

export default AddContact;
