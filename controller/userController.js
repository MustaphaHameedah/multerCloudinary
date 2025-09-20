const cloudinary = require("../config/cloudinary");
const userModel = require("../model/userModel");
const fs = require("fs");

exports.createUser = async (req, res) => {
  try {
    // Extract the required fields
    const { fullName, email, password, gender } = req.body;
    const file = req.file;
    // Check already-registered users

    const userExists = await userModel.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }
    // upload the file to cloudinary
    const result = await cloudinary.uploader.upload(file.path);
    fs.unlinkSync(file.path);

    const image = {
      url: result.secure_url,
      publicId: result.public_id,
    };
    // Create an instance of the user object
    const user = new userModel({
      fullName,
      email: email.toLowerCase(),
      password,
      gender,
      profilePicture: image,
    });

    // save changes to the database
    await user.save();

    return res.status(201).json({
      message: "User successfully registered",
      data: user,
    });
  } catch (error) {
    fs.unlinkSync(req.file.path);
    return res.status(500).json({
      message: error.message,
    });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const retrieved = await userModel.find();
    return res.status(200).json({
      message: "Users retrieved successfully",
      data: retrieved,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error retrieving users",
      error: error.message,
    });
  }
};

exports.getOne = async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await userModel.findById(userId);
    return res.status(200).json({
      message: "One user retrieved",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await userModel.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    await cloudinary.uploader.destroy(user.profilePicture.publicId);
    return res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
