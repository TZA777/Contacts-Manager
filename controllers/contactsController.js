const asyncHandler = require("express-async-handler");
const Contacts = require("../models/contactsModel");

//@desc get all contacts
//@route GET /api/contacts
//access private
const getContacts = asyncHandler(async (req, res) => {
  let allContacts = await Contacts.find({ user_id: req.user.id });
  //res.status(200).json({ message: "Get all contacts" });
  res.status(200).json(allContacts);
});

//@desc create a contact
//@route POST /api/contacts
//access private
const createContact = asyncHandler(async (req, res) => {
  //console.log(req.body);
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("All fields are mandatory");
  }

  //creating new contact
  const newContact = new Contacts({
    name,
    email,
    phone,
    user_id: req.user.id,
  });

  //saving new contact
  const saveContact = await newContact.save();

  //res.status(200).json({ message: `create contact` });
  res.status(200).json(saveContact);
});

//@desc get a contact
//@route GET /api/contacts/:id
//access private
const getContact = asyncHandler(async (req, res) => {
  const contact = await Contacts.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("contact not found");
  }

  if (contact.user_id != req.user.id) {
    res.status(401);
    throw new Error(
      "not authorized to access other users contacts or wrong token"
    );
  }

  //res.status(200).json({ message: `Get contact for ${req.params.id}` });
  res.status(200).json(contact);
});

//@desc edit a contact
//@route PUT /api/contacts/:id
//access public
const editContact = asyncHandler(async (req, res) => {
  const contact = await Contacts.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("contact not found");
  }

  if (contact.user_id != req.user.id) {
    res.status(401);
    throw new Error(
      "not authorized to edit other users contacts or wrong token"
    );
  }

  const updatedContact = await Contacts.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  //res.status(200).json({ message: `update contact for ${req.params.id}` });
  res.status(200).json(updatedContact);
});

//@desc delete a contact
//@route DELETE /api/contacts/:id
//access public
const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contacts.findById(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error("contact not found");
  }

  if (contact.user_id != req.user.id) {
    res.status(401);
    throw new Error(
      "not authorized to delete other users contacts or wrong token"
    );
  }

  const deletedContact = await Contacts.findByIdAndDelete(req.params.id);
  //res.status(200).json({ message: `delete contact for ${req.params.id}` });
  res.status(200).json(deletedContact);
});

module.exports = {
  getContacts,
  getContact,
  createContact,
  editContact,
  deleteContact,
};
