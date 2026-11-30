---
title: "How to Install the PostgreSQL Client on RedHat/CentOS"
description: "Install only the psql client libraries on a RHEL/CentOS host and verify connectivity to a remote PostgreSQL server."
categories: [postgres, linux]
---

Often you only need to *query* a PostgreSQL server from another machine, such as an ETL box or a bastion host, without installing the full database server. Here is the quickest way to get just the client on RedHat/CentOS.

## 1. Install the client

Match the client major version to your server. My server runs PostgreSQL 11:

```bash
yum -y install postgresql11 && yum clean all
```

## 2. Test the connection

```bash
export PGPASSWORD='your-db-password'   # or use ~/.pgpass (recommended)
psql -U username -p 5430 --host your-postgres-server -d yourdb \
     --command 'select * from your_table limit 10'
```

If everything is set up correctly you'll see the result set printed in the console.

> **Note:** make sure the firewall / security group between the client host and the PostgreSQL server allows traffic on the database port (5430 in this example, 5432 by default).

**Tip:** rather than exporting the password in your shell, store it in `~/.pgpass` with `chmod 600`, so it never ends up in your shell history.
