function Home() {
  return (
    <div className="page-box" style={styles.container}>
      <h2 style={styles.title}>Welcome to the Contact App</h2>
      <p style={styles.subtitle}>A simple React SPA for managing your contacts.</p>

      <div style={styles.section}>
        <h3 style={styles.heading}>Views in This Application</h3>

        <ul style={styles.list}>
          <li style={styles.item}>
            <strong>Home:</strong> This page provides an overview of the app and explains each view.
          </li>

          <li style={styles.item}>
            <strong>Add Contact:</strong> A form where you can enter a new contact’s  
            name, phone, email, and address.  
            Implemented using React state and controlled inputs.
          </li>

          <li style={styles.item}>
            <strong>Contact List:</strong> Displays all contacts (initial + added).  
            Shows basic info and includes delete functionality.  
            Implemented using `.map()` and props.
          </li>

          <li style={styles.item}>
            <strong>Contact Details:</strong> A dynamic route <code>/contacts/:id</code> that shows full details for a selected contact.  
            Implemented using React Router’s `useParams`.
          </li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    padding: "20px",
    background: "#fafafa",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "10px",
  },
  subtitle: {
    marginBottom: "25px",
    color: "#555",
  },
  section: {
    marginTop: "20px",
  },
  heading: {
    marginBottom: "15px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    lineHeight: "1.6",
  },
  item: {
    marginBottom: "12px",
  },
};

export default Home;


