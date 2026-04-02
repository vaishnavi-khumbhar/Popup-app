import React, { useState } from 'react';
import './popup.css';

function Popup() {

  const [modalstatus, setModalstatus] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  // handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted ✅");

    console.log(formData);

    setFormData({
      name: '',
      email: '',
      phone: ''
    });
  };

  return (
    <div className='App'>

      {/* Button */}
      <button className='en' onClick={() => setModalstatus(true)}>
        Enquiry Now
      </button>

      {/* Overlay (NO CLICK CLOSE) */}
      <div className={`modalOverlay ${modalstatus ? 'modalShow' : ''}`}></div>

      {/* Modal */}
      <div className={`ModalDiv ${modalstatus ? 'showModalDiv' : ''}`}>

        <h3>
          Enquiry Form
          <span className="closeBtn" onClick={() => setModalstatus(false)}>
            &times;
          </span>
        </h3>

        <form onSubmit={handleSubmit}>

          <input 
            type="text" 
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input 
            type="email" 
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input 
            type="text" 
            name="phone"
            placeholder="Enter Contact Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <button type="submit" className="submitBtn">
            Submit
          </button>

        </form>

      </div>

    </div>
  );
}

export default Popup;