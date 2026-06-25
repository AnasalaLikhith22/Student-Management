const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',

    info: {
      title: 'Student Management API',
      version: '1.0.0',
      description: 'Student Management System API Documentation',
    },

    servers: [
      {
        url: 'http://localhost:5000',
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },

      schemas: {
        RegisterUser: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: {
              type: 'string',
            },
            email: {
              type: 'string',
            },
            password: {
              type: 'string',
            },
          },
        },

        LoginUser: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
            },
            password: {
              type: 'string',
            },
          },
        },

        Student: {
          type: 'object',
          required: ['age', 'department', 'phone', 'userId'],
          properties: {
            age: {
              type: 'integer',
            },
            department: {
              type: 'string',
            },
            phone: {
              type: 'string',
            },
            userId: {
              type: 'integer',
            },
          },
        },

        Course: {
          type: 'object',
          required: ['title', 'description'],
          properties: {
            title: {
              type: 'string',
            },
            description: {
              type: 'string',
            },
          },
        },

        Enrollment: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
            },
            studentId: {
              type: 'integer',
            },
            courseId: {
              type: 'integer',
            },
          },
        },

        Attendance: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
            },
            studentId: {
              type: 'integer',
            },
            date: {
              type: 'string',
              format: 'date',
            },
            status: {
              type: 'string',
              enum: ['PRESENT', 'ABSENT', 'LATE'],
            },
          },
        },

        Marks: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
            },
            studentId: {
              type: 'integer',
            },
            subject: {
              type: 'string',
            },
            marks: {
              type: 'integer',
            },
          },
        },
      },
    },

    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  apis: ['./src/routes/*.js'],
};

const specs = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  specs,
};