/* Domain B (part 2): storage, and identity, access and security. Append new questions at the END of a list. */

AZ.add('b31',[
{q:'A company needs to store millions of images and video files that users download through a web app. Which Azure Storage service fits best?',
 ch:['Azure Blob storage','Azure Queue storage','Azure Table storage','Azure Files'],a:0,
 x:'Blob storage is designed for massive amounts of unstructured data such as images, video and backups.'},
{q:'Several on-premises and Azure VMs need to mount the same shared folder using the SMB protocol. Which service should you use?',
 ch:['Azure Files','Azure Blob storage','Azure Queue storage','Azure Disk Storage'],a:0,
 x:'Azure Files provides managed file shares that can be mounted over SMB (and NFS) by many machines at once.'},
{q:'Match each storage service to its typical use.',
 i:['Messages passed between application components','Structured NoSQL key/attribute data','Block-level storage attached to a VM','Unstructured objects such as backups and media'],
 cat:['Queue storage','Table storage','Disk storage','Blob storage'],a:[0,1,2,3],
 x:'Each core storage service has a distinct role. Learn this mapping well: it comes up a lot.'},
{q:'For each statement, select Yes if it is true.',
 s:['Azure Queue storage can store messages up to 64 KB each.','Azure Files shares can be accessed by on-premises computers.','Azure Table storage is a relational SQL database.'],
 a:[true,true,false],
 x:'Table storage is NoSQL, not relational. Queue messages are up to 64 KB, and file shares can be mounted from on-premises.'},
{q:'Which service provides the storage volumes (OS and data disks) for Azure Virtual Machines?',
 ch:['Azure Disk Storage (managed disks)','Azure Table storage','Azure Queue storage','Azure Data Box'],a:0,
 x:'Managed disks are block-level volumes used by VMs.'}
]);

AZ.add('b32',[
{q:'Data is accessed only a few times a year, but when it is needed it must be readable immediately. Which access tier balances cost and access best?',
 ch:['Cool or Cold tier','Archive tier','Hot tier','Premium tier'],a:0,
 x:'Cool and cold tiers are cheaper for infrequent access and are still online. Archive data is offline and must be rehydrated first.'},
{q:'Which access tier has the lowest storage cost but requires rehydration (which can take hours) before data can be read?',
 ch:['Archive','Cool','Cold','Hot'],a:0,
 x:'Archive is the cheapest to store, offline, and needs rehydration to hot, cool or cold before it can be read.'},
{q:'Match each access tier to its minimum recommended storage duration.',
 i:['Cool','Cold','Archive'],cat:['30 days','90 days','180 days'],a:[0,1,2],
 x:'Removing data earlier than these periods triggers early-deletion charges.'},
{q:'For each statement, select Yes if it is true.',
 s:['The hot tier has the highest storage cost but the lowest access cost.','The archive tier can be set as a storage account’s default access tier.','You can change a blob’s access tier after upload.'],
 a:[true,false,true],
 x:'Only hot, cool and cold can be account defaults. Archive is set per blob. Tiers can be changed later.'},
{q:'Log files are written daily and analysed often for the first week, then rarely. What is the most cost-effective strategy?',
 ch:['Start in hot, then move to cool or archive as they age','Keep them in hot forever','Store them in archive from day one','Store them in Table storage'],a:0,
 x:'Match the tier to the access pattern over time. Lifecycle management rules can move blobs between tiers automatically.'}
]);

AZ.add('b33',[
{q:'Which redundancy option keeps three copies of data across three availability zones in the same region?',
 ch:['Zone-redundant storage (ZRS)','Locally redundant storage (LRS)','Geo-redundant storage (GRS)','Read-access GRS'],a:0,
 x:'ZRS replicates synchronously across three zones in one region.'},
{q:'Which option is the cheapest, but does NOT protect against the loss of a whole datacenter?',
 ch:['LRS','ZRS','GRS','GZRS'],a:0,
 x:'LRS keeps three copies in a single datacenter, so it’s cheapest but vulnerable to that datacenter failing.'},
{q:'An application must be able to READ data from the secondary region even when the primary region is available. Which option should you choose?',
 ch:['RA-GRS (read-access geo-redundant storage)','GRS','ZRS','LRS'],a:0,
 x:'Standard GRS data in the secondary region isn’t readable until failover. RA-GRS and RA-GZRS allow reads at any time.'},
{q:'Match each redundancy option to its description.',
 i:['3 copies in one datacenter','3 copies across availability zones in one region','LRS in the primary region plus an asynchronous copy in the paired region','ZRS in the primary region plus an asynchronous copy in the paired region'],
 cat:['LRS','ZRS','GRS','GZRS'],a:[0,1,2,3],
 x:'GZRS combines zone redundancy in the primary region with geo-replication.'},
{q:'For each statement, select Yes if it is true.',
 s:['GRS protects against a full regional outage.','Data replication to the secondary region is synchronous.','GZRS provides both zone and geographic redundancy.'],
 a:[true,false,true],
 x:'Replication to the secondary region is asynchronous. Within the primary region (LRS/ZRS) it’s synchronous.'}
]);

AZ.add('b34',[
{q:'Which storage account type is recommended for most scenarios and supports blobs, files, queues and tables?',
 ch:['Standard general-purpose v2','Premium page blobs','Premium file shares','Premium block blobs'],a:0,
 x:'Standard general-purpose v2 supports all the core storage services and every redundancy option.'},
{q:'Which TWO statements about storage account names are true?',
 ch:['The name must be globally unique across Azure','The name can contain only lowercase letters and numbers','The name can include spaces','The name only needs to be unique within your subscription'],a:[0,1],
 x:'Storage account names form part of a public URL, so they must be globally unique, 3–24 characters, using lowercase letters and numbers only.'},
{q:'What is the blob service endpoint for a storage account named “contosodata”?',
 ch:['https://contosodata.blob.core.windows.net','https://blob.contosodata.azure.com','https://contosodata.storage.microsoft.com','https://core.windows.net/contosodata'],a:0,
 x:'Each service has its own endpoint: blob, file, queue, table (and dfs for Data Lake) under core.windows.net.'},
{q:'An application needs very low-latency, high-transaction file shares. Which storage account type should you choose?',
 ch:['Premium file shares','Standard general-purpose v2 with archive tier','Premium page blobs','Standard LRS blobs'],a:0,
 x:'Premium accounts use SSDs. Premium file shares are designed for high-performance file workloads.'}
]);

AZ.add('b35',[
{q:'An administrator needs a command-line utility to copy large numbers of blobs from on-premises into a storage account using a script. Which tool should they use?',
 ch:['AzCopy','Azure File Sync','Azure Migrate','Azure Advisor'],a:0,
 x:'AzCopy is a command-line tool for copying data to and from Azure Storage.'},
{q:'A company wants its on-premises Windows file server to keep a local cache of frequently used files while all files are synchronised with Azure Files. What should it use?',
 ch:['Azure File Sync','AzCopy','Azure Storage Explorer','Azure Data Box'],a:0,
 x:'Azure File Sync syncs Windows Server with Azure Files in both directions. Cloud tiering keeps hot files local.'},
{q:'Match each tool to its description.',
 i:['Graphical desktop app to browse and manage storage accounts','Command-line copy utility','Keeps a Windows file server in sync with Azure Files'],
 cat:['Azure Storage Explorer','AzCopy','Azure File Sync'],a:[0,1,2],
 x:'Storage Explorer is the GUI (it uses AzCopy internally), AzCopy is the CLI, and File Sync handles server synchronisation.'},
{q:'For each statement, select Yes if it is true.',
 s:['AzCopy synchronisation is one-directional.','Azure Storage Explorer runs on Windows, macOS and Linux.','Azure File Sync can turn a Windows server into a quick cache of an Azure file share.'],
 a:[true,true,true],
 x:'All three are true. AzCopy sync is one-way, Storage Explorer is cross-platform, and File Sync caches Azure Files on Windows Server.'}
]);

AZ.add('b36',[
{q:'A company must move 60 TB of data to Azure, but its internet connection would take months to transfer it. What should it use?',
 ch:['Azure Data Box','AzCopy over the internet','Azure File Sync','Azure DNS'],a:0,
 x:'Data Box is a physical device shipped to you for offline transfer of large amounts of data when the network isn’t practical.'},
{q:'Which service provides a central hub to discover, assess and migrate on-premises servers, databases and web apps to Azure?',
 ch:['Azure Migrate','Azure Data Box','Azure Arc','Azure Monitor'],a:0,
 x:'Azure Migrate brings discovery, assessment and migration tools together in one hub.'},
{q:'For each statement, select Yes if it is true.',
 s:['Azure Data Box can be used to export data from Azure.','Azure Migrate can assess on-premises servers before migration.','Azure Data Box requires a high-speed internet connection to transfer data.'],
 a:[true,true,false],
 x:'Data Box exists precisely for when the network isn’t enough. It works for import and export.'},
{q:'Which scenario is a good fit for Azure Data Box?',
 ch:['A one-time bulk transfer with little or no network bandwidth','Continuous real-time replication of a database','Hosting a website','Managing user identities'],a:0,
 x:'Data Box suits one-time or periodic bulk transfers, disaster recovery seeding, or moving data from remote sites.'}
]);

AZ.add('b41',[
{q:'What is Microsoft Entra ID?',
 ch:['Microsoft’s cloud-based identity and access management service','A virtual network service','A storage redundancy option','A cost estimation tool'],a:0,
 x:'Microsoft Entra ID (formerly Azure Active Directory) handles authentication, SSO, and app and device access.'},
{q:'A company wants its on-premises Active Directory users to sign in to cloud apps with the same credentials. Which tool synchronises the identities?',
 ch:['Microsoft Entra Connect','Azure Data Box','Azure Migrate','Azure File Sync'],a:0,
 x:'Entra Connect synchronises users and groups from on-premises AD to Microsoft Entra ID.'},
{q:'A legacy app needs domain join, Group Policy and Kerberos authentication in Azure, but the company doesn’t want to deploy and manage domain controllers. What should it use?',
 ch:['Microsoft Entra Domain Services','Microsoft Entra ID alone','Azure Policy','Conditional Access'],a:0,
 x:'Entra Domain Services provides managed domain services (domain join, Group Policy, LDAP, Kerberos/NTLM) without running domain controllers yourself.'},
{q:'For each statement, select Yes if it is true.',
 s:['Microsoft Entra ID was previously called Azure Active Directory.','Microsoft Entra ID supports single sign-on to SaaS applications.','Microsoft Entra Domain Services requires you to patch your own domain controller VMs.'],
 a:[true,true,false],
 x:'Domain Services is managed: Microsoft runs and patches the domain controllers.'}
]);

AZ.add('b42',[
{q:'Which authentication method requires two or more forms of verification, such as a password plus a code from a phone?',
 ch:['Multifactor authentication (MFA)','Single sign-on (SSO)','Role-based access control','Conditional formatting'],a:0,
 x:'MFA combines factors: something you know, something you have and something you are.'},
{q:'Which TWO are passwordless authentication methods supported by Microsoft Entra ID?',
 ch:['Windows Hello for Business','FIDO2 security keys','Writing the password on a sticky note','SMS-only password reset'],a:[0,1],
 x:'Passwordless options include Windows Hello for Business, the Microsoft Authenticator app and FIDO2 security keys.'},
{q:'Users complain about signing in separately to many business apps. Which capability lets them sign in once?',
 ch:['Single sign-on (SSO)','MFA','Resource locks','Azure Policy'],a:0,
 x:'SSO lets one sign-in give access to many applications.'},
{q:'Match each MFA factor to its category.',
 i:['A password or PIN','A phone with the Authenticator app','A fingerprint'],
 cat:['Something you know','Something you have','Something you are'],a:[0,1,2],
 x:'MFA requires factors from at least two different categories.'},
{q:'For each statement, select Yes if it is true.',
 s:['SSO reduces the number of passwords users must remember.','MFA makes sign-ins less secure.','The Microsoft Authenticator app can be used for passwordless sign-in.'],
 a:[true,false,true],
 x:'MFA greatly increases security. Authenticator supports passwordless phone sign-in.'}
]);

AZ.add('b43',[
{q:'A company wants partner employees to access its SharePoint and Azure apps using their own company credentials. What should it use?',
 ch:['Microsoft Entra B2B collaboration (external identities)','Creating new internal accounts for each partner','Azure Data Box','Resource locks'],a:0,
 x:'B2B collaboration invites external users as guests who sign in with their own identities.'},
{q:'Which external identity scenario is designed for customer-facing apps where members of the public sign up with social or local accounts?',
 ch:['Azure AD B2C / Microsoft Entra External ID for customers','B2B direct connect','Entra Domain Services','Conditional Access'],a:0,
 x:'Customer identity (B2C / External ID) handles sign-up and sign-in for consumers of your apps.'},
{q:'For each statement, select Yes if it is true.',
 s:['With B2B collaboration, guests use their own identities to sign in.','External identities require you to manage passwords for guest users.','B2B direct connect lets users from two organisations collaborate, e.g. in Teams shared channels.'],
 a:[true,false,true],
 x:'The point of external identities is that you don’t manage the guests’ credentials. Their home organisation does.'}
]);

AZ.add('b44',[
{q:'Which feature lets you require MFA only when users sign in from outside the corporate network?',
 ch:['Microsoft Entra Conditional Access','Azure Policy','Resource locks','Azure Advisor'],a:0,
 x:'Conditional Access uses signals such as location to decide whether to allow, require MFA, or block.'},
{q:'Which TWO are signals that Conditional Access can evaluate?',
 ch:['The user’s location (IP address)','The device being used','The storage account access tier','The VM size'],a:[0,1],
 x:'Signals include user or group, location, device state, application and sign-in risk.'},
{q:'Match each Conditional Access element to its role.',
 i:['User signs in from an unfamiliar country','Require multifactor authentication','Access is granted after MFA succeeds'],
 cat:['Signal','Decision','Enforcement'],a:[0,1,2],
 x:'Conditional Access follows signal → decision → enforcement.'},
{q:'For each statement, select Yes if it is true.',
 s:['Conditional Access can block access from certain locations.','Conditional Access can require a compliant device before granting access.','Conditional Access is used to set storage redundancy.'],
 a:[true,true,false],
 x:'Conditional Access is an identity policy engine. It has nothing to do with storage.'}
]);

AZ.add('b45',[
{q:'A user must be able to manage all resources in a resource group but must NOT be able to grant access to others. Which built-in role should you assign?',
 ch:['Contributor','Owner','Reader','User Access Administrator'],a:0,
 x:'Contributor can create and manage resources but can’t assign roles. Owner can do both.'},
{q:'At which TWO scopes can you assign an Azure RBAC role?',
 ch:['Subscription','Resource group','Availability zone','Region pair'],a:[0,1],
 x:'RBAC scopes are management group, subscription, resource group and resource.'},
{q:'Match each built-in role to its permissions.',
 i:['Full access, including assigning roles to others','Create and manage resources but not grant access','View resources only'],
 cat:['Owner','Contributor','Reader'],a:[0,1,2],
 x:'These three built-in roles are fundamental to AZ-900.'},
{q:'For each statement, select Yes if it is true.',
 s:['A role assigned at a subscription is inherited by its resource groups.','RBAC follows the principle of least privilege.','RBAC is used to enforce that all resources are created in a specific region.'],
 a:[true,true,false],
 x:'Enforcing allowed regions is Azure Policy. RBAC controls who can do what.'},
{q:'What does Azure RBAC control?',
 ch:['Who can perform which actions on which resources','Which regions resources can be deployed to','How much resources cost','How data is replicated'],a:0,
 x:'RBAC is about permissions: users, groups or apps, roles, and scopes.'}
]);

AZ.add('b46',[
{q:'Which is a core principle of the Zero Trust model?',
 ch:['Verify explicitly','Trust everything inside the corporate network','Use shared admin accounts','Disable MFA for internal users'],a:0,
 x:'Zero Trust’s principles are verify explicitly, use least-privilege access and assume breach.'},
{q:'Which TWO statements reflect Zero Trust?',
 ch:['Assume breach','Use least-privilege access','Users on the internal network are automatically trusted','Firewalls alone are enough security'],a:[0,1],
 x:'Zero Trust assumes the network is already compromised, so every request is verified and access is minimised.'},
{q:'For each statement, select Yes if it is true.',
 s:['Zero Trust means “never trust, always verify”.','In Zero Trust, a device inside the office network is automatically trusted.','Granting just-in-time, just-enough access supports Zero Trust.'],
 a:[true,false,true],
 x:'Network location alone never establishes trust in Zero Trust.'}
]);

AZ.add('b47',[
{q:'What is the purpose of the defense-in-depth model?',
 ch:['To use multiple layers of security so that if one layer is breached, others still protect the data','To rely on a single strong firewall','To encrypt only the network layer','To replace identity management'],a:0,
 x:'Defense-in-depth slows an attack with successive layers, each one protecting the next.'},
{q:'In the defense-in-depth model, which layer is at the centre and protected by all the others?',
 ch:['Data','Physical security','Perimeter','Network'],a:0,
 x:'The layers go physical → identity &amp; access → perimeter → network → compute → application → data, with data at the centre.'},
{q:'Match each control to its defense-in-depth layer.',
 i:['Datacenter access restricted to authorised staff','DDoS protection on the network edge','Multifactor authentication for administrators','Network security group rules between subnets'],
 cat:['Physical security','Perimeter','Identity and access','Network'],a:[0,1,2,3],
 x:'Each control lives at a specific layer of the model.'},
{q:'For each statement, select Yes if it is true.',
 s:['Keeping VMs patched is part of the compute layer.','Defense-in-depth relies on a single control.','Encrypting data at rest is part of the data layer.'],
 a:[true,false,true],
 x:'Defense-in-depth is about many controls in layers, never just one.'}
]);

AZ.add('b48',[
{q:'Which service provides a secure score and security recommendations for resources in Azure, on-premises and other clouds?',
 ch:['Microsoft Defender for Cloud','Azure Advisor cost blade','Azure DNS','Microsoft Purview'],a:0,
 x:'Defender for Cloud does security posture management (secure score, recommendations) and threat protection across hybrid and multi-cloud environments.'},
{q:'Which TWO environments can Microsoft Defender for Cloud protect?',
 ch:['Azure resources','Amazon Web Services (AWS) resources','Only on-premises printers','Only Microsoft 365 email'],a:[0,1],
 x:'Defender for Cloud covers Azure, on-premises (through Azure Arc) and other clouds such as AWS and GCP.'},
{q:'For each statement, select Yes if it is true.',
 s:['Defender for Cloud can alert you to detected threats.','Defender for Cloud provides a secure score to measure your security posture.','Defender for Cloud is used to estimate monthly costs.'],
 a:[true,true,false],
 x:'Cost estimation is the pricing calculator. Defender is security.'},
{q:'A security team wants a single dashboard showing how well Azure resources follow security best practices, with prioritised hardening steps. What should they use?',
 ch:['Microsoft Defender for Cloud','Azure Service Health','Azure Resource Manager','Azure Data Box'],a:0,
 x:'Defender for Cloud’s recommendations and secure score show posture and how to improve it.'}
]);
