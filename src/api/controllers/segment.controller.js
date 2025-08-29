'use strict';
const segmentService = require('../../core/segment/segment.service');
const apiConstants = require('../../core/constants/api_constants');

exports.create = async (req, res) => {
  try {
    const segment = await segmentService.create(req.body);
    res.status(apiConstants.status.created).json({
      success: apiConstants.response.success,
      data: segment,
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
    const segments = await segmentService.getAll();
    res.json({
      success: apiConstants.response.success,
      data: segments,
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
    const segment = await segmentService.getById(req.params.id);
    if (!segment) {
      return res.status(apiConstants.status.notFound).json({
        success: apiConstants.response.failure,
        message: apiConstants.error.notFound,
      });
    }
    res.json({
      success: apiConstants.response.success,
      data: segment,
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
    await segmentService.update(req.params.id, req.body);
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
    await segmentService.remove(req.params.id);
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

exports.getByPlanogram = async (req, res) => {
  try {
    const segments = await segmentService.getByPlanogram(
      req.params.planogramId
    );
    res.json({
      success: apiConstants.response.success,
      data: segments,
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
    const count = await segmentService.getCount();
    res.json({
      success: apiConstants.response.success,
      data: { totalSegments: count },
    });
  } catch (error) {
    res.status(apiConstants.status.serverError).json({
      success: apiConstants.response.failure,
      error: error.message,
    });
  }
};
