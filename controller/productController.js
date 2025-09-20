const cloudinary = require("../config/cloudinary");
const productModel = require("../model/productModel");
const fs = require("fs");

exports.addProduct = async (req, res) => {
  try {
    const { name, description, price } = req.body;
    const files = req.files;

    const imageDetails = [];

    for (const image of files) {
      console.log("Image: ", image);

      const result = await cloudinary.uploader.upload(image.path);
      const fileInfo = {
        url: result.secure_url,
        publicId: result.public_id,
      };
      imageDetails.push(fileInfo);
      fs.unlinkSync(image.path);
    }

    const product = new productModel({
      name,
      description,
      price,
      image: imageDetails,
    });
    // save doc to DB

    await product.save();
    return res.status(201).json({
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

exports.getAll = async (req, res) => {
  try {
    const retrieved = await productModel.find();
    return res.status(200).json({
      message: "All products successfully retrieved",
      data: retrieved,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error retrieving all products",
      error: error.message,
    });
  }
};

exports.getOneProduct = async (req, res) => {
  const { prodId } = req.params;
  try {
    const retrievedUser = await productModel.findById(prodId);
    if (!retrievedUser) {
      return res.status(404).json({
        message: "Product not found",
      });
    } else {
      return res.status(200).json({
        message: "A product successfully retrieved",
        data: retrievedUser,
      });
    }
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateProd = async (req, res) => {
  const id = req.params;
  const { name, description, price } = req.body;
  try {
    // finding a user by the id
    const user = await productModel.findById(id);
    // check if he user is found or not

    if (!user) {
      for (const image of files) {
        fs.unlinkSync(image.path);
      }
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const oldImgIds = user.image?.map((el) => el.id);

    const imageArray = [];

    for (const image of files) {
      const imageSource = await cloudinary.uploader.upload(image.path);
      const images = {
        url: imageSource.secure_url,
        publicId: imageSource.public_id,
      };

      imageArray.push(images);

      fs.unlinkSync(image.path);
    }

    // update product
    const data = {
      name,
      description,
      price,
      image: imageArray,
    };

    const updatedProd = await productModel.findByIdAndUpdate(id, data, {
      new: true,
    });

    for (const id of oldImgIds) {
      await cloudinary.uploader.destroy(id);
    }

    // if (req.files && req.files[0]) {
    //   // getting the old file path
    //   const oldFilePaths = product.image;
    //   //   getting the new file path
    //   const newFilePaths = req.files.map((el) => el.path);
    //   //   check if the old file path exists and delete it
    //   oldFilePaths.forEach((el) => {
    //     const checkFile = fs.existsSync(el);
    //     if (checkFile) {
    //       fs.unlinkSync(el);
    //     }
    //   });
    //   data.image = newFilePaths;
    // }
    // instantiate the new product
    // return a success response
    return res.status(200).json({
      message: "Product updated successfully",
      data: updatedProd,
    });
  } catch (error) {
    for (const image of files) {
      fs.unlink(image.path);
    }
    return res.status(500).json({
      message: error.message,
    });
  }
};
