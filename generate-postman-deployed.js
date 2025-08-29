const fs = require('fs');

// Deployed API base URL
const baseUrl = 'http://orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com';

// Import your existing local endpoints array
const localEndpoints = require('./orixont-api-collection-complete.json').item;

// Update all URLs and sample data for deployment
const deployedEndpoints = localEndpoints.map(ep => {
  // Clone the endpoint to avoid mutating original
  const newEp = JSON.parse(JSON.stringify(ep));

  // Update raw URL
  if (newEp.request.url.raw) {
    newEp.request.url.raw = newEp.request.url.raw.replace(/http:\/\/localhost:3000/g, baseUrl);
  }

  // Update host array
  if (newEp.request.url.host) {
    newEp.request.url.host = [baseUrl.replace(/^https?:\/\//, '')];
  }

  // Update sample data fields if needed (optional)
  if (newEp.request.body?.raw) {
    let body = JSON.parse(newEp.request.body.raw);

    // Example: rename local fields to deployed fields
    if (body.phone) body.contact = body.phone, delete body.phone;
    if (body.description) body.bio = body.description, delete body.description;
    if (body.location) body.address = body.location, delete body.location;

    newEp.request.body.raw = JSON.stringify(body, null, 2);
  }

  return newEp;
});

// Create Postman collection
const collection = {
  info: {
    name: 'Orixont Backend API - Deployed',
    description: 'Complete API collection for Orixont Backend deployed on AWS Elastic Beanstalk',
    schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'
  },
  variable: [
    { key: 'base_url', value: baseUrl, type: 'string' },
    { key: 'auth_token', value: '', type: 'string', description: 'JWT token after login' },
    { key: 'company_id', value: '', type: 'string', description: 'Company ID for stores/users' },
    { key: 'store_id', value: '', type: 'string', description: 'Store ID for operations' },
    { key: 'user_id', value: '', type: 'string', description: 'User ID for operations' },
    { key: 'planogram_id', value: '', type: 'string', description: 'Planogram ID' },
    { key: 'segment_id', value: '', type: 'string', description: 'Segment ID' }
  ],
  item: deployedEndpoints
};

// Write to file
fs.writeFileSync('orixont-api-deployed-complete.json', JSON.stringify(collection, null, 2));
console.log('✅ Deployed Postman collection generated successfully!');
console.log('📁 File: orixont-api-deployed-complete.json');
console.log('📋 Import this file into Postman and set your variables');
