const express = require("express");
const router = express.Router();
const validateToken = require("../middelwares/validateTokenHandler");

const {
  getContacts,
  getContact,
  createContact,
  editContact,
  deleteContact,
} = require("../controllers/contactsController");


router.use(validateToken);
router.route("/").get(getContacts).post(createContact);
router.route("/:id").get(getContact).put(editContact).delete(deleteContact);

module.exports = router;
