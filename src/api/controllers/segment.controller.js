'use strict';
const segmentService = require('../../core/segment/segment.service');
const apiConstants = require('../../core/constants/api_constants');
const upload = require('../../utils/imageUploader');

const parseNumericFields = body => {
  const fields = [
    apiConstants.segmentParser.height,
    apiConstants.segmentParser.length,
    apiConstants.segmentParser.baseHeight,
    apiConstants.segmentParser.depth,
    apiConstants.segmentParser.noOfShelves,
  ];
  const parsed = { ...body };
  fields.forEach(f => {
    if (parsed[f] !== undefined) {
      parsed[f] = parseFloat(parsed[f]);
    }
  });
  return parsed;
};

exports.create = [
  upload.single(apiConstants.imageUploader.tag),
  async (req, res) => {
    try {
      let imageUrl = null;
      if (req.file) {
        imageUrl = `${req.protocol}://${req.get('host')}/${apiConstants.imageUploader.path}/${req.file.filename}`;
      }

      const data = parseNumericFields(req.body);
      const segment = await segmentService.create({
        ...data,
        imageUrl,
      });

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
  },
];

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

exports.update = [
  upload.single(apiConstants.imageUploader.tag),
  async (req, res) => {
    try {
      const segmentId = req.params.id;
      const updateData = parseNumericFields(req.body);

      const hasNewImage = !!req.file;
      const shouldRemoveImage = req.body.removeImage === 'true';
      const shouldPreserveImage = !!req.body.preserveImageUrl;

      if (hasNewImage) {
        updateData.imageUrl = `${req.protocol}://${req.get('host')}/${apiConstants.imageUploader.path}/${req.file.filename}`;
      } else if (shouldRemoveImage) {
        updateData.imageUrl = null;
      } else if (shouldPreserveImage) {
        const existing = await segmentService.getById(segmentId);
        updateData.imageUrl = existing?.imageUrl || null;
      } else {
        delete updateData.imageUrl;
      }

      delete updateData.removeImage;
      delete updateData.preserveImageUrl;

      const updatedSegment = await segmentService.update(segmentId, updateData);

      res.json({
        success: apiConstants.response.success,
        message: apiConstants.success.updated,
        data: updatedSegment,
      });
    } catch (error) {
      res.status(apiConstants.status.serverError).json({
        success: apiConstants.response.failure,
        error: error.message,
      });
    }
  },
];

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
