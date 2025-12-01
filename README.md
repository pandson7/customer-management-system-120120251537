# Customer Management System

A comprehensive customer management system built with AWS CDK, React, and modern web technologies.

## Project Overview

This project provides a complete customer management solution with:
- **Backend Infrastructure**: AWS CDK-based serverless architecture
- **Frontend Application**: React-based user interface
- **Architecture Documentation**: Comprehensive system design and diagrams
- **Cost Analysis**: Detailed pricing breakdown and optimization recommendations

## Project Structure

```
customer-management-system-120120251537/
├── cdk-app/                    # AWS CDK Infrastructure
│   ├── lib/                    # CDK stack definitions
│   ├── bin/                    # CDK app entry point
│   └── test/                   # Infrastructure tests
├── frontend/                   # React Frontend Application
│   ├── src/                    # Source code
│   ├── public/                 # Static assets
│   └── build/                  # Production build
├── specs/                      # Project Specifications
│   ├── requirements.md         # Business requirements
│   ├── design.md              # Technical design
│   └── tasks.md               # Implementation tasks
├── generated-diagrams/         # Architecture Diagrams
│   └── generated-diagrams/     # PNG diagram files
├── pricing/                    # Cost Analysis
│   ├── cost_analysis_report.md # Detailed cost breakdown
│   └── cost_analysis_report.pdf # PDF report
├── qr-code/                    # Repository QR Code
└── jira-stories-summary.md     # Project management summary
```

## Features

### Backend Infrastructure (AWS CDK)
- **API Gateway**: RESTful API endpoints
- **Lambda Functions**: Serverless compute for business logic
- **DynamoDB**: NoSQL database for customer data
- **S3 Bucket**: File storage and static website hosting
- **CloudWatch**: Monitoring and logging
- **IAM Roles**: Secure access management

### Frontend Application (React)
- **Customer Management**: CRUD operations for customer data
- **Responsive Design**: Mobile-friendly interface
- **Modern UI**: Clean and intuitive user experience
- **API Integration**: Seamless backend connectivity

## Getting Started

### Prerequisites
- Node.js (v14 or later)
- AWS CLI configured
- AWS CDK CLI installed

### Backend Deployment

1. Navigate to the CDK app directory:
   ```bash
   cd cdk-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Deploy the infrastructure:
   ```bash
   cdk deploy
   ```

### Frontend Development

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Architecture

The system follows a serverless architecture pattern with:
- **API Gateway** as the entry point
- **Lambda functions** for business logic
- **DynamoDB** for data persistence
- **S3** for static content and file storage
- **CloudWatch** for monitoring and logging

See the `generated-diagrams/` folder for detailed architecture diagrams.

## Cost Analysis

The project includes a comprehensive cost analysis covering:
- Infrastructure costs
- Operational expenses
- Scaling considerations
- Cost optimization recommendations

See `pricing/cost_analysis_report.md` for detailed information.

## Documentation

- **Requirements**: See `specs/requirements.md`
- **Technical Design**: See `specs/design.md`
- **Implementation Tasks**: See `specs/tasks.md`
- **Project Summary**: See `PROJECT_SUMMARY.md`

## Testing

### Backend Tests
```bash
cd cdk-app
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or support, please refer to the project documentation or create an issue in the repository.
