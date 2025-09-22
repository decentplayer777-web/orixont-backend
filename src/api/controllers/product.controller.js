'use strict';
const productService = require('../../core/products/product.service');
const apiConstants = require('../../core/constants/api_constants');

exports.create = async (req, res) => {
  try {
    const product = await productService.create(req.body);
    res.status(apiConstants.status.created).json({
      success: apiConstants.response.success,
      data: product,
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};

exports.getAll = async (req, res) => {
  try {
    const products = await productService.getAll();
    res.json({
      success: apiConstants.response.success,
      data: products,
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};

exports.getById = async (req, res) => {
  try {
    const product = await productService.getById(req.params.id);
    if (!product) {
      return res.status(apiConstants.status.notFound).json({
        success: apiConstants.response.failure,
        message: apiConstants.error.notFound,
      });
    }
    res.json({
      success: apiConstants.response.success,
      data: product,
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};

exports.update = async (req, res) => {
  try {
    await productService.update(req.params.id, req.body);
    res.json({
      success: apiConstants.response.success,
      message: apiConstants.success.updated,
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};

exports.remove = async (req, res) => {
  try {
    await productService.remove(req.params.id);
    res.json({
      success: apiConstants.response.success,
      message: apiConstants.success.deleted,
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};

exports.getBySegment = async (req, res) => {
  try {
    const products = await productService.getBySegment(req.params.segmentId);
    res.json({
      success: apiConstants.response.success,
      data: products,
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};

exports.getByPlanogram = async (req, res) => {
  try {
    const products = await productService.getByPlanogram(
      req.params.planogramId
    );
    res.json({
      success: apiConstants.response.success,
      data: products,
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};

exports.getCount = async (req, res) => {
  try {
    const count = await productService.getCount();
    res.json({
      success: apiConstants.response.success,
      data: { totalProducts: count },
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};
