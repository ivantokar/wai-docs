---
title: Projects and groups
description: Registered checkouts and logical project groups.
---

A **registered checkout** is a Git working tree you approved with `wai register --yes`. Linked worktrees of one repository are separate checkouts.

A **group** is a logical set of registered checkouts (for example frontend, backend and infrastructure). A group is only a name: it has no Git repository, and it never registers anything implicitly.

```sh
wai discover ~/Work                 # lists Git checkouts below a folder; registers nothing
wai group create product
wai group add product frontend backend --register --yes
wai group list
wai changes --group product         # one labeled, independent comparison per member
wai search --group product "retry"
wai graph --group product --file src/client.ts
wai group delete product            # deletes the group only
```

`--register` alone is not consent: both `--register` and `--yes` are required to register a new candidate, and a rejected selection changes nothing.

Group views are independent per checkout. Wai never draws a link between two repositories, because no recorded evidence supports one.
