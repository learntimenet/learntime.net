import{j as e,t}from"./LoaderHider-2tAVcjwp.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./InterviewTopicPage-CdtyarEy.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{topic:{slug:`terraform`,name:`Terraform`,category:`technology`,accentClassName:`bg-violet-600`,codeLanguage:`terraform`,added:`2026-12-31`,description:`Practice Terraform interview questions for DevOps and cloud engineers: plan and apply, providers, state and locking, drift, count vs for_each, modules, environments, secrets, CI/CD and testing, with clear answers and code.`,keywords:`terraform interview questions, terraform interview questions and answers, devops interview questions, infrastructure as code interview, terraform state, terraform state lock, terraform drift, count vs for_each, terraform modules, terraform workspaces, terraform import, opentofu vs terraform, junior, senior`,questions:[{id:`what-is-terraform`,question:`What is Terraform, and what problem does it solve?`,level:`junior`,section:`Basics`,shortAnswer:`Terraform is an infrastructure as code tool. You describe the servers, networks and databases you want in files, and it creates, changes or deletes real resources to match.`,answer:["Without it, people click in a cloud console. Nobody knows who changed what, and building a second identical environment takes days. With Terraform, the infrastructure is described in `.tf` files, written in a language called HCL. The files live in Git, so a change is reviewed in a pull request like any other code.",`Terraform is declarative: you write the result you want, not the steps to get there. If you ask for three servers and two exist, it creates one. It works with AWS, Azure, Google Cloud, Cloudflare, GitHub and many others through plugins called providers.`,`Don't confuse it with Ansible. Terraform is best at creating infrastructure; Ansible is best at configuring what runs inside a server. Teams often use both. And using Terraform with several clouds doesn't make your code portable: an AWS server and an Azure server are different resources, with different arguments.`],code:`resource "aws_s3_bucket" "reports" {
  bucket = "acme-monthly-reports"

  tags = {
    Team = "finance"
  }
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">resource</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_s3_bucket"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "reports"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  bucket</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "acme-monthly-reports"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  tags</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    Team </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "finance"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`init-plan-apply`,question:"What do `init`, `plan` and `apply` do?",level:`junior`,section:`Basics`,shortAnswer:"`init` prepares the folder: providers, modules and backend. `plan` shows what would change without changing it. `apply` makes the changes and updates the state.",answer:["`terraform init` downloads the providers and modules your code uses and connects to the backend, the place where the state is stored. Run it in a new clone, and again after you add a provider or a module, or change the backend.","`terraform plan` reads the real resources, compares them with your code and the state, and prints the difference: `+` to create, `~` to change in place, `-` to destroy, and `-/+` to replace. Read the last line first. A plan that says `1 to destroy` on a small change deserves a careful look.","`terraform apply` shows a plan, asks for a confirmation, then calls the cloud's API. In a pipeline, save the plan to a file and apply that file, so that what runs is exactly what was reviewed. If the state has changed in between, Terraform refuses the saved plan as stale. Two more commands to mention: `fmt` formats the code, and `validate` checks it without calling the cloud's API."],code:`terraform init
terraform fmt -check
terraform validate
terraform plan -out=tfplan
terraform apply tfplan`,codeLanguage:`shellscript`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> init</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> fmt</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -check</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> validate</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> plan</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -out=tfplan</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> apply</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> tfplan</span></span></code></pre>`},{id:`providers-and-lock-file`,question:"What is a provider, and why commit `.terraform.lock.hcl`?",level:`junior`,section:`Basics`,shortAnswer:`A provider is a plugin that translates Terraform resources into API calls for one platform. The lock file records the exact versions chosen, so everyone runs the same ones.`,answer:["Terraform itself knows nothing about AWS or GitHub. The `aws` provider defines resources such as `aws_instance` and knows which API calls create, read, change and delete them. You list the providers in a `required_providers` block, with a version constraint.","`~> 6.0` accepts any 6.x version, but not 7.0. That is a range, so two people could get different versions. On the first `init`, Terraform writes the version it picked, with checksums, in `.terraform.lock.hcl`. Commit this file. To move to newer versions on purpose, run `terraform init -upgrade` and review the change.","Do not commit the `.terraform/` folder, which holds the downloaded plugins, nor any `*.tfstate` file. A common pitfall: a lock file made on a Mac may miss the checksums for Linux, and `init` then fails in CI. `terraform providers lock -platform=linux_amd64` adds them."],code:`terraform {
  required_version = ">= 1.11"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = "eu-west-3"
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  required_version</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> ">= 1.11"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">  required_providers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    aws</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      source  </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "hashicorp/aws"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      version </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "~> 6.0"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">provider</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  region</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "eu-west-3"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`resource-vs-data-source`,question:`What is the difference between a resource and a data source?`,level:`junior`,section:`Basics`,shortAnswer:"A `resource` block is something Terraform creates and manages. A `data` block only reads something that already exists, so you can use its values.",answer:["Terraform owns its resources: remove a `resource` block from the code, and the next apply destroys the real object. A data source is read-only. Removing it changes nothing in the cloud.",`Use a data source for what another team, another Terraform project or the cloud itself manages: a shared network, a DNS zone, the ID of the latest Ubuntu image. It avoids copying an ID by hand into your code.`,`Be careful with data sources that ask for the latest of something. If the latest image changes, the next plan may want to replace your servers, though nobody touched the code. For production, pin the image ID, and update it in a pull request.`],code:`# Read: this network is managed by another team
data "aws_vpc" "shared" {
  tags = {
    Name = "shared-network"
  }
}

# Managed: Terraform creates, changes and deletes it
resource "aws_security_group" "web" {
  name   = "web"
  vpc_id = data.aws_vpc.shared.id
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Read: this network is managed by another team</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">data</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_vpc"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "shared"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  tags</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    Name </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "shared-network"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Managed: Terraform creates, changes and deletes it</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">resource</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_security_group"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "web"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  name</span><span style="color:#CF222E;--shiki-dark:#FF7B72">   =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "web"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  vpc_id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> data</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">aws_vpc</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">shared</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">id</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`variables-locals-outputs`,question:`When do you use variables, locals and outputs?`,level:`junior`,section:`Basics`,shortAnswer:`Variables are the inputs of a module, outputs are what it gives back, and locals are named values used inside it to avoid repeating an expression.`,answer:["Think of a function: variables are its parameters, locals its local variables, outputs its return values. Give each variable a type and a description, and add a `validation` block when only some values make sense. The error then comes at plan time, with your message, rather than from the cloud's API in the middle of an apply.","Values can come from several places. From the weakest to the strongest: the variable's `default`, `TF_VAR_name` environment variables, `terraform.tfvars`, `*.auto.tfvars` files, then `-var` and `-var-file` on the command line. Knowing this order answers a frequent follow-up question: why is my value ignored?",`Don't turn everything into a variable. If a value is the same everywhere, a local or a plain value is easier to read. Each variable is one more thing the person using your module has to understand.`],code:`variable "environment" {
  type        = string
  description = "Where the app runs"

  validation {
    condition     = contains(["staging", "production"], var.environment)
    error_message = "Use staging or production."
  }
}

locals {
  name = "shop-\${var.environment}"
}

output "app_name" {
  value       = local.name
  description = "Used as a prefix by the other modules"
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">variable</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "environment"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  type</span><span style="color:#CF222E;--shiki-dark:#FF7B72">        =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> string</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  description</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Where the app runs"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">  validation</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    condition</span><span style="color:#CF222E;--shiki-dark:#FF7B72">     =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> contains</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">([</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"staging"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"production"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">], var</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">environment)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    error_message</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Use staging or production."</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">locals</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  name</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "shop-</span><span style="color:#CF222E;--shiki-dark:#FF7B72">\${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">var</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">environment</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">output</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "app_name"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  value</span><span style="color:#CF222E;--shiki-dark:#FF7B72">       =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> local</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">name</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  description</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Used as a prefix by the other modules"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`count-vs-for-each`,question:"What is the difference between `count` and `for_each`?",level:`mid`,section:`Writing the code`,shortAnswer:"`count` identifies copies by position, `for_each` by key. With `count`, removing an item in the middle shifts the others, so Terraform may change or replace them.",answer:['Both create several copies of a resource. With `count`, their addresses are `aws_iam_user.team[0]`, `[1]`, `[2]`. With `for_each`, they are `aws_iam_user.team["ana"]`, `["ben"]`, `["chloe"]`.','Say you have those three users in a list with `count`, and Ana leaves. Ben moves to position 0 and Chloe to position 1. Terraform sees two users to rename and one to delete, when you only wanted to remove Ana. With `for_each`, only `["ana"]` is destroyed.',"So use `for_each` for a set of different things, and keep `count` for identical copies or for an on/off switch: `count = var.enabled ? 1 : 0`. One limit to know: the keys of `for_each` must be known at plan time, so they can't be IDs of resources that don't exist yet. Use names you chose as keys, and put the IDs in the values."],code:`# Fragile: the position is the identity
resource "aws_iam_user" "by_position" {
  count = length(var.names)
  name  = var.names[count.index]
}

# Better: the name is the identity
resource "aws_iam_user" "by_name" {
  for_each = toset(var.names)
  name     = each.key
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Fragile: the position is the identity</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">resource</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_iam_user"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "by_position"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  count</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> length</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(var</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">names)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  name</span><span style="color:#CF222E;--shiki-dark:#FF7B72">  =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> var</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">names[count</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">index]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Better: the name is the identity</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">resource</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_iam_user"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "by_name"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  for_each</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> toset</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(var</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">names)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  name</span><span style="color:#CF222E;--shiki-dark:#FF7B72">     =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> each</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">key</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`dependencies`,question:`How does Terraform know in which order to create resources?`,level:`mid`,section:`Writing the code`,shortAnswer:"It builds a graph from the references between resources. If a server uses a subnet's ID, the subnet comes first. `depends_on` is for links that no reference shows.",answer:["The order of the blocks and files doesn't matter: Terraform reads all the `.tf` files of the folder as one. When one resource uses an attribute of another, it adds an edge to the graph. Resources with no link between them are created in parallel, 10 operations at a time by default. Destruction follows the reverse order.","Sometimes the link is real but invisible in the code. An app on a server needs an IAM policy to start, yet the server's block never mentions that policy. Add `depends_on` in that case, with a comment that says why.","Don't add `depends_on` just to be safe. On a module that contains data sources, it can delay their reading until the apply, so the plan shows many values as `(known after apply)`, and sometimes replacements that won't happen. If you get a `Cycle` error, two resources refer to each other: move one of the links into its own resource, such as a separate security group rule."],code:`resource "aws_instance" "worker" {
  ami                  = var.ami_id
  instance_type        = "t3.small"
  subnet_id            = aws_subnet.private.id # implicit dependency
  iam_instance_profile = aws_iam_instance_profile.worker.name

  # The app reads a bucket when it starts: the policy must exist before.
  depends_on = [aws_iam_role_policy.read_config]
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">resource</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_instance"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "worker"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  ami</span><span style="color:#CF222E;--shiki-dark:#FF7B72">                  =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> var</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">ami_id</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  instance_type</span><span style="color:#CF222E;--shiki-dark:#FF7B72">        =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "t3.small"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  subnet_id</span><span style="color:#CF222E;--shiki-dark:#FF7B72">            =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> aws_subnet</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">private</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">id </span><span style="color:#6E7781;--shiki-dark:#8B949E"># implicit dependency</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  iam_instance_profile</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> aws_iam_instance_profile</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">worker</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">name</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">  # The app reads a bucket when it starts: the policy must exist before.</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  depends_on</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [aws_iam_role_policy</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">read_config]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`lifecycle-block`,question:"What can you do with the `lifecycle` block?",level:`mid`,section:`Writing the code`,shortAnswer:`It changes how Terraform treats a resource: create the new one before destroying the old, refuse to destroy it, or ignore changes made elsewhere to some arguments.`,answer:["By default, a replacement destroys the old object, then creates the new one. `create_before_destroy = true` does the reverse, which avoids an outage. The two exist together for a moment, so a fixed unique name will conflict: use `name_prefix` when the resource offers it.","`prevent_destroy = true` makes any plan that would destroy the resource fail. Put it on databases and on buckets that hold data. It has a hole: if someone deletes the whole block, the setting goes with it. So also turn on the cloud's own protection, such as `deletion_protection` on an RDS database.","`ignore_changes` is for arguments another system manages, like the number of tasks set by an autoscaler. Keep the list short: each entry is a difference Terraform will no longer report. `replace_triggered_by` replaces the resource when another one changes, and `precondition` and `postcondition` check your assumptions."],code:`resource "aws_ecs_service" "api" {
  name            = "api"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.api.arn
  desired_count   = 2

  lifecycle {
    # The autoscaler changes this number all day long.
    ignore_changes = [desired_count]
  }
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">resource</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_ecs_service"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  name</span><span style="color:#CF222E;--shiki-dark:#FF7B72">            =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "api"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  cluster</span><span style="color:#CF222E;--shiki-dark:#FF7B72">         =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> aws_ecs_cluster</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">main</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">id</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  task_definition</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> aws_ecs_task_definition</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">api</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">arn</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  desired_count</span><span style="color:#CF222E;--shiki-dark:#FF7B72">   =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">  lifecycle</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">    # The autoscaler changes this number all day long.</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    ignore_changes</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [desired_count]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`dynamic-blocks`,question:"What are `for` expressions and `dynamic` blocks for?",level:`mid`,section:`Writing the code`,shortAnswer:"A `for` expression turns one list or map into another. A `dynamic` block repeats a nested block, like one `ingress` rule per port, from a collection.",answer:["`for_each` repeats a whole resource. Inside a resource, some settings are nested blocks, which you can't build with a plain list. A `dynamic` block generates them: its label is the name of the block to repeat, and `content` holds what goes inside.","`for` expressions work on values. `[for user in var.users : user.email]` gives a list, `{ for user in var.users : user.name => user.email }` gives a map, and an `if` at the end filters. They are often used to give `for_each` the map with stable keys that it needs.","Don't overuse `dynamic`. Two blocks written by hand are easier to read than a loop over a variable. It's worth it when the list really changes from one use of a module to another."],code:`variable "ports" {
  type    = set(number)
  default = [80, 443]
}

resource "aws_security_group" "web" {
  name = "web"

  dynamic "ingress" {
    for_each = var.ports

    content {
      from_port   = ingress.value
      to_port     = ingress.value
      protocol    = "tcp"
      cidr_blocks = ["0.0.0.0/0"]
    }
  }
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">variable</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "ports"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  type</span><span style="color:#CF222E;--shiki-dark:#FF7B72">    =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">number</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  default</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0550AE;--shiki-dark:#79C0FF">80</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">443</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">resource</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_security_group"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "web"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  name</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "web"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">  dynamic</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "ingress"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    for_each</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> var</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">ports</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">    content</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      from_port</span><span style="color:#CF222E;--shiki-dark:#FF7B72">   =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ingress</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">value</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      to_port</span><span style="color:#CF222E;--shiki-dark:#FF7B72">     =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ingress</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">value</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      protocol</span><span style="color:#CF222E;--shiki-dark:#FF7B72">    =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "tcp"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      cidr_blocks</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"0.0.0.0/0"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`provisioners`,question:`Why are provisioners a last resort?`,level:`mid`,section:`Writing the code`,shortAnswer:`Provisioners run scripts that Terraform can't plan, track or undo. A script passed to the server at startup, or an image built in advance, is more reliable.`,answer:["`local-exec` runs a command on the machine that runs Terraform, and `remote-exec` runs one on the new server over SSH or WinRM. The plan can't show what the script will do. By default it runs only when the resource is created, so editing the script later changes nothing on existing servers.","They also fail in awkward ways. If the script fails, the resource exists but is marked as tainted, and the next apply replaces it. `remote-exec` needs network access and a key from your pipeline to each server, which you would rather not open.","Prefer `user_data` with cloud-init, or an image built with Packer that already contains the app. For configuration that changes often, run Ansible as a separate step. If you really need a command inside Terraform, attach the provisioner to a `terraform_data` resource, whose `triggers_replace` says when to run it again."]},{id:`what-is-state`,question:`What is the Terraform state, and why is it needed?`,level:`junior`,section:`State`,shortAnswer:`The state is a JSON file that links each resource in your code to the real object in the cloud. Without it, Terraform wouldn't know what it already created.`,answer:["Your code says `aws_instance.web`; AWS knows `i-0abc123`. The state stores that link, along with the attributes of each resource and the dependencies between them. This is how Terraform knows what to delete when a block disappears from the code.","By default, it's a local file named `terraform.tfstate`. That is fine for learning alone, but not for a team: two people would have two different versions of the truth. A team stores it in a remote backend.","Two rules matter. Never edit the file by hand: use `terraform state` commands, or `moved`, `removed` and `import` blocks. And treat it as a secret: it can hold passwords and keys in plain text, even when the output on screen says `(sensitive value)`. So it doesn't belong in Git."],code:`terraform state list                    # every resource in the state
terraform state show aws_instance.web   # the details of one of them
terraform state pull > backup.tfstate   # a copy, before a risky operation`,codeLanguage:`shellscript`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> state</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> list</span><span style="color:#6E7781;--shiki-dark:#8B949E">                    # every resource in the state</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> state</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> show</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aws_instance.web</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # the details of one of them</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> state</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> pull</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ></span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> backup.tfstate</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # a copy, before a risky operation</span></span></code></pre>`},{id:`remote-state-and-locking`,question:`How do you share the state safely in a team?`,level:`mid`,section:`State`,shortAnswer:`Store it in a remote backend that supports locking, such as S3, Azure Blob Storage, Google Cloud Storage or HCP Terraform, with encryption, versioning and limited access.`,answer:["With a remote backend, everyone reads and writes the same state. Locking stops two applies from running at the same time: the second one fails with `Error acquiring the state lock` instead of overwriting the work of the first.","On AWS, many tutorials still add a DynamoDB table for the lock. Since Terraform 1.11, that way is deprecated: `use_lockfile = true` puts a small lock file next to the state in the S3 bucket. It's off by default, so an S3 backend with neither option has no locking at all.","Turn on versioning on the bucket, so you can go back to an earlier state after a mistake. Encrypt it, and give write access to the pipeline rather than to every developer. The bucket itself must exist before the first `init`: create it in a small separate project."],code:`terraform {
  backend "s3" {
    bucket       = "acme-terraform-state"
    key          = "shop/production/terraform.tfstate"
    region       = "eu-west-3"
    encrypt      = true
    use_lockfile = true
  }
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">  backend</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "s3"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    bucket</span><span style="color:#CF222E;--shiki-dark:#FF7B72">       =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "acme-terraform-state"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    key</span><span style="color:#CF222E;--shiki-dark:#FF7B72">          =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "shop/production/terraform.tfstate"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    region</span><span style="color:#CF222E;--shiki-dark:#FF7B72">       =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "eu-west-3"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    encrypt</span><span style="color:#CF222E;--shiki-dark:#FF7B72">      =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> true</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    use_lockfile</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> true</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`drift`,question:`What is drift, and how do you handle it?`,level:`mid`,section:`State`,shortAnswer:`Drift is when the real infrastructure no longer matches the code, often after a manual change. A plan shows it; then you either apply the code again or update the code.`,answer:["Someone opens a port in the console during an incident and forgets it. The next `terraform plan` reads the real resources, sees the extra rule and proposes to remove it. If you apply without reading, you may undo a fix that production needs.","So first find out why the change was made. If it was a mistake, apply: the code wins. If it was right, write it in the code until the plan says `No changes`. `terraform plan -refresh-only` shows only what changed outside Terraform, and applying it updates the state without touching the resources.","Plans only see the resources Terraform manages: a server created by hand is invisible to them. To limit drift, give people read-only access to the console in production, and run a scheduled plan. With `-detailed-exitcode`, the command returns 0 when nothing changes, 1 on an error and 2 when there are changes, which makes an alert easy to write."],code:`terraform plan -detailed-exitcode -input=false > plan.txt
case $? in
  0) echo "No drift" ;;
  2) echo "Drift found"; cat plan.txt ;;
  *) echo "The plan failed"; exit 1 ;;
esac`,codeLanguage:`shellscript`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> plan</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -detailed-exitcode</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -input=false</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ></span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> plan.txt</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">case</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> $?</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> in</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  0</span><span style="color:#CF222E;--shiki-dark:#FF7B72">)</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> echo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "No drift"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ;;</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  2</span><span style="color:#CF222E;--shiki-dark:#FF7B72">)</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> echo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Drift found"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; </span><span style="color:#953800;--shiki-dark:#FFA657">cat</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> plan.txt</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ;;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  *)</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> echo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "The plan failed"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; </span><span style="color:#0550AE;--shiki-dark:#79C0FF">exit</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ;;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">esac</span></span></code></pre>`},{id:`import-existing-resources`,question:`How do you bring an existing resource under Terraform?`,level:`mid`,section:`State`,shortAnswer:"Write an `import` block with the resource's address and its real ID, run a plan to check that nothing would be destroyed, then apply to add it to the state.",answer:["Importing only links an existing object to your code; it doesn't recreate it. Since Terraform 1.5, you can do it with an `import` block, which shows up in the plan and can be reviewed in a pull request. The older `terraform import` command changes the state right away, with no preview.","You also need the matching `resource` block. Terraform can write a first version: `terraform plan -generate-config-out=generated.tf`. The result is long and full of default values, so clean it up before you merge it.","The goal is a plan that says `1 to import, 0 to add, 0 to change, 0 to destroy`. If the plan wants to change or replace the resource, your code doesn't describe it correctly yet: fix the code, not the resource. Go one small group at a time, and remove the `import` blocks once they are applied."],code:`import {
  to = aws_s3_bucket.invoices
  id = "acme-invoices-2019"
}

resource "aws_s3_bucket" "invoices" {
  bucket = "acme-invoices-2019"
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  to</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> aws_s3_bucket</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">invoices</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "acme-invoices-2019"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">resource</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_s3_bucket"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "invoices"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  bucket</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "acme-invoices-2019"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`refactoring-with-moved`,question:`How do you rename a resource without destroying it?`,level:`senior`,section:`State`,shortAnswer:"Add a `moved` block with the old and the new address. Terraform updates the state instead of destroying the old resource and creating a new one.",answer:["For Terraform, the address is the identity. Rename `aws_db_instance.db` to `aws_db_instance.orders`, or move it into a module, and the plan shows one database to destroy and one to create. On a stateful resource, that means losing data.","A `moved` block says it's the same object. It works for a rename, for a move into a module, and for the change from `count` to `for_each`. Unlike `terraform state mv`, it's in the code: it's reviewed, and it applies in every environment. Keep the blocks in a module that others use, since they may upgrade much later.","To stop managing a resource without deleting it, use a `removed` block with `destroy = false`. A `moved` block can't cross two states. For that, use a `removed` block in the old project and an `import` block in the new one, with a backup of both states first. In every case, the plan must show zero destroy before you apply."],code:`moved {
  from = aws_db_instance.db
  to   = module.database.aws_db_instance.orders
}

removed {
  from = aws_s3_bucket.legacy_logs

  lifecycle {
    destroy = false
  }
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">moved</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  from</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> aws_db_instance</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">db</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  to</span><span style="color:#CF222E;--shiki-dark:#FF7B72">   =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> module</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">database</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">aws_db_instance</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">orders</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">removed</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  from</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> aws_s3_bucket</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">legacy_logs</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">  lifecycle</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    destroy</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> false</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`failed-apply`,question:`An apply failed halfway and the state is locked. What do you do?`,level:`senior`,section:`State`,shortAnswer:"Check that no other run is active, release the lock with `force-unlock`, then run a new plan. There is no rollback: you fix the cause and apply again.",answer:[`Terraform doesn't undo a partial apply. What was created before the error is saved in the state, and the rest is not done. So a normal error, like a missing permission, is simple: fix it, plan again, and Terraform continues with what's missing.`,"A lock stays behind when the process was killed, for example when a CI job reached its time limit. The error message gives the lock's ID, who took it and when. Ask that person, or look at the pipeline, before you run `terraform force-unlock`. If the other run is still going, two writers can damage the state.","The bad case is a crash before the state was saved: a resource exists, but Terraform doesn't know it. If the upload failed, look for a local `errored.tfstate` file and send it with `terraform state push`. Otherwise, import the orphan or delete it. If the state itself is broken, restore the previous version from the bucket, then compare it with reality using a plan."],code:`terraform force-unlock 6d1f3c1e-5a0b-4c39-9a43-0f3c1f9b7a11
terraform plan -out=tfplan   # what is left to do?
terraform apply tfplan`,codeLanguage:`shellscript`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> force-unlock</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> 6d1f3c1e-5a0b-4c39-9a43-0f3c1f9b7a11</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> plan</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -out=tfplan</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # what is left to do?</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">terraform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> apply</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> tfplan</span></span></code></pre>`},{id:`good-modules`,question:`What is a module, and what makes a good one?`,level:`mid`,section:`Modules & environments`,shortAnswer:"A module is a folder of `.tf` files you call with inputs. A good one hides a real decision behind a few variables, has a version, and doesn't configure providers itself.",answer:[`Every Terraform folder is a module: the one where you run the commands is the root module, and it can call others. A module lets ten teams create a database with the same encryption, backups and tags, without copying 200 lines.`,`A good module has a clear purpose, few required variables, safe defaults, and outputs for what callers need. A module that wraps a single resource and exposes all of its arguments adds a layer and no value. Nesting modules several levels deep makes plans hard to follow.`,"Pin the version of each module, with `version` for a registry or `?ref=v1.4.0` for Git. Otherwise, a change in the module reaches everyone at their next `init`. Let the root module configure the providers and pass them down: a module with its own `provider` block can't be used with `count` or `for_each`, and is hard to remove later."],code:`module "orders_db" {
  source = "git::https://github.com/acme/terraform-postgres.git?ref=v1.4.0"

  name        = "orders"
  size        = "small"
  environment = var.environment
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">module</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "orders_db"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  source</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "git::https://github.com/acme/terraform-postgres.git?ref=v1.4.0"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  name</span><span style="color:#CF222E;--shiki-dark:#FF7B72">        =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "orders"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  size</span><span style="color:#CF222E;--shiki-dark:#FF7B72">        =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "small"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  environment</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> var</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">environment</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`workspaces-vs-folders`,question:`How do you manage staging and production?`,level:`mid`,section:`Modules & environments`,shortAnswer:`Most teams use one folder per environment, each with its own state, all calling the same modules. CLI workspaces suit short-lived copies better than production.`,answer:["With folders, `environments/staging` and `environments/production` each have a backend, a state and values of their own. You always know where you are, each can use its own cloud account, and a mistake in staging can't touch production. The price is a little repeated code, which stays small when the logic is in modules.","CLI workspaces keep several states for the same folder and the same backend. The current workspace isn't visible in the code, so it's easy to run `apply` in the wrong one. Everyone who can write to one state usually can write to all of them. They are handy for a temporary copy, like one per pull request.","A third option is one folder with a backend configuration and a `.tfvars` file per environment, chosen by the pipeline. Whatever you pick, promote the same module version from staging to production. Note that workspaces in HCP Terraform are another thing: each has its own variables and permissions, so they do fit environments."],code:`infrastructure/
├── modules/
│   ├── network/
│   └── web-app/
└── environments/
    ├── staging/
    │   ├── backend.tf
    │   └── main.tf      # web-app v1.5.0, 1 server
    └── production/
        ├── backend.tf
        └── main.tf      # web-app v1.4.0, 6 servers`,codeLanguage:`markdown`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">infrastructure/</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">├── modules/</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">│   ├── network/</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">│   └── web-app/</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">└── environments/</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    ├── staging/</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    │   ├── backend.tf</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    │   └── main.tf      # web-app v1.5.0, 1 server</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    └── production/</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        ├── backend.tf</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        └── main.tf      # web-app v1.4.0, 6 servers</span></span></code></pre>`},{id:`splitting-state`,question:`When and how would you split a large Terraform project?`,level:`senior`,section:`Modules & environments`,shortAnswer:`Split when plans are slow, teams block each other, or a small change puts everything at risk. Cut by rate of change and by owner, and share values through a narrow contract.`,answer:["With one state for everything, each plan reads hundreds of resources, a single lock blocks all the teams, and a bad apply on a DNS record can reach the database. People then start to use `-target` every day, which is a sign that the project is too big.",`Cut along lifetimes and owners: the network, which rarely changes, then the databases, then the apps, which change every day. Dependencies must go one way, from apps to network. Too many small states is a problem too: one change then needs five applies in the right order.`,"To pass values, `terraform_remote_state` is easy, but the reader needs access to the whole state of the other project, secrets included. It's safer to publish a few values, for example in SSM Parameter Store, or to look them up with a data source. Move resources with `removed` and `import` blocks, a group at a time, and check that both plans are empty at the end."],code:`# In the network project: publish only what others need
resource "aws_ssm_parameter" "private_subnets" {
  name  = "/network/production/private-subnet-ids"
  type  = "StringList"
  value = join(",", [for subnet in aws_subnet.private : subnet.id])
}

# In the app project: read it, without access to the network's state
data "aws_ssm_parameter" "private_subnets" {
  name = "/network/production/private-subnet-ids"
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># In the network project: publish only what others need</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">resource</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_ssm_parameter"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "private_subnets"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  name</span><span style="color:#CF222E;--shiki-dark:#FF7B72">  =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "/network/production/private-subnet-ids"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  type</span><span style="color:#CF222E;--shiki-dark:#FF7B72">  =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "StringList"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  value</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> join</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">","</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, [</span><span style="color:#CF222E;--shiki-dark:#FF7B72">for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> subnet </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> aws_subnet</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">private </span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> subnet</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">id])</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># In the app project: read it, without access to the network's state</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">data</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_ssm_parameter"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "private_subnets"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  name</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "/network/production/private-subnet-ids"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`secrets`,question:`How do you keep secrets out of Terraform code and state?`,level:`senior`,section:`Terraform in production`,shortAnswer:"Keep them in a secret manager and let the app read them. `sensitive = true` only hides a value on screen; ephemeral values and write-only arguments keep it out of the state.",answer:["A frequent wrong answer is `sensitive = true`. It masks the value in the output of plan and apply, but the state still holds it in plain text. The same goes for a password read with an ordinary data source: it ends up in the state.","The best option is that Terraform never sees the secret. For RDS, `manage_master_user_password = true` makes AWS create the password, store it in Secrets Manager and rotate it. Your app gets permission to read it, and Terraform only knows its address.","When Terraform must handle the value, use an `ephemeral` block (Terraform 1.10) with a write-only argument (1.11): neither is saved in the state or in the plan file. Since Terraform can't compare a value it doesn't store, you raise a version number to send a new one. For the cloud access itself, use short-lived credentials through OIDC in CI rather than permanent keys. And protect the state anyway."],code:`ephemeral "aws_secretsmanager_secret_version" "db" {
  secret_id = "orders/db-password"
}

resource "aws_db_instance" "orders" {
  identifier        = "orders"
  engine            = "postgres"
  instance_class    = "db.t4g.micro"
  allocated_storage = 20
  username          = "orders"

  # Sent to AWS, never written to the state
  password_wo         = ephemeral.aws_secretsmanager_secret_version.db.secret_string
  password_wo_version = 2
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ephemeral</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_secretsmanager_secret_version"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "db"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  secret_id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "orders/db-password"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">resource</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws_db_instance"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "orders"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  identifier</span><span style="color:#CF222E;--shiki-dark:#FF7B72">        =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "orders"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  engine</span><span style="color:#CF222E;--shiki-dark:#FF7B72">            =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "postgres"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  instance_class</span><span style="color:#CF222E;--shiki-dark:#FF7B72">    =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "db.t4g.micro"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  allocated_storage</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 20</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  username</span><span style="color:#CF222E;--shiki-dark:#FF7B72">          =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "orders"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">  # Sent to AWS, never written to the state</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  password_wo</span><span style="color:#CF222E;--shiki-dark:#FF7B72">         =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ephemeral</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">aws_secretsmanager_secret_version</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">db</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">secret_string</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  password_wo_version</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`ci-cd-pipeline`,question:`What does a good Terraform pipeline look like?`,level:`senior`,section:`Terraform in production`,shortAnswer:`On a pull request, it checks the code and shows the plan. After the merge, it plans again, waits for an approval in production, and applies exactly that saved plan.`,answer:["On the pull request, run `fmt -check`, `validate`, a security scanner such as Trivy or Checkov, and `plan`, with the result posted as a comment. Reviewers read the plan as well as the code: a one-line change can replace a database.","After the merge, make a new plan, because the state may have changed since the review. Save it with `-out`, ask for an approval for production, then apply that file. Allow only one run at a time per state. Keep the plan file private: it can contain secrets in plain text.","The pipeline has powerful rights, so protect it. Use OIDC instead of stored keys, and a read-only role for plans on pull requests. Even a plan can run code, through a malicious provider or the `external` data source, so don't run it on pull requests from strangers with real credentials. Policy checks with OPA or Sentinel can block a plan automatically, for example when it destroys a database."],code:`name: Terraform
on:
  push:
    branches: [main]

permissions:
  id-token: write # OIDC: no stored cloud keys
  contents: read

concurrency: terraform-production # one run at a time

jobs:
  apply:
    runs-on: ubuntu-latest
    environment: production # waits for an approval, if you set one up
    steps:
      - uses: actions/checkout@v6
      - uses: hashicorp/setup-terraform@v3
      - uses: aws-actions/configure-aws-credentials@v5
        with:
          role-to-assume: arn:aws:iam::123456789012:role/terraform
          aws-region: eu-west-3
      - run: terraform init -input=false
      - run: terraform plan -input=false -out=tfplan
      - run: terraform apply -input=false tfplan`,codeLanguage:`yaml`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">Terraform</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  push</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    branches</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">main</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">permissions</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  id-token</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">write</span><span style="color:#6E7781;--shiki-dark:#8B949E"> # OIDC: no stored cloud keys</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  contents</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">read</span></span>
<span class="line"></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">concurrency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">terraform-production</span><span style="color:#6E7781;--shiki-dark:#8B949E"> # one run at a time</span></span>
<span class="line"></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">jobs</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  apply</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    runs-on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">ubuntu-latest</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    environment</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">production</span><span style="color:#6E7781;--shiki-dark:#8B949E"> # waits for an approval, if you set one up</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    steps</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">uses</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">actions/checkout@v6</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">uses</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">hashicorp/setup-terraform@v3</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">uses</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">aws-actions/configure-aws-credentials@v5</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        with</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          role-to-assume</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">arn:aws:iam::123456789012:role/terraform</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          aws-region</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">eu-west-3</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">run</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">terraform init -input=false</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">run</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">terraform plan -input=false -out=tfplan</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">run</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">terraform apply -input=false tfplan</span></span></code></pre>`},{id:`testing`,question:`How do you test Terraform code?`,level:`senior`,section:`Terraform in production`,shortAnswer:"In layers: `validate` and a linter on every commit, `terraform test` with plans or mocks for the logic of modules, and a few real deployments for what only the cloud can confirm.",answer:["`validate` finds syntax and type errors in seconds. TFLint adds rules for each provider, such as an instance type that doesn't exist. Neither proves that the infrastructure works.","Since Terraform 1.6, `terraform test` runs `.tftest.hcl` files. Each `run` block makes a plan or an apply, then checks some conditions. With `command = plan`, the test is fast and creates nothing. With `command = apply`, Terraform creates real resources and destroys them at the end, so use a test account. Since 1.7, `mock_provider` replaces the cloud with made-up values.","Test the decisions, not Terraform itself. Checking that a bucket has the name you just gave it is useless. Checking that production always gets backups, or that a wrong input is refused, is useful. Spend the most effort on modules many teams share. For the running system, `check` blocks and your usual monitoring do the rest."],code:`# tests/backups.tftest.hcl
mock_provider "aws" {}

run "production_keeps_backups" {
  command = plan

  variables {
    environment = "production"
  }

  assert {
    condition     = aws_db_instance.main.backup_retention_period >= 7
    error_message = "Production needs at least 7 days of backups."
  }
}

run "refuses_an_unknown_environment" {
  command = plan

  variables {
    environment = "prod"
  }

  expect_failures = [var.environment]
}`,codeHtml:`<pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># tests/backups.tftest.hcl</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">mock_provider</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "aws"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">run</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "production_keeps_backups"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  command</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> plan</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">  variables</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    environment</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "production"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">  assert</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    condition</span><span style="color:#CF222E;--shiki-dark:#FF7B72">     =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> aws_db_instance</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">main</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">backup_retention_period </span><span style="color:#CF222E;--shiki-dark:#FF7B72">>=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 7</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    error_message</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Production needs at least 7 days of backups."</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">run</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> "refuses_an_unknown_environment"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  command</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> plan</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">  variables</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    environment</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "prod"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  expect_failures</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [var</span><span style="color:#CF222E;--shiki-dark:#FF7B72">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">environment]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre>`},{id:`terraform-vs-opentofu`,question:`What is OpenTofu, and how do you choose between it and Terraform?`,level:`mid`,section:`Terraform in production`,shortAnswer:`OpenTofu is an open source fork of Terraform, made after its license changed in 2023. The language is nearly the same; the license, some features and the support differ.`,answer:[`In August 2023, HashiCorp moved Terraform from an open source license (MPL 2.0) to the Business Source License. You can still use it for free to manage your own infrastructure, but not to build a product that competes with HashiCorp's. OpenTofu started from the last open source version and is run by the Linux Foundation.`,"Most code, providers and modules work with both, and the commands are the same with `tofu` instead of `terraform`. But the two now move apart. OpenTofu has built-in encryption of the state, for example, while HCP Terraform and HashiCorp's paid support go with Terraform.",`For most companies, both are fine. Choose OpenTofu if an open source license matters to you or if you want its state encryption. Choose Terraform if you use HCP Terraform or need HashiCorp's support. Then use one tool per state: once a newer or a different tool has written it, going back isn't guaranteed to work.`]}]},otherTopics:[{slug:`aws`,name:`AWS`,category:`technology`,accentClassName:`bg-orange-400`,description:`Practice AWS interview questions on EC2, Lambda, S3, IAM, VPC networking, RDS, DynamoDB, SQS and high-availability design, with clear answers.`,questionCount:18,levels:{junior:3,mid:11,senior:4},url:`/interview/aws/`},{slug:`javascript`,name:`JavaScript`,category:`technology`,accentClassName:`bg-yellow-400`,description:`Practice JavaScript interview questions on closures, the event loop, equality, this, and variable scope, with clear answers and code.`,questionCount:5,levels:{junior:3,mid:2,senior:0},url:`/interview/javascript/`},{slug:`typescript`,name:`TypeScript`,category:`technology`,accentClassName:`bg-sky-600`,description:`Practice TypeScript interview questions on interfaces and types, any, unknown and never, generics, and narrowing, with clear answers and code.`,questionCount:4,levels:{junior:2,mid:2,senior:0},url:`/interview/typescript/`},{slug:`react`,name:`React`,category:`technology`,accentClassName:`bg-cyan-600`,description:`Practice React interview questions for junior and mid-level developers: JSX, components and props, state, hooks, useEffect, keys, forms, context and performance, with clear answers and code.`,questionCount:20,levels:{junior:12,mid:8,senior:0},url:`/interview/react/`},{slug:`nodejs`,name:`Node.js`,category:`technology`,accentClassName:`bg-lime-600`,description:`Practice Node.js interview questions on the event loop, the thread pool, modules, async errors, streams, Express middleware and running Node in production, with clear answers.`,questionCount:20,levels:{junior:5,mid:9,senior:6},url:`/interview/nodejs/`}],allTopics:[{title:`Angular`,url:`/interview/angular/`,group:`By technology`},{title:`AWS`,url:`/interview/aws/`,group:`By technology`},{title:`C#`,url:`/interview/csharp/`,group:`By technology`},{title:`Data structures and algorithms`,url:`/interview/algorithms/`,group:`By technology`},{title:`Databases and JPA`,url:`/interview/databases-jpa/`,group:`By technology`},{title:`Docker`,url:`/interview/docker/`,group:`By technology`},{title:`Generative AI`,url:`/interview/generative-ai/`,group:`By technology`},{title:`Git`,url:`/interview/git/`,group:`By technology`},{title:`Java`,url:`/interview/java/`,group:`By technology`},{title:`JavaScript`,url:`/interview/javascript/`,group:`By technology`},{title:`Kafka and messaging`,url:`/interview/kafka/`,group:`By technology`},{title:`Kubernetes`,url:`/interview/kubernetes/`,group:`By technology`},{title:`Node.js`,url:`/interview/nodejs/`,group:`By technology`},{title:`Python`,url:`/interview/python/`,group:`By technology`},{title:`React`,url:`/interview/react/`,group:`By technology`},{title:`Spring`,url:`/interview/spring/`,group:`By technology`},{title:`SQL`,url:`/interview/sql/`,group:`By technology`},{title:`System design`,url:`/interview/system-design/`,group:`By technology`},{title:`Terraform`,url:`/interview/terraform/`,group:`By technology`},{title:`TypeScript`,url:`/interview/typescript/`,group:`By technology`},{title:`Senior Java Spring developer`,url:`/interview/senior-java-spring-developer/`,group:`By profile`},{title:`Senior React developer`,url:`/interview/senior-react-developer/`,group:`By profile`}]})})}));