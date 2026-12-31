# Week 3 Learning Notes

**Programme:** CBG Graduate Learning Programme  
**Graduate:** Khusela Mtolo  
**Week:** 28 December 2026 – 1 January 2027  
**Topic:** Continuous Integration and Delivery with Azure Pipelines  
**Project:** Study App  

---

## 1. Introduction

During Week 3, I focused on automating how my Study App
is built and deployed, so that people no longer deploy
by hand and pipelines do it instead.

I created a YAML pipeline in Azure Pipelines that builds
the site and deploys it to Azure Storage on every merge
to `main`.

I also protected `main` with a build validation check and
connected the pipeline to Azure without any stored secrets.

<!-- TODO (Khusela): add the Microsoft Learn modules or docs you worked through this week, if any. -->

---

## 2. Deploy Automatically on Merge (W03-1)

### What I Learned

I developed an understanding of:

- **Continuous Integration (CI):** Building and checking
  every change automatically.
- **Continuous Delivery (CD):** Releasing every change
  that passes the checks automatically.
- **YAML Pipelines:** Defining the pipeline as code in the
  repository, so it is reviewed like any other change.
- **Pipeline Structure:** A pipeline is made of stages,
  a stage is made of jobs, and a job is made of steps.
- **Artifacts:** Building once and deploying that same
  output.
- **Microsoft-hosted Agents:** Machines that Azure DevOps
  provides to run pipeline jobs.

### Practical Implementation

I applied my learning by:

1. Writing `pipelines/azure-pipelines.yml` in the repository.
2. Creating the `study-app` pipeline from that YAML file.
3. Adding a Build stage that publishes the `web/` folder
   as an artifact named `site`.
4. Adding a Deploy stage that runs only on `main`, uses the
   `dev` environment and uploads the artifact to the `$web`
   container with the Azure CLI.
5. Merging a pull request and confirming that the live
   site updated by itself.

The Microsoft-hosted job worked on the first run, so I did
not need to request a parallel job or set up a self-hosted
agent.

### Key Takeaway

A merge to `main` now deploys the site with no manual
steps, which makes every release repeatable.

---

## 3. Validate Every Pull Request (W03-2)

### What I Learned

I learned how a build validation policy stops broken
changes before they reach `main`.

The pipeline runs on every pull request, and the branch
policy requires it to pass before the pull request can
be completed.

### Practical Implementation

I:

1. Added the pipeline as a build validation policy on `main`.
2. Opened a deliberately broken pull request (!6) that
   renamed `index.html`.
3. Confirmed that the required check failed and the pull
   request could not be merged.

### Key Takeaway

Build validation turns "please don't merge broken code"
into a rule that the platform enforces.

---

## 4. Connect to Azure Without Secrets (W03-3)

### What I Learned

I learned how a service connection that uses workload
identity federation lets the pipeline reach Azure with
no stored password or key.

<!-- TODO (Khusela): check this flow matches how you explained it, and reword it in your own words. -->

The flow works like this:

1. When the Deploy job runs, Azure DevOps issues the job a
   short-lived **ID token**. It identifies this pipeline and
   service connection, but it cannot be used on Azure
   directly.
2. The pipeline sends the ID token to Microsoft Entra ID.
3. Entra ID checks it against the **federated credential**
   on the app registration: the issuer, the subject (this
   service connection) and the audience must all match.
4. If they match, Entra ID returns a short-lived
   **access token** for Azure.
5. The Azure CLI step uses the access token to upload the
   files. Because the token expires and nothing is stored,
   there is no secret to leak or rotate.

### Practical Implementation

I:

1. Created the service connection `sc-studyapp-dev` using
   workload identity federation, scoped to the resource
   group only.
2. Gave its identity the **Storage Blob Data Contributor**
   role at resource group scope.
3. Used `--auth-mode login` in the upload step, so it signs
   in with the identity instead of a storage account key.
4. Checked that there are no client secrets in the pipeline
   and ran `git grep` for keys, which found nothing.

### Key Takeaway

Least privilege and federated identity together mean the
pipeline can touch one resource group and holds no
credentials at all.

---

## 5. Challenges and Lessons Learned

One of my learning challenges was the vocabulary of
pipelines. I could build the pipeline before I could name
its parts, and I now use the terms stage, job and step
correctly.

I also learned that `az storage blob upload-batch` only adds
and overwrites files. It never deletes files that I remove
from `web/`, so old files stay on the live site unless the
deploy also cleans them up.

<!-- TODO (Khusela): say whether you added the Week 1 rules to main (required reviewer, linked work items, resolved comments). The W03-2 test showed they were missing on 29 Dec. -->

<!-- TODO (Khusela): add any other challenge from this week in your own words. -->

---

## 6. Week 3 Reflection

<!-- TODO (Khusela): write your reflection in your own words. A starting point: -->

Week 3 changed how my Study App reaches Azure.

Before this week, I uploaded files to Azure Storage by hand.

I now have a pipeline that checks every pull request,
deploys every merge to `main`, and signs in to Azure
without any secrets.

---

## 7. Learning Resources

### Azure Pipelines

- [Create your first pipeline](https://learn.microsoft.com/en-us/azure/devops/pipelines/create-first-pipeline?view=azure-devops)
- [Build a YAML pipeline with stages](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/run-stages?view=azure-devops)
- [Configure and pay for parallel jobs (free tier)](https://learn.microsoft.com/azure/devops/pipelines/licensing/concurrent-jobs)

### Service Connections

- [Use an Azure Resource Manager service connection](https://learn.microsoft.com/en-us/azure/devops/pipelines/library/connect-to-azure?view=azure-devops)
- [Set a Resource Manager workload identity service connection](https://learn.microsoft.com/en-us/azure/devops/pipelines/release/configure-workload-identity?view=azure-devops)

### Azure Repos

- [Branch policies in Azure Repos](https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies-overview?view=azure-devops)

---

## 8. Next Steps

In Week 4, I will focus on infrastructure as code with Bicep.

My objectives include:

1. Describing the storage account in `infra/main.bicep`
   with secure settings and tags from parameters (W04-1).
2. Adding a parameter file for the dev environment.
3. Running `what-if` before every deployment.
4. Adding an Infrastructure stage to the pipeline (W04-2).
5. Proving the environment can be rebuilt from the
   repository alone (W04-3).

---

**End of Week 3 Learning Notes**
