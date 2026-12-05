---
title: "CST8912 Lab 8: Tags, Azure Policy and Resource Locks"
description: "CST8912 Graded Lab Activity #8 as one tree: the handout's five tasks in its order, compressed to keywords, with term tables. Local review page, not for publishing."
ms.date: 2026-12-04
---

# CST8912 Lab 8: Tags, Azure Policy and Resource Locks

## Lab Tree

<div class="kb-numbered">

### 1 Assign tags via the Azure portal

#### 1.1 Resource group

**Question:** Which **resource group** does the lab start with?

- CST8912
  - Location Canada Central
  - Created from Resource groups → + Create

| Term | Meaning | 中文 |
|---|---|---|
| **resource group** | a container that holds related Azure resources | 资源组：装相关 Azure 资源的容器 |

#### 1.2 Tag

**Question:** Which **tag** goes on the resource group?

- Cost Center
  - Value 000
  - Added on the Tags tab before Review + Create

| Term | Meaning | 中文 |
|---|---|---|
| **tag** | a name and value pair put on a resource | 标签：贴在资源上的名称和值 |
| **governance** | rules that keep cloud resources organized and compliant | 治理：让云资源保持有序、合规的规则 |

### 2 Enforce tagging via an Azure policy

#### 2.1 Policy definition

**Question:** Which **built-in policy** enforces the tag?

![Require a tag and its value on resources: the policy definition, effect Deny, parameters tagName and tagValue (Lab 8, Task 2)](media/cst8912/lab8-policy-definition.png)

- Require a tag and its value on resources
  - Policy → Authoring → Definitions
  - Search "require a tag"
  - Screenshot of the policy definition

| Term | Meaning | 中文 |
|---|---|---|
| **policy definition** | the rule a policy checks | 策略定义：策略要检查的规则 |
| **built-in** | provided by Azure, not written by you | 内置：Azure 自带，不用自己写 |

#### 2.2 Assignment

**Question:** How is the policy **assigned**?

- Scope
  - Resource group CST8912
- Assignment name
  - Require Cost Center tag with Default value
- Policy enforcement
  - Enabled
- Parameters
  - Tag Name Cost Center
  - Tag Value 000
- Remediation tab
  - Create a Managed Identity left unchecked

| Term | Meaning | 中文 |
|---|---|---|
| **assignment** | a policy applied to a scope | 分配：把策略应用到某个范围 |
| **scope** | where the policy applies | 范围：策略生效的地方 |
| **parameter** | a value you fill in when assigning | 参数：分配时填的值 |
| **policy enforcement** | whether the policy is actually applied | 策略强制：策略是否真正执行 |

#### 2.3 Test

**Question:** How do you show the policy **works**?

![Create a storage account, Review + create: Validation failed on the Tags step (Lab 8, Task 2)](media/cst8912/lab8-validation-failed.png)

- Wait 5 to 10 minutes
- Create a storage account without the tag
- Validation failed
  - Resource deployment disallowed by the policy

| Term | Meaning | 中文 |
|---|---|---|
| **storage account** | the Azure resource that holds storage data | 存储账户 |
| **validation** | the check before Create | 验证：创建前的检查 |
| **disallowed** | not permitted | 不允许 |

### 3 Apply tagging via an Azure policy

#### 3.1 New assignment

**Question:** Which policy **replaces** the Task 2 assignment?

- Delete the Require Cost Center tag with Default value assignment
- Assign Inherit a tag from the resource group if missing
  - Scope CST8912
  - Assignment name Inherit the Cost Center tag and its value 000 from the resource group if missing
  - Tag Name Cost Center

| Term | Meaning | 中文 |
|---|---|---|
| **inherit** | take the value from the parent | 继承：从上一级拿值 |
| **child resource** | a resource inside the resource group | 子资源：资源组里的资源 |

#### 3.2 Remediation

**Question:** What does the **Remediation** tab set?

![Assign policy, Remediation tab: Create a remediation task checked, policy to remediate Inherit a tag from the resource group if missing (Lab 8, Task 3)](media/cst8912/lab8-remediation.png)

- Create a remediation task
  - Enabled
- Policy to remediate
  - Inherit a tag from the resource group if missing
- Screenshot of the policy remediation page

| Term | Meaning | 中文 |
|---|---|---|
| **remediate** | fix resources that break the policy | 修复：改正不合规的资源 |
| **remediation task** | the job that fixes existing resources | 修复任务：修正已有资源的作业 |
| **non-compliant** | not meeting the policy | 不合规 |

#### 3.3 Test

**Question:** How do you show the tag is **applied**?

- Create another storage account without the tag
- Validation passed
- Tags blade
  - Cost Center : 000 assigned automatically

| Term | Meaning | 中文 |
|---|---|---|
| **blade** | a page of the Azure portal | 边栏页：Azure 门户里的一页 |

### 4 Configure and test resource locks

#### 4.1 Lock

**Question:** Which **lock** goes on the resource group?

- rg-lock
  - Lock type Delete
  - Read-only also offered
- Resource group → Settings → Locks → Add

| Term | Meaning | 中文 |
|---|---|---|
| **resource lock** | stops a resource from being deleted or changed | 资源锁：防止资源被删除或更改 |
| **delete lock** | can change, cannot delete | 删除锁：能改，不能删 |
| **read-only lock** | cannot change, cannot delete | 只读锁：不能改，也不能删 |

#### 4.2 Test

**Question:** How do you show the lock **works**?

![Failed to delete resource group CST8912: it has locks applied (Lab 8, Task 4)](media/cst8912/lab8-delete-denied.png)

- Delete resource group
  - Type cst8912 to confirm
  - Warning: permanent, cannot be undone
- Notification denying the deletion

| Term | Meaning | 中文 |
|---|---|---|
| **permanent** | cannot be undone | 永久的：不能撤销 |
| **deny** | refuse | 拒绝 |

### 5 Clean up the resources

#### 5.1 Steps

**Question:** What does **clean up** remove?

- Policy assignment
  - Policy → Authoring → Assignments → Delete assignment
- Role:Infra tag
  - Storage account → Tags → Delete → Apply
- Storage account
  - Overview → Delete, type the name to confirm

| Term | Meaning | 中文 |
|---|---|---|
| **clean up** | delete what the lab created | 清理：删除实验创建的资源 |

#### 5.2 Where Role:Infra comes from

**Question:** Why does clean up delete a **Role:Infra** tag that no task creates?

- Older AZ-104 lab (2023)
  - Task 1 tags the resource group Role : Infra
  - Clean up deletes the Role:Infra tag
- Newer AZ-104 lab (2024 on)
  - Every task uses Cost Center : 000
  - Clean up deletes the resource group
- The handout
  - Tasks 1 to 4 from the newer lab
  - Clean up step 4 from the older lab, word for word

![Older AZ-104 Lab 02b, Task 1: the tag Role with value Infra (MicrosoftLearning/AZ-104-MicrosoftAzureAdministrator, commit 8cdc660, 2023-12-06)](media/cst8912/az104-task1-old-2023-12.png)

![Older AZ-104 Lab 02b, Task 4 Clean up resources: step 4 deletes the Role:Infra tag, the same words as the handout (commit 8cdc660, 2023-12-06)](media/cst8912/az104-cleanup-old-2023-12.png)

![Newer AZ-104 Lab 02b, Cleanup your resources: delete the resource group, no Role:Infra (commit cec9e1f, 2026-08-02)](media/cst8912/az104-cleanup-new-2026-08.png)

| Term | Meaning | 中文 |
|---|---|---|
| **AZ-104** | Microsoft Azure Administrator, the course whose labs the handout follows | 微软 Azure 管理员课程，handout 改编自它的实验 |

</div>
