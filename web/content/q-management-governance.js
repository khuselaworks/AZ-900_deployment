/* Domain C: Describe Azure management and governance (30–35%). Append new questions at the END of a list. */

AZ.add('c11',[
{q:'Which TWO factors directly affect the cost of an Azure resource?',
 ch:['The region where it is deployed','Outbound data transfer (egress)','The colour theme of the Azure portal','The name of the resource group'],a:[0,1],
 x:'Region and network egress affect price, along with resource type, size, consumption and subscription type.'},
{q:'Which type of network traffic is generally charged in Azure?',
 ch:['Outbound data leaving Azure datacenters','Inbound data entering Azure','Traffic within a single VM','DNS lookups from your laptop'],a:0,
 x:'Most inbound (ingress) data transfer is free. Outbound (egress) data is charged.'},
{q:'For each statement, select Yes if it is true.',
 s:['The same VM size can cost different amounts in different regions.','Deallocating a VM stops compute charges for it.','Deleting a VM automatically deletes all of its associated disks and public IPs in every case.'],
 a:[true,true,false],
 x:'Prices vary by region, and deallocated VMs don’t incur compute costs. Associated resources such as disks and IPs can be left behind and keep costing money unless you delete them.'},
{q:'A company buys a third-party firewall appliance from Azure Marketplace. Which statement is true?',
 ch:['The vendor’s software charges may be billed in addition to Azure resource costs','Marketplace items are always free','Marketplace items are billed only by the vendor, never through Azure','Marketplace pricing is identical in every region'],a:0,
 x:'Marketplace solutions can carry vendor charges on top of the Azure infrastructure they run on.'},
{q:'Which subscription types can include usage allowances or credits that affect costs?',
 ch:['Free trial and certain offer subscriptions','Only enterprise agreements','None; all subscriptions are billed identically','Only subscriptions in Azure Government'],a:0,
 x:'Subscription type matters: e.g. a free trial includes credits and free amounts of some services.'}
]);

AZ.add('c12',[
{q:'Before deploying, you need an estimate of the monthly cost of two VMs, a storage account and a SQL database. Which tool should you use?',
 ch:['Azure pricing calculator','Microsoft Cost Management','Azure Advisor','Azure Service Health'],a:0,
 x:'The pricing calculator estimates the cost of resources you plan to deploy.'},
{q:'For each statement, select Yes if it is true.',
 s:['The pricing calculator shows estimates, not your actual bill.','You need an Azure subscription to use the pricing calculator.','The pricing calculator lets you choose the region and tier of services.'],
 a:[true,false,true],
 x:'The pricing calculator is a public website: anyone can use it without a subscription. It produces estimates.'},
{q:'Match each need to the right tool.',
 i:['Estimate the cost of resources you plan to deploy','Analyse what you have already spent this month','Compare the cost of on-premises infrastructure with running in Azure'],
 cat:['Pricing calculator','Cost Management','TCO calculator'],a:[0,1,2],
 x:'Pricing calculator: future resources. Cost Management: actual spending. TCO calculator: on-premises vs Azure comparison.'},
{q:'Which statement about the Azure pricing calculator is true?',
 ch:['It helps estimate costs based on the services, sizes and options you select','It enforces spending limits on subscriptions','It automatically shuts down expensive resources','It creates resources in your subscription'],a:0,
 x:'It only estimates. It never deploys or limits anything.'}
]);

AZ.add('c13',[
{q:'You want an email when a subscription’s spending reaches 80% of a monthly amount you set. What should you configure?',
 ch:['A budget with an alert in Microsoft Cost Management','A resource lock','An Azure Policy deny effect','A Service Health alert'],a:0,
 x:'Cost Management budgets can send alerts at thresholds you define.'},
{q:'Which capability in Microsoft Cost Management shows how costs break down by service, resource group or tag over time?',
 ch:['Cost analysis','Azure Arc','Resource Health','Azure DNS'],a:0,
 x:'Cost analysis visualises spending and lets you group and filter it.'},
{q:'For each statement, select Yes if it is true.',
 s:['A budget alert automatically deletes resources when the budget is exceeded.','Cost Management can show spending forecasts.','You can export cost data from Cost Management.'],
 a:[false,true,true],
 x:'Budgets alert you (and can trigger automation through action groups), but they don’t delete resources on their own.'},
{q:'Which TWO are capabilities of Microsoft Cost Management?',
 ch:['Budgets','Cost analysis','Defining VNet peering','Assigning RBAC roles'],a:[0,1],
 x:'Cost Management provides cost analysis, budgets, alerts, recommendations and exports.'}
]);

AZ.add('c14',[
{q:'Finance wants monthly cost reports grouped by department across many resource groups. What should you add to resources?',
 ch:['Tags such as Department=Finance','Resource locks','Availability zones','Private endpoints'],a:0,
 x:'Tags are name/value pairs you can group and filter by in cost reports.'},
{q:'For each statement, select Yes if it is true.',
 s:['Tags applied to a resource group are automatically inherited by its resources.','Azure Policy can require that resources have a specific tag.','Tags are name/value pairs.'],
 a:[false,true,true],
 x:'Tags aren’t inherited by default. Use Azure Policy to require or inherit them.'},
{q:'Which TWO are common uses of tags?',
 ch:['Grouping costs by cost centre','Identifying the environment (dev, test, prod)','Encrypting data at rest','Preventing resource deletion'],a:[0,1],
 x:'Tags help organise resources for cost, operations and automation. Encryption and deletion protection are other features (locks prevent deletion).'},
{q:'How can you make sure every new resource in a subscription has an “Owner” tag?',
 ch:['Assign an Azure Policy that requires the tag','Apply a CanNotDelete lock','Enable Azure Advisor','Create a management group named Owner'],a:0,
 x:'Azure Policy can deny resources without required tags, or add or inherit tags automatically.'}
]);

AZ.add('c21',[
{q:'Which service helps an organisation discover, classify and govern data across on-premises, multi-cloud and SaaS sources?',
 ch:['Microsoft Purview','Azure Policy','Azure Advisor','Azure Arc'],a:0,
 x:'Microsoft Purview is a family of data governance, risk and compliance solutions.'},
{q:'For each statement, select Yes if it is true.',
 s:['Microsoft Purview can map and classify data across different data sources.','Microsoft Purview can show data lineage.','Microsoft Purview is used to create virtual networks.'],
 a:[true,true,false],
 x:'Purview is about data governance (catalog, classification, lineage, compliance), not networking.'},
{q:'A compliance team needs a unified view of where sensitive data lives across Azure SQL, Amazon S3 and on-premises SQL Server. What should it use?',
 ch:['Microsoft Purview','Azure Resource Manager','Azure Service Health','Azure Spot VMs'],a:0,
 x:'Purview’s Data Map scans and classifies data across hybrid and multi-cloud sources.'}
]);

AZ.add('c22',[
{q:'You must ensure that resources can only be created in the West Europe and North Europe regions. What should you use?',
 ch:['Azure Policy','Azure RBAC','Resource locks','Tags'],a:0,
 x:'Azure Policy can restrict allowed locations and deny non-compliant deployments. RBAC controls who, not what.'},
{q:'What is an Azure Policy initiative?',
 ch:['A group of related policy definitions assigned together','A single resource lock','A cost budget','A management group'],a:0,
 x:'Initiatives bundle policies, such as all the controls for a compliance standard, so they can be assigned as one.'},
{q:'Which TWO actions can Azure Policy take on non-compliant resources?',
 ch:['Deny the deployment','Audit and flag the resource as non-compliant','Increase the VM size automatically for performance','Reset user passwords'],a:[0,1],
 x:'Policy effects include deny, audit, modify, append and deployIfNotExists.'},
{q:'Match each requirement to the right governance tool.',
 i:['Only allow specific VM sizes','Allow the ops team to restart VMs but not delete them','Prevent anyone from deleting a production database by accident'],
 cat:['Azure Policy','Azure RBAC','Resource lock'],a:[0,1,2],
 x:'Policy controls what resources and properties are allowed, RBAC controls who can do which actions, and locks block deletion or changes.'},
{q:'For each statement, select Yes if it is true.',
 s:['Azure Policy can evaluate existing resources for compliance.','Azure Policy assignments at a management group apply to its subscriptions.','Azure Policy is used to grant users permissions.'],
 a:[true,true,false],
 x:'Permissions are RBAC. Policy evaluates and enforces rules on resources.'}
]);

AZ.add('c23',[
{q:'You want to prevent anyone, including subscription Owners, from accidentally deleting a production resource group, while still allowing changes to its resources. What should you apply?',
 ch:['A CanNotDelete (Delete) lock','A ReadOnly lock','An Azure Policy audit effect','A Reader role'],a:0,
 x:'A CanNotDelete lock allows modifications but blocks deletion. ReadOnly would block changes too.'},
{q:'Which lock type prevents both deletion and modification of a resource?',
 ch:['ReadOnly','CanNotDelete','Tag lock','Policy lock'],a:0,
 x:'ReadOnly allows reading only. CanNotDelete allows changes but not deletion.'},
{q:'For each statement, select Yes if it is true.',
 s:['Resource locks apply even to users with the Owner role.','A lock on a resource group is inherited by the resources in it.','A user with the Reader role can remove a resource lock.'],
 a:[true,true,false],
 x:'Locks override permissions until removed, and removing one needs higher permissions (e.g. Owner or User Access Administrator). Readers can’t.'},
{q:'An Owner tries to delete a storage account and gets an error, even though they have full permissions. What is the most likely cause?',
 ch:['A delete lock is applied to the resource or its resource group','The storage account uses GRS','The account is in an availability zone','Azure Advisor blocked it'],a:0,
 x:'Locks block deletion regardless of role until the lock itself is removed.'}
]);

AZ.add('c31',[
{q:'Which tool is a web-based, graphical console for building, managing and monitoring Azure resources, with customisable dashboards?',
 ch:['Azure portal','Azure CLI','Azure PowerShell','ARM template'],a:0,
 x:'The Azure portal is the browser-based GUI for Azure.'},
{q:'For each statement, select Yes if it is true.',
 s:['The Azure portal supports customisable dashboards.','The Azure portal is the best way to repeat the same deployment many times identically.','The Azure portal can be used to open Cloud Shell.'],
 a:[true,false,true],
 x:'For repeatable deployments use infrastructure as code. The portal can launch Cloud Shell.'},
{q:'A new admin prefers to explore and configure resources visually rather than with commands. Which tool should they start with?',
 ch:['Azure portal','Azure CLI','Bicep','AzCopy'],a:0,
 x:'The portal is the graphical option. CLI and Bicep are code- or command-based.'}
]);

AZ.add('c32',[
{q:'Which tool provides a browser-based shell that is already authenticated to Azure and offers both Bash and PowerShell, with nothing to install?',
 ch:['Azure Cloud Shell','Azure Storage Explorer','Azure Data Studio','Azure Advisor'],a:0,
 x:'Cloud Shell runs in the browser and is pre-authenticated, with Bash and PowerShell experiences.'},
{q:'Which TWO statements about Azure CLI and Azure PowerShell are true?',
 ch:['Both can be installed on Windows, macOS and Linux','Both can be used to script resource management','Azure PowerShell can only run on Linux','Azure CLI can only be used in the portal'],a:[0,1],
 x:'Both are cross-platform command-line tools for automating Azure.'},
{q:'Match each command to the tool it belongs to.',
 i:['az vm create','New-AzVM'],cat:['Azure CLI','Azure PowerShell'],a:[0,1],
 x:'The Azure CLI uses az commands. Azure PowerShell uses Verb-Noun cmdlets from the Az module.'},
{q:'For each statement, select Yes if it is true.',
 s:['Cloud Shell requires you to install the Azure CLI on your computer first.','Cloud Shell can persist files using an Azure file share.','Azure CLI and Azure PowerShell can perform the same management tasks.'],
 a:[false,true,true],
 x:'Cloud Shell needs no local installation. It can keep files on an Azure file share. CLI and PowerShell are functionally equivalent for most tasks.'}
]);

AZ.add('c33',[
{q:'A company wants to manage its on-premises Windows and Linux servers, and servers in AWS, using Azure Policy and Azure RBAC. What should it use?',
 ch:['Azure Arc','Azure Migrate','Azure Data Box','Azure DNS'],a:0,
 x:'Azure Arc projects external resources into Azure Resource Manager so you can apply Azure management and governance to them.'},
{q:'Which TWO resource types can Azure Arc manage outside Azure?',
 ch:['Servers','Kubernetes clusters','Physical office printers','Microsoft 365 mailboxes'],a:[0,1],
 x:'Azure Arc supports servers, Kubernetes clusters, Azure data services, SQL Server and VMware vSphere.'},
{q:'For each statement, select Yes if it is true.',
 s:['Azure Arc extends Azure management to multi-cloud environments.','Azure Arc moves your on-premises servers into Azure datacenters.','Resources connected with Azure Arc can be organised into resource groups and tagged.'],
 a:[true,false,true],
 x:'Arc doesn’t migrate anything: servers stay where they are but appear in Azure for management.'}
]);

AZ.add('c34',[
{q:'What is a key benefit of infrastructure as code (IaC)?',
 ch:['Consistent, repeatable deployments that can be version-controlled','Lower Azure prices for every resource','No need for any permissions','Automatic data encryption'],a:0,
 x:'IaC makes deployments repeatable and consistent, and lets you track changes in source control.'},
{q:'Which TWO are examples of declarative infrastructure as code for Azure?',
 ch:['ARM templates','Bicep','Clicking through the portal','Copying settings from a screenshot'],a:[0,1],
 x:'ARM templates (JSON) and Bicep describe the desired end state declaratively.'},
{q:'For each statement, select Yes if it is true.',
 s:['Declarative IaC describes what the end state should be.','IaC files can be stored in a Git repository.','IaC deployments produce different results each time they run.'],
 a:[true,true,false],
 x:'IaC aims for identical results on every run (idempotence).'}
]);

AZ.add('c35',[
{q:'Which service receives and processes every management request to Azure, whether it comes from the portal, CLI, PowerShell or REST API?',
 ch:['Azure Resource Manager (ARM)','Azure Monitor','Azure Service Health','Microsoft Entra Connect'],a:0,
 x:'ARM is the single deployment and management layer, so RBAC, locks and policies apply consistently whatever tool you use.'},
{q:'Which TWO statements about ARM templates are true?',
 ch:['They are JSON files that declare the resources to deploy','They can deploy multiple resources in parallel in the correct order','They are written in PowerShell','They only work in the Azure portal'],a:[0,1],
 x:'ARM templates are declarative JSON. ARM works out dependencies and deploys in parallel where possible.'},
{q:'What is Bicep?',
 ch:['A simpler language for declaring Azure resources that compiles to ARM JSON','A Linux command shell','A storage redundancy option','A monitoring agent'],a:0,
 x:'Bicep is a domain-specific language with a cleaner syntax that compiles into ARM templates.'},
{q:'For each statement, select Yes if it is true.',
 s:['Deploying the same ARM template twice results in the same resource state.','ARM templates can be validated before deployment.','Requests made through Azure PowerShell bypass Azure Resource Manager.'],
 a:[true,true,false],
 x:'Templates are idempotent and can be validated. Every tool goes through ARM: nothing bypasses it.'}
]);

AZ.add('c41',[
{q:'Which service provides free, personalised recommendations to improve the reliability, security, performance, cost and operational excellence of your Azure resources?',
 ch:['Azure Advisor','Azure Service Health','Microsoft Purview','Azure Arc'],a:0,
 x:'Azure Advisor analyses your configuration and usage and gives recommendations in five categories.'},
{q:'Which TWO are Azure Advisor recommendation categories?',
 ch:['Cost','Reliability','Data lineage','Domain registration'],a:[0,1],
 x:'The categories are Reliability, Security, Performance, Cost and Operational Excellence.'},
{q:'You want to find under-used VMs that could be resized or shut down to save money. Which service shows these recommendations?',
 ch:['Azure Advisor','Azure Service Health','Azure DNS','Azure Policy'],a:0,
 x:'Advisor’s cost recommendations identify idle and under-used resources.'},
{q:'For each statement, select Yes if it is true.',
 s:['Azure Advisor recommendations are based on your own resource usage and configuration.','Azure Advisor automatically applies all of its recommendations.','Azure Advisor is available at no additional cost.'],
 a:[true,false,true],
 x:'Advisor recommends, and you decide what to act on. It’s free.'}
]);

AZ.add('c42',[
{q:'Your app is slow and you suspect an Azure platform issue in your region. Which service shows personalised information about Azure outages affecting your services?',
 ch:['Azure Service Health','Azure Advisor','Azure Monitor Application Insights','Microsoft Cost Management'],a:0,
 x:'Service Health shows service issues, planned maintenance and advisories for the services and regions you use.'},
{q:'Match each tool to its scope.',
 i:['Global status of all Azure services in all regions','Incidents and planned maintenance for the services and regions you use','The health of your individual resources, such as a specific VM'],
 cat:['Azure status','Service Health','Resource Health'],a:[0,1,2],
 x:'Azure Service Health is made up of these three views, from broad to specific.'},
{q:'For each statement, select Yes if it is true.',
 s:['Service Health can notify you about planned maintenance.','You can create alerts for Service Health events.','Service Health is used to optimise costs.'],
 a:[true,true,false],
 x:'Cost optimisation is Advisor and Cost Management. Service Health is about Azure platform health.'},
{q:'Which tool should you check to see whether a specific virtual machine is currently available, or was affected by a platform event?',
 ch:['Resource Health','Azure status page','Azure pricing calculator','Microsoft Purview'],a:0,
 x:'Resource Health reports the health of individual resources.'}
]);

AZ.add('c43',[
{q:'Which service collects metrics and logs from Azure resources, on-premises and other clouds, and lets you analyse them and set alerts?',
 ch:['Azure Monitor','Azure Advisor','Azure Arc','Azure Policy'],a:0,
 x:'Azure Monitor is the central platform for collecting, analysing and acting on telemetry.'},
{q:'A developer needs to track request rates, response times and failures of a web application. Which feature should they use?',
 ch:['Application Insights','Azure Service Health','Resource locks','Microsoft Purview'],a:0,
 x:'Application Insights (part of Azure Monitor) does application performance monitoring.'},
{q:'Which tool lets you write queries (in KQL) against log data collected by Azure Monitor?',
 ch:['Log Analytics','Azure pricing calculator','Azure Storage Explorer','AzCopy'],a:0,
 x:'Log Analytics is where you query log data in Azure Monitor using Kusto Query Language.'},
{q:'Match each Azure Monitor capability to its purpose.',
 i:['Query and analyse collected logs','Notify an admin when CPU stays above 90%','Monitor a web app’s performance and failures'],
 cat:['Log Analytics','Azure Monitor alerts','Application Insights'],a:[0,1,2],
 x:'These three are named in the exam outline under Azure Monitor.'},
{q:'For each statement, select Yes if it is true.',
 s:['Azure Monitor alerts can trigger an action group, such as sending an email or SMS.','Azure Monitor can only monitor resources running in Azure.','Application Insights can monitor apps hosted on-premises or in other clouds.'],
 a:[true,false,true],
 x:'Azure Monitor and Application Insights work for hybrid and multi-cloud resources too.'}
]);
