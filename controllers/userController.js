const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const User = require("../models/userModel");
const jwt = require("jsonwebtoken");


//@desc Register a user
//@route POST /api/users/register
//access public
const registerUser = asyncHandler(async (req, res) => {
  let { username, email, password } = req.body;

  //check if all fields are available
  if (!username || !email || !password) {
    res.status(400);
    throw new Error("All fields are mandatory");
  }

  //check if user is already available _ email
  const userAvailable = await User.findOne({ email });
  if (userAvailable) {
    res.status(400);
    throw new Error("User already exist");
  }

  //hashing password using bcrypt and storing in DB
  const hashedPassword = await bcrypt.hash(password, 10);
  //console.log(hashedPassword);

  const newUser = new User({
    username,
    email,
    password: hashedPassword,
  });

  const user = await newUser.save();
  console.log("user created sucessfully");
  if (user) {
    res.status(200).json({ _id: user.id, email: user.email });
  } else {
    res.status(400).json("User data is not valid"); //when we are not able to create user
  }
});

//@desc Login a user
//@route POST /api/users/login
//access public
const loginUser = asyncHandler(async (req, res) => {
  //check if all fields are filled
  let { email, password } = req.body;
  if ((!email || !password)) {
    res.status(400);
    throw new Error("All fileds are mandatory");
  }

  //chek if user exist
  const user = await User.findOne({ email });
  if (user && (await bcrypt.compare(password, user.password))) {
    //create jwt_access token
    const accessToken = jwt.sign(
      //user details, accessTokenSecret, expiration
      {
        user: {
          username: user.username,
          email: user.email,
          id: user.id,
        },
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "10m" }
    );
    res.status(200).json(accessToken);
  }else{
    res.status(401);
    throw new Error('email or password is not valid');
  }
  //res.status(200).json({ message: "login user" });
});

//@desc Current user info
//@route GET /api/users/current
//access private
const currentUser = asyncHandler(async (req, res) => {
  res.status(200).json(req.user);
});

module.exports = { registerUser, loginUser, currentUser };
