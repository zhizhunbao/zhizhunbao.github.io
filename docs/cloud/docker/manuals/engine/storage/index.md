---
title: "3.5.2 Storage"
description: "Docker, 3.5.2 Storage: 3.5.2.0 Introduction, 3.5.2.1 Volumes, 3.5.2.2 Bind mounts, 3.5.2.3 tmpfs mounts, 3.5.2.4 Image mounts, 3.5.2.5 Storage drivers, 3.5.2.6 containerd image store."
ms.date: 2026-12-10
---

# 3.5.2 Storage

## Classification

![3.5.2 Storage: the opening of its page with its terms, then its pages from the Storage menu, in menu order and numbered here, each group with its pages, in Docker.](media/engine-storage.png)

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **3.5.2 Storage**<br>存储 | (No definition) | （无定义） | [Docker Inc., n.d.-d, "Storage", documentation menu](https://docs.docker.com/engine/storage/) |
| **3.5.2.0 Introduction**<br>简介 | (No definition) | （无定义） | [Docker Inc., n.d.-d, "Storage", opening](https://docs.docker.com/engine/storage/) |
| **container data persistence**<br>容器数据持久化 | "Container data persistence (this page): How to **store application data outside containers** using **volumes, bind mounts, and tmpfs mounts**." | 容器数据持久化（本页）：如何**把应用数据存放在容器之外**，使用**卷、绑定挂载和 tmpfs 挂载**。 | [Docker Inc., n.d.-d, "Storage", para. 2](https://docs.docker.com/engine/storage/#:~:text=Container%20data%20persistence%20%28this%20page%29%3A%20How%20to%20store) |
| **daemon storage backends**<br>守护进程存储后端 | "Daemon storage backends (containerd image store and storage drivers): How the daemon stores **image layers** and **container writable layers** on disk." | 守护进程存储后端（containerd 镜像存储和存储驱动）：守护进程如何把**镜像层**和**容器可写层**存到磁盘上。 | [Docker Inc., n.d.-d, "Storage", para. 3](https://docs.docker.com/engine/storage/#:~:text=Daemon%20storage%20backends%20%28containerd%20image%20store%20and%20storage) |
| **writable container layer**<br>可写容器层 | "By default **all files created inside a container** are stored on **a writable container layer** that sits on top of the read-only, immutable image layers." | 默认情况下，**在容器内创建的所有文件**都存放在**可写容器层**上，该层位于只读、不可变的镜像层之上。 | [Docker Inc., n.d.-d, "Container layer basics", para. 1](https://docs.docker.com/engine/storage/#:~:text=By%20default%20all%20files%20created%20inside%20a%20container) |
| **storage mounts**<br>存储挂载 | (context) "Docker supports the following types of **storage mounts** for **storing data outside of the writable layer** of the container:" | （语境）Docker 支持以下几类**存储挂载**，用于**在容器的可写层之外存储数据**： | [Docker Inc., n.d.-d, "Storage mount options", para. 1](https://docs.docker.com/engine/storage/#:~:text=Docker%20supports%20the%20following%20types%20of%20storage%20mounts) |
| **named pipes**<br>命名管道 | "**Named pipes** can be used for **communication between the Docker host and a container**." | **命名管道**可用于 **Docker 主机与容器之间的通信**。 | [Docker Inc., n.d.-d, "Named pipes", para. 1](https://docs.docker.com/engine/storage/#:~:text=Named%20pipes%20can%20be%20used%20for%20communication%20between) |
| **[3.5.2.1 Volumes](volumes.md)**<br>卷 | "**Volumes** are **persistent data stores** for containers, **created and managed by Docker**." | **卷**是面向容器的**持久数据存储**，**由 Docker 创建和管理**。 | [Docker Inc., n.d.-g, "Volumes", para. 1](https://docs.docker.com/engine/storage/volumes/#:~:text=Volumes%20are%20persistent%20data%20stores%20for%20containers%2C%20created) |
| **[3.5.2.2 Bind mounts](bind-mounts.md)**<br>绑定挂载 | "When you use a bind mount, **a file or directory on the host machine** is **mounted from the host into a container**." | 使用绑定挂载时，**主机上的文件或目录**会被**从主机挂载到容器中**。 | [Docker Inc., n.d.-a, "Bind mounts", para. 1](https://docs.docker.com/engine/storage/bind-mounts/#:~:text=When%20you%20use%20a%20bind%20mount%2C%20a%20file) |
| **[3.5.2.3 tmpfs mounts](tmpfs.md)**<br>tmpfs 挂载 | "As opposed to volumes and bind mounts, **a tmpfs mount is temporary**, and **only persisted in the host memory**." | 与卷和绑定挂载不同，**tmpfs 挂载是临时的**，并且**只保存在主机内存中**。 | [Docker Inc., n.d.-f, "tmpfs mounts", para. 3](https://docs.docker.com/engine/storage/tmpfs/#:~:text=As%20opposed%20to%20volumes%20and%20bind%20mounts%2C%20a) |
| **[3.5.2.4 Image mounts](image-mounts.md)**<br>镜像挂载 | "When you use an image mount, **the filesystem of a second image** is **mounted into the container** at a path you choose." | 使用镜像挂载时，**另一个镜像的文件系统**会被**挂载到容器中**你选定的路径上。 | [Docker Inc., n.d.-c, "Image mounts", para. 2](https://docs.docker.com/engine/storage/image-mounts/#:~:text=When%20you%20use%20an%20image%20mount%2C%20the%20filesystem) |
| **[3.5.2.5 Storage drivers](drivers/index.md)**<br>存储驱动 | "Docker uses **storage drivers** to **store image layers**, and to **store data in the writable layer** of a container." | Docker 用**存储驱动**来**存储镜像层**，以及**把数据存入容器的可写层**。 | [Docker Inc., n.d.-e, "Storage drivers versus Docker volumes", para. 1](https://docs.docker.com/engine/storage/drivers/#:~:text=Docker%20uses%20storage%20drivers%20to%20store%20image%20layers%2C) |
| **[3.5.2.6 containerd image store](containerd.md)**<br>containerd 镜像存储 | "The **containerd image store** is **the default storage backend** for **Docker Engine 29.0 and later** on fresh installations." | **containerd 镜像存储**是**默认存储后端**，适用于全新安装的 **Docker Engine 29.0 及以后版本**。 | [Docker Inc., n.d.-b, "containerd image store with Docker Engine", para. 1](https://docs.docker.com/engine/storage/containerd/#:~:text=The%20containerd%20image%20store%20is%20the%20default%20storage) |

## References

Docker Inc. (n.d.-a). *Bind mounts*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/engine/storage/bind-mounts/>

Docker Inc. (n.d.-b). *containerd image store with Docker Engine*. Docker Docs. Retrieved November 2, 2026, from <https://docs.docker.com/engine/storage/containerd/>

Docker Inc. (n.d.-c). *Image mounts*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/engine/storage/image-mounts/>

Docker Inc. (n.d.-d). *Storage*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/engine/storage/>

Docker Inc. (n.d.-e). *Storage drivers*. Docker Docs. Retrieved November 2, 2026, from <https://docs.docker.com/engine/storage/drivers/>

Docker Inc. (n.d.-f). *tmpfs mounts*. Docker Docs. Retrieved December 10, 2026, from <https://docs.docker.com/engine/storage/tmpfs/>

Docker Inc. (n.d.-g). *Volumes*. Docker Docs. Retrieved November 2, 2026, from <https://docs.docker.com/engine/storage/volumes/>
