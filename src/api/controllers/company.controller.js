'use strict';

const companyService = require('../../core/companies/company.service');
const apiConstants = require('../../core/constants/api_constants');
const storeService = require('../../core/stores/store.service');
const userService = require('../../core/users/user.service');
const upload = require('../../utils/imageUploader');

exports.create = [
  upload.single(apiConstants.imageUploader.tag),
  async (req, res) => {
    try {
      let imageUrl = null;
      if (req.file) {
        imageUrl = `${req.protocol}://${req.get('host')}/${apiConstants.imageUploader.uploadPath}/${req.file.filename}`;
      }

      const company = await companyService.create({
        ...req.body,
        imageUrl,
      });

      res.status(apiConstants.status.created).json({
        success: apiConstants.response.success,
        data: company,
      });
    } catch (error) {
      res.status(apiConstants.status.serverError).json({
        success: apiConstants.response.failure,
        error: error.message,
      });
    }
  },
];

exports.getAll = async (req, res) => {
  try {
    const companies = await companyService.getAll();
    res.json({
      success: apiConstants.response.success,
      data: companies,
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
    const company = await companyService.getById(req.params.id);
    if (!company) {
      return res.status(apiConstants.status.notFound).json({
        success: apiConstants.response.failure,
        message: apiConstants.error.notFound,
      });
    }
    res.json({
      success: apiConstants.response.success,
      data: company,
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
    await companyService.update(req.params.id, req.body);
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
    await companyService.remove(req.params.id);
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

exports.getStores = async (req, res) => {
  try {
    const stores = await storeService.getByCompany(req.params.id);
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

exports.getUsers = async (req, res) => {
  try {
    const users = await userService.getByCompany(req.params.id);
    res.json({
      success: apiConstants.response.success,
      data: users,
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
    const count = await companyService.getCount();
    res.json({
      success: apiConstants.response.success,
      data: { totalCompanies: count },
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};
