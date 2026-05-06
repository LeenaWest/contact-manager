Contact Manager — React SPA
A minimal multi‑view React application for managing contacts.
The project demonstrates basic routing, state management, and component organization.

The app includes four views: Home, Add Contact, Contact List, and Contact Details.
Navigation is implemented using React Router, and contact data is managed with React state hooks.

Features
-Add new contacts with name, phone, email, and address
-View all contacts in a list (initial + added)
-Dynamic route for viewing full contact details
-Basic error handling with a Not Found page
-Optional edit and delete functionality in the list

Project Structure
src/
├── App.jsx
├── index.jsx
├── data/
│   └── initialContacts.js
├── components/
│   ├── Navbar.jsx
│   ├── ContactList.jsx
│   ├── AddContact.jsx
│   ├── ContactDetails.jsx
├── pages/
│   ├── Home.jsx
│   └── NotFound.jsx

Running the Project
npm install
npm run dev