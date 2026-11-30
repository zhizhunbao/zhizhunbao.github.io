---
title: "CST8915 Quiz 3: Container Orchestration I and II"
description: "CST8915 Quiz 3 review: every slide of Lecture 6 and Lecture 9 in order, with its terms and animations. Local review page, not for publishing."
ms.date: 2026-11-11
---

# CST8915 Quiz 3: Container Orchestration I and II

## Overview 1: Container Orchestration (Lecture 6)

![Without orchestration an operator runs containers on many hosts by hand; a container orchestrator answers five questions with eight tasks, each done in Kubernetes by a part from Lecture 9, and brings three benefits.](media/cst8915/orchestration-overview.png)

| # | Part | What it means | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Without orchestration** | With one host, a few docker run commands are enough; with many hosts, an operator has to run and watch every container by hand. | 只有一台主机时，敲几条 docker run 就够了；主机多了，就得有人手工运行和照看每个容器。 | Lecture 6, slides 7 to 10 |
| 2 | **Crashing node, manual work, human cost, cloud bill** | Without orchestration, scaling and fixing crashing nodes stay manual, the human cost grows, and the public cloud bill gets expensive. | 没有编排，扩容和修复崩溃节点都靠手工，人力成本越来越高，公有云账单也越来越贵。 | Lecture 6, slides 14 and 15 |
| 3 | **Container orchestrator** | Automates and simplifies provisioning, deployment and management of containerized applications; Kubernetes is the de facto standard. | 自动完成并简化容器化应用的开通、部署和管理；Kubernetes 是事实标准。 | Lecture 6, slides 11 to 13 and 20 |
| 4 | **Where?** Scheduling, affinity/anti-affinity | Places container instances on machines, near each other for performance or apart for availability; the Kubernetes Scheduler does it. | 把容器实例放到机器上，放近一点提高性能，分开放提高可用性；由 Kubernetes 的 Scheduler 完成。 | Lecture 6, slide 17; Lecture 9, slide 15 |
| 5 | **Broken?** Health monitoring, failover | Detects failures and moves a failed instance to a healthy machine; the controller manager does it (self-healing). | 发现故障，把出故障的实例搬到健康的机器上；由 controller manager 完成（自愈）。 | Lecture 6, slide 17; Lecture 9, slides 15 and 38 |
| 6 | **How many?** Scaling | Adds or removes container instances to meet demand; Deployment replicas and the Horizontal Pod Autoscaler do it. | 按需求增加或减少容器实例；由 Deployment 的副本数和 HPA 完成。 | Lecture 6, slide 17; Lecture 9, slide 38 |
| 7 | **Talk?** Networking, service discovery | An overlay network lets containers talk, and containers find each other by name; the Service and kube-proxy do it. | 覆盖网络让容器互相通信，容器按名字找到彼此；由 Service 和 kube-proxy 完成。 | Lecture 6, slide 17; Lecture 9, slides 18 and 30 |
| 8 | **Upgrade?** Rolling upgrades | Upgrades a few instances at a time with zero downtime and rolls back bad changes; Deployment rolling updates and rollbacks do it. | 每次升级一部分实例，零停机，有问题自动回滚；由 Deployment 的滚动更新和回滚完成。 | Lecture 6, slide 17; Lecture 9, slide 38 |
| 9 | **Benefits** | Simplified operations (the most important benefit), resilience, and added security from fewer human errors. | 简化运维（最重要的好处）、韧性，以及因减少人为失误而更安全。 | Lecture 6, slide 19 |
| 10 | **Twelve-Factor** | Orchestrators embrace factor VIII Concurrency (scale out by copies) and factor IX Disposability (fast startup, graceful shutdown). | 编排器体现了十二要素的第 VIII 条并发（靠多份副本横向扩展）和第 IX 条易处置性（快速启动、优雅关闭）。 | Lecture 6, slide 18 |

![Container orchestrator as a conductor (Lecture 9, slide 8 animation)](media/cst8915/w09-08-1.gif)

## Overview 2: Kubernetes Components (Lecture 9)

![Kubernetes components and their interactions: the developer runs kubectl apply (1); the API server stores the desired state in etcd (2); the scheduler assigns a node (3); the API server tells the kubelet to run the Pod (4); the kubelet has the container runtime start the containers (5); the controller manager keeps the replicas (6); the cloud controller manager creates the Azure load balancer (7). A user reaches the Pods through the EXTERNAL-IP, the load balancer and the Service, whose rules kube-proxy maintains.](media/cst8915/k8s-overview.png)

### Layers and Components

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **1 Outside the cluster**<br>*集群外部* | Everything that is not part of Kubernetes. | 不属于 Kubernetes 的一切。 | Lecture 9, slides 11 and 13 |
| **1.1 Developer**<br>*开发者* | The person who writes the YAML and runs kubectl on their own PC. | 在自己电脑上写 YAML、运行 kubectl 的人。 | Lecture 9, slide 13 |
| **1.1.1 kubectl, YAML**<br>*kubectl、YAML* | kubectl is a command-line tool that lets you interact with a Kubernetes cluster; the YAML file describes what you want. | kubectl 是与 Kubernetes 集群交互的命令行工具；YAML 文件描述你想要什么。 | Lecture 9, slide 13; Lab 7, Step 2 |
| **1.2 Registry**<br>*镜像仓库* | A web service that stores container images. | 存放容器镜像的网站服务。 | Lecture 6, slide 6 |
| **1.2.1 stores images**<br>*存放镜像* | Keeps the built images that the nodes download. | 保存构建好的镜像，供节点下载。 | Lecture 6, slide 6 |
| **1.2.2 Docker Hub, ACR**<br>*Docker Hub、ACR* | Two registries: Docker Hub (public) and Azure Container Registry (private, on Azure). | 两个镜像仓库：Docker Hub（公共）和 Azure Container Registry（Azure 上的私有仓库）。 | Lecture 6, slide 6; Lab 6 |
| **1.3 User**<br>*用户* | A person using the application in a web browser. | 用浏览器使用应用的人。 | Lab 6, Step 3 |
| **1.3.1 opens EXTERNAL-IP**<br>*打开 EXTERNAL-IP* | The user types the load balancer's public IP address into the browser. | 用户在浏览器里输入负载均衡器的公网 IP 地址。 | Lab 6, Step 3 |
| **2 Control plane (master node)**<br>*控制平面（主节点）* | The computers that run the scheduling software; in AKS, Azure runs them for you. | 运行调度软件的计算机；在 AKS 中由 Azure 替你运行。 | Lecture 9, slide 11, 14 and 20 |
| **2.1 etcd**<br>*etcd* | A program: the cluster's database. | 一个程序：集群的数据库。 | Lecture 9, slide 14 |
| **2.1.1 key-value store**<br>*键值存储* | Data is saved as keys with values. | 数据按“键和值”的形式保存。 | Lecture 9, slide 14 |
| **2.1.2 configuration and state**<br>*配置和状态* | It holds the configuration and state of the Kubernetes cluster. | 它保存 Kubernetes 集群的配置和状态。 | Lecture 9, slide 14 |
| **2.1.3 also called backing store**<br>*又叫 backing store* | Slide 20 lists it as the backing store of the control plane. | 第 20 页把它列为控制平面的 backing store（后备存储）。 | Lecture 9, slide 20 |
| **2.2 API server**<br>*API 服务器* | A program: the front door of the control plane. | 一个程序：控制平面的入口。 | Lecture 9, slide 14 |
| **2.2.1 all communication**<br>*全部通信* | Manages all the communication between the different parts of the Kubernetes system. | 管理 Kubernetes 系统各部分之间的全部通信。 | Lecture 9, slide 14 |
| **2.2.2 every component talks to it**<br>*每个组件都和它通信* | kubectl, the scheduler, the controller managers and every kubelet read and write through it. | kubectl、调度器、控制器管理器和每个 kubelet 都通过它读写。 | Lecture 9, slide 13 to 17 |
| **2.2.3 kube-apiserver**<br>*kube-apiserver* | The name of the API server program. | API 服务器程序的名字。 | Lecture 9, slide 14 |
| **2.3 Scheduler**<br>*调度器* | A program that decides where Pods run. | 决定 Pod 在哪里运行的程序。 | Lecture 9, slide 15 |
| **2.3.1 assigns Pods to nodes**<br>*把 Pod 分配到节点* | Assigns containers to worker nodes. | 把容器分配到工作节点。 | Lecture 9, slide 15 |
| **2.4 Controller manager**<br>*控制器管理器* | A program that keeps the cluster as you described it. | 让集群保持你所描述状态的程序。 | Lecture 9, slide 15 |
| **2.4.1 keeps the desired state**<br>*维持期望状态* | Ensures the desired state of the cluster is maintained. | 确保集群维持在期望状态。 | Lecture 9, slide 15 |
| **2.4.2 self-healing, replicas, HPA**<br>*自愈、副本、HPA* | Replaces failed Pods, keeps the replica count, and scales Pods automatically. | 替换失败的 Pod，维持副本数，并自动扩缩 Pod。 | Lecture 9, slide 38 |
| **2.4.3 many controllers, one process**<br>*多个控制器，一个进程* | Each controller is logically separate, but all run in one process. | 每个控制器在逻辑上是独立的，但都在一个进程里运行。 | kubernetes.io, Cluster Architecture |
| **2.5 Cloud controller manager**<br>*云控制器管理器* | A program that links the cluster to the cloud provider. | 把集群和云服务商连接起来的程序。 | Lecture 9, slide 16 and 20 |
| **2.5.1 talks to the cloud provider**<br>*与云服务商通信* | Communicates with the cloud provider regarding resources. | 就各种资源与云服务商通信。 | Lecture 9, slide 16 |
| **2.5.2 nodes, IPs, load balancer**<br>*节点、IP、负载均衡器* | The resources it manages: nodes, IP addresses and load balancers. | 它管理的资源：节点、IP 地址和负载均衡器。 | Lecture 9, slide 16 |
| **3, 4 Worker node**<br>*工作节点* | A VM in the cluster that runs the tasks (the Pods). | 集群里运行任务（Pod）的虚拟机。 | Lecture 9, slide 11 and 17 |
| **3.1, 4.1 kubelet**<br>*kubelet* | A program on every worker node. | 每个工作节点上都有的程序。 | Lecture 9, slide 17 |
| **3.1.1 talks to the API server**<br>*与 API 服务器通信* | Learns which Pods its node must run and reports their status. | 得知本节点要运行哪些 Pod，并回报它们的状态。 | Lecture 9, slide 17 |
| **3.1.2 runs the node's Pods**<br>*运行本节点的 Pod* | Manages the containers on its node. | 管理本节点上的容器。 | Lecture 9, slide 17 |
| **3.2, 4.2 Container runtime**<br>*容器运行时* | A program that runs containers, such as Docker or containerd. | 运行容器的程序，例如 Docker 或 containerd。 | Lecture 9, slide 17 |
| **3.2.1 pulls images**<br>*拉取镜像* | Downloads the image from the registry before it starts a container. | 启动容器之前先从镜像仓库下载镜像。 | Lab 6, Step 3 |
| **3.2.2 runs containers**<br>*运行容器* | Starts and stops the containers of the Pods. | 启动和停止 Pod 里的容器。 | Lecture 9, slide 17 |
| **3.3, 4.3 kube-proxy**<br>*kube-proxy* | A program on every worker node that handles networking. | 每个工作节点上负责网络的程序。 | Lecture 9, slide 18 |
| **3.3.1 writes network rules**<br>*写网络规则* | Manages networking and helps with communication inside and outside the cluster. | 管理网络，协助集群内外的通信。 | Lecture 9, slide 18 |
| **3.3.2 for Services**<br>*为 Service 服务* | Its rules make a Service's address reach the Pods behind it. | 它写的规则让发往 Service 的流量能到达背后的 Pod。 | Lecture 9, slide 18 and 31 |
| **5 Deployment (replicas: 3)**<br>*Deployment（3 个副本）* | A record (Kubernetes object) that declares the desired state: three Pods from one template. | 一条记录（Kubernetes object），声明期望状态：按同一模板运行三个 Pod。 | Lecture 9, slide 34 to 36 |
| **5.1 to 5.3 Pod**<br>*Pod* | A record for the smallest deployable unit; the container inside it is the running program. | 最小可部署单元的记录；它里面的容器才是正在运行的程序。 | Lecture 9, slide 25 and 26 |
| **5.1.1 app=web**<br>*app=web* | The label on the Pod; the Service finds the Pods by it. | Pod 上的标签；Service 靠它找到这些 Pod。 | Lab 7, Step 3 |
| **6 Service: 4 types**<br>*Service：4 种类型* | A record that gives a set of Pods a stable endpoint. | 为一组 Pod 提供稳定访问端点的记录。 | Lecture 9, slide 30 to 32 |
| **6.1 ClusterIP**<br>*ClusterIP* | The default Service type. | 默认的 Service 类型。 | Lecture 9, slide 32 |
| **6.1.1 the default type**<br>*默认类型* | Used when you do not set a type. | 不指定类型时就用它。 | Lecture 9, slide 32 |
| **6.1.2 virtual IP, inside only**<br>*虚拟 IP，只在集群内* | Exposes the service only within the Kubernetes cluster. | 只在 Kubernetes 集群内部暴露服务。 | Lecture 9, slide 32 |
| **6.2 NodePort**<br>*NodePort* | A Service type that opens a port on every node. | 在每个节点上开一个端口的 Service 类型。 | Lecture 9, slide 32 |
| **6.2.1 each node's IP**<br>*每个节点的 IP* | The service is reached through any node's IP address. | 通过任一节点的 IP 地址访问服务。 | Lecture 9, slide 32 |
| **6.2.2 a static port**<br>*一个固定端口* | The same fixed port number on every node. | 每个节点上都是同一个固定端口号。 | Lecture 9, slide 32 |
| **6.3 Ingress**<br>*Ingress* | Listed on the slide as the fourth type; kubernetes.io calls it an entry point, not a Service type. | 课件把它列为第四种类型；kubernetes.io 说它是入口，不是 Service 类型。 | Lecture 9, slide 32 |
| **6.3.1 gateway, reverse proxy**<br>*网关、反向代理* | Acts as a gateway or reverse proxy in front of the services. | 在服务前面充当网关或反向代理。 | Lecture 9, slide 32 |
| **6.3.2 routes web traffic**<br>*路由 Web 流量* | Routes external web traffic into the cluster to the right service. | 把外部 Web 流量路由进集群，交给相应的服务。 | Lecture 9, slide 32 |
| **6.4 LoadBalancer**<br>*LoadBalancer* | A Service type that uses the cloud provider's load balancer. | 使用云服务商负载均衡器的 Service 类型。 | Lecture 9, slide 32 |
| **6.4.1 cloud load balancer**<br>*云负载均衡器* | Exposes the service to the internet via a cloud provider's load balancer. | 通过云服务商的负载均衡器把服务暴露到互联网。 | Lecture 9, slide 32 |
| **6.4.2 selector app=web**<br>*selector app=web* | Sends the traffic to the Pods labelled app=web. | 把流量发给带 app=web 标签的 Pod。 | Lab 7, Step 3 |
| **7 Azure**<br>*Azure* | Azure resources outside the cluster. | 集群之外的 Azure 资源。 | Lab 6 |
| **7.1 Azure LB**<br>*Azure 负载均衡器* | The load balancer Azure creates for a LoadBalancer Service. | Azure 为 LoadBalancer 类型的 Service 创建的负载均衡器。 | Lecture 9, slide 32; Lab 6, Step 3 |
| **7.1.1 EXTERNAL-IP**<br>*外部 IP* | The public IP address users open in the browser. | 用户在浏览器里打开的公网 IP 地址。 | Lab 6, Step 3 |

![Kubernetes cluster (Lecture 9, slide 22 animation)](media/cst8915/w09-22-1.gif)

## Overview 3: Deployment (Lecture 9)

![A Deployment declares a desired state of three replicas from a Pod template; the Service finds the Pods by label; Kubernetes keeps the desired state by self-healing, scaling, and rolling updates that can be rolled back.](media/cst8915/deployment.png)

| # | Part | What it means | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **my-deployment.yaml** | replicas: 3 is the desired count; selector.matchLabels and the template's labels both say app: nginx; the template's container uses the nginx image. | replicas: 3 是期望的副本数；selector.matchLabels 和 template 的 labels 都写 app: nginx；template 里的容器用 nginx 镜像。 | Lab 7, Step 3 |
| 2 | **kubectl apply** → **Deployment** | The Deployment declaratively defines the desired state of Pods and replicas and creates three Pods from the template. | Deployment 以声明式定义 Pod 和副本的期望状态，并按 template 创建三个 Pod。 | Lecture 9, slides 34 to 36 |
| 3 | **Controller manager** | Compares the running Pods with the desired state and fixes any difference. | 比较正在运行的 Pod 和期望状态，并修正任何差异。 | Lecture 9, slides 15 and 36 |
| 4 | **Service** → **Pods** | The Service's selector app: nginx finds the Pods by their label, so it keeps working when Pods are replaced. | Service 的 selector app: nginx 按标签找到 Pod，所以 Pod 被替换后它照样能用。 | Lecture 9, slide 31; Lab 7, Step 3 |
| 5 | **Self-healing** | A deleted or failed Pod is replaced by a new Pod with a new name; the Deployment itself stays. | 被删除或失败的 Pod 由一个新名字的新 Pod 替换；Deployment 本身不受影响。 | Lecture 9, slide 38; Lab 6, Step 3 |
| 6 | **Scaling** | kubectl scale --replicas=3 adds Pods on the existing nodes; the HPA does the same automatically from CPU or custom metrics. | kubectl scale --replicas=3 在现有节点上增加 Pod；HPA 根据 CPU 或自定义指标自动这样做。 | Lecture 9, slide 38; Lab 6, Step 3 |
| 7 | **Rolling update and rollback** | A new image replaces the Pods one at a time with zero downtime; if something goes wrong, roll back to the previous version. | 新镜像一次替换一个 Pod，零停机；出了问题就回滚到上一个版本。 | Lecture 9, slide 38 |

![Pod: two containers sharing one network namespace (Lecture 9, slide 28 animation)](media/cst8915/w09-28-1.gif)

![Kubernetes Deployment (Lecture 9, slide 35 animation)](media/cst8915/w09-35-1.gif)

## All Concepts (Lectures 6 and 9)


### Cloud-Native Basics

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Scaling containers**<br>容器扩展 | Running more or fewer copies of containers, often across many hosts, to match demand. | 根据需求运行更多或更少的容器副本，通常分布在很多台主机上。 | Lecture 6, slide 2 |
| 2 | **Pillars of cloud native**<br>云原生的支柱 | Cloud infrastructure plus five foundations: modern design, microservices, containers, backing services, and automation. | 云基础设施加上五个基础：现代设计、微服务、容器、支撑服务和自动化。 | Lecture 6, slide 3 |
| 3 | **Cloud infrastructure**<br>云基础设施 | The cloud platform that cloud-native apps run on. | 云原生应用运行所在的云平台。 | Lecture 6, slide 3 |
| 4 | **Modern design**<br>现代设计 | Designing applications for the cloud with principles such as the Twelve-Factor App. | 按十二要素应用等原则，为云来设计应用。 | Lecture 6, slide 3 |
| 5 | **Microservices**<br>微服务 | Small, independent services that each handle one business capability and together make up the application. | 小型、独立的服务，每个负责一项业务功能，合起来组成整个应用。 | Lecture 6, slide 3 |
| 6 | **Containers**<br>容器 | Packages that hold a service together with everything it needs, so it runs the same way on any host. | 把服务和它需要的一切打包在一起，使它在任何主机上都以同样的方式运行。 | Lecture 6, slide 3 |
| 7 | **Backing services**<br>支撑服务 | Services an app uses over the network, such as databases and message brokers. | 应用通过网络使用的服务，例如数据库和消息代理。 | Lecture 6, slide 3 |
| 8 | **Automation**<br>自动化 | Using tools and pipelines instead of manual steps to build, test, deploy, and manage infrastructure. | 用工具和流水线代替手工步骤来构建、测试、部署和管理基础设施。 | Lecture 6, slide 3 |
| 9 | **Monolithic app**<br>单体应用 | An application built and deployed as one single unit. | 作为一个整体来构建和部署的应用。 | Lecture 6, slide 4 |
| 10 | **Microservice + 12 Factor App**<br>微服务 + 十二要素应用 | Following both sets of principles leads to a great, scalable architecture. | 同时遵循这两套原则，就能得到良好、可扩展的架构。 | Lecture 6, slide 4 |
| 11 | **Containerized microservices**<br>容器化微服务 | Microservices that each run in their own container. | 每个都运行在自己容器里的微服务。 | Lecture 6, slide 4 |
| 12 | **Host operating system (host OS)**<br>宿主操作系统 | The operating system of the machine that runs the containers or VMs. | 运行容器或虚拟机的那台机器的操作系统。 | Lecture 6, slide 4 |
| 13 | **Infrastructure**<br>基础设施 | The physical computers, storage, and network that everything else runs on. | 其他一切都运行在其上的物理计算机、存储和网络。 | Lecture 6, slide 4 |

### Running Containers on Hosts

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Provision**<br>开通 | "the process of preparing and configuring the infrastructure needed to run your containerized microservices." | 准备和配置运行容器化微服务所需基础设施的过程。 | Lecture 6, slide 5 |
| 2 | **Infrastructure setup**<br>基础设施准备 | "Ensures that all the underlying systems (compute, network, and storage resources) are ready to host the containers before they're deployed." | 确保所有底层系统（计算、网络和存储资源）在容器部署之前就已准备好承载它们。 | Lecture 6, slide 5 |
| 3 | **Compute resources**<br>计算资源 | The processors (CPU) and memory that actually run the workloads. | 真正运行工作负载的处理器（CPU）和内存。 | Lecture 6, slide 5 |
| 4 | **Network resources**<br>网络资源 | The virtual networks, IP addresses, and firewall rules that let machines and containers communicate. | 让机器和容器能够通信的虚拟网络、IP 地址和防火墙规则。 | Lecture 6, slide 5 |
| 5 | **Storage resources**<br>存储资源 | The disks and storage services that keep data and files. | 保存数据和文件的磁盘和存储服务。 | Lecture 6, slide 5 |
| 6 | **Deployment**<br>部署 | "Releasing your containerized microservices onto the provisioned infrastructure so they can be executed and serve traffic." | 把容器化微服务发布到已开通的基础设施上，使其能够运行并承接流量。 | Lecture 6, slide 5 |
| 7 | **Application rollout**<br>应用上线 | "Takes your built container images and runs them in the orchestrated environment." | 把构建好的容器镜像拿到编排环境中运行。 | Lecture 6, slide 5 |
| 8 | **Orchestrated environment**<br>编排环境 | An environment where a container orchestrator runs and manages the containers. | 由容器编排器运行和管理容器的环境。 | Lecture 6, slide 5 |
| 9 | **Serve traffic**<br>承接流量 | To receive and answer users' requests. | 接收并响应用户的请求。 | Lecture 6, slide 5 |
| 10 | **Compute node**<br>计算节点 | One machine, physical or virtual, that provides compute resources to run containers. | 提供计算资源来运行容器的一台物理或虚拟机器。 | Lecture 6, slide 6 |
| 11 | **Azure Container Registry**<br>Azure 容器镜像仓库 | Azure's managed private registry for storing and managing container images. | Azure 托管的私有镜像仓库，用来存储和管理容器镜像。 | Lecture 6, slide 6 |
| 12 | **Single container host**<br>单台容器主机 | One machine that runs all of an application's containers. | 运行一个应用全部容器的一台机器。 | Lecture 6, slide 7 |
| 13 | **docker run**<br>docker run | The Docker command that starts a container from an image; enough when there is one host. | 从镜像启动一个容器的 Docker 命令；只有一台主机时这样就够了。 | Lecture 6, slide 7 |

### Why Orchestration

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Lightweight**<br>轻量的 | Using few resources and starting quickly. | 占用资源少，启动快。 | Lecture 6, slide 14 |
| 2 | **Ephemeral**<br>短暂的 | Short-lived and expected to be created and destroyed often. | 存在时间短，预计会经常被创建和销毁。 | Lecture 6, slide 14 |
| 3 | **Production**<br>生产环境 | The live environment where real users use the application. | 真实用户正在使用应用的线上环境。 | Lecture 6, slide 14 |
| 4 | **Operational complexity**<br>运维复杂度 | How hard it is to deploy, run, and maintain a system. | 部署、运行和维护一个系统的难度。 | Lecture 6, slide 14 |
| 5 | **Manual work**<br>手工操作 | Work that people do by hand instead of letting tools do it automatically. | 由人手工完成、而不是由工具自动完成的工作。 | Lecture 6, slide 15 |
| 6 | **Crashing node**<br>崩溃的节点 | A host machine that has failed and stopped running its containers. | 出了故障、停止运行其容器的主机。 | Lecture 6, slide 15 |
| 7 | **Human cost**<br>人力成本 | The cost of the people needed to run and fix the services. | 运行和修复服务所需人员的成本。 | Lecture 6, slide 15 |
| 8 | **Public cloud provider**<br>公有云服务商 | A company that rents computing resources to the public and bills for what is used. | 向公众出租计算资源、按用量收费的公司。 | Lecture 6, slide 15 |

### Container Orchestrator

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Container management**<br>容器管理 | "Container management is done with a special software program called a container orchestrator." | 容器管理由一种叫作容器编排器的专门软件来完成。 | Lecture 6, slide 10 |
| 2 | **Operating at scale**<br>大规模运行 | Running many independent containers at the same time. | 同时运行很多个独立的容器。 | Lecture 6, slide 10 |
| 3 | **Container orchestration**<br>容器编排 | "The automation of much of the operational effort required to run containerized workloads and services." | 把运行容器化工作负载和服务所需的大部分运维工作自动化。 | Lecture 6, slide 11; Lecture 9, slide 8 |
| 4 | **Container lifecycle**<br>容器生命周期 | The stages a container goes through, from being provisioned and deployed to being scaled and removed. | 容器经历的各个阶段，从开通、部署到扩缩和删除。 | Lecture 6, slide 11 |
| 5 | **Operational effort**<br>运维工作量 | The work needed to keep software running in production. | 让软件在生产环境中持续运行所需的工作。 | Lecture 6, slide 11 |
| 6 | **Load balancing**<br>负载均衡 | Spreading incoming traffic across several container instances. | 把进来的流量分摊到多个容器实例上。 | Lecture 6, slide 11 |
| 7 | **Container Orchestrator**<br>容器编排器 | "Automates and simplifies provisioning, and deployment and management of containerized applications." | 自动完成并简化容器化应用的开通、部署和管理。 | Lecture 6, slide 2; Lecture 6, slide 13 |
| 8 | **Declarative way**<br>声明式方式 | Describing the result you want and letting the tool work out the steps. | 描述你想要的结果，由工具自己决定步骤。 | Lecture 6, slide 14 |
| 9 | **Kubernetes (K8S)**<br>Kubernetes | "It's a portable, extensible, open-source platform for managing containerized workloads." | 它是一个可移植、可扩展、开源的平台，用于管理容器化工作负载。 | Lecture 6, slide 2; Lecture 6, slide 20; Lecture 9, slide 9 |
| 10 | **De facto standard**<br>事实标准 | The option almost everyone uses, even though no official body declared it the standard. | 几乎所有人都在用的选项，尽管没有官方机构宣布它是标准。 | Lecture 6, slide 20 |
| 11 | **Helmsman**<br>舵手 | "The name "Kubernetes" comes from the Greek word κυβερνήτης (kybernētēs), which means "helmsman" or "pilot."" | "Kubernetes" 这个名字来自希腊语 κυβερνήτης（kybernētēs），意思是“舵手”或“领航员”。 | Lecture 9, slide 9 |

### Orchestrator Tasks

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Scheduling**<br>调度 | "Automatically provision container instances." | 自动开通容器实例。 | Lecture 6, slide 17 |
| 2 | **Affinity/anti-affinity**<br>亲和性/反亲和性 | "Provision containers nearby or far apart from each other, helping availability and performance." | 把容器放得彼此靠近或彼此远离，以提高可用性和性能。 | Lecture 6, slide 17 |
| 3 | **Health monitoring**<br>健康监控 | "Automatically detect and correct failures." | 自动发现并纠正故障。 | Lecture 6, slide 17 |
| 4 | **Failover**<br>故障转移 | "Automatically reprovision a failed instance to a healthy machine." | 自动把出故障的实例重新开通到一台健康的机器上。 | Lecture 6, slide 17 |
| 5 | **Scaling**<br>扩缩 | "Automatically add or remove a container instance to meet demand." | 自动增加或移除容器实例以满足需求。 | Lecture 6, slide 17 |
| 6 | **Networking**<br>联网 | "Manage a networking overlay for container communication." | 管理一层覆盖网络，供容器之间通信。 | Lecture 6, slide 17 |
| 7 | **Service discovery**<br>服务发现 | "Enable containers to locate each other." | 让容器能够找到彼此。 | Lecture 6, slide 17; Lecture 9, slide 30 |
| 8 | **Rolling upgrades**<br>滚动升级 | "Coordinate incremental upgrades with zero downtime deployment. Automatically roll back problematic changes." | 协调增量升级，实现零停机部署。自动回滚有问题的变更。 | Lecture 6, slide 17 |

### Benefits and Twelve-Factor

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Concurrency**<br>并发 | Scale out via the process model. | 通过进程模型横向扩展。 | Lecture 6, slide 18 |
| 2 | **Disposability**<br>易处置性 | Maximize robustness with fast startup and graceful shutdown. | 通过快速启动和优雅关闭使健壮性最大化。 | Lecture 6, slide 18 |
| 3 | **Simplified operations**<br>简化运维 | The most important benefit of container orchestration and the main reason for its adoption; it manages the complexity of containers. | 容器编排最重要的好处，也是采用它的主要原因；它管理了容器的复杂性。 | Lecture 6, slide 19 |
| 4 | **Resilience**<br>韧性 | "Automatically restart or scale a container or cluster, boosting resilience." | 自动重启或扩缩容器或集群，提高韧性。 | Lecture 6, slide 19 |
| 5 | **Added security**<br>更高的安全性 | "Keeping containerized applications secure by reducing or eliminating the chance of human error." | 通过减少或消除人为失误的机会，让容器化应用保持安全。 | Lecture 6, slide 19 |

### Cluster

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Kubernetes architecture**<br>Kubernetes 架构 | How a Kubernetes cluster is built: the control plane and the worker nodes (slides 11 to 22). | Kubernetes 集群的构成：控制平面和工作节点（第 11 到 22 页）。 | Lecture 9, slide 2 |
| 2 | **Deploying applications on Kubernetes**<br>在 Kubernetes 上部署应用 | The objects you deploy: Pods, Services and Deployments (slides 24 to 37). | 你部署的对象：Pod、Service 和 Deployment（第 24 到 37 页）。 | Lecture 9, slide 2 |
| 3 | **Kubernetes features**<br>Kubernetes 功能 | Scaling, self-healing, and rolling updates and rollbacks (slide 38). | 扩缩、自愈，以及滚动更新和回滚（第 38 页）。 | Lecture 9, slide 2 |
| 4 | **Cluster**<br>集群 | "A cluster is a set of computers that you configure to work together and view as a single system." | 集群是一组经过配置、协同工作并被视为单一系统的计算机。 | Lecture 9, slide 11 |
| 5 | **Nodes**<br>节点 | "The computers in a cluster that run the tasks are called nodes" | 集群中运行任务的计算机叫作节点。 | Lecture 9, slide 11 |
| 6 | **kubectl**<br>kubectl | "kubectl is a command-line tool that allows you to interact with a Kubernetes cluster." | kubectl 是一个命令行工具，让你与 Kubernetes 集群交互。 | Lecture 9, slide 13 |

### Control Plane

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Control planes**<br>控制平面 | "the computers that run the scheduling software are called control planes." | 运行调度软件的计算机叫作控制平面。 | Lecture 9, slide 11 |
| 2 | **Master node**<br>主节点 | The node that runs the control plane; the official documentation calls it the control plane. | 运行控制平面的节点；官方文档称之为控制平面。 | Lecture 9, slide 14 |
| 3 | **API server**<br>API 服务器 | "Manages all the communication between the different parts of the Kubernetes system." | 管理 Kubernetes 系统各部分之间的全部通信。 | Lecture 9, slide 14 |
| 4 | **etcd**<br>etcd | "A key-value store that holds the configuration and state of the Kubernetes cluster." | 保存 Kubernetes 集群配置和状态的键值存储。 | Lecture 9, slide 14 |
| 5 | **Scheduler**<br>调度器 | "Assigns containers to worker nodes." | 把容器分配到工作节点。 | Lecture 9, slide 15 |
| 6 | **Controller manager**<br>控制器管理器 | "Ensures the desired state of the cluster is maintained." | 确保集群维持在期望状态。 | Lecture 9, slide 15 |
| 7 | **Cloud controller (manager)**<br>云控制器（管理器） | "communicates with cloud provider regarding resources such as nodes and IP addresses." | 就节点、IP 地址等资源与云服务商通信。 | Lecture 9, slide 16; Lecture 9, slide 20 |
| 8 | **Backing store**<br>后备存储 | One of the services that make up the control plane; the store that slide 14 calls etcd. | 组成控制平面的服务之一；即第 14 页所说的 etcd。 | Lecture 9, slide 20 |

### Worker Node

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Worker node**<br>工作节点 | A node that runs the containers; slides 17 and 18 show its parts. | 运行容器的节点；第 17、18 页展示它的组成。 | Lecture 9, slide 17 |
| 2 | **Kubelet**<br>Kubelet | "Talks to the API server and manages containers on its node" | 与 API 服务器通信，并管理本节点上的容器。 | Lecture 9, slide 17 |
| 3 | **Container Runtime**<br>容器运行时 | "Runs containers (Docker, containerd, etc.)." | 运行容器（Docker、containerd 等）。 | Lecture 9, slide 17 |
| 4 | **Kube-proxy**<br>Kube-proxy | "Manages networking and helps with communication inside and outside the cluster." | 管理网络，并协助集群内外的通信。 | Lecture 9, slide 18 |

### Pod

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Pods, Services, Deployments**<br>Pod、Service、Deployment | "When deploying applications on Kubernetes, you manage several core concepts that define how your applications run, communicate, and scale in a cluster" | 在 Kubernetes 上部署应用时，你要管理几个核心概念，它们决定应用在集群中如何运行、通信和扩缩。 | Lecture 9, slide 24 |
| 2 | **Kubernetes Pods**<br>Kubernetes Pod | "Kubernetes Pods are the smallest and most basic deployable units in Kubernetes." | Kubernetes Pod 是 Kubernetes 中最小、最基本的可部署单元。 | Lecture 9, slide 25; Lecture 9, slide 26 |
| 3 | **Encapsulate**<br>封装 | "They encapsulate one or more containers, storage resources, a unique network IP, and configuration options on how the container(s) should run." | 它们封装一个或多个容器、存储资源、一个唯一的网络 IP，以及容器应如何运行的配置选项。 | Lecture 9, slide 25 |
| 4 | **Higher-level abstraction**<br>更高层的抽象 | "Pods serve as a higher-level abstraction that allows Kubernetes to group containers that need to work together." | Pod 作为更高层的抽象，让 Kubernetes 能把需要协同工作的容器组合在一起。 | Lecture 9, slide 26 |
| 5 | **Tightly coupled**<br>紧密耦合 | "sometimes multiple containers are tightly coupled and must be deployed together, share resources, or communicate directly." | 有时多个容器紧密耦合，必须一起部署、共享资源或直接通信。 | Lecture 9, slide 27 |
| 6 | **Single unit of deployment**<br>单一部署单元 | "In Kubernetes, a pod allows you to treat these multiple containers as a single unit of deployment, making it easier to manage their lifecycle together." | 在 Kubernetes 中，Pod 让你把这些容器当作一个部署单元，更容易一起管理它们的生命周期。 | Lecture 9, slide 27 |
| 7 | **Sidecar container**<br>边车容器 | "Imagine you have an application container (e.g., a web server) that needs a sidecar container (e.g., a logging agent)." | 设想有一个应用容器（例如 Web 服务器），它需要一个边车容器（例如日志代理）。 | Lecture 9, slide 28 |
| 8 | **Network namespace**<br>网络命名空间 | "Share the same network namespace (they can communicate via localhost)." | 共享同一个网络命名空间（它们可以通过 localhost 通信）。 | Lecture 9, slide 28 |
| 9 | **Pod templates**<br>Pod 模板 | "Pod templates are YAML-coded files that you reuse and include in other objects to manage pod deployments." | Pod 模板是用 YAML 编写的文件，可以复用并包含在其他对象中，用来管理 Pod 的部署。 | Lecture 9, slide 29 |

### Service

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Kubernetes Service**<br>Kubernetes Service | "A Kubernetes Service is a way to expose an application running on a set of Kubernetes Pods, making it accessible within or outside of a Kubernetes cluster." | Kubernetes Service 是一种暴露运行在一组 Pod 上的应用的方式，使它能在集群内部或外部被访问。 | Lecture 9, slide 30 |
| 2 | **Stable endpoints**<br>稳定的端点 | "Provides stable endpoints to pods for communication." | 为 Pod 提供用于通信的稳定端点。 | Lecture 9, slide 31 |
| 3 | **Decouple**<br>解耦 | "Services decouple the underlying pod IP addresses from external users or systems, as pods can die and be replaced, but their service remains accessible." | Service 把底层 Pod 的 IP 地址与外部用户或系统解耦，因为 Pod 可能死掉并被替换，但它们的 Service 仍然可以访问。 | Lecture 9, slide 31 |
| 4 | **ClusterIP**<br>ClusterIP | "The default type. It exposes the service only within the Kubernetes cluster." | 默认类型。只在 Kubernetes 集群内部暴露服务。 | Lecture 9, slide 32 |
| 5 | **NodePort**<br>NodePort | "Exposes the service on each node's IP at a static port." | 在每个节点的 IP 的一个固定端口上暴露服务。 | Lecture 9, slide 32 |
| 6 | **LoadBalancer**<br>LoadBalancer | "Exposes the service to the internet via a cloud provider's load balancer (useful in managed Kubernetes environments)." | 通过云服务商的负载均衡器把服务暴露到互联网（适用于托管的 Kubernetes 环境）。 | Lecture 9, slide 32 |
| 7 | **Ingress**<br>Ingress | "Acts as a gateway or reverse proxy that routes external traffic (usually web traffic) into your cluster, distributing it to the appropriate services (e.g., web applications, APIs)." | 充当网关或反向代理，把外部流量（通常是 Web 流量）路由进集群，并分发给相应的服务（例如 Web 应用、API）。 | Lecture 9, slide 32 |

### Deployment

| # | Term | Definition | 中文翻译 | Source |
|---|---|---|---|---|
| 1 | **Kubernetes Deployment**<br>Kubernetes Deployment | "A Kubernetes Deployment is a higher-level abstraction in Kubernetes that enables you to manage, scale, and maintain the lifecycle of your applications more efficiently." | Kubernetes Deployment 是 Kubernetes 中的更高层抽象，让你更高效地管理、扩缩和维护应用的生命周期。 | Lecture 9, slide 34 |
| 2 | **Desired state**<br>期望状态 | "It provides a way to declaratively define the desired state for your application and ensures that Kubernetes automatically reaches and maintains this state." | 它提供一种声明式定义应用期望状态的方式，并确保 Kubernetes 自动达到并维持这个状态。 | Lecture 9, slide 34 |
| 3 | **Replicas**<br>副本 | "It allows you to define the desired state of your application (e.g., how many replicas of a pod should be running) and ensures that Kubernetes maintains that state." | 它让你定义应用的期望状态（例如应运行多少个 Pod 副本），并确保 Kubernetes 维持这个状态。 | Lecture 9, slide 36 |
| 4 | **Horizontal Pod Autoscaler**<br>Pod 水平自动扩缩器 | "Automatically scale the number of pods in response to CPU or custom metrics." | 根据 CPU 或自定义指标自动扩缩 Pod 的数量。 | Lecture 9, slide 38 |
| 5 | **Vertical scaling**<br>纵向扩缩 | "Adjust resources like CPU and memory for pods dynamically." | 动态调整 Pod 的 CPU 和内存等资源。 | Lecture 9, slide 38 |
| 6 | **Self-Healing**<br>自愈 | "Kubernetes automatically replaces or restarts containers when they fail, crash, or stop responding." | 容器失败、崩溃或停止响应时，Kubernetes 自动替换或重启它们。 | Lecture 9, slide 38 |
| 7 | **Rolling Updates and Rollbacks**<br>滚动更新与回滚 | "Kubernetes handles updates with zero downtime using rolling updates. Roll back to a previous deployment if something goes wrong." | Kubernetes 用滚动更新实现零停机更新；出问题时回滚到之前的部署。 | Lecture 9, slide 38 |

## Labs 6 and 7: Commands

### Azure CLI

| Command | What it does | 中文翻译 | Source |
|---|---|---|---|
| `az login` | Logs in to your Azure account from the Azure CLI. | 在 Azure CLI 中登录 Azure 账号。 | Lab 6, Step 2 |
| `az account set --subscription <subscription-id>` | Sets the subscription that holds the cluster. | 设置集群所在的订阅。 | Lab 6, Step 2 |
| `az aks get-credentials --resource-group AlgonquinPetStoreRG --name AlgonquinPetStoreCluster` | Pulls the configuration files that let kubectl access the AKS cluster; add --overwrite-existing to replace an older configuration. | 拉取让 kubectl 能访问 AKS 集群的配置文件；加 --overwrite-existing 可覆盖旧配置。 | Lab 6, Step 2 |

### kubectl: Check and connect

| Command | What it does | 中文翻译 | Source |
|---|---|---|---|
| `kubectl version --client` | Shows the kubectl client version, confirming the installation. | 显示 kubectl 客户端版本，确认安装成功。 | Lab 6, Step 1 |
| `kubectl get nodes` | Lists the cluster's nodes, testing the connection. | 列出集群的节点，测试连接。 | Lab 6, Step 2 |

### kubectl: Create directly with kubectl

| Command | What it does | 中文翻译 | Source |
|---|---|---|---|
| `kubectl run my-pod --image=nginx --port=80` | Creates a Pod directly. | 直接创建一个 Pod。 | Lab 7, Step 3 |
| `kubectl create deployment my-deployment --image=nginx` | Creates a Deployment directly. | 直接创建一个 Deployment。 | Lab 7, Step 3 |
| `kubectl expose deployment my-deployment --type=LoadBalancer --port=80` | Exposes the Deployment as a LoadBalancer Service. | 把 Deployment 暴露为一个 LoadBalancer Service。 | Lab 7, Step 3 |

### kubectl: Create from YAML

| Command | What it does | 中文翻译 | Source |
|---|---|---|---|
| `kubectl apply -f <file-name>.yaml` | Creates or updates the resources defined in the YAML file. | 按 YAML 文件创建或更新其中定义的资源。 | Lab 6, Step 3; Lab 7, Steps 2 to 4 |

### kubectl: Inspect

| Command | What it does | 中文翻译 | Source |
|---|---|---|---|
| `kubectl get pods` | Lists the Pods and whether they are running. | 列出 Pod 以及它们是否在运行。 | Lab 6, Step 3; Lab 7, Step 3 |
| `kubectl get deployments` | Lists the Deployments. | 列出 Deployment。 | Lab 7, Step 3 |
| `kubectl get services` | Lists the Services, with the EXTERNAL-IP of a LoadBalancer. | 列出 Service，包括 LoadBalancer 的 EXTERNAL-IP。 | Lab 6, Step 3; Lab 7, Step 3 |
| `kubectl get service store-front` | Shows one Service. | 查看一个 Service。 | Lab 6, Step 3 |
| `kubectl get pods -o wide` | Adds each Pod's IP address and node. | 额外显示每个 Pod 的 IP 地址和所在节点。 | Lab 6, Step 3 |
| `kubectl get pods -l app=store-front --show-labels` | Selects the Pods with the label app=store-front and shows their labels. | 选出带 app=store-front 标签的 Pod，并显示其标签。 | Lab 6, Step 3 |
| `kubectl get pods -l app=store-front --watch` | Keeps watching those Pods as they change. | 持续观察这些 Pod 的变化。 | Lab 6, Step 3 |
| `kubectl logs deployment/store-front --tail=20` | Prints the last 20 lines of output from one Store Front Pod. | 打印某个 Store Front Pod 最近 20 行输出。 | Lab 6, Step 3 |

### kubectl: Scale and self-heal

| Command | What it does | 中文翻译 | Source |
|---|---|---|---|
| `kubectl scale deployment/store-front --replicas=3` | Scales the Deployment to three Pods on the existing nodes; it adds no nodes. | 把 Deployment 扩到三个 Pod，放在现有节点上；不会增加节点。 | Lab 6, Step 3 |
| `kubectl rollout status deployment/store-front --timeout=120s` | Waits up to 120 seconds for the rollout to finish. | 最多等 120 秒，直到发布完成。 | Lab 6, Step 3 |
| `kubectl delete pod <pod-name>` | Deletes one Pod; the Deployment creates a new one to keep the desired count (self-healing). | 删除一个 Pod；Deployment 会新建一个以维持期望数量（自愈）。 | Lab 6, Step 3 |

### kubectl: Delete

| Command | What it does | 中文翻译 | Source |
|---|---|---|---|
| `kubectl delete -f <file-name>.yaml` | Deletes all resources defined in the YAML file. | 删除 YAML 文件中定义的全部资源。 | Lab 6, Step 3; Lab 7, Steps 2 to 4 |
| `kubectl delete pods my-pod` | Deletes the Pod created with kubectl run. | 删除用 kubectl run 创建的 Pod。 | Lab 7, Step 3 |
| `kubectl delete deployments.apps my-deployment` | Deletes the Deployment created with kubectl create. | 删除用 kubectl create 创建的 Deployment。 | Lab 7, Step 3 |
| `kubectl delete service my-deployment` | Deletes the Service created with kubectl expose. | 删除用 kubectl expose 创建的 Service。 | Lab 7, Step 3 |
