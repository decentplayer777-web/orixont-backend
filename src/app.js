'use strict';

const express = require('express');
const app = express();
const apiConstants = require('./core/constants/api_constants');
const authConstants = require('./core/constants/auth_constants');
const path = require('path');

app.use(express.json());

const companyRoutes = require('./api/routes/company.routes');
const storeRoutes = require('./api/routes/store.routes');
const userRoutes = require('./api/routes/user.routes');
const authRoutes = require('./api/routes/auth.routes');
const planogramRoutes = require('./api/routes/planogram.routes');
const segmentRoutes = require('./api/routes/segment.routes');
const productRoutes = require('./api/routes/product.routes');

app.use(authConstants.routes.root, authRoutes);
app.use(apiConstants.basePaths.companies, companyRoutes);
app.use(apiConstants.basePaths.stores, storeRoutes);
app.use(apiConstants.basePaths.users, userRoutes);
app.use(apiConstants.basePaths.planogram, planogramRoutes);
app.use(apiConstants.basePaths.segments, segmentRoutes);
app.use(apiConstants.basePaths.products, productRoutes);
app.get(apiConstants.basePaths.health, (req, res) =>
  res.status(apiConstants.status.ok).send(apiConstants.success.ok)
);
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

module.exports = app;
