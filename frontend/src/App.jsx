import { useEffect, useState } from 'react'
import ContactList from './ContactList'
import './App.css'
import ContactForm from './ContactForm'

function App() {
  const [contacts, setContacts] = useState([])
  const [isModuleOpen, setIsModuleOpen] = useState(false)
  const [currentContact, setCurrentContact] = useState({})

  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = async () => {
    const response = await fetch('http://127.0.0.1:5000/contact')
    const data = await response.json()
    setContacts(data.contacts)
    console.log(data.contacts)
  }


  const closeModule = () => {
    setIsModuleOpen(false)
    setCurrentContact({})
  }

  const openCreateModule = () => {
    if (!isModuleOpen) setIsModuleOpen(true)
  }

  const openEditmodel = (contact) => {
    if (isModuleOpen) return
    setCurrentContact(contact)
    setIsModuleOpen(true)
  }

  const onUpdate = () => {
    closeModule()
    fetchContacts()
  }


  return (
    <>
      <ContactList contacts={contacts} updateContact={openEditmodel} updateCallback={onUpdate} />
      <button onClick={openCreateModule}>Create Contact</button>
    {
      isModuleOpen && (
        <div className="overlay">
          <div className="modal">
            <span className='close' onClick={closeModule}>&times;</span>
            <ContactForm existingContact={currentContact} updateCallback={onUpdate} />
          </div>
        </div>
      )
    }
    </>
  )
}
  
export default App
