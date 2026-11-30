---
title: "Export and Import Connections in SQL Workbench/J"
description: "Move all your SQL Workbench/J connection profiles, drivers and settings to a new machine by copying one folder."
categories: [productivity, sql]
---

As a data engineer I work with a lot of databases, and my tool of choice is **SQL Workbench/J**: open source, fast, free, and it speaks to almost any JDBC database.

I recently had to switch laptops and wanted to bring my entire workspace (dozens of connection profiles, drivers and settings) along without re-creating them by hand. The answer turned out to be simple.

## Where the settings live

By default all client settings are stored in:

```text
C:\Users\<YOUR-USER>\.sqlworkbench
```

(On macOS/Linux it's `~/.sqlworkbench`.)

## Moving to a new machine

Copy the **entire contents** of that directory into the same location on the new workstation. Mine looks like this:

![Contents of the .sqlworkbench configuration directory]({{ site.baseurl }}/assets/images/sql-workbeachj-config-dir.png)

The important files are:

- `WbProfiles.xml`: your connection profiles
- `WbDrivers.xml`: JDBC driver definitions
- `workbench.settings`: application preferences

> **Heads-up:** saved passwords travel with `WbProfiles.xml`. Treat the folder as sensitive and don't commit it to a repository.

For details on every file, see the [official documentation](https://www.sql-workbench.eu/manual/install.html#config-dir).

Hopefully this makes your life one brick easier. More small productivity tips coming soon!
