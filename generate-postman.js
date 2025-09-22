const fs = require('fs');

// Your API base URL
const baseUrl = 'http://localhost:3000';

// Define your API endpoints with sample data
const endpoints = [
  {
    name: 'Auth - Login',
    request: {
      method: 'POST',
      header: [
        {
          key: 'Content-Type',
          value: 'application/json'
        }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          email: 'admin@orixont.com',
          password: 'Admin@123456'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/auth/login`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'auth', 'login']
      }
    }
  },

  // ---------------- COMPANY ----------------
  {
    name: 'Companies - Get All',
    request: {
      method: 'GET',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/companies`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'companies']
      }
    }
  },
  {
    name: 'Companies - Get Count',
    request: {
      method: 'GET',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/companies/count`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'companies', 'count']
      }
    }
  },
  {
    name: 'Companies - Get By ID',
    request: {
      method: 'GET',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/companies/{{company_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'companies', '{{company_id}}']
      }
    }
  },
  {
    name: 'Companies - Create',
    request: {
      method: 'POST',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Sample Company',
          client: 'John Doe',
          email: 'company@example.com',
          location: 'New York',
          phone: '+1-555-0123',
          description: 'A sample company',
          imageUrl: 'http://example.com/image.png'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/companies`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'companies']
      }
    }
  },
  {
    name: 'Companies - Update',
    request: {
      method: 'PUT',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Updated Company Name',
          client: 'Jane Doe',
          email: 'updated@example.com',
          location: 'Los Angeles',
          phone: '+1-555-0456',
          description: 'Updated description',
          imageUrl: 'http://example.com/new-image.png'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/companies/{{company_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'companies', '{{company_id}}']
      }
    }
  },
  {
    name: 'Companies - Delete',
    request: {
      method: 'DELETE',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/companies/{{company_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'companies', '{{company_id}}']
      }
    }
  },

  // ---------------- STORE ----------------
  {
    name: 'Stores - Get All',
    request: {
      method: 'GET',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/stores`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'stores']
      }
    }
  },
  {
    name: 'Stores - Get Count',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/stores/count`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'stores', 'count']
      }
    }
  },
  {
    name: 'Stores - Get By ID',
    request: {
      method: 'GET',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/stores/{{store_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'stores', '{{store_id}}']
      }
    }
  },
  {
    name: 'Stores - Create',
    request: {
      method: 'POST',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Sample Store',
          email: 'store@example.com',
          phone: '+1-555-0789',
          location: 'New York',
          description: 'A sample store',
          companyId: '{{company_id}}'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/stores`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'stores']
      }
    }
  },
  {
    name: 'Stores - Update',
    request: {
      method: 'PUT',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Updated Store Name',
          email: 'updated@store.com',
          phone: '+1-555-0321',
          location: 'Los Angeles',
          description: 'Updated store description'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/stores/{{store_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'stores', '{{store_id}}']
      }
    }
  },
  {
    name: 'Stores - Delete',
    request: {
      method: 'DELETE',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/stores/{{store_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'stores', '{{store_id}}']
      }
    }
  },
  {
    name: 'Stores - Get By Company',
    request: {
      method: 'GET',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/companies/{{company_id}}/stores`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'companies', '{{company_id}}', 'stores']
      }
    }
  },

  // ---------------- USER ----------------
  {
    name: 'Users - Get All',
    request: {
      method: 'GET',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/users`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'users']
      }
    }
  },
  {
    name: 'Users - Get Count',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/users/count`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'users', 'count']
      }
    }
  },
  {
    name: 'Users - Get By ID',
    request: {
      method: 'GET',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/users/{{user_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'users', '{{user_id}}']
      }
    }
  },
  {
    name: 'Users - Create',
    request: {
      method: 'POST',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123',
          phone: '+1-555-0654',
          companyId: '{{company_id}}'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/users`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'users']
      }
    }
  },
  {
    name: 'Users - Update',
    request: {
      method: 'PUT',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Updated User Name',
          email: 'updated@user.com',
          phone: '+1-555-0987'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/users/{{user_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'users', '{{user_id}}']
      }
    }
  },
  {
    name: 'Users - Delete',
    request: {
      method: 'DELETE',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/users/{{user_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'users', '{{user_id}}']
      }
    }
  },
  {
    name: 'Users - Get By Company',
    request: {
      method: 'GET',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/companies/{{company_id}}/users`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'companies', '{{company_id}}', 'users']
      }
    }
  },

  // ---------------- PLANOGRAM ----------------
  {
    name: 'Planograms - Get All',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/planograms`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'planograms']
      }
    }
  },
  {
    name: 'Planograms - Get By ID',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/planograms/{{planogram_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'planograms', '{{planogram_id}}']
      }
    }
  },
  {
    name: 'Planograms - Create',
    request: {
      method: 'POST',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Sample Planogram',
          numSegments: 5,
          storeId: '{{store_id}}'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/planograms`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'planograms']
      }
    }
  },
  {
    name: 'Planograms - Update',
    request: {
      method: 'PUT',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Updated Planogram Name',
          numSegments: 8
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/planograms/{{planogram_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'planograms', '{{planogram_id}}']
      }
    }
  },
  {
    name: 'Planograms - Delete',
    request: {
      method: 'DELETE',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/planograms/{{planogram_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'planograms', '{{planogram_id}}']
      }
    }
  },
  {
    name: 'Planograms - Get By Store',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/stores/{{store_id}}/planograms`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'stores', '{{store_id}}', 'planograms']
      }
    }
  },
    {
    name: 'Planograms - Get Count',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/planograms/count`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'planograms', 'count']
      }
    }
  },

  // ---------------- SEGMENT ----------------
  {
    name: 'Segments - Get All',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/segments`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'segments']
      }
    }
  },
  {
    name: 'Segments - Get By ID',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/segments/{{segment_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'segments', '{{segment_id}}']
      }
    }
  },
  {
    name: 'Segments - Create',
    request: {
      method: 'POST',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          height: 10.5,
          length: 20.0,
          baseHeight: 2.0,
          depth: 5.0,
          planogramId: '{{planogram_id}}'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/segments`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'segments']
      }
    }
  },
  {
    name: 'Segments - Update',
    request: {
      method: 'PUT',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          height: 12.0,
          length: 25.0,
          baseHeight: 3.0,
          depth: 6.0
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/segments/{{segment_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'segments', '{{segment_id}}']
      }
    }
  },
  {
    name: 'Segments - Delete',
    request: {
      method: 'DELETE',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/segments/{{segment_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'segments', '{{segment_id}}']
      }
    }
  },
  {
    name: 'Segments - Get By Planogram',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/planograms/{{planogram_id}}/segments`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'planograms', '{{planogram_id}}', 'segments']
      }
    }
  },

    // ---------------- PRODUCT ----------------
  {
    name: 'Products - Get All',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/products`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'products']
      }
    }
  },
  {
    name: 'Products - Get By ID',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/products/{{product_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'products', '{{product_id}}']
      }
    }
  },
  {
    name: 'Products - Create',
    request: {
      method: 'POST',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Sample Product',
          sku: 'PROD-001',
          price: 9.99,
          width: 2.0,
          height: 5.0,
          depth: 1.5,
          imageUrl: 'http://example.com/product.png',
          segmentId: '{{segment_id}}'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/products`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'products']
      }
    }
  },
  {
    name: 'Products - Update',
    request: {
      method: 'PUT',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' },
        { key: 'Content-Type', value: 'application/json' }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Updated Product',
          sku: 'PROD-001-UPDATED',
          price: 12.99,
          width: 2.5,
          height: 5.5,
          depth: 1.8,
          imageUrl: 'http://example.com/product-updated.png'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/products/{{product_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'products', '{{product_id}}']
      }
    }
  },
  {
    name: 'Products - Delete',
    request: {
      method: 'DELETE',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/products/{{product_id}}`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'products', '{{product_id}}']
      }
    }
  },
  {
    name: 'Products - Get By Segment',
    request: {
      method: 'GET',
      header: [{ key: 'Authorization', value: 'Bearer {{auth_token}}' }],
      url: {
        raw: `${baseUrl}/api/segments/{{segment_id}}/products`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'segments', '{{segment_id}}', 'products']
      }
    }
  },
    {
    name: 'Products - Get Count',
    request: {
      method: 'GET',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/products/count`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'products', 'count']
      }
    }
  },
  {
    name: 'Products - Get By Planogram',
    request: {
      method: 'GET',
      header: [
        { key: 'Authorization', value: 'Bearer {{auth_token}}' }
      ],
      url: {
        raw: `${baseUrl}/api/planograms/{{planogram_id}}/products`,
        protocol: 'http',
        host: ['localhost'],
        port: '3000',
        path: ['api', 'planograms', '{{planogram_id}}', 'products']
      }
    }
  }

];

// Create Postman collection structure
const collection = {
  info: {
    name: 'Orixont Backend API - Complete Schema',
    description: 'Complete API collection for Orixont Backend with ALL fields from Prisma schema',
    schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'
  },
  variable: [
    {
      key: 'base_url',
      value: baseUrl,
      type: 'string'
    },
    {
      key: 'auth_token',
      value: '',
      type: 'string',
      description: 'JWT token received after login'
    },
    {
      key: 'company_id',
      value: '',
      type: 'string',
      description: 'Company ID for creating stores and users'
    },
    {
      key: 'store_id',
      value: '',
      type: 'string',
      description: 'Store ID for planograms and store operations'
    },
    {
      key: 'user_id',
      value: '',
      type: 'string',
      description: 'User ID for user operations'
    },
    {
      key: 'planogram_id',
      value: '',
      type: 'string',
      description: 'Planogram ID for creating segments and planogram operations'
    },
    {
      key: 'segment_id',
      value: '',
      type: 'string',
      description: 'Segment ID for segment operations'
    },
    {
      key: 'product_id',
      value: '',
      type: 'string',
      description: 'Product ID for product operations'
    }
  ],
  item: endpoints.map(endpoint => ({
    name: endpoint.name,
    request: endpoint.request
  }))
};

// Write to file
fs.writeFileSync('orixont-api-collection-complete.json', JSON.stringify(collection, null, 2));

console.log('✅ Complete Postman collection generated successfully!');
console.log('📁 File: orixont-api-collection-complete.json');
console.log('📋 Import this file into Postman');
console.log('\n🔑 Variables to set:');
console.log('   - auth_token: Your JWT token after login');
console.log('   - company_id: Company ID for creating stores/users');
console.log('   - store_id: Store ID for planogram creation and store operations');
console.log('   - user_id: User ID for user operations');
console.log('   - planogram_id: Planogram ID for creating segments and planogram operations');
console.log('   - segment_id: Segment ID for segment operations');
console.log('   - product_id: Product ID for product operations');

console.log('\n📝 Complete Schema Fields:');
console.log('   Companies: name, client, email, location, phone, description, imageUrl');
console.log('   Stores: name, email, phone, location, description, companyId');
console.log('   Users: name, email, password, phone, companyId');
console.log('   Planograms: name, numSegments, storeId');
console.log('   Segments: height, length, baseHeight, depth, planogramId');
console.log('   Products: name, sku, price, width, height, depth, imageUrl, segmentId');

console.log('\n📝 Usage:');
console.log('   1. Run login API first to get auth_token');
console.log('   2. Create a company to get company_id');
console.log('   3. Create a store under the company to get store_id');
console.log('   4. Create a planogram under the store to get planogram_id');
console.log('   5. Create segments under the planogram to get segment_id');
console.log('   6. Use these IDs in other API calls accordingly');
