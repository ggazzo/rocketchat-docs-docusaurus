---
title: "Set Up a Custom Domain"
description: "Learn how to configure a custom domain for Rocket Chat Cloud. Ensure secure branding and reliable collaboration."
slug: /docs/set-up-a-custom-domain
sidebar_position: 2
custom_edit_url: null
---

# Set Up a Custom Domain
By default, a Rocket.Chat cloud-hosted workspace uses a `rocket.chat` URL, such as: `your-workspace.rocket.chat`

You can configure a custom domain, such as `chat.example.com`, and use it to access your workspace.

:::note

You must own the domain and have permission to manage its DNS records.

:::

## Configure a custom domain {#configure-a-custom-domain}

1.  Sign in to your [Rocket.Chat Cloud account](https://cloud.rocket.chat/).

2.  From the sidebar, select **Workspaces**, then select the workspace you want to configure.

3.  Next to the workspace’s current URL, select **Edit** to open the **DNS Settings** panel.

    ![Edit option next to the workspace URL](/img/d360/image%28329%29.png)

4.  Under **Use default URL**, you can see the workspace’s current `rocket.chat` URL.

    ![Use default URL option in DNS Settings](/img/d360/image%28330%29.png)

5.  Select **Use custom domain**.

6.  In **Set new domain**, enter the domain you want to use to access the workspace, for example, `chat.example.com`. Enter only the domain. Do not include `https://` or a path.

    ![Set new domain field](/img/d360/image%28331%29.png)

7.  Under **Create CNAME record**, copy the displayed Rocket.Chat URL. You will use this value as the target of your CNAME record.

    ![Create CNAME record section with the Rocket.Chat URL](/img/d360/image%28332%29.png)

8.  Sign in to the service that manages the DNS records for your domain. This may be your domain registrar or a separate DNS provider, such as Cloudflare.

9.  Create a CNAME record using the following values:

    |                     |                                                            |
    |---------------------|------------------------------------------------------------|
    | Setting             | Value                                                      |
    | **Type**            | `CNAME`                                                    |
    | **Name or host**    | The subdomain you entered, such as `chat`                  |
    | **Target or value** | The Rocket.Chat URL copied from the **DNS Settings** panel |
    | **TTL**             | Use your DNS provider’s default value                      |

10. Return to the **DNS Settings** panel in Rocket.Chat Cloud and select **Save**.

Your custom domain shows a pending status while Rocket.Chat verifies the DNS configuration. DNS changes can take up to 24 hours to propagate. After verification succeeds, Rocket.Chat Cloud sends you a confirmation email, and you can access the workspace through the custom domain.

------------------------------------------------------------------------

## Use the default Rocket.Chat URL {#use-the-default-rocketchat-url}

The **Use default URL** option displays the original workspace URL assigned by Rocket.Chat, such as `your-workspace.rocket.chat`.

To stop using the custom domain and return to this URL:

1.  Open the workspace’s **DNS Settings**.

2.  Select **Use default URL**.

3.  Select **Save**.

## Next steps {#next-steps}

To view invoices and manage payment methods for your Cloud account, see [Invoices and Payment Methods](/docs/invoices-and-payment-methods).
