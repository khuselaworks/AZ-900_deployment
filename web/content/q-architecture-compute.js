/* Domain B (part 1): core architecture, compute and networking. Append new questions at the END of a list. */

AZ.add('b11',[
{q:'What is an Azure region?',
 ch:['A geographic area containing one or more datacenters connected by a low-latency network','A single physical server rack','A billing account','A group of subscriptions'],a:0,
 x:'A region is a set of datacenters in a geographic area, linked by a low-latency network.'},
{q:'Which TWO statements about Azure region pairs are true?',
 ch:['Planned Azure updates are rolled out to paired regions one at a time','If there is a broad outage, one region in each pair is prioritised for recovery','Paired regions are always in different geographies','Every Azure region must have a pair'],a:[0,1],
 x:'Pairs get sequential updates and prioritised recovery. Most pairs are in the same geography (for data residency), and some newer regions have no pair.'},
{q:'A US federal agency needs an Azure environment physically and logically isolated for government use. Which should it use?',
 ch:['Azure Government (a sovereign region)','A region pair','An availability zone','A management group'],a:0,
 x:'Sovereign regions such as Azure Government (US) and Azure operated by 21Vianet (China) are isolated instances for specific compliance needs.'},
{q:'For each statement, select Yes if it is true.',
 s:['Region pairs are typically at least 300 miles apart where possible.','All Azure services are available in every region.','Choosing a region close to your users can reduce latency.'],
 a:[true,false,true],
 x:'Pairs are separated to reduce the risk of a shared disaster. Service availability varies by region. Proximity reduces latency.'},
{q:'Which Azure offering is operated by 21Vianet to meet Chinese regulatory requirements?',
 ch:['Azure operated by 21Vianet (Azure China)','Azure Government','Azure Stack HCI','Azure Arc'],a:0,
 x:'Azure in China is a sovereign cloud operated by 21Vianet, physically separate from global Azure.'}
]);

AZ.add('b12',[
{q:'What is an availability zone?',
 ch:['A physically separate group of datacenters within an Azure region, with independent power, cooling and networking','A second Azure region used for backups','A logical group of resources','A pricing tier for VMs'],a:0,
 x:'Availability zones are isolated datacenter locations inside one region, which protects you if a datacenter fails.'},
{q:'In regions that support availability zones, what is the minimum number of zones?',
 ch:['Three','Two','One','Six'],a:0,
 x:'Zone-enabled regions have at least three availability zones.'},
{q:'You need a VM workload to survive the failure of an entire datacenter within the same region. What should you do?',
 ch:['Deploy VMs across multiple availability zones','Deploy all VMs in one availability set','Use a larger VM size','Add a resource lock'],a:0,
 x:'Spreading across zones protects against a datacenter failure. Availability sets only protect against rack-level failures inside one datacenter.'},
{q:'Match each type of service to how it uses availability zones.',
 i:['You pin the resource to a specific zone (e.g. a VM)','The platform replicates the resource across zones automatically (e.g. ZRS storage)','The service is always available and not tied to a region or zone'],
 cat:['Zonal service','Zone-redundant service','Non-regional service'],a:[0,1,2],
 x:'Zonal services are pinned to one zone, zone-redundant services span zones automatically, and non-regional services are global.'},
{q:'For each statement, select Yes if it is true.',
 s:['Every Azure region supports availability zones.','Customers can visit Azure datacenters to access their servers directly.','Datacenters are grouped into availability zones and regions.'],
 a:[false,false,true],
 x:'Not every region has zones, and datacenters aren’t accessible to customers. Datacenters are organised into zones and regions.'}
]);

AZ.add('b13',[
{q:'Which statement about resource groups is true?',
 ch:['A resource can belong to only one resource group at a time','Resource groups can be nested inside other resource groups','A resource can be in several resource groups','Deleting a resource group leaves its resources running'],a:0,
 x:'Each resource is in exactly one resource group. Groups can’t be nested, and deleting a group deletes everything in it.'},
{q:'You delete a resource group that contains a VM, a storage account and a virtual network. What happens?',
 ch:['All three resources are deleted','Only the resource group is deleted; the resources move to a default group','Nothing, until you delete each resource','Only the VM is deleted'],a:0,
 x:'Deleting a resource group deletes every resource in it. That makes groups great for cleaning up temporary environments.'},
{q:'For each statement, select Yes if it is true.',
 s:['Resources in a resource group can be in different regions from the resource group.','You can move a resource from one resource group to another.','A resource group can contain other resource groups.'],
 a:[true,true,false],
 x:'The group’s region only stores its metadata, so resources can be anywhere. Most resources can be moved. Nesting isn’t allowed.'},
{q:'What is the best way to group resources for a project so that they can be managed and deleted together at the end?',
 ch:['Put them in the same resource group','Put them in the same region','Give them the same name prefix','Put them in different subscriptions'],a:0,
 x:'Resources that share a lifecycle belong in the same resource group.'},
{q:'Which is an example of an Azure resource?',
 ch:['A virtual machine','A management group','A Microsoft Entra tenant','An Azure region'],a:0,
 x:'Resources are the manageable items you create, such as VMs, storage accounts and databases.'}
]);

AZ.add('b14',[
{q:'Which TWO boundaries does an Azure subscription provide?',
 ch:['Billing boundary','Access control boundary','Network boundary for all traffic','Physical datacenter boundary'],a:[0,1],
 x:'A subscription is the unit of billing and a boundary for access control (and policy).'},
{q:'A company wants separate invoices for its Marketing and Engineering departments. What is the simplest approach?',
 ch:['Create a separate subscription for each department','Create a resource lock per department','Put both in one resource group','Use one availability zone per department'],a:0,
 x:'Billing reports and invoices are produced per subscription, so separate subscriptions separate the costs.'},
{q:'For each statement, select Yes if it is true.',
 s:['One account can have multiple Azure subscriptions.','A subscription trusts exactly one Microsoft Entra tenant for identities.','A resource group can belong to several subscriptions at once.'],
 a:[true,true,false],
 x:'You can have many subscriptions, each linked to one tenant. A resource group belongs to a single subscription.'},
{q:'Why might an organisation create separate subscriptions for development and production?',
 ch:['To isolate environments for access control, billing and limits','Because one subscription can only hold one VM','Because development resources can’t run in production regions','To get a free availability zone'],a:0,
 x:'Separate subscriptions isolate environments, with different access, billing and quota limits.'}
]);

AZ.add('b15',[
{q:'You need to apply the same Azure Policy to 30 subscriptions with the least administrative effort. What should you use?',
 ch:['A management group containing the subscriptions','A resource group in each subscription','A resource lock','A tag on each subscription'],a:0,
 x:'Assign the policy once at a management group and every subscription below inherits it.'},
{q:'What can a management group contain?',
 ch:['Subscriptions and other management groups','Only virtual machines','Only resource groups','Only storage accounts'],a:0,
 x:'Management groups contain subscriptions and child management groups, forming a hierarchy.'},
{q:'For each statement, select Yes if it is true.',
 s:['Management groups can be nested.','A subscription can have more than one parent management group.','Role assignments at a management group are inherited by its subscriptions.'],
 a:[true,false,true],
 x:'Management groups nest (up to six levels below the root). Each subscription has exactly one parent. Access and policy inherit downwards.'},
{q:'What is the top-level management group in every directory called?',
 ch:['The root management group','The tenant group','The primary subscription','The global resource group'],a:0,
 x:'Each directory has a single root management group, and every other management group and subscription folds up into it.'}
]);

AZ.add('b16',[
{q:'Which order is correct, from broadest to narrowest?',
 ch:['Management group → subscription → resource group → resource','Subscription → management group → resource → resource group','Resource group → subscription → management group → resource','Resource → resource group → subscription → management group'],a:0,
 x:'Management groups hold subscriptions, subscriptions hold resource groups, and resource groups hold resources.'},
{q:'A Reader role is assigned to a user at a subscription. What can the user view?',
 ch:['All resource groups and resources in that subscription','Only the subscription billing page','Only resources they created','Resources in all subscriptions in the tenant'],a:0,
 x:'Role assignments inherit downwards to every resource group and resource within the scope.'},
{q:'Match each item to the level of the hierarchy where it belongs.',
 i:['Groups subscriptions for policy at scale','Billing and access boundary','Container for resources that share a lifecycle','A virtual machine'],
 cat:['Management group','Subscription','Resource group','Resource'],a:[0,1,2,3],
 x:'Each level has a distinct purpose in the Azure hierarchy.'},
{q:'For each statement, select Yes if it is true.',
 s:['A policy assigned to a resource group applies to the resources in it.','A policy assigned to a resource applies to its whole subscription.','Settings applied at a higher level are inherited by lower levels.'],
 a:[true,false,true],
 x:'Inheritance flows downwards only, never up.'}
]);

AZ.add('b21',[
{q:'Which compute option packages an application and its dependencies so it starts in seconds and shares the host operating system?',
 ch:['Containers','Virtual machines','Dedicated hosts','Availability sets'],a:0,
 x:'Containers are lightweight: they share the host OS kernel, which makes them fast to start and very portable.'},
{q:'You need to run a single container quickly without managing VMs or an orchestrator. Which service should you use?',
 ch:['Azure Container Instances','Azure Kubernetes Service','Azure Virtual Machine Scale Sets','Azure Virtual Desktop'],a:0,
 x:'Container Instances is the simplest, fastest way to run a container. AKS is for orchestrating many containers.'},
{q:'Which service orchestrates and manages large numbers of containers, including scaling and updates?',
 ch:['Azure Kubernetes Service (AKS)','Azure Container Instances','Azure Functions','Azure Batch accounts'],a:0,
 x:'AKS is managed Kubernetes for orchestrating containers at scale.'},
{q:'Match each requirement to the best compute type.',
 i:['Full control over the OS and installed software','Run a small piece of code when an event occurs, paying per execution','Package a microservice to run consistently anywhere'],
 cat:['Virtual machine','Azure Functions','Container'],a:[0,1,2],
 x:'VMs give OS control, Functions are event-driven serverless code, and containers are portable app packages.'},
{q:'For each statement, select Yes if it is true.',
 s:['Virtual machines are an example of IaaS.','Containers usually take longer to start than VMs.','Azure Functions can scale automatically based on demand.'],
 a:[true,false,true],
 x:'Containers start much faster than VMs because there’s no full OS to boot.'}
]);

AZ.add('b22',[
{q:'You need a group of identical, load-balanced VMs that automatically increases and decreases in number based on demand. What should you use?',
 ch:['Virtual Machine Scale Sets','Availability sets','Azure Virtual Desktop','A single larger VM'],a:0,
 x:'Scale Sets manage identical VMs that autoscale.'},
{q:'How does an availability set protect VMs?',
 ch:['It spreads VMs across fault domains and update domains','It copies VMs to another region','It encrypts VM disks','It reduces VM licence costs'],a:0,
 x:'Fault domains separate power and network racks. Update domains make sure not all VMs are rebooted at the same time during maintenance.'},
{q:'Employees must access a Windows desktop and apps from any device, with data kept in the cloud rather than on the device. Which service fits?',
 ch:['Azure Virtual Desktop','Azure Virtual Machine Scale Sets','Azure Container Instances','Azure Files'],a:0,
 x:'Azure Virtual Desktop delivers virtualised Windows desktops and apps from Azure.'},
{q:'Match each feature to its purpose.',
 i:['Groups VMs so they aren’t all on the same power or network rack','Groups VMs so they aren’t all rebooted at the same time during maintenance'],
 cat:['Fault domain','Update domain'],a:[0,1],
 x:'Fault domains isolate hardware failures. Update domains stagger planned maintenance reboots.'},
{q:'For each statement, select Yes if it is true.',
 s:['There is no additional cost for configuring an availability set; you pay for the VMs.','An availability set protects against the failure of an entire region.','Azure Virtual Desktop supports multi-session Windows desktops.'],
 a:[true,false,true],
 x:'Availability sets are free and protect within a datacenter, not against a regional outage. AVD supports multi-session Windows Enterprise.'}
]);

AZ.add('b23',[
{q:'Which TWO resources are required when you create an Azure virtual machine?',
 ch:['A virtual network (with a subnet)','A disk for the operating system','An ExpressRoute circuit','An Azure Policy assignment'],a:[0,1],
 x:'A VM needs networking (VNet/subnet and a network interface) and storage (an OS disk). ExpressRoute and policies are optional.'},
{q:'What determines a VM’s number of CPU cores and amount of memory?',
 ch:['The VM size','The resource group','The region pair','The storage tier'],a:0,
 x:'The VM size (e.g. D4s_v5) sets the vCPU and RAM.'},
{q:'For each statement, select Yes if it is true.',
 s:['A VM can be created without a public IP address.','A network security group can filter traffic to a VM.','Every VM must have at least three data disks.'],
 a:[true,true,false],
 x:'A public IP is optional, and NSGs filter traffic. Data disks are optional: only an OS disk is required.'},
{q:'Which component connects a VM to a virtual network?',
 ch:['A network interface (NIC)','A resource lock','A management group','A storage queue'],a:0,
 x:'The network interface connects the VM to a subnet of a virtual network.'}
]);

AZ.add('b24',[
{q:'A team needs to host a web app and a REST API without managing servers, with built-in autoscaling and deployment slots. Which service is the best fit?',
 ch:['Azure App Service','Azure Virtual Machines','Azure Data Box','Azure DNS'],a:0,
 x:'App Service is a fully managed PaaS for web apps, APIs and mobile back ends.'},
{q:'Which TWO types of application can Azure App Service host?',
 ch:['Web apps','API apps','Domain controllers','Physical database servers'],a:[0,1],
 x:'App Service hosts web apps, API apps, WebJobs and mobile back ends.'},
{q:'For each statement, select Yes if it is true.',
 s:['App Service supports both Windows and Linux.','With App Service you must patch the underlying OS yourself.','Containers can be used to host applications in Azure.'],
 a:[true,false,true],
 x:'App Service is PaaS, so Microsoft patches the OS. Containers are another app-hosting option.'},
{q:'An application needs custom software installed on the operating system that App Service can’t support. Which hosting option should you choose?',
 ch:['Azure Virtual Machines','Azure Functions','Microsoft 365','Azure Logic Apps'],a:0,
 x:'When you need full OS control, VMs (IaaS) are the hosting option.'}
]);

AZ.add('b25',[
{q:'What is the main purpose of an Azure virtual network?',
 ch:['To let Azure resources communicate securely with each other, the internet and on-premises networks','To store files','To manage user identities','To estimate costs'],a:0,
 x:'VNets provide isolation and private communication for Azure resources, plus connectivity to the internet and on-premises.'},
{q:'Two VNets in different Azure regions need to communicate privately with low latency. What should you configure?',
 ch:['Virtual network peering (global VNet peering)','A resource lock','Azure DNS','A public endpoint on every VM'],a:0,
 x:'Peering connects VNets, even across regions, over Microsoft’s backbone network, without going through the public internet.'},
{q:'For each statement, select Yes if it is true.',
 s:['A virtual network can be divided into subnets.','You can buy domain names through Azure DNS.','Azure DNS can host DNS zones for your domains.'],
 a:[true,false,true],
 x:'Azure DNS hosts zones and records but doesn’t sell domain names. Buy them from a registrar (or App Service Domains).'},
{q:'Which feature filters inbound and outbound network traffic to Azure resources in a VNet?',
 ch:['Network security groups','Resource groups','Management groups','Availability sets'],a:0,
 x:'Network security groups contain allow and deny rules that filter traffic by IP, port and protocol.'},
{q:'For each statement, select Yes if it is true.',
 s:['VNet peering traffic stays on the Microsoft backbone network.','Resources in two peered VNets can communicate using private IP addresses.','VNet peering requires a VPN gateway.'],
 a:[true,true,false],
 x:'Peering is private and uses the backbone. No gateway is needed.'}
]);

AZ.add('b26',[
{q:'A company needs a private connection to Azure that does not go over the public internet, with high reliability and bandwidth. What should it use?',
 ch:['Azure ExpressRoute','Azure VPN Gateway (site-to-site)','A public endpoint','Azure DNS'],a:0,
 x:'ExpressRoute is a dedicated private connection through a connectivity provider. VPN Gateway still uses the public internet, encrypted.'},
{q:'A branch office needs encrypted connectivity to an Azure VNet over its existing internet connection, at low cost. What should you deploy?',
 ch:['A site-to-site VPN with Azure VPN Gateway','ExpressRoute Direct','Global VNet peering','Azure Front Door'],a:0,
 x:'A site-to-site VPN creates an encrypted tunnel over the internet between the office network and Azure.'},
{q:'Match each connection type to its description.',
 i:['Encrypted tunnel from one laptop to an Azure VNet','Encrypted tunnel from an on-premises network to an Azure VNet over the internet','Private dedicated circuit through a connectivity provider'],
 cat:['Point-to-site VPN','Site-to-site VPN','ExpressRoute'],a:[0,1,2],
 x:'Point-to-site is for individual devices, site-to-site connects whole networks over the internet, and ExpressRoute is a private circuit.'},
{q:'For each statement, select Yes if it is true.',
 s:['VPN Gateway sends encrypted traffic over the public internet.','ExpressRoute traffic travels over the public internet.','ExpressRoute can provide connectivity to Microsoft cloud services such as Microsoft 365.'],
 a:[true,false,true],
 x:'ExpressRoute is private, not over the internet, and can reach Microsoft 365 as well as Azure.'}
]);

AZ.add('b27',[
{q:'You want an Azure SQL Database to be reachable only through a private IP address inside your VNet. What should you configure?',
 ch:['A private endpoint (Azure Private Link)','A public endpoint with a firewall rule','A resource lock','An availability zone'],a:0,
 x:'A private endpoint gives the service a private IP in your VNet, so traffic stays off the public internet.'},
{q:'For each statement, select Yes if it is true.',
 s:['A public endpoint is reachable over the internet.','A private endpoint uses an IP address from your virtual network.','Private endpoints require traffic to travel over the public internet.'],
 a:[true,true,false],
 x:'Private endpoints keep traffic on private networking. That’s the whole point.'},
{q:'What is the main security benefit of using private endpoints for PaaS services?',
 ch:['The service isn’t exposed to the public internet','The service becomes free','It removes the need for authentication','It adds geo-redundancy'],a:0,
 x:'Removing public exposure shrinks the attack surface. Authentication is still required.'},
{q:'By default, a new storage account can be accessed over ____.',
 ch:['a public endpoint','a private endpoint only','ExpressRoute only','Bluetooth'],a:0,
 x:'Storage accounts have public endpoints (e.g. name.blob.core.windows.net) by default. Private endpoints are added deliberately.'}
]);
