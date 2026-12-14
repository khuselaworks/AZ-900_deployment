/* Domain A: Describe cloud concepts (25–30%)
   Formats: single {q,ch,a:i,x} · multi {q,ch,a:[i,j],x} · Yes/No {q,s:[...],a:[bool...],x} · match {q,i:[items],cat:[cats],a:[catIdx...],x}
   Append new questions at the END of a list (IDs are positional). */

AZ.add('a11',[
{q:'Which statement best describes cloud computing?',
 ch:['Delivering computing services such as servers, storage and software over the internet','Running all workloads in your own datacenter','Buying servers in bulk to get a discount','Storing backups on tape off-site'],a:0,
 x:'Cloud computing is the delivery of computing services (compute, storage, networking, databases, software) over the internet, on demand.'},
{q:'A company wants to stop buying servers and instead rent compute capacity only when it needs it. Which concept describes this?',
 ch:['Cloud computing','Server virtualization on-premises','Colocation','Hardware leasing'],a:0,
 x:'Renting on-demand capacity from a provider over the internet is the core idea of cloud computing. On-premises virtualization still needs you to buy the hardware.'},
{q:'For each statement, select Yes if it is true.',
 s:['Cloud computing lets you provision resources in minutes rather than weeks.','Cloud computing always requires a long-term contract.','With cloud computing you can pay only for the resources you use.'],
 a:[true,false,true],
 x:'The cloud is fast to provision and usually pay-as-you-go. Long-term commitments such as reservations are optional ways to save money, not requirements.'},
{q:'Which TWO are typical services offered through cloud computing?',
 ch:['Compute (virtual machines)','Physical office cabling','Storage','On-site hardware repair technicians'],a:[0,2],
 x:'Compute, storage, networking, databases and analytics are cloud services. Office cabling and on-site repair aren’t delivered over the internet.'},
{q:'Cloud computing provides ____ resources that can be scaled up or down to match demand.',
 ch:['on-demand','fixed-capacity','single-tenant only','offline'],a:0,
 x:'Cloud resources are available on demand and can be scaled as needs change.'}
]);

AZ.add('a12',[
{q:'In the shared responsibility model, which responsibility always stays with the customer, whatever the service type?',
 ch:['Information and data','Physical datacenter security','Physical network','Physical hosts'],a:0,
 x:'You always own your data, devices, accounts and identities. Physical datacenter, hosts and network are always Microsoft’s responsibility.'},
{q:'Your company runs a web app on Azure Virtual Machines. Who is responsible for applying operating system updates?',
 ch:['Your company','Microsoft','Shared equally by contract','The internet service provider'],a:0,
 x:'VMs are IaaS. In IaaS the customer manages the operating system, including patching.'},
{q:'You move from VMs to Azure App Service (PaaS). Which responsibility moves from you to Microsoft?',
 ch:['Managing the operating system','Managing user accounts','Classifying your data','Securing users’ devices'],a:0,
 x:'In PaaS the provider manages the OS and runtime. Accounts, data and devices always stay with the customer.'},
{q:'Match each responsibility to who owns it for a SaaS application such as Microsoft 365.',
 i:['Physical datacenter','Application code and patching','User accounts and identities','Data stored in the app'],
 cat:['Microsoft','Customer'],a:[0,0,1,1],
 x:'In SaaS Microsoft runs nearly everything, including the application. Customers always keep their data, accounts and devices.'},
{q:'For each statement, select Yes if it is true.',
 s:['In IaaS, Microsoft is responsible for the physical hosts.','In SaaS, the customer is responsible for patching the application.','In every service type, the customer is responsible for their data.'],
 a:[true,false,true],
 x:'Physical hosts are always Microsoft’s. SaaS application patching is Microsoft’s. Data is always yours.'},
{q:'As you move from IaaS to PaaS to SaaS, what happens to the customer’s management responsibility?',
 ch:['It decreases','It increases','It stays the same','It moves entirely to a third party'],a:0,
 x:'Each step up hands more of the stack to the provider, so the customer manages less.'}
]);

AZ.add('a13',[
{q:'A company must keep certain data on hardware it fully controls for regulatory reasons, but wants to burst other workloads to Azure during peak season. Which cloud model fits?',
 ch:['Hybrid cloud','Public cloud only','Private cloud only','Community SaaS'],a:0,
 x:'Hybrid combines private infrastructure (for controlled data) with the public cloud (for elastic extra capacity).'},
{q:'Which cloud model has no capital expenditure and lets you scale up quickly, but gives no control over the physical hardware?',
 ch:['Public cloud','Private cloud','Hybrid cloud','On-premises datacenter'],a:0,
 x:'The public cloud is provider-owned and shared, with no CapEx, rapid scaling, and no control of the hardware.'},
{q:'For each statement, select Yes if it is true.',
 s:['A private cloud is used by a single organisation.','In a private cloud, the organisation is responsible for buying and maintaining the hardware.','A public cloud can only be used by government organisations.'],
 a:[true,true,false],
 x:'Private clouds serve one organisation, which bears the hardware cost and maintenance. Public clouds are open to anyone who signs up.'},
{q:'Match each requirement to the most suitable cloud model.',
 i:['A start-up wants no upfront hardware costs','A bank needs complete control over its own hardware','A firm keeps legacy apps on-premises but uses Azure for new apps'],
 cat:['Public','Private','Hybrid'],a:[0,1,2],
 x:'No CapEx points to public. Full hardware control points to private. A mix of on-premises and cloud is hybrid.'},
{q:'A company uses services from both Microsoft Azure and another public cloud provider. What is this called?',
 ch:['Multi-cloud','Private cloud','Hybrid cloud','Sovereign cloud'],a:0,
 x:'Using more than one public cloud provider is multi-cloud. (Hybrid specifically connects private or on-premises infrastructure with public cloud.)'},
{q:'Which Azure service helps you manage on-premises and multi-cloud servers as if they were Azure resources, supporting hybrid and multi-cloud models?',
 ch:['Azure Arc','Azure Data Box','Azure DNS','Azure Advisor'],a:0,
 x:'Azure Arc extends Azure management to resources outside Azure, which is a key hybrid and multi-cloud tool.'}
]);

AZ.add('a14',[
{q:'What is a key benefit of the cloud’s consumption-based model?',
 ch:['No upfront costs, and you pay only for what you use','Fixed monthly costs regardless of usage','You own the hardware after 3 years','Unlimited free resources'],a:0,
 x:'Consumption-based pricing removes upfront costs: you pay for resources while you use them.'},
{q:'Buying servers for a new datacenter is an example of which type of expenditure?',
 ch:['Capital expenditure (CapEx)','Operational expenditure (OpEx)','Consumption expenditure','Deferred expenditure'],a:0,
 x:'CapEx is upfront spending on physical assets. Cloud consumption is OpEx: ongoing spending on services as you use them.'},
{q:'For each statement, select Yes if it is true.',
 s:['Cloud consumption-based pricing is an operational expenditure (OpEx).','With consumption-based pricing, you must predict and buy capacity for peak load in advance.','If you deallocate a resource you no longer need, you stop paying for its compute.'],
 a:[true,false,true],
 x:'Cloud spending is OpEx. You don’t pre-buy peak capacity. Stopping or deallocating resources stops their compute charges (storage may still be billed).'},
{q:'A seasonal retailer needs extra capacity for six weeks a year. Why is the consumption-based model a good fit?',
 ch:['They pay for the extra capacity only during those six weeks','They must buy servers for the peak and keep them all year','They get the extra capacity free','They must sign a 3-year reservation'],a:0,
 x:'With consumption pricing you scale up for the peak and pay only while you use the extra resources.'},
{q:'Which TWO statements describe operational expenditure (OpEx)?',
 ch:['Spending on services or products as you use them','Spending that is deducted in the same year it is incurred','A large upfront purchase of physical infrastructure','Costs that depreciate over several years'],a:[0,1],
 x:'OpEx is pay-as-you-go spending, usually deducted in the same period. Upfront purchases that depreciate over time are CapEx.'}
]);

AZ.add('a15',[
{q:'A workload runs 24/7 at a steady size for the next three years. Which pricing option gives the biggest predictable discount on its VMs?',
 ch:['Azure Reservations (3-year term)','Pay-as-you-go','Spot VMs','Dev/Test pricing for production'],a:0,
 x:'Reservations (1 or 3 years) give large discounts for steady, predictable usage. Spot VMs are cheap but can be evicted, so they don’t suit always-on workloads.'},
{q:'A batch job can be interrupted and restarted at any time, and the goal is the lowest possible compute cost. Which option fits best?',
 ch:['Azure Spot Virtual Machines','Reserved instances','Pay-as-you-go','Dedicated hosts'],a:0,
 x:'Spot VMs use spare capacity at a deep discount, but Azure can evict them. That’s fine for interruptible work.'},
{q:'Your company already owns Windows Server licences with Software Assurance. Which benefit reduces the cost of running Windows VMs in Azure?',
 ch:['Azure Hybrid Benefit','Azure Spot','Azure Savings Plan for storage','Azure Free Account'],a:0,
 x:'Azure Hybrid Benefit lets you reuse eligible on-premises Windows Server and SQL Server licences in Azure.'},
{q:'Match each pricing option to its description.',
 i:['Pay only for what you use, no commitment','Commit to a specific resource for 1 or 3 years for a discount','Use spare capacity at a deep discount; can be evicted','Commit to a fixed hourly spend on compute across services'],
 cat:['Pay-as-you-go','Reservation','Spot','Savings plan'],a:[0,1,2,3],
 x:'Pay-as-you-go is flexible. Reservations lock a resource and term. Spot is evictable. Savings plans commit to an hourly compute spend that applies flexibly.'},
{q:'For each statement, select Yes if it is true.',
 s:['Pay-as-you-go has the highest flexibility.','Reservations are best for short, unpredictable workloads.','Spot VMs are suitable for workloads that can tolerate interruption.'],
 a:[true,false,true],
 x:'Reservations suit steady, long-running workloads. Pay-as-you-go suits unpredictable ones. Spot suits interruptible ones.'}
]);

AZ.add('a16',[
{q:'Which statement describes serverless computing?',
 ch:['You run code without managing servers, and you pay only when the code runs','You rent a dedicated physical server','You manage the VM operating system yourself','You buy servers but the provider hosts them'],a:0,
 x:'Serverless abstracts the servers away completely: it’s event-driven, scales automatically, and you pay per execution.'},
{q:'Which TWO Azure services are serverless?',
 ch:['Azure Functions','Azure Logic Apps','Azure Virtual Machines','Azure Dedicated Host'],a:[0,1],
 x:'Functions (code) and Logic Apps (workflows) are serverless. VMs and dedicated hosts are infrastructure you manage.'},
{q:'A small piece of code must run each time a file is uploaded to blob storage, and costs should be near zero when nothing is uploaded. What should you use?',
 ch:['Azure Functions','A virtual machine running all the time','Azure Virtual Desktop','An ExpressRoute circuit'],a:0,
 x:'Functions are event-triggered (e.g. on a new blob) and on the consumption plan cost nothing while idle.'},
{q:'For each statement, select Yes if it is true.',
 s:['Serverless applications scale automatically with demand.','With serverless you must patch the underlying operating system.','Serverless is billed based on executions and resources consumed.'],
 a:[true,false,true],
 x:'Serverless scales automatically and is billed by use. The provider handles the OS entirely.'}
]);

AZ.add('a21',[
{q:'Adding more CPU and memory to an existing virtual machine is an example of what?',
 ch:['Vertical scaling (scaling up)','Horizontal scaling (scaling out)','High availability','Geo-redundancy'],a:0,
 x:'Making one machine bigger is vertical scaling. Adding more machines is horizontal scaling.'},
{q:'A web app automatically adds instances when traffic spikes and removes them when traffic drops. Which cloud benefit is this?',
 ch:['Elasticity','Predictability','Governance','Sovereignty'],a:0,
 x:'Elasticity is scaling automatically in both directions to match demand.'},
{q:'Which benefit is described by “the service keeps running even when components fail, backed by a service level agreement”?',
 ch:['High availability','Scalability','Elasticity','Manageability'],a:0,
 x:'High availability means maximising uptime despite failures, and is usually measured against an SLA such as 99.99%.'},
{q:'Match each scenario to the type of scaling.',
 i:['Change a VM from 2 vCPUs to 8 vCPUs','Increase a web app from 3 instances to 10 instances','Upgrade a database to a higher performance tier'],
 cat:['Vertical (scale up)','Horizontal (scale out)'],a:[0,1,0],
 x:'More power in one unit is vertical. More units is horizontal.'},
{q:'For each statement, select Yes if it is true.',
 s:['Scaling out adds more instances of a resource.','A higher SLA percentage means more allowed downtime.','Cloud scalability lets you handle increased demand by adding resources.'],
 a:[true,false,true],
 x:'A higher SLA (99.99% vs 99.9%) means less allowed downtime.'},
{q:'Which SLA allows the least downtime per month?',
 ch:['99.99%','99.9%','99.5%','99%'],a:0,
 x:'99.99% allows about 4.4 minutes a month, compared with about 43.8 minutes for 99.9%.'}
]);

AZ.add('a22',[
{q:'Which cloud benefit is the ability of a system to recover from failures and keep functioning?',
 ch:['Reliability','Elasticity','Agility','Governance'],a:0,
 x:'Reliability is recovering from failures and continuing to function. Azure’s global footprint and redundancy support it.'},
{q:'Which TWO tools help with cost predictability in Azure?',
 ch:['Pricing calculator','Microsoft Cost Management','Azure DNS','Azure Bastion'],a:[0,1],
 x:'The pricing calculator estimates costs up front, and Cost Management tracks and forecasts spending. Both make costs predictable.'},
{q:'Autoscaling and load balancing mainly support which kind of predictability?',
 ch:['Performance predictability','Cost predictability','Legal predictability','Licence predictability'],a:0,
 x:'Autoscale and load balancing keep performance consistent as demand changes.'},
{q:'For each statement, select Yes if it is true.',
 s:['Deploying across multiple regions improves reliability.','Predictability in the cloud covers both performance and cost.','Reliability means the cloud never experiences failures.'],
 a:[true,true,false],
 x:'Failures still happen. Reliability is about recovering from them and continuing to work.'}
]);

AZ.add('a23',[
{q:'With PaaS, patches and maintenance of the platform are handled automatically. Which cloud benefit does this mainly support?',
 ch:['Security','Elasticity','Geo-distribution','Consumption-based pricing'],a:0,
 x:'Automatic patching reduces vulnerabilities, which is a security benefit of PaaS and SaaS.'},
{q:'Which TWO capabilities help with governance in the cloud?',
 ch:['Standardised deployment templates','Policy-based compliance auditing','Unlimited storage capacity','Spot pricing'],a:[0,1],
 x:'Templates and policies keep deployments consistent and compliant with corporate standards.'},
{q:'Which built-in cloud capability helps protect against distributed denial-of-service (DDoS) attacks?',
 ch:['Azure DDoS Protection','Azure Data Box','Azure Reservations','Azure File Sync'],a:0,
 x:'Azure provides DDoS protection: basic infrastructure protection always, with an enhanced paid tier.'},
{q:'For each statement, select Yes if it is true.',
 s:['IaaS gives you maximum control over security configuration, such as OS hardening.','Cloud governance features can audit resources against company standards.','In SaaS you are responsible for patching the provider’s servers.'],
 a:[true,true,false],
 x:'IaaS gives full OS control. Governance tools audit compliance. SaaS patching is the provider’s job.'}
]);

AZ.add('a24',[
{q:'Automatically replacing a failed resource is an example of what?',
 ch:['Management of the cloud','Management in the cloud','Consumption-based pricing','Data sovereignty'],a:0,
 x:'Management OF the cloud is managing the resources themselves: autoscale, templates, self-healing, monitoring and alerts.'},
{q:'Using the Azure portal, Azure CLI or REST APIs to manage your resources is an example of what?',
 ch:['Management in the cloud','Management of the cloud','Elasticity','Reliability'],a:0,
 x:'Management IN the cloud is about the tools and interfaces you use to manage the environment.'},
{q:'Match each example to the type of manageability.',
 i:['Autoscaling resources based on load','Deploying resources from a prebuilt template','Managing resources with Azure PowerShell','Using the Azure mobile app to check resources'],
 cat:['Management of the cloud','Management in the cloud'],a:[0,0,1,1],
 x:'Of the cloud: what happens to resources (autoscale, templates, monitoring). In the cloud: how you interact with them (portal, CLI, PowerShell, mobile app).'},
{q:'For each statement, select Yes if it is true.',
 s:['Cloud resources can be monitored and generate alerts automatically.','You can manage Azure resources from a command line.','Manageability means you must physically access servers to configure them.'],
 a:[true,true,false],
 x:'Cloud management is done remotely through tools and automation, not physical access.'}
]);

AZ.add('a31',[
{q:'Which cloud service type gives you the most control over the operating system and installed software?',
 ch:['Infrastructure as a service (IaaS)','Platform as a service (PaaS)','Software as a service (SaaS)','Function as a service'],a:0,
 x:'IaaS gives you raw VMs, so you control (and manage) the OS and everything above it.'},
{q:'A company wants to move its existing on-premises servers to the cloud with as few changes as possible (“lift and shift”). Which service type is most appropriate?',
 ch:['IaaS','PaaS','SaaS','Serverless'],a:0,
 x:'Lift-and-shift moves existing servers as VMs, which is IaaS. That needs the fewest changes to the apps.'},
{q:'Which is an example of IaaS?',
 ch:['Azure Virtual Machines','Microsoft 365','Azure App Service','Azure Functions'],a:0,
 x:'VMs are IaaS. App Service and Functions are PaaS or serverless. Microsoft 365 is SaaS.'},
{q:'For each statement, select Yes if it is true.',
 s:['In IaaS, the customer is responsible for installing OS updates.','IaaS requires you to buy physical servers.','IaaS is a good fit for test and development environments that need custom configuration.'],
 a:[true,false,true],
 x:'You don’t buy hardware in IaaS: you rent virtualized infrastructure. OS updates are yours, and custom dev/test environments are a common use.'}
]);

AZ.add('a32',[
{q:'Developers want to deploy web apps without managing VMs, operating systems or patching. Which service type should they use?',
 ch:['PaaS','IaaS','On-premises','Colocation'],a:0,
 x:'PaaS manages the OS, runtime and infrastructure, so developers focus on code.'},
{q:'Which TWO are examples of PaaS in Azure?',
 ch:['Azure App Service','Azure SQL Database','Azure Virtual Machines','Microsoft Outlook'],a:[0,1],
 x:'App Service and Azure SQL Database are PaaS. VMs are IaaS. Outlook is SaaS.'},
{q:'For each statement, select Yes if it is true.',
 s:['In PaaS, the cloud provider manages the operating system.','PaaS gives you full control over the underlying VM configuration.','PaaS is well suited to development frameworks where you focus on building apps.'],
 a:[true,false,true],
 x:'PaaS trades OS-level control for less management. If you need full VM control, use IaaS.'},
{q:'A team needs a managed relational database with automatic backups and patching, and no server administration. Which option best fits?',
 ch:['Azure SQL Database (PaaS)','SQL Server installed on an Azure VM','SQL Server on an on-premises server','A CSV file in blob storage'],a:0,
 x:'Azure SQL Database is a PaaS database: Microsoft handles patching, backups and high availability.'}
]);

AZ.add('a33',[
{q:'Which is an example of SaaS?',
 ch:['Microsoft 365','Azure Virtual Machines','Azure App Service','Azure Kubernetes Service'],a:0,
 x:'Microsoft 365 is a complete application delivered over the internet, which is SaaS.'},
{q:'In SaaS, what is the customer mainly responsible for?',
 ch:['Their data, user accounts and devices','The application code','The operating system','The physical network'],a:0,
 x:'The provider runs the whole application stack. You manage your data, who has access and the devices used.'},
{q:'For each statement, select Yes if it is true.',
 s:['SaaS requires the least management effort from the customer.','In SaaS, the customer installs and patches the application on servers.','Email services such as Outlook.com are SaaS.'],
 a:[true,false,true],
 x:'SaaS is ready to use. Installation and patching are done by the provider.'},
{q:'A business wants a ready-to-use CRM system with no infrastructure or application management. Which service type fits?',
 ch:['SaaS','PaaS','IaaS','Private cloud'],a:0,
 x:'A ready-made application you simply use, such as Dynamics 365 for CRM, is SaaS.'}
]);

AZ.add('a34',[
{q:'Match each scenario to the most appropriate service type.',
 i:['Migrate a legacy app that needs a specific OS configuration','Build a new web API and avoid managing servers','Give staff email and office apps'],
 cat:['IaaS','PaaS','SaaS'],a:[0,1,2],
 x:'Specific OS needs: IaaS. Code-focused building: PaaS. Ready-made business software: SaaS.'},
{q:'Which service type gives the least control but also requires the least management?',
 ch:['SaaS','PaaS','IaaS','On-premises'],a:0,
 x:'Control and responsibility go together. SaaS has the least of both.'},
{q:'Which service type gives you MORE control than PaaS, but also more management work?',
 ch:['IaaS','SaaS','Serverless','None of these'],a:0,
 x:'IaaS sits below PaaS: more control (you manage the OS) but more work.'},
{q:'For each statement, select Yes if it is true.',
 s:['A company that needs to install custom software on the OS should choose IaaS over PaaS.','SaaS is the right choice when you want to customise the platform’s operating system.','PaaS reduces the effort needed to manage infrastructure compared with IaaS.'],
 a:[true,false,true],
 x:'OS customisation needs IaaS. SaaS gives no OS access. PaaS removes most infrastructure management.'}
]);
