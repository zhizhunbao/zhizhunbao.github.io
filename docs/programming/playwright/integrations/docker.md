---
title: "7.1 Docker"
description: "Playwright, 7.1 Docker: 7.1.0 Introduction, 7.1.1 Usage, 7.1.2 Run the image, 7.1.3 Crawling and scraping, 7.1.4 Recommended Docker Configuration, 7.1.5 Remote Connection, 7.1.6 Connecting using noVNC and GitHub Codespaces."
ms.date: 2026-12-10
---

# 7.1 Docker

## Classification

![7.1 Docker: the sections of its page that hold terms, numbered here, each with its terms, in Playwright.](media/integrations-docker.png)

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **7.1 Docker**<br>Docker | (No definition) | （无定义） | [Microsoft, n.d., "Docker", documentation menu](https://playwright.dev/docs/docker) |
| **7.1.0 Introduction**<br>简介 | (No definition) | （无定义） | [Microsoft, n.d., "Introduction", documentation menu](https://playwright.dev/docs/docker) |
| **Dockerfile.noble**<br>Dockerfile.noble | "**Dockerfile.noble** can be used to **run Playwright scripts in Docker environment**." | **Dockerfile.noble** 可用于**在 Docker 环境中运行 Playwright 脚本**。 | [Microsoft, n.d., "Introduction", para. 1](https://playwright.dev/docs/docker#:~:text=Dockerfile.noble%20can%20be%20used%20to%20run%20Playwright%20scripts) |
| **Playwright Docker image**<br>Playwright Docker 镜像 | (context) "This image includes **the Playwright browsers** and **browser system dependencies**." | （语境）该镜像包含 **Playwright 浏览器**和**浏览器系统依赖**。 | [Microsoft, n.d., "Introduction", para. 1](https://playwright.dev/docs/docker#:~:text=This%20image%20includes%20the%20Playwright%20browsers%20and%20browser) |
| **7.1.1 Usage**<br>用法 | (No definition) | （无定义） | [Microsoft, n.d., "Usage", documentation menu](https://playwright.dev/docs/docker) |
| **Microsoft Artifact Registry**<br>Microsoft 制品注册表 | (context) "**This Docker image** is published to **Microsoft Artifact Registry**." | （语境）**该 Docker 镜像**发布在 **Microsoft Artifact Registry** 上。 | [Microsoft, n.d., "Usage", para. 1](https://playwright.dev/docs/docker#:~:text=This%20Docker%20image%20is%20published%20to%20Microsoft%20Artifact) |
| **7.1.2 Run the image**<br>运行镜像 | (No definition) | （无定义） | [Microsoft, n.d., "Run the image", documentation menu](https://playwright.dev/docs/docker) |
| **`root` user**<br>root 用户 | "By default, **the Docker image will use the `root` user** to **run the browsers**." | 默认情况下，**该 Docker 镜像会使用 `root` 用户**来**运行浏览器**。 | [Microsoft, n.d., "Run the image", para. 1](https://playwright.dev/docs/docker#:~:text=By%20default%2C%20the%20Docker%20image%20will%20use%20the) |
| **Chromium sandbox**<br>Chromium 沙箱 | (context) "This will **disable the Chromium sandbox** which is **not available with root**." | （语境）这会**禁用 Chromium 沙箱**，因为它**在 root 下不可用**。 | [Microsoft, n.d., "Run the image", para. 1](https://playwright.dev/docs/docker#:~:text=This%20will%20disable%20the%20Chromium%20sandbox%20which%20is) |
| **7.1.3 Crawling and scraping**<br>爬取与抓取 | (No definition) | （无定义） | [Microsoft, n.d., "Crawling and scraping", documentation menu](https://playwright.dev/docs/docker) |
| **seccomp_profile.json**<br>seccomp 配置文件 | "This is **a default Docker seccomp profile** with **extra user namespace cloning permissions**:" | 这是**一个默认的 Docker seccomp 配置文件**，带有**额外的用户命名空间克隆权限**： | [Microsoft, n.d., "Crawling and scraping", para. 2](https://playwright.dev/docs/docker#:~:text=This%20is%20a%20default%20Docker%20seccomp%20profile%20with) |
| **7.1.4 Recommended Docker Configuration**<br>推荐的 Docker 配置 | (No definition) | （无定义） | [Microsoft, n.d., "Recommended Docker Configuration", documentation menu](https://playwright.dev/docs/docker) |
| **`--init`**<br>`--init` 标志 | "Using **`--init`** Docker flag is recommended to **avoid special treatment for processes with PID=1**." | 推荐使用 **`--init`** 这个 Docker 标志，以**避免对 PID=1 的进程做特殊处理**。 | [Microsoft, n.d., "Recommended Docker Configuration", item 1](https://playwright.dev/docs/docker#:~:text=Using%20--init%20Docker%20flag%20is%20recommended%20to%20avoid) |
| **`--ipc=host`**<br>`--ipc=host` 标志 | "Using **`--ipc=host`** is recommended when using Chromium. Without it, **Chromium can run out of memory and crash**." | 使用 Chromium 时推荐使用 **`--ipc=host`**。没有它，**Chromium 可能耗尽内存并崩溃**。 | [Microsoft, n.d., "Recommended Docker Configuration", item 2](https://playwright.dev/docs/docker#:~:text=Using%20--ipc%3Dhost%20is%20recommended%20when%20using%20Chromium.%20Without) |
| **`--cap-add=SYS_ADMIN`**<br>`--cap-add=SYS_ADMIN` 标志 | "**If seeing weird errors when launching Chromium**, try running your container with **`docker run --cap-add=SYS_ADMIN`** when developing locally." | **如果启动 Chromium 时出现奇怪的错误**，本地开发时可尝试用 **`docker run --cap-add=SYS_ADMIN`** 运行容器。 | [Microsoft, n.d., "Recommended Docker Configuration", item 3](https://playwright.dev/docs/docker#:~:text=If%20seeing%20weird%20errors%20when%20launching%20Chromium%2C%20try) |
| **7.1.5 Remote Connection**<br>远程连接 | (No definition) | （无定义） | [Microsoft, n.d., "Remote Connection", documentation menu](https://playwright.dev/docs/docker) |
| **Playwright Server**<br>Playwright 服务器 | "You can run **Playwright Server in Docker** while keeping **your tests running on the host system or another machine**." | 你可以**在 Docker 中运行 Playwright Server**，同时让**测试在主机系统或另一台机器上运行**。 | [Microsoft, n.d., "Remote Connection", para. 1](https://playwright.dev/docs/docker#:~:text=You%20can%20run%20Playwright%20Server%20in%20Docker%20while) |
| **7.1.6 Connecting using noVNC and GitHub Codespaces**<br>使用 noVNC 和 GitHub Codespaces 连接 | (No definition) | （无定义） | [Microsoft, n.d., "Connecting using noVNC and GitHub Codespaces", documentation menu](https://playwright.dev/docs/docker) |
| **`noVNC` viewer**<br>noVNC 查看器 | "For Docker and GitHub Codespaces environments, you can view and generate tests using **the `noVNC` viewer** built into **the Docker image**." | 在 Docker 和 GitHub Codespaces 环境中，你可以使用 **`noVNC` 查看器**（内置于 **Docker 镜像**中）来查看和生成测试。 | [Microsoft, n.d., "Connecting using noVNC and GitHub Codespaces", para. 1](https://playwright.dev/docs/docker#:~:text=For%20Docker%20and%20GitHub%20Codespaces%20environments%2C%20you%20can) |

## References

Microsoft. (n.d.). *Docker*. Playwright. Retrieved December 10, 2026, from <https://playwright.dev/docs/docker>
