const fs = require('fs');

// Your deployed API base URL
const baseUrl = 'http://orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com';

// Define your API endpoints with sample data
const endpoints = [
  {
    name: 'Health Check',
    request: {
      method: 'GET',
      header: [],
      url: {
        raw: `${baseUrl}/health`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['health']
      }
    }
  },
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
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'auth', 'login']
      }
    }
  },
  {
    name: 'Companies - Get All',
    request: {
      method: 'GET',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        }
      ],
      url: {
        raw: `${baseUrl}/api/companies`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'companies']
      }
    }
  },
  {
    name: 'Companies - Create',
    request: {
      method: 'POST',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        },
        {
          key: 'Content-Type',
          value: 'application/json'
        }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Sample Company',
          email: 'company@example.com',
          location: 'New York, USA',
          phoneNumber: '+1-555-0123',
          address: '123 Business Street, NY 10001',
          bio: 'A leading technology company specializing in innovative solutions'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/companies`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'companies']
      }
    }
  },
  {
    name: 'Companies - Get By ID',
    request: {
      method: 'GET',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        }
      ],
      url: {
        raw: `${baseUrl}/api/companies/{{company_id}}`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'companies', '{{company_id}}']
      }
    }
  },
  {
    name: 'Companies - Update',
    request: {
      method: 'PUT',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        },
        {
          key: 'Content-Type',
          value: 'application/json'
        }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Updated Company Name',
          email: 'updated@company.com',
          location: 'Los Angeles, USA',
          phoneNumber: '+1-555-0456',
          address: '456 Corporate Avenue, LA 90210',
          bio: 'Updated company bio with new information'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/companies/{{company_id}}`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'companies', '{{company_id}}']
      }
    }
  },
  {
    name: 'Companies - Delete',
    request: {
      method: 'DELETE',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        }
      ],
      url: {
        raw: `${baseUrl}/api/companies/{{company_id}}`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'companies', '{{company_id}}']
      }
    }
  },
  {
    name: 'Stores - Get All',
    request: {
      method: 'GET',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        }
      ],
      url: {
        raw: `${baseUrl}/api/stores`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'stores']
      }
    }
  },
  {
    name: 'Stores - Create',
    request: {
      method: 'POST',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        },
        {
          key: 'Content-Type',
          value: 'application/json'
        }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Sample Store',
          email: 'store@example.com',
          contact: '+1-555-0789',
          address: '789 Retail Boulevard, NY 10002',
          bio: 'A modern retail store offering quality products and excellent service',
          companyId: '{{company_id}}'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/stores`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'stores']
      }
    }
  },
  {
    name: 'Stores - Get By ID',
    request: {
      method: 'GET',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        }
      ],
      url: {
        raw: `${baseUrl}/api/stores/{{store_id}}`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'stores', '{{store_id}}']
      }
    }
  },
  {
    name: 'Stores - Update',
    request: {
      method: 'PUT',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        },
        {
          key: 'Content-Type',
          value: 'application/json'
        }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Updated Store Name',
          email: 'updated@store.com',
          contact: '+1-555-0321',
          address: '321 New Street, NY 10003',
          bio: 'Updated store bio with new information'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/stores/{{store_id}}`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'stores', '{{store_id}}']
      }
    }
  },
  {
    name: 'Stores - Delete',
    request: {
      method: 'DELETE',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        }
      ],
      url: {
        raw: `${baseUrl}/api/stores/{{store_id}}`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'stores', '{{store_id}}']
      }
    }
  },
  {
    name: 'Stores - Get By Company',
    request: {
      method: 'GET',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        }
      ],
      url: {
        raw: `${baseUrl}/api/companies/{{company_id}}/stores`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'companies', '{{company_id}}', 'stores']
      }
    }
  },
  {
    name: 'Users - Get All',
    request: {
      method: 'GET',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        }
      ],
      url: {
        raw: `${baseUrl}/api/users`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'users']
      }
    }
  },
  {
    name: 'Users - Create',
    request: {
      method: 'POST',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        },
        {
          key: 'Content-Type',
          value: 'application/json'
        }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123',
          contact: '+1-555-0654',
          address: '654 Employee Street, NY 10004',
          bio: 'A dedicated employee with excellent skills',
          companyId: '{{company_id}}'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/users`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'users']
      }
    }
  },
  {
    name: 'Users - Get By ID',
    request: {
      method: 'GET',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        }
      ],
      url: {
        raw: `${baseUrl}/api/users/{{user_id}}`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'users', '{{user_id}}']
      }
    }
  },
  {
    name: 'Users - Update',
    request: {
      method: 'PUT',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        },
        {
          key: 'Content-Type',
          value: 'application/json'
        }
      ],
      body: {
        mode: 'raw',
        raw: JSON.stringify({
          name: 'Updated User Name',
          email: 'updated@user.com',
          contact: '+1-555-0987',
          address: '987 New Address, NY 10005',
          bio: 'Updated user bio with new information'
        }, null, 2)
      },
      url: {
        raw: `${baseUrl}/api/users/{{user_id}}`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'users', '{{user_id}}']
      }
    }
  },
  {
    name: 'Users - Delete',
    request: {
      method: 'DELETE',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        }
      ],
      url: {
        raw: `${baseUrl}/api/users/{{user_id}}`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'users', '{{user_id}}']
      }
    }
  },
  {
    name: 'Users - Get By Company',
    request: {
      method: 'GET',
      header: [
        {
          key: 'Authorization',
          value: 'Bearer {{auth_token}}'
        }
      ],
      url: {
        raw: `${baseUrl}/api/companies/{{company_id}}/users`,
        protocol: 'http',
        host: ['orixontbackend-env.eba-xsdenfhv.us-west-2.elasticbeanstalk.com'],
        path: ['api', 'companies', '{{company_id}}', 'users']
      }
    }
  }
];

// Create Postman collection structure
const collection = {
  info: {
    name: 'Orixont Backend API - Deployed',
    description: 'Complete API collection for Orixont Backend deployed on AWS Elastic Beanstalk',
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
      description: 'Store ID for store operations'
    },
    {
      key: 'user_id',
      value: '',
      type: 'string',
      description: 'User ID for user operations'
    }
  ],
  item: endpoints.map(endpoint => ({
    name: endpoint.name,
    request: endpoint.request
  }))
};

// Write to file
fs.writeFileSync('orixont-api-deployed.json', JSON.stringify(collection, null, 2));

console.log('✅ Deployed Postman collection generated successfully!');
console.log('📁 File: orixont-api-deployed.json');
console.log('�� Base URL: ' + baseUrl);
console.log('📋 Import this file into Postman');
console.log('\n🔑 Variables to set:');
console.log('   - auth_token: Your JWT token after login');
console.log('   - company_id: Company ID for creating stores/users');
console.log('   - store_id: Store ID for store operations');
console.log('   - user_id: User ID for user operations');
console.log('\n📝 Usage:');
console.log('   1. Run "Health Check" first to verify connection');
console.log('   2. Run "Auth - Login" to get auth_token');
console.log('   3. Create a company to get company_id');
console.log('   4. Use these IDs in other API calls');