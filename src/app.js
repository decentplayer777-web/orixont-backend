'use strict';

const express = require('express');
const app = express();
const apiConstants = require('./core/constants/api_constants');

app.use(express.json());

const companyRoutes = require('./api/routes/company.routes');
const storeRoutes = require('./api/routes/store.routes');
const userRoutes = require('./api/routes/user.routes');

app.use(apiConstants.basePaths.companies, companyRoutes);
app.use(apiConstants.basePaths.stores, storeRoutes);
app.use(apiConstants.basePaths.users, userRoutes);

module.exports = app;
