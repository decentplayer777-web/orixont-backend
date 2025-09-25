'use strict';

const planogramService = require('../../core/planograms/planogram.service');
const apiConstants = require('../../core/constants/api_constants');
const upload = require('../../utils/imageUploader');

exports.create = async (req, res) => {
  try {
    const userId = req.user.userId;
    const planogram = await planogramService.create({
      ...req.body,
      createdById: userId,
    });
    res.status(apiConstants.status.created).json({
      success: apiConstants.response.success,
      data: planogram,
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
    const planograms = await planogramService.getAll();
    res.json({
      success: apiConstants.response.success,
      data: planograms,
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
    const planogram = await planogramService.getById(req.params.id);
    if (!planogram) {
      return res.status(apiConstants.status.notFound).json({
        success: apiConstants.response.failure,
        message: apiConstants.error.notFound,
      });
    }
    res.json({
      success: apiConstants.response.success,
      data: planogram,
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};

exports.getByUser = async (req, res) => {
  try {
    const planograms = await planogramService.getByUser(req.params.userId);
    res.json({
      success: apiConstants.response.success,
      data: planograms,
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
    await planogramService.update(req.params.id, req.body);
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
    await planogramService.remove(req.params.id);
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
    const planograms = await planogramService.getByCompany(
      req.params.companyId
    );
    res.json({
      success: apiConstants.response.success,
      data: planograms,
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
    const count = await planogramService.getCount();
    res.json({
      success: apiConstants.response.success,
      data: { totalPlanograms: count },
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};

exports.fullUpdate = [
  upload.array(apiConstants.imageUploader.tag2, 20),
  async (req, res) => {
    try {
      const planogramId = req.params.id;

      const planogram = JSON.parse(req.body.planogram || '{}');
      const segments = JSON.parse(req.body.segments || '[]');
      const products = JSON.parse(req.body.products || '[]');

      if (req.files && req.files.length > 0) {
        req.files.forEach((file, idx) => {
          if (segments[idx]) {
            segments[idx].imageUrl =
              `${req.protocol}://${req.get('host')}/${apiConstants.imageUploader.path}/${file.filename}`;
          }
        });
      }

      const updated = await planogramService.fullUpdate(planogramId, {
        planogram,
        segments,
        products,
      });

      res.json({
        success: apiConstants.response.success,
        data: updated,
      });
    } catch (error) {
      res.status(500).json({
        success: apiConstants.response.failure,
        error: error.message,
      });
    }
  },
];
