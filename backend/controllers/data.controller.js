import mongoose from "mongoose";
import { Admin } from "../models/data.model.js";

const productCreate = async (req, res) => {
  try {
    const { h, price, l1, l2, l3, l4, l5 } = req.body;
    const productData = await Admin.create({ h, price, l1, l2, l3, l4, l5 });
    return res.status(201).json({
      data: productData,
      message: "Data created successfully",
      status: true,
    });
  } catch (err) {
    const statusCode = err.name === "ValidationError" ? 400 : 500;
    return res
      .status(statusCode)
      .json({ data: null, message: err.message, status: false });
  }
};

const productUpdate = async (req, res) => {
  try {
    const { id } = req.query;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ data: null, message: "Invalid product ID", status: false });
    }

    const { h, price, l1, l2, l3, l4, l5 } = req.body;
    const updatedProduct = await Admin.findByIdAndUpdate(
      id,
      { $set: { h, price, l1, l2, l3, l4, l5 } },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res
        .status(404)
        .json({ data: null, message: "Product not found", status: false });
    }

    return res.status(200).json({
      data: updatedProduct,
      message: "Data updated successfully",
      status: true,
    });
  } catch (err) {
    const statusCode = err.name === "ValidationError" ? 400 : 500;
    return res
      .status(statusCode)
      .json({ data: null, message: err.message, status: false });
  }
};

const productGetOne = async (req, res) => {
  try {
    const { id } = req.query;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ data: null, message: "Invalid product ID", status: false });
    }

    const productData = await Admin.findById(id);
    if (!productData) {
      return res
        .status(404)
        .json({ data: null, message: "Product not found", status: false });
    }

    return res.status(200).json({
      data: productData,
      message: "Data fetched successfully by id",
      status: true,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ data: null, message: err.message, status: false });
  }
};

const productGetAll = async (req, res) => {
  try {
    const productData = await Admin.find().sort({ createdAt: 1 });
    return res.status(200).json({
      data: productData,
      message: "Data fetched successfully",
      status: true,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ data: null, message: err.message, status: false });
  }
};

const productDeleteOne = async (req, res) => {
  try {
    const { id } = req.query;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ data: null, message: "Invalid product ID", status: false });
    }

    const deletedProduct = await Admin.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res
        .status(404)
        .json({ data: null, message: "Product not found", status: false });
    }

    return res.status(200).json({
      data: deletedProduct,
      message: "Data deleted successfully by id",
      status: true,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ data: null, message: err.message, status: false });
  }
};

const productDeleteAll = async (req, res) => {
  try {
    const productData = await Admin.deleteMany({});
    return res.status(200).json({
      data: productData,
      message: "All data deleted successfully",
      status: true,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ data: null, message: err.message, status: false });
  }
};

export {
  productCreate,
  productDeleteAll,
  productDeleteOne,
  productGetAll,
  productGetOne,
  productUpdate,
};
