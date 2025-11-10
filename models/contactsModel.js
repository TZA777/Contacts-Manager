const mongoose = require("mongoose");
const { Schema } = mongoose;

const contactsSchmea = new Schema(
  {
    user_id:{
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User"
    },
    name: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      require: true,
    },
    phone: {
      type: Number,
      require:true,
    },
  },
  {
    timestamps: true,
  }
);

const contactsModel = mongoose.model("Contacts", contactsSchmea);

module.exports = contactsModel;
