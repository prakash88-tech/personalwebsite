
// const express = require("express");

// const router = express.Router();

// const {
//   createContact,
//   getContacts
// } = require("../controllers/contactController");

// // POST: Submit contact form
// router.post("/", createContact);

// // GET: Get all contact messages
// router.get("/", getContacts);

// module.exports = router;

const express = require("express");
const router = express.Router();

const { createContact } = require("../controllers/contactController");

router.post("/", createContact);

module.exports = router;
