---
title: StegaProjet
description: A Python steganography app that hides text messages inside images, built in high-school computer science (NSI).
status: live
technologies: ["Python", "Tkinter", "PIL"]
githubUrl: "https://github.com/Melvyn-Bariou/StegaProjet"
order: 8
---

## About the project

**StegaProjet** is a steganography application built with Alexis Gandemer for the NSI computer science major (2022-2023 school year). It hides a text message inside an image, and extracts it again.

### How it works

- **GUI module**: a Tkinter interface to pick an image, type the message and run the steganography
- **Image module**: converts the image into a list of its pixels' RGB values
- **Stegano module**: the algorithm, which hides the message in the pixels through bit manipulation

### Tech stack

- **Language**: Python 3
- **Interface**: Tkinter
- **Images**: PIL
