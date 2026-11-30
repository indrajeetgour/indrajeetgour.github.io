---
title: "Skip the SSH Host-Key Fingerprint Prompt (Safely)"
description: "Automate SSH into freshly provisioned servers without the 'Are you sure you want to continue connecting?' prompt, and keep it safe."
categories: [linux, automation]
---

When I automate work across servers, I SSH into them through small shell aliases and functions. On every *new* host, though, SSH stops and asks:

```text
ECDSA key fingerprint is SHA256:h8OCcT7dX+z8CmGFjSixDAyfgrvysfxaVczgfA8HFvA.
Are you sure you want to continue connecting (yes/no/[fingerprint])?
```

This breaks non-interactive scripts. Here's how to get rid of it.

## The config

Create `~/.ssh/config` if it doesn't exist yet, and add a block for the hosts you trust:

```text
# Freshly provisioned internal hosts: accept new keys automatically
Host 10.0.* *.internal.example.com
    StrictHostKeyChecking accept-new
```

`accept-new` (OpenSSH 7.6+) automatically trusts a host the **first** time you connect and saves its key to `~/.ssh/known_hosts`. If that key ever *changes* later, SSH still refuses to connect. You lose the prompt, not the protection.

Now any `ssh`, `scp` or `rsync` to those hosts runs without stopping for input.

## A word on `StrictHostKeyChecking no`

You'll often see `Host *` with `StrictHostKeyChecking no` suggested online. Avoid it: it disables host-key verification for **every** server and opens the door to man-in-the-middle attacks. Scope the setting to the hosts you actually manage, and prefer `accept-new` over `no`.

For short-lived, disposable machines (CI runners, throwaway VMs) you can also avoid polluting `known_hosts`:

```text
Host ephemeral-*
    StrictHostKeyChecking accept-new
    UserKnownHostsFile /dev/null
```

In a follow-up post I'll share the small SSH helper functions I use day to day. Thanks for reading!
