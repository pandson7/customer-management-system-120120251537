import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class CustomerManagementStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const suffix = '120120251537';

    // DynamoDB Table
    const customersTable = new dynamodb.Table(this, `CustomersTable${suffix}`, {
      tableName: `customers-${suffix}`,
      partitionKey: { name: 'customerId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // GSI for email uniqueness
    customersTable.addGlobalSecondaryIndex({
      indexName: 'email-index',
      partitionKey: { name: 'email', type: dynamodb.AttributeType.STRING },
      readCapacity: 5,
      writeCapacity: 5,
    });

    // Lambda Functions
    const createCustomerFn = new lambda.Function(this, `CreateCustomer${suffix}`, {
      functionName: `create-customer-${suffix}`,
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand, QueryCommand } = require('@aws-sdk/lib-dynamodb');
const { randomUUID } = require('crypto');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers };
  }

  try {
    const body = JSON.parse(event.body);
    const { name, email, phone, address } = body;

    if (!name || !email || !phone || !address) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'All fields are required' })
      };
    }

    // Check email uniqueness
    const emailCheck = await docClient.send(new QueryCommand({
      TableName: process.env.TABLE_NAME,
      IndexName: 'email-index',
      KeyConditionExpression: 'email = :email',
      ExpressionAttributeValues: { ':email': email }
    }));

    if (emailCheck.Items && emailCheck.Items.length > 0) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Email already exists' })
      };
    }

    const customerId = randomUUID();
    const now = new Date().toISOString();
    
    const customer = {
      customerId,
      name,
      email,
      phone,
      address,
      registrationDate: now,
      lastModified: now
    };

    await docClient.send(new PutCommand({
      TableName: process.env.TABLE_NAME,
      Item: customer
    }));

    return {
      statusCode: 201,
      headers,
      body: JSON.stringify(customer)
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
      `),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const getCustomersFn = new lambda.Function(this, `GetCustomers${suffix}`, {
      functionName: `get-customers-${suffix}`,
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers };
  }

  try {
    const search = event.queryStringParameters?.search;
    
    const result = await docClient.send(new ScanCommand({
      TableName: process.env.TABLE_NAME
    }));

    let customers = result.Items || [];

    if (search) {
      const searchLower = search.toLowerCase();
      customers = customers.filter(customer => 
        customer.name.toLowerCase().includes(searchLower) ||
        customer.email.toLowerCase().includes(searchLower)
      );
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(customers)
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
      `),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const getCustomerFn = new lambda.Function(this, `GetCustomer${suffix}`, {
      functionName: `get-customer-${suffix}`,
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers };
  }

  try {
    const customerId = event.pathParameters.customerId;

    const result = await docClient.send(new GetCommand({
      TableName: process.env.TABLE_NAME,
      Key: { customerId }
    }));

    if (!result.Item) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Customer not found' })
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(result.Item)
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
      `),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const updateCustomerFn = new lambda.Function(this, `UpdateCustomer${suffix}`, {
      functionName: `update-customer-${suffix}`,
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand, UpdateCommand, QueryCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers };
  }

  try {
    const customerId = event.pathParameters.customerId;
    const body = JSON.parse(event.body);
    const { name, email, phone, address } = body;

    if (!name || !email || !phone || !address) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'All fields are required' })
      };
    }

    // Check if customer exists
    const existing = await docClient.send(new GetCommand({
      TableName: process.env.TABLE_NAME,
      Key: { customerId }
    }));

    if (!existing.Item) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Customer not found' })
      };
    }

    // Check email uniqueness if email changed
    if (existing.Item.email !== email) {
      const emailCheck = await docClient.send(new QueryCommand({
        TableName: process.env.TABLE_NAME,
        IndexName: 'email-index',
        KeyConditionExpression: 'email = :email',
        ExpressionAttributeValues: { ':email': email }
      }));

      if (emailCheck.Items && emailCheck.Items.length > 0) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: 'Email already exists' })
        };
      }
    }

    const now = new Date().toISOString();

    const result = await docClient.send(new UpdateCommand({
      TableName: process.env.TABLE_NAME,
      Key: { customerId },
      UpdateExpression: 'SET #name = :name, email = :email, phone = :phone, address = :address, lastModified = :lastModified',
      ExpressionAttributeNames: { '#name': 'name' },
      ExpressionAttributeValues: {
        ':name': name,
        ':email': email,
        ':phone': phone,
        ':address': address,
        ':lastModified': now
      },
      ReturnValues: 'ALL_NEW'
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(result.Attributes)
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
      `),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const deleteCustomerFn = new lambda.Function(this, `DeleteCustomer${suffix}`, {
      functionName: `delete-customer-${suffix}`,
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand, DeleteCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers };
  }

  try {
    const customerId = event.pathParameters.customerId;

    // Check if customer exists
    const existing = await docClient.send(new GetCommand({
      TableName: process.env.TABLE_NAME,
      Key: { customerId }
    }));

    if (!existing.Item) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Customer not found' })
      };
    }

    await docClient.send(new DeleteCommand({
      TableName: process.env.TABLE_NAME,
      Key: { customerId }
    }));

    return {
      statusCode: 204,
      headers
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
      `),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    // Grant permissions
    customersTable.grantReadWriteData(createCustomerFn);
    customersTable.grantReadWriteData(getCustomersFn);
    customersTable.grantReadWriteData(getCustomerFn);
    customersTable.grantReadWriteData(updateCustomerFn);
    customersTable.grantReadWriteData(deleteCustomerFn);

    // API Gateway
    const api = new apigateway.RestApi(this, `CustomerApi${suffix}`, {
      restApiName: `customer-api-${suffix}`,
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
      },
    });

    const customers = api.root.addResource('customers');
    customers.addMethod('POST', new apigateway.LambdaIntegration(createCustomerFn));
    customers.addMethod('GET', new apigateway.LambdaIntegration(getCustomersFn));

    const customer = customers.addResource('{customerId}');
    customer.addMethod('GET', new apigateway.LambdaIntegration(getCustomerFn));
    customer.addMethod('PUT', new apigateway.LambdaIntegration(updateCustomerFn));
    customer.addMethod('DELETE', new apigateway.LambdaIntegration(deleteCustomerFn));

    // Output API URL
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Customer Management API URL',
    });
  }
}
