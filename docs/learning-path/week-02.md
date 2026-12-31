# Week 2 Learning Notes

**Programme:** CBG Graduate Learning Programme  
**Graduate:** Khusela Mtolo  
**Week:** 21–25 December 2026  
**Topic:** Azure Fundamentals, Cost Management and Static Website Hosting  
**Project:** CBG-GRAD-LP-001  

---

## 1. Introduction

During Week 2, I focused on understanding Microsoft Azure
and deploying my Study App to the cloud.

Building on the Git and version control work completed in
Week 1, I configured Azure resources and successfully
deployed my application as a static website using Azure
Blob Storage.

The main objective was to make my Study App accessible
online while following cloud security and cost-management
best practices.

---

## 2. Learning Objectives

The objectives for Week 2 were to:

- Understand fundamental cloud computing concepts.
- Become familiar with Azure subscriptions and resource groups.
- Learn how Azure Cost Management works.
- Configure budgets and spending alerts.
- Understand Azure resource naming and tagging.
- Create and configure an Azure Storage account.
- Deploy a static website using Azure Blob Storage.
- Learn how to deploy files using the Azure CLI.

---

## 3. W02-1: Azure Cost Management

### What I Learned

Azure provides tools for monitoring and managing cloud
resource costs.

I learned about two types of budget alerts:

**Actual Cost Alerts**

These notify users when actual spending reaches a
specified percentage of the budget.

**Forecast Alerts**

These notify users when Azure predicts that spending
will reach a specified threshold.

An important lesson was that Azure budgets provide
notifications but do not automatically prevent spending.

### Practical Implementation

I configured a monthly Azure budget with the following
settings:

| Setting | Value |
|---------|-------|
| Budget name | study-app-budget |
| Budget amount | $50 USD |
| Reset period | Monthly |
| Actual cost alert 1 | 50% |
| Actual cost alert 2 | 80% |
| Actual cost alert 3 | 100% |
| Forecast alert | 100% |

### Key Takeaway

Cost management should be configured before deploying
cloud resources.

Budgets and alerts help identify unexpected spending
and encourage responsible cloud resource usage.

---

## 4. W02-2: Azure Resource Naming and Tagging

### What I Learned

Azure resource groups provide a logical way to organise
and manage related cloud resources.

I also learned that naming conventions and tags help
identify resources, environments, ownership and costs.

### Practical Implementation

I created a resource group for my Study App.

**Planned resource configuration:**

The naming conventions for the resource groups along with the resource
tags are all found in `docs\decisions\0001-naming-and-tags.md`


### Key Takeaway

Consistent naming and tagging make cloud environments
easier to manage, monitor and maintain.

---

## 5. W02-3: Hosting the Study App on Azure

### What I Learned

Azure Blob Storage can host static websites containing
HTML, CSS and JavaScript.

Static website hosting allows these files to be served
directly to users through an HTTPS endpoint.

I learned that JavaScript executes in the user's browser,
rather than on the Azure Storage server.

### Practical Implementation

I created an Azure Storage account for my Study App.

The planned configuration included:

| Setting | Value |
|---------|-------|
| Primary service | Azure Blob Storage |
| Primary workload | General purpose |
| Performance | Standard |
| Redundancy | Locally-redundant storage (LRS) |
| Region | South Africa North |
| Secure transfer | HTTPS |
| Minimum TLS version | 1.2 |

### Enabling Static Website Hosting

After creating the storage account, I:

1. Opened the storage account in Azure Portal.
2. Navigated to Static website.
3. Enabled static website hosting.
4. Configured `index.html` as the index document.
5. Uploaded my application files into the `$web` container.
6. Opened the website using its Azure endpoint.

### Deployment Result

The Study App was successfully deployed and is now
accessible online through Azure Storage.

**Deployment status:** Successful

**Website URL:** [study-app](https://ststudyappdevza01.z1.web.core.windows.net/)

---

## 6. Deployment Challenges

### Incorrect Folder Structure

During the initial deployment, I uploaded my application
files as a folder rather than uploading the contents
directly into the `$web` container.

As a result, the website endpoint was accessible,
but the expected application content did not display.

### Troubleshooting

I investigated the folder structure and discovered that
Azure expected the `index.html` file at the root of
the `$web` container.

I corrected the upload structure.

The expected structure was:

    $web/
    ├── index.html
    └── content/
        └── objectives.js

### JavaScript File References

My application references the JavaScript file:

`content/objectives.js`

I learned that the file path in the HTML must match
the actual folder structure in Azure Storage.

After correcting the file structure, the application
loaded successfully.

### Key Takeaway

A successful deployment requires more than uploading files.

The application structure, file paths and configuration
must all be correct for the website to function.

---

## 7. Azure CLI Deployment

### Purpose

The next part of the exercise is to deploy the Study App
using the Azure Command-Line Interface.

This will allow deployments to be repeated without
manually uploading files through the Azure Portal.

### Development Environment

My development environment consists of:

- Apple Silicon Mac.
- Visual Studio Code.
- Git and GitHub.
- GitHub Desktop.
- macOS Terminal.
- Azure CLI.

---

## 8. Week 2 Reflection

Week 2 introduced me to practical cloud deployment
and resource management.

The most significant achievement was successfully
hosting my Study App on Microsoft Azure.

I also gained a better understanding of how cloud
resources are organised and how budgets can help
control unexpected costs.

Troubleshooting the website deployment was particularly
valuable because it demonstrated the importance of
correct file paths and deployment structure.

I now understand the basic process of taking a local
web application and making it accessible through
a cloud-hosted endpoint.



## 9. Next Steps

Before closing Week 2, I need to:

1. Complete and verify the Azure CLI deployment.
2. Add the live website URL to README.md.
3. Verify resource tags and security settings.
4. Commit the naming and tagging decision record.
5. Update the relevant Azure Boards user stories.
6. Commit these Week 2 learning notes.

In Week 3, I will focus on Continuous Integration
and Continuous Delivery (CI/CD).

The goal will be to automate deployment so that
changes merged into the main branch can trigger
a deployment pipeline.

---

## 11. Learning Resources

### Microsoft Learn

- [Describe Cloud Concepts](https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/)

- [AZ-900 Study Guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900)

### Azure Documentation

- [Azure Static Website Hosting](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-static-website)

- [Manage Block Blobs with Azure CLI](https://learn.microsoft.com/en-us/azure/storage/blobs/blob-cli)

---

**End of Week 2 Learning Notes**