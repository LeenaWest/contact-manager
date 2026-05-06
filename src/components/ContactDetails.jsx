import { useParams, Link } from 'react-router-dom';

function ContactDetails({ contacts }) {
  const { id } = useParams();

  // Find the contact by ID
  const contact = contacts.find((c) => c.id === id);

  if (!contact) {
    return (
      <div className="page-box">
        <h3>Contact Not Found</h3>
        <p>The contact you are looking for does not exist.</p>
        <Link to="/contacts">Back to Contact List</Link>
      </div>
    );
  }

  return (
    <div className="page-box" style={styles.container}>
      <h2 style={styles.title}>{contact.name}</h2>

      <div style={styles.detailsBox}>
        <p><strong>Phone:</strong> {contact.phone}</p>
        <p><strong>Email:</strong> {contact.email}</p>
        <p><strong>Address:</strong> {contact.address}</p>
      </div>

      <Link to="/contacts" style={styles.backLink}>
        ← Back to Contact List
      </Link>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "20px",
    background: "#fafafa",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  },
  title: {
    marginBottom: "20px"
  },
  detailsBox: {
    lineHeight: "1.8",
    marginBottom: "20px"
  },
  backLink: {
    color: "#0078ff",
    textDecoration: "none",
    fontWeight: "bold"
  }
};

export default ContactDetails;

