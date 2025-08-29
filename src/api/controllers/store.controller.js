'use strict';

const storeService = require('../../core/stores/store.service');
const apiConstants = require('../../core/constants/api_constants');

exports.create = async (req, res) => {
  try {
    const store = await storeService.create(req.body);
    res.status(apiConstants.status.created).json({
      success: apiConstants.response.success,
      data: store,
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
    const stores = await storeService.getAll();
    res.json({
      success: apiConstants.response.success,
      data: stores,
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
    const store = await storeService.getById(req.params.id);
    if (!store) {
      return res.status(apiConstants.status.notFound).json({
        success: apiConstants.response.failure,
        message: apiConstants.error.notFound,
      });
    }
    res.json({
      success: apiConstants.response.success,
      data: store,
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
    await storeService.update(req.params.id, req.body);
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
    await storeService.remove(req.params.id);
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

exports.getByCompany = async (req, res) => {
  try {
    const stores = await storeService.getByCompany(req.params.companyId);
    res.json({
      success: apiConstants.response.success,
      data: stores,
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
    const count = await storeService.getCount();
    res.json({
      success: apiConstants.response.success,
      data: { totalStores: count },
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};
