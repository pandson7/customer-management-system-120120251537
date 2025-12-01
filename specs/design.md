# Technical Design Document

## Architecture Overview

The Customer Information Management System follows a serverless architecture pattern using AWS services for scalability and cost-effectiveness. The system consists of a React frontend hosted locally, API Gateway for REST endpoints, Lambda functions for business logic, and DynamoDB for data persistence.

## System Architecture

### High-Level Components

1. **Frontend Layer**: React-based web application
2. **API Layer**: AWS API Gateway with REST endpoints
3. **Business Logic Layer**: AWS Lambda functions (Node.js runtime)
4. **Data Layer**: Amazon DynamoDB
5. **Infrastructure**: AWS CDK for deployment

### Component Interactions

```
[React Frontend] <--> [API Gateway] <--> [Lambda Functions] <--> [DynamoDB]
```

## Data Model

### DynamoDB Table Design

**Table Name**: `customers`

**Primary Key**: 
- Partition Key: `customerId` (String) - UUID generated automatically

**Attributes**:
- `customerId`: String (Primary Key) - Unique identifier
- `name`: String - Customer full name
- `email`: String - Customer email address (with GSI for uniqueness validation)
- `phone`: String - Customer phone number
- `address`: String - Customer physical address
- `registrationDate`: String - ISO 8601 timestamp of creation
- `lastModified`: String - ISO 8601 timestamp of last update

**Global Secondary Index (GSI)**:
- Index Name: `email-index`
- Partition Key: `email`
- Purpose: Enable email uniqueness validation and search

## API Design

### REST Endpoints

**Base URL**: `https://{api-id}.execute-api.{region}.amazonaws.com/prod`

#### 1. Create Customer
- **Method**: POST
- **Path**: `/customers`
- **Request Body**:
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "address": "string"
}
```
- **Response**: 201 Created with customer object

#### 2. Get All Customers
- **Method**: GET
- **Path**: `/customers`
- **Query Parameters**: 
  - `search` (optional): Filter by name or email
- **Response**: 200 OK with array of customers

#### 3. Get Customer by ID
- **Method**: GET
- **Path**: `/customers/{customerId}`
- **Response**: 200 OK with customer object

#### 4. Update Customer
- **Method**: PUT
- **Path**: `/customers/{customerId}`
- **Request Body**: Same as create customer
- **Response**: 200 OK with updated customer object

#### 5. Delete Customer
- **Method**: DELETE
- **Path**: `/customers/{customerId}`
- **Response**: 204 No Content

## Lambda Functions

### Function Architecture
All Lambda functions use Node.js 18.x runtime with minimal dependencies.

#### 1. CreateCustomer Function
- **Purpose**: Handle customer creation with validation
- **Key Logic**:
  - Generate UUID for customerId
  - Validate email uniqueness using GSI
  - Set registrationDate and lastModified timestamps
  - Store in DynamoDB

#### 2. GetCustomers Function
- **Purpose**: Retrieve all customers with optional search
- **Key Logic**:
  - Scan DynamoDB table
  - Apply search filters if provided
  - Return paginated results

#### 3. GetCustomer Function
- **Purpose**: Retrieve single customer by ID
- **Key Logic**:
  - Query DynamoDB by customerId
  - Return 404 if not found

#### 4. UpdateCustomer Function
- **Purpose**: Update existing customer information
- **Key Logic**:
  - Validate customer exists
  - Check email uniqueness if email changed
  - Update lastModified timestamp
  - Perform conditional update

#### 5. DeleteCustomer Function
- **Purpose**: Remove customer record
- **Key Logic**:
  - Validate customer exists
  - Delete from DynamoDB
  - Return appropriate status

## Frontend Design

### Technology Stack
- **Framework**: React 18
- **Styling**: CSS Modules
- **HTTP Client**: Fetch API
- **State Management**: React useState/useEffect hooks
- **Routing**: React Router

### Component Structure
```
src/
├── components/
│   ├── CustomerList.js
│   ├── CustomerForm.js
│   ├── CustomerDetail.js
│   └── ConfirmDialog.js
├── services/
│   └── customerService.js
├── utils/
│   └── validation.js
└── App.js
```

### Key Components

#### CustomerList Component
- Display customers in table format
- Implement search functionality
- Handle loading and error states
- Provide action buttons for edit/delete

#### CustomerForm Component
- Reusable form for create/update operations
- Client-side validation
- Handle form submission and errors

#### CustomerDetail Component
- Display individual customer information
- Navigation to edit mode

## Security Considerations

### API Security
- CORS configuration for frontend domain
- Input validation and sanitization
- Error handling without sensitive information exposure

### Data Validation
- Email format validation
- Required field validation
- Data length limits
- SQL injection prevention (NoSQL context)

## Error Handling

### Frontend Error Handling
- Network error handling with retry logic
- User-friendly error messages
- Loading states for all operations
- Form validation feedback

### Backend Error Handling
- Structured error responses
- Appropriate HTTP status codes
- Logging for debugging
- Graceful degradation

## Performance Considerations

### DynamoDB Optimization
- Efficient key design for fast queries
- GSI for email lookups
- Consistent read/write patterns

### Frontend Optimization
- Component memoization where appropriate
- Efficient re-rendering patterns
- Minimal API calls

## Deployment Strategy

### Infrastructure as Code
- AWS CDK for all infrastructure
- Environment-specific configurations
- Automated resource provisioning

### Deployment Process
1. Deploy DynamoDB table and GSI
2. Deploy Lambda functions
3. Deploy API Gateway
4. Configure CORS and permissions
5. Start React development server locally

## Monitoring and Logging

### AWS CloudWatch Integration
- Lambda function logs
- API Gateway access logs
- DynamoDB metrics
- Error tracking and alerting
