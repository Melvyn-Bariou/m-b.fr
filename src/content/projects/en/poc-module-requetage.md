---
title: Query builder POC
description: A module to build complex data queries without writing SQL, built into a case-management application.
status: live
technologies: ["PHP", "Symfony", "Doctrine", "Twig", "JavaScript", "MySQL"]
githubUrl: "https://github.com/Melvyn-Bariou/poc-module-requetage"
image: "../../../assets/poc-module-requetage-screenshot-1.png"
order: 5
---

## About the project

This proof of concept shows how non-technical users can build **complex data queries** (filters, joins, operations) **without writing SQL**. It is built into a case-management application set in the context of the 2026 FIFA World Cup: accreditations, volunteers, transport, accommodation…

### The query module

- Choose a **starting table** (for example: Case)
- Select the **attributes** to display, including those of related tables
- **Navigate relationships** to reach the attributes of related tables
- **Type-aware filters** (text, list, date, number), **sorting** and **aggregations** (count, sum…)
- Results shown in a dynamic table, with **CSV export**

### How it works

- The interface talks to the backend through **AJAX calls**
- The backend builds the Doctrine/SQL query from a **JSON descriptor** (tables, attributes, filters, sorting, aggregations)
- The descriptor is validated against an **allow-list** of permitted tables and columns
- SQL is generated and run **on the server only**

### Tech stack

- **Backend**: PHP 8.2+, Symfony 7.4, Doctrine ORM
- **Frontend**: Twig, JavaScript (AJAX)
- **Database**: MySQL
