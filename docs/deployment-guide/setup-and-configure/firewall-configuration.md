---
title: "Firewall Configuration"
description: "Learn how to configure firewalls for Rocket Chat. Ensure secure communications, zero-trust security, and reliable collaboration across cloud or on-prem deployments."
slug: /docs/firewall-configuration
sidebar_position: 4
custom_edit_url: null
---

# Firewall Configuration
If your server is running behind a firewall, you may need to configure it to allow traffic on the ports and domains that Rocket.Chat requires. This page covers port access and the URLs that must be whitelisted for Rocket.Chat Cloud services to function correctly.

## Allow traffic on port 3000 {#allow-traffic-on-port-3000}

If you are using `firewalld`, run the following commands to allow traffic on Rocket.Chat's default port:

```
sudo firewall-cmd --permanent --add-port=3000/tcp
sudo systemctl reload firewalld
```

After reloading the firewall configuration, Rocket.Chat can accept incoming connections on port 3000.

------------------------------------------------------------------------

## Whitelisting Rocket.Chat Cloud URLs {#whitelisting-rocketchat-cloud-urls}

To enable integration with Rocket.Chat Cloud services, your firewall or network security configuration must allow outbound access to specific Rocket.Chat domains. The required domains depend on the services and features enabled in your workspace.

|                            |                                                                                                                                                                 |
|----------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| URL                        | Purpose                                                                                                                                                         |
| `cloud.rocket.chat`        | Required for workspace registration, client authentication, license synchronization, and cloud communications.                                                  |
| `marketplace.rocket.chat`  | List and install [marketplace apps.](/docs/rocketchat-marketplace)                                                                                              |
| `releases.rocket.chat`     | Check for new Rocket.Chat versions.                                                                                                                             |
| `billing.rocket.chat`      | Handles subscription management and billing operations                                                                                                          |
| `gateway.rocket.chat`      | Used by Rocket.Chat servers to send mobile push notifications through Rocket.Chat Cloud. The mobile apps themselves connect only to Apple/Google push services. |
| `omni-gateway.rocket.chat` | Gateway for [omnichannel apps](https://docs.rocket.chat/docs/omnichannel-apps) (e.g., WhatsApp, Facebook, Instagram, Telegram).                                                         |
| `collector.rocket.chat`    | Collects usage statistics. Community workspaces must allow access to this service or the workspace enters read-only mode.                                       |
| `nps.rocket.chat`          | NPS (Net Promoter Score) collector.                                                                                                                             |

Workspaces running in air-gapped or restricted network environments require a [premium plan](/docs/our-plans). If outbound connections to Rocket.Chat Cloud services are blocked, some features above may be unavailable.
