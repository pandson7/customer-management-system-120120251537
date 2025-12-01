# Customer Information Management System - AWS Architecture Diagrams

This document contains the AWS architecture diagrams generated for the Customer Information Management System based on the technical design specification.

## Generated Diagrams

### 1. High-Level Architecture (`customer-management-architecture.png`)
- **Purpose**: Shows the overall system architecture and component relationships
- **Components**:
  - React Frontend (Local Development)
  - API Gateway (REST API)
  - Lambda Functions (5 functions for CRUD operations)
  - DynamoDB with GSI for email indexing
- **Flow**: User → React App → API Gateway → Lambda Functions → DynamoDB

### 2. API Flow Diagram (`customer-api-flow.png`)
- **Purpose**: Detailed view of API endpoints and data flow
- **Components**:
  - Specific API endpoints (POST, GET, PUT, DELETE)
  - Individual Lambda functions with their operations
  - DynamoDB table structure with primary key and GSI
- **Flow**: Shows how each API endpoint maps to specific Lambda functions and database operations

### 3. Deployment Architecture (`deployment-architecture.png`)
- **Purpose**: Infrastructure deployment view with AWS CDK
- **Components**:
  - Development environment setup
  - AWS Cloud infrastructure deployed via CDK
  - CloudWatch monitoring integration
  - Infrastructure as Code approach
- **Flow**: Developer → Local React → AWS Cloud (CDK deployed) → Monitoring

## Architecture Highlights

### Serverless Design
- **API Gateway**: Manages REST API endpoints with /prod stage
- **Lambda Functions**: 5 separate functions for each CRUD operation
- **DynamoDB**: NoSQL database with email-based GSI for uniqueness validation

### Key Features
- **Scalability**: Serverless architecture auto-scales based on demand
- **Cost-Effective**: Pay-per-use model for Lambda and DynamoDB
- **Monitoring**: CloudWatch integration for logs and metrics
- **Infrastructure as Code**: AWS CDK for reproducible deployments

### Data Model
- **Primary Table**: `customers` with `customerId` as partition key
- **Global Secondary Index**: `email-index` for email uniqueness validation
- **Attributes**: name, email, phone, address, registrationDate, lastModified

### Security Considerations
- CORS configuration for frontend integration
- Input validation in Lambda functions
- Error handling without sensitive information exposure

## File Locations
All diagrams are stored in:
```
/home/pandson/echo-architect-artifacts/customer-management-system-120120251537/generated-diagrams/generated-diagrams/
```

## Technical Stack
- **Frontend**: React 18 (Local Development Server)
- **API**: AWS API Gateway (REST)
- **Compute**: AWS Lambda (Node.js 18.x)
- **Database**: Amazon DynamoDB with GSI
- **Infrastructure**: AWS CDK
- **Monitoring**: AWS CloudWatch

These diagrams provide a comprehensive view of the Customer Information Management System architecture, from high-level component relationships to detailed deployment infrastructure.
