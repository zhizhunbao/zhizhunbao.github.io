---
title: "3.4.3 Features"
description: "Docker, 3.4.3 Features: 3.4.3.1 Networking, 3.4.3.2 GPU support, 3.4.3.3 USB/IP support, 3.4.3.4 Synchronized file shares, 3.4.3.5 containerd image store, 3.4.3.6 Wasm workloads, 3.4.3.7 Docker Desktop CLI, 3.4.3.8 Virtual Machine Manager, 3.4.3.9 WSL."
ms.date: 2026-12-10
---

# 3.4.3 Features

## Classification

![3.4.3 Features: the Features menu of Docker Desktop, in menu order and numbered here, each group with its pages, in Docker.](media/desktop-features.png)

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **3.4.3 Features**<br>功能 | (No definition) | （无定义） | [Docker Inc., n.d.-d, "Features", documentation menu](https://docs.docker.com/desktop/features/networking/) |
| **[3.4.3.1 Networking](networking/index.md)**<br>网络 | (context) "**Docker Desktop runs the Docker Engine** inside **a lightweight Linux virtual machine** (VM)." | （语境）**Docker Desktop 运行 Docker Engine**，位于**一台轻量级 Linux 虚拟机**（VM）中。 | [Docker Inc., n.d.-d, "Overview", para. 1](https://docs.docker.com/desktop/features/networking/#:~:text=Docker%20Desktop%20runs%20the%20Docker%20Engine%20inside%20a) |
| **[3.4.3.2 GPU support](gpu.md)**<br>GPU 支持 | (context) "**Docker Desktop for Windows supports NVIDIA GPU Paravirtualization** (GPU-PV) on NVIDIA GPUs, allowing **containers to access GPU resources** for compute-intensive workloads like AI, machine learning, or video processing." | （语境）**Docker Desktop for Windows 支持 NVIDIA GPU 半虚拟化**（GPU-PV），用于 NVIDIA GPU，使**容器能够访问 GPU 资源**，以运行 AI、机器学习或视频处理等计算密集型工作负载。 | [Docker Inc., n.d.-c, "GPU support with Docker Desktop for Windows", para. 1](https://docs.docker.com/desktop/features/gpu/#:~:text=Docker%20Desktop%20for%20Windows%20supports%20NVIDIA%20GPU%20Paravirtualization) |
| **[3.4.3.3 USB/IP support](usbip.md)**<br>USB/IP 支持 | "**USB/IP** enables you to **share USB devices over the network**, which can then be accessed from within Docker containers." | **USB/IP** 让你能够**通过网络共享 USB 设备**，之后可在 Docker 容器内访问这些设备。 | [Docker Inc., n.d.-g, "USB/IP support", para. 1](https://docs.docker.com/desktop/features/usbip/#:~:text=USB%2FIP%20enables%20you%20to%20share%20USB%20devices%20over) |
| **[3.4.3.4 Synchronized file shares](synchronized-file-sharing.md)**<br>同步文件共享 | "Synchronized file shares is **an alternative file sharing mechanism** that provides fast and flexible host-to-VM file sharing, **enhancing bind mount performance** through the use of synchronized filesystem caches." | 同步文件共享是**一种替代的文件共享机制**，提供快速灵活的主机到虚拟机文件共享，并借助同步的文件系统缓存**提升绑定挂载性能**。 | [Docker Inc., n.d.-e, "Synchronized file shares", para. 1](https://docs.docker.com/desktop/features/synchronized-file-sharing/#:~:text=Synchronized%20file%20shares%20is%20an%20alternative%20file%20sharing) |
| **[3.4.3.5 containerd image store](containerd.md)**<br>containerd 镜像存储 | (context) "**The image store** is the component responsible for **pushing, pulling, and storing images** on your filesystem." | （语境）**镜像存储**是负责在你的文件系统上**推送、拉取和存储镜像**的组件。 | [Docker Inc., n.d.-a, "containerd image store", para. 1](https://docs.docker.com/desktop/features/containerd/#:~:text=The%20image%20store%20is%20the%20component%20responsible%20for) |
| **[3.4.3.6 Wasm workloads](wasm.md)**<br>Wasm 工作负载 | (context) "**WebAssembly (Wasm)** is **a fast, light alternative** to Linux and Windows containers." | （语境）**WebAssembly**（Wasm）是 Linux 和 Windows 容器的**一种快速、轻量的替代方案**。 | [Docker Inc., n.d.-i, "Wasm workloads", para. 1](https://docs.docker.com/desktop/features/wasm/#:~:text=WebAssembly%20%28Wasm%29%20is%20a%20fast%2C%20light%20alternative%20to) |
| **[3.4.3.7 Docker Desktop CLI](desktop-cli.md)**<br>Docker Desktop CLI | "**The Docker Desktop CLI** lets you perform key operations such as starting, stopping, restarting, and updating Docker Desktop **directly from the command line**." | **Docker Desktop CLI** 让你能**直接在命令行中**执行启动、停止、重启和更新 Docker Desktop 等关键操作。 | [Docker Inc., n.d.-f, "Docker Desktop CLI", para. 1](https://docs.docker.com/desktop/features/desktop-cli/#:~:text=The%20Docker%20Desktop%20CLI%20lets%20you%20perform%20key) |
| **[3.4.3.8 Virtual Machine Manager](vmm.md)**<br>虚拟机管理器 | (context) "Docker Desktop supports **multiple Virtual Machine Managers (VMMs)** to **power the Linux VM that runs containers**." | （语境）Docker Desktop 支持**多种虚拟机管理器**（VMM），用来**驱动运行容器的 Linux 虚拟机**。 | [Docker Inc., n.d.-h, "Virtual Machine Manager", para. 1](https://docs.docker.com/desktop/features/vmm/#:~:text=Docker%20Desktop%20supports%20multiple%20Virtual%20Machine%20Managers%20%28VMMs%29) |
| **[3.4.3.9 WSL](wsl/index.md)**<br>WSL | "**Windows Subsystem for Linux (WSL) 2** is **a full Linux kernel built by Microsoft** that lets Linux distributions run without managing virtual machines." | **适用于 Linux 的 Windows 子系统**（WSL）2 是**由 Microsoft 构建的完整 Linux 内核**，让 Linux 发行版无需管理虚拟机即可运行。 | [Docker Inc., n.d.-b, "Docker Desktop WSL 2 backend on Windows", para. 1](https://docs.docker.com/desktop/features/wsl/#:~:text=Windows%20Subsystem%20for%20Linux%20%28WSL%29%202%20is%20a) |

## References

Docker Inc. (n.d.-a). *containerd image store*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/desktop/features/containerd/>

Docker Inc. (n.d.-b). *Docker Desktop WSL 2 backend on Windows*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/desktop/features/wsl/>

Docker Inc. (n.d.-c). *GPU support in Docker Desktop for Windows*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/desktop/features/gpu/>

Docker Inc. (n.d.-d). *Networking on Docker Desktop*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/desktop/features/networking/>

Docker Inc. (n.d.-e). *Synchronized file shares*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/desktop/features/synchronized-file-sharing/>

Docker Inc. (n.d.-f). *Use the Docker Desktop CLI*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/desktop/features/desktop-cli/>

Docker Inc. (n.d.-g). *Using USB/IP with Docker Desktop*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/desktop/features/usbip/>

Docker Inc. (n.d.-h). *Virtual Machine Manager*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/desktop/features/vmm/>

Docker Inc. (n.d.-i). *Wasm workloads*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/desktop/features/wasm/>
