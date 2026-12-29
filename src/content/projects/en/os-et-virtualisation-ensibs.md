---
title: OS and virtualization
description: C programs on processes, inodes and shared memory on Linux, written for the final project of the 5th-semester OS and virtualization course at ENSIBS.
status: live
technologies: ["C", "Linux"]
githubUrl: "https://github.com/Melvyn-Bariou/os-et-virtualisation-ensibs"
order: 2
featured: true
---

## About the project

These programs were written for the final project of the **OS and virtualization** course in the 5th semester at ENSIBS. They explore three Linux mechanisms: processes, the file system and inter-process communication.

### 1. Zombies and signals

`generation-zombies.c` creates zombie processes in a loop. `kill-zombies-signal-autre.c` reaps them when it receives `SIGUSR1`: the signal targets the parent process, not the zombies.

### 2. Inodes and blocks

`program-gestion-inode.c` compares two cases: one large JPEG file (data versus disk space used) and many small files (inode consumption). The gap between theory and reality in the second case comes from the inode table, which is allocated when the disk is formatted and is not counted in `st_blocks`.

### 3. Shared memory (IPC)

`corruption-cible` prints a shared memory segment in a loop, and `corruption-attaquant` overflows it with `strcpy`. The target shows the corruption in real time, while the system stays stable.

### Tech stack

- **Language**: C (compiled with `clang` or `gcc`)
- **System**: Linux (signals, inodes, System V shared memory)
