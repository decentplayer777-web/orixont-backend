'use strict';

const apiConstants = {
  status: {
    ok: 200,
    created: 201,
    notFound: 404,
    serverError: 500,
  },

  imageUploader: {
    tag: 'image',
    path: 'uploads',
    tag2: 'segmentImages',
  },

  segmentParser: {
    height: 'height',
    length: 'length',
    baseHeight: 'baseHeight',
    depth: 'depth',
    noOfShelves: 'noOfShelves',
  },

  success: {
    created: 'Resource created successfully',
    updated: 'Updated successfully',
    deleted: 'Deleted successfully',
    fetched: 'Resource fetched successfully',
    ok: 'OK',
  },

  error: {
    notFound: 'Not found',
    serverError: 'Internal server error',
    validationError: 'Validation error',
    unauthorized: 'Unauthorized',
    forbidden: 'Forbidden',
  },

  response: { success: true, failure: false },

  basePaths: {
    companies: '/api/companies',
    stores: '/api/stores',
    users: '/api/users',
    planogram: '/api/planograms',
    segments: '/api/segments',
    products: '/api/products',
    health: '/health',
  },

  routes: {
    root: '/',
    byId: '/:id',
    byUser: '/user/:userId',
    byCompany: '/company/:companyId',
    stores: '/:id/stores',
    users: '/:id/users',
    count: '/count',
    bySegment: '/by-segment/:segmentId',
    byPlanogram: '/by-planogram/:planogramId',
    fullUpdate: '/:id/full-update',
  },

  methods: { post: 'POST', get: 'GET', put: 'PUT', delete: 'DELETE' },
};

module.exports = apiConstants;
