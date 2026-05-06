import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddContact from './components/AddContact';
import ContactList from './components/ContactList';
import ContactDetails from './components/ContactDetails';
import NotFound from './pages/NotFound';
import initialContacts from './data/initialContacts';

function App() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    setContacts(initialContacts);
  }, []);

  const addContact = (newContact) => {
    setContacts([...contacts, { ...newContact, id: Date.now().toString() }]);
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter((contact) => contact.id !== id));
  };

  const updateContact = (id, updatedFields) => {
    setContacts(
      contacts.map((c) =>
        c.id === id ? { ...c, ...updatedFields } : c
      )
    );
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/add-contact"
          element={<AddContact addContact={addContact} />}
        />

        <Route
          path="/contacts"
          element={
            <ContactList
              contacts={contacts}
              deleteContact={deleteContact}
              updateContact={updateContact}
            />
          }
        />

        <Route
          path="/contacts/:id"
          element={<ContactDetails contacts={contacts} />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
