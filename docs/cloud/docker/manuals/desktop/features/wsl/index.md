---
title: "3.4.3.9 WSL"
description: "Docker, 3.4.3.9 WSL: 3.4.3.9.0 Introduction, 3.4.3.9.1 Best practices, 3.4.3.9.2 Custom kernels, 3.4.3.9.3 Use WSL."
ms.date: 2026-12-10
---

# 3.4.3.9 WSL

## Classification

![3.4.3.9 WSL: the opening of its page with its terms, then its pages from the WSL menu, in menu order and numbered here, in Docker.](media/desktop-features-wsl.png)

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **3.4.3.9 WSL**<br>WSL | (No definition) | （无定义） | [Docker Inc., n.d.-b, "WSL", documentation menu](https://docs.docker.com/desktop/features/wsl/) |
| **3.4.3.9.0 Introduction**<br>简介 | (No definition) | （无定义） | [Docker Inc., n.d.-b, "Docker Desktop WSL 2 backend on Windows", opening](https://docs.docker.com/desktop/features/wsl/) |
| **WSL 2**<br>WSL 2 | "**Windows Subsystem for Linux (WSL) 2** is **a full Linux kernel built by Microsoft** that lets Linux distributions run without managing virtual machines." | **适用于 Linux 的 Windows 子系统**（WSL）2 是**由 Microsoft 构建的完整 Linux 内核**，让 Linux 发行版无需管理虚拟机即可运行。 | [Docker Inc., n.d.-b, "Docker Desktop WSL 2 backend on Windows", para. 1](https://docs.docker.com/desktop/features/wsl/#:~:text=Windows%20Subsystem%20for%20Linux%20%28WSL%29%202%20is%20a) |
| **dynamic memory allocation**<br>动态内存分配 | (context) "Because WSL 2 uses **dynamic memory allocation**, Docker Desktop requests **only the CPU and memory it actually needs** — freeing resources for the rest of your system, while still letting memory-intensive tasks such as multi-stage image builds run at full speed." | （语境）由于 WSL 2 使用**动态内存分配**，Docker Desktop 只请求**它实际需要的 CPU 和内存**——为系统其余部分释放资源，同时仍让多阶段镜像构建这类内存密集型任务全速运行。 | [Docker Inc., n.d.-b, "Docker Desktop WSL 2 backend on Windows", para. 2](https://docs.docker.com/desktop/features/wsl/#:~:text=Because%20WSL%202%20uses%20dynamic%20memory%20allocation%2C%20Docker) |
| **autoMemoryReclaim**<br>自动回收内存 | "This setting allows **Windows to reclaim unused memory** from **the WSL virtual machine**, preventing the Linux kernel's page cache from holding onto large amounts of RAM after container image builds complete." | 该设置允许 **Windows 回收未使用的内存**，来自 **WSL 虚拟机**，防止 Linux 内核的页缓存在容器镜像构建完成后长期占用大量内存。 | [Docker Inc., n.d.-b, "Prerequisites", tip](https://docs.docker.com/desktop/features/wsl/#:~:text=This%20setting%20allows%20Windows%20to%20reclaim%20unused%20memory) |
| **WSL 2 engine**<br>WSL 2 引擎 | (context) "By default, Docker Desktop stores **the data for the WSL 2 engine** at **`C:\Users\[USERNAME]\AppData\Local\Docker\wsl`**." | （语境）默认情况下，Docker Desktop 把 **WSL 2 引擎的数据**存放在 **`C:\Users\[USERNAME]\AppData\Local\Docker\wsl`**。 | [Docker Inc., n.d.-b, "Turn on Docker Desktop WSL 2", tip](https://docs.docker.com/desktop/features/wsl/#:~:text=By%20default%2C%20Docker%20Desktop%20stores%20the%20data%20for) |
| **WSL integration**<br>WSL 集成 | "However, **enabling WSL integration for a distribution** gives you **direct access to `docker` commands** from that distribution's terminal — which is useful for Linux-native development workflows." | 不过，**为某个发行版启用 WSL 集成**能让你从该发行版的终端**直接使用 `docker` 命令**——这对 Linux 原生开发工作流很有用。 | [Docker Inc., n.d.-b, "Enable Docker in a WSL 2 distribution", para. 1](https://docs.docker.com/desktop/features/wsl/#:~:text=However%2C%20enabling%20WSL%20integration%20for%20a%20distribution%20gives) |
| **`wsl.exe -l -v`**<br>查看 WSL 模式 | (context) "To **check** the **WSL mode**, run:" | （语境）要**检查**所用的 **WSL 模式**，运行： | [Docker Inc., n.d.-b, "Enable Docker in a WSL 2 distribution", step 1](https://docs.docker.com/desktop/features/wsl/#:~:text=To%20check%20the%20WSL%20mode%2C%20run%3A) |
| **`wsl.exe --set-version`**<br>设置发行版版本 | (context) "To **upgrade the Linux distribution** to **v2**, run:" | （语境）要把 **Linux 发行版升级**到 **v2**，运行： | [Docker Inc., n.d.-b, "Enable Docker in a WSL 2 distribution", step 1](https://docs.docker.com/desktop/features/wsl/#:~:text=To%20upgrade%20the%20Linux%20distribution%20to%20v2%2C%20run%3A) |
| **`wsl.exe --set-default-version`**<br>设置默认版本 | (context) "To **set v2 as the default version** for **future installations**, run:" | （语境）要把 **v2 设为默认版本**，用于**今后的安装**，运行： | [Docker Inc., n.d.-b, "Enable Docker in a WSL 2 distribution", step 1](https://docs.docker.com/desktop/features/wsl/#:~:text=To%20set%20v2%20as%20the%20default%20version%20for) |
| **`wsl.exe --set-default`**<br>设置默认发行版 | (context) "To **change** your **default WSL distribution**, run:" | （语境）要**更改**你的**默认 WSL 发行版**，运行： | [Docker Inc., n.d.-b, "Enable Docker in a WSL 2 distribution", step 2](https://docs.docker.com/desktop/features/wsl/#:~:text=To%20change%20your%20default%20WSL%20distribution%2C%20run%3A) |
| **WSL interop**<br>WSL 互操作 | (context) "In a WSL 2 distribution, **the `docker` and `docker compose` commands** run the Windows `docker.exe` that comes with Docker Desktop, **through WSL interop**." | （语境）在 WSL 2 发行版中，**`docker` 和 `docker compose` 命令**会**通过 WSL 互操作**运行 Docker Desktop 自带的 Windows `docker.exe`。 | [Docker Inc., n.d.-b, "Use Docker from WSL distributions with Docker VMM", para. 2](https://docs.docker.com/desktop/features/wsl/#:~:text=In%20a%20WSL%202%20distribution%2C%20the%20docker%20and) |
| **`wsl --shutdown`**<br>关闭 WSL | (context) "If WSL was already running when you installed Docker Desktop, run **`wsl --shutdown`** so that **your distributions pick up the updated Windows `PATH`**." | （语境）如果安装 Docker Desktop 时 WSL 已在运行，请运行 **`wsl --shutdown`**，让**你的发行版读取更新后的 Windows `PATH`**。 | [Docker Inc., n.d.-b, "Requirements", para. 1](https://docs.docker.com/desktop/features/wsl/#:~:text=If%20WSL%20was%20already%20running%20when%20you%20installed) |
| **`docker-desktop` WSL distribution**<br>`docker-desktop` WSL 发行版 | "Docker Desktop runs inside **its own `docker-desktop` WSL distribution**, **isolated from other distributions** in the same way any two WSL distributions are isolated from each other." | Docker Desktop 运行在**它自己的 `docker-desktop` WSL 发行版**中，**与其他发行版隔离**，方式与任意两个 WSL 发行版之间的隔离相同。 | [Docker Inc., n.d.-b, "WSL 2 security in Docker Desktop", para. 2](https://docs.docker.com/desktop/features/wsl/#:~:text=Docker%20Desktop%20runs%20inside%20its%20own%20docker-desktop%20WSL) |
| **`\\wsl$`**<br>`\\wsl$` | "Its file system is accessible from **the Windows host `\\wsl$`**, meaning **Windows processes can read and modify files within WSL**." | 它的文件系统可从 **Windows 主机的 `\\wsl$`** 访问，这意味着 **Windows 进程可以读取和修改 WSL 内的文件**。 | [Docker Inc., n.d.-b, "WSL 2 security in Docker Desktop", para. 3](https://docs.docker.com/desktop/features/wsl/#:~:text=Its%20file%20system%20is%20accessible%20from%20the%20Windows) |
| **[3.4.3.9.1 Best practices](best-practices.md)**<br>最佳实践 | (No definition) | （无定义） | [Docker Inc., n.d.-b, "Best practices", documentation menu](https://docs.docker.com/desktop/features/wsl/) |
| **[3.4.3.9.2 Custom kernels](custom-kernels.md)**<br>自定义内核 | (context) "**Docker Desktop depends on several kernel features** built into **the default WSL 2 Linux kernel** distributed by Microsoft." | （语境）**Docker Desktop 依赖若干内核功能**，这些功能内置于 Microsoft 分发的**默认 WSL 2 Linux 内核**中。 | [Docker Inc., n.d.-a, "Custom kernels on WSL", para. 1](https://docs.docker.com/desktop/features/wsl/custom-kernels/#:~:text=Docker%20Desktop%20depends%20on%20several%20kernel%20features%20built) |
| **[3.4.3.9.3 Use WSL](use-wsl.md)**<br>使用 WSL | (No definition) | （无定义） | [Docker Inc., n.d.-b, "Use WSL", documentation menu](https://docs.docker.com/desktop/features/wsl/) |

## References

Docker Inc. (n.d.-a). *Custom kernels on WSL*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/desktop/features/wsl/custom-kernels/>

Docker Inc. (n.d.-b). *Docker Desktop WSL 2 backend on Windows*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/desktop/features/wsl/>
