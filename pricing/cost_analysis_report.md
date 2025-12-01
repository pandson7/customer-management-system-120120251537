# Customer Information Management System Cost Analysis Estimate Report

## Service Overview

Customer Information Management System is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- US East (N. Virginia) region pricing
- Node.js 18.x runtime for Lambda functions with 512MB memory allocation
- Average Lambda execution time of 200ms per request
- DynamoDB On-Demand billing mode for variable workloads
- API Gateway REST API (not HTTP API) for full feature set
- No caching enabled on API Gateway
- Standard DynamoDB item size of 1KB average
- No reserved capacity or savings plans applied

## Limitations and Exclusions

- Data transfer costs between regions
- CloudWatch logging and monitoring costs
- Development and testing environment costs
- SSL certificate costs
- Custom domain name costs
- AWS CDK deployment costs
- Frontend hosting costs (React app runs locally)
- Network ACL and security group costs
- IAM role and policy management costs

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|-----------|
| AWS Lambda | Requests | request | $0.0000002 | First 1M requests and 400,000 GB-seconds per month free |
| AWS Lambda | Compute | GB-second | $0.0000166667 | First 1M requests and 400,000 GB-seconds per month free |
| Amazon API Gateway | Requests | request (first 333M requests/month) | $0.0000035 | No free tier for API Gateway |
| Amazon DynamoDB | Read Requests | read request unit | $0.000000125 | 25GB storage and 25 RCU/WCU hours free per month |
| Amazon DynamoDB | Write Requests | write request unit | $0.000000625 | 25GB storage and 25 RCU/WCU hours free per month |
| Amazon DynamoDB | Storage | GB-month (after 25GB free) | $0.25 | 25GB storage and 25 RCU/WCU hours free per month |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| AWS Lambda | Processing 10,000 API requests per month with 5 functions, 512MB memory, 200ms average execution (Requests: 10,000 requests/month, Compute: 10,000 × 0.2s × 0.5GB = 1,000 GB-seconds/month) | Requests: $0.0000002 × 10,000 = $0.002 + Compute: $0.0000166667 × 1,000 = $0.017 = $0.019 total (within free tier for first 12 months) | $0.83 |
| Amazon API Gateway | 10,000 REST API requests per month with standard features (Requests: 10,000 requests/month) | $0.0000035 × 10,000 requests = $0.035 | $0.035 |
| Amazon DynamoDB | 10,000 read requests and 2,000 write requests per month, 1GB storage (Read Requests: 10,000 read request units/month, Write Requests: 2,000 write request units/month, Storage: 1GB (within free tier)) | Reads: $0.000000125 × 10,000 = $0.00125 + Writes: $0.000000625 × 2,000 = $0.00125 + Storage: $0 (free tier) = $0.0025 total | $0.51 |
| **Total** | **All services** | **Sum of all calculations** | **$1.38/month** |

### Free Tier

Free tier information by service:
- **AWS Lambda**: First 1M requests and 400,000 GB-seconds per month free
- **Amazon API Gateway**: No free tier for API Gateway
- **Amazon DynamoDB**: 25GB storage and 25 RCU/WCU hours free per month

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| AWS Lambda | $0/month | $0/month | $1/month |
| Amazon API Gateway | $0/month | $0/month | $0/month |
| Amazon DynamoDB | $0/month | $0/month | $1/month |

### Key Cost Factors

- **AWS Lambda**: Processing 10,000 API requests per month with 5 functions, 512MB memory, 200ms average execution
- **Amazon API Gateway**: 10,000 REST API requests per month with standard features
- **Amazon DynamoDB**: 10,000 read requests and 2,000 write requests per month, 1GB storage

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Base monthly cost calculation:

| Service | Monthly Cost |
|---------|-------------|
| AWS Lambda | $0.83 |
| Amazon API Gateway | $0.04 |
| Amazon DynamoDB | $0.51 |
| **Total Monthly Cost** | **$1** |

| Growth Pattern | Month 1 | Month 3 | Month 6 | Month 12 |
|---------------|---------|---------|---------|----------|
| Steady | $1/mo | $1/mo | $1/mo | $1/mo |
| Moderate | $1/mo | $1/mo | $1/mo | $2/mo |
| Rapid | $1/mo | $1/mo | $2/mo | $3/mo |

* Steady: No monthly growth (1.0x)
* Moderate: 5% monthly growth (1.05x)
* Rapid: 10% monthly growth (1.1x)

## Detailed Cost Analysis

### Pricing Model

ON DEMAND

### Exclusions

- Data transfer costs between regions
- CloudWatch logging and monitoring costs
- Development and testing environment costs
- SSL certificate costs
- Custom domain name costs
- AWS CDK deployment costs
- Frontend hosting costs (React app runs locally)
- Network ACL and security group costs
- IAM role and policy management costs

### Recommendations

#### Immediate Actions

- Start with DynamoDB On-Demand billing to handle variable workloads cost-effectively
- Monitor Lambda function execution times and optimize code to reduce compute costs
- Consider using API Gateway HTTP API instead of REST API for 70% cost savings if advanced features aren't needed
- Implement proper error handling to avoid unnecessary Lambda retries and costs

#### Best Practices

- Set up CloudWatch alarms for cost monitoring and usage spikes
- Use DynamoDB Global Secondary Index (GSI) efficiently to minimize query costs
- Implement Lambda function warming strategies for consistent performance
- Consider provisioned capacity for DynamoDB if usage becomes predictable and high
- Use AWS Cost Explorer to track spending patterns and optimize accordingly
- Implement proper logging levels to control CloudWatch Logs costs

## Cost Optimization Recommendations

### Immediate Actions

- Start with DynamoDB On-Demand billing to handle variable workloads cost-effectively
- Monitor Lambda function execution times and optimize code to reduce compute costs
- Consider using API Gateway HTTP API instead of REST API for 70% cost savings if advanced features aren't needed

### Best Practices

- Set up CloudWatch alarms for cost monitoring and usage spikes
- Use DynamoDB Global Secondary Index (GSI) efficiently to minimize query costs
- Implement Lambda function warming strategies for consistent performance

## Conclusion

By following the recommendations in this report, you can optimize your Customer Information Management System costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
