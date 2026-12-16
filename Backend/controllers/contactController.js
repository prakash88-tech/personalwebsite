
const Contact = require("../models/Contact");

// Submit contact form
const createContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email"
      });
    }

    const contact = await Contact.create({
      name,
      email,
      subject,
      message
    });

    res.status(201).json({
      success: true,
      message: "Message submitted successfully",
      data: contact
    });

  } catch (error) {
    next(error);
  }
};

// Get all contact messages
const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  createContact,
  getContacts
};
