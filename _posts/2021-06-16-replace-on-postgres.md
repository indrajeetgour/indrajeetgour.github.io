---
title: "How to Replace Part of a Column's Value in PostgreSQL"
description: "Use UPDATE with REPLACE() to change a substring inside a column without touching the rest of the value."
categories: [postgres, sql]
---

Sometimes you need to update only *part* of a column's value, not the whole field.

Say we want to replace every occurrence of `indrajeet` with `prabodha` in the `name` column of table `xyz`, leaving the rest of each value untouched.

## The query

Combine `UPDATE` with the `REPLACE()` function:

```sql
UPDATE xyz
SET    name = REPLACE(name, 'indrajeet', 'prabodha')
WHERE  name LIKE '%indrajeet%';
```

The `WHERE` clause isn't strictly required, but it limits the update to rows that actually change, which is faster on large tables and avoids creating needless row versions (and WAL).

## Before you run it

- Preview the effect first:

  ```sql
  SELECT name, REPLACE(name, 'indrajeet', 'prabodha') AS new_name
  FROM   xyz
  WHERE  name LIKE '%indrajeet%';
  ```

- Wrap it in a transaction (`BEGIN; … COMMIT;`) so you can `ROLLBACK` if the result isn't what you expected.
- `REPLACE()` is case-sensitive. For case-insensitive matching use `regexp_replace(name, 'indrajeet', 'prabodha', 'gi')`.
