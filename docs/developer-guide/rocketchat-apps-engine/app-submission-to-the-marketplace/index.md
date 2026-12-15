---
title: "App Submission to the Marketplace"
description: "Learn how to submit apps to the Rocket Chat marketplace. Share secure extensions and improve collaboration experiences."
slug: /docs/app-submission-to-the-marketplace
custom_edit_url: null
---

# App Submission to the Marketplace
Now you have finished [creating your Rocket.Chat app](/docs/create-an-app), and successfully tested it locally. Now, you are ready to submit your app to the marketplace for users to explore.

## Prerequisites {#prerequisites}

There are two ways to begin the process of submitting your app, via the [Apps-Engine CLI](/docs/getting-started-with-apps-engine#install-the-appsengine-cli) and via the [Marketplace publisher portal](https://marketplace.rocket.chat/publisher/register). For both these methods, you must have a Marketplace Publisher portal account and a [Rocket.Chat Cloud account](https://cloud.rocket.chat/login).

### Create a Rocket.Chat Cloud account {#create-a-rocketchat-cloud-account}

1.  Go to <https://cloud.rocket.chat/register> to create your Rocket.Chat Cloud account.

2.  Enter your name, email address, and password.

3.  Make sure to accept the Rocket.Chat [terms and conditions](/docs/historical-agreements-and-policy-archive) and [privacy policy](/docs/privacy-policy).

4.  Click **Next**. You are notified that an email has been sent with the confirmation link to sign in to your cloud console.

5.  Next, go to your inbox and confirm your email address by clicking the link we sent.

Your cloud account has been created and is ready to use!

### Create a publisher account {#create-a-publisher-account}

Go to <https://marketplace.rocket.chat/publisher/register> to sign up for your publisher account.![](/img/d360/image%28425%29.png)

After signing up, your publisher developer account is created, as shown below:

![](/img/d360/image%28426%29.png)

The left-hand menu is used to navigate through the portal and manage your account and apps.

### Invite users {#invite-users}

You may want to add and collaborate with your team members on the Publisher portal. To do this, **Owners** can add users via email IDs. The Publisher portal contains three roles as described below:

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="753"><p>Role</p></th>
<th data-colwidth="753"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="753"><p><code>Owner</code></p></td>
<td data-colwidth="753"><p>The <code>owner</code> has the permission to manage everything on the publisher dashboard. It includes managing both apps and other users.</p>
<p>To change the role of another user:</p>
<ul>
<li><p>Click <strong>Change Role</strong> from the <strong>Actions</strong> dropdown across the user in question.</p></li>
<li><p>Select the desired role to change.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="753"><p><code>Developer</code></p></td>
<td data-colwidth="753"><p>Users with the <code>developer</code> role can view everything and update apps. They cannot change the roles or remove another user.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="753"><p><code>Viewer</code></p></td>
<td data-colwidth="753"><p>The <code>viewer</code> role can view everything but cannot update anything.</p></td>
</tr>
</tbody>
</table>

Now let's look at the steps to submit your app via the CLI and the Publisher portal.

## Submit an app via CLI {#submit-an-app-via-cli}

> Submission through the CLI sends the app in a `draft` state. The publisher must access the publisher portal to submit the app.

1.  In the command line, in your app's directory, enter `rc-apps submit`. This packages your app and starts the process of submitting your app for review.

The following questions are displayed on the command line:

1.  **Have you logged into our publisher portal? (Y/n)** : Enter **Y**.

    1.  On your browser, the Rocket.Chat Cloud tab is opened. Click **Authorize** to allow Rocket.Chat Apps CLI to log in with your Rocket.Chat Cloud Account.

    2.  You can close the tab that opens after the authorization is complete.

2.  **Is this a new app? (Y/n)** : Enter **Y** if your app is new and enter **n** if it is not a new app.

    1.  If you enter **n**, the question **What changes were made in this version?** is displayed. Enter the description of the changes to your app.

3.  **Is this app free or will it require payment? (Y/n)** : Enter **Y** if your app is free. If your app is a paid app, you must [add it via the publisher portal](/docs/app-submission-to-the-marketplace#submit-an-app-via-publisher-portal).

4.  **Please select the categories which apply to this app?** : Select the categories your app belongs to, such as **Design**, **Communication**, **Analytics**, and so on.

5.  **Are you ready to submit? (Y/n)** : Enter **Y** to submit the app.

6.  Once your app is submitted, go to the Marketplace Publisher portal. Select **Apps** from the left-hand menu and you can find your app in the **Draft** status.

7.  To view your app details, click the **Actions** drop-down menu and select **View Details**. You can also edit the app details and upload an updated version of the app.

8.  Enter the details about the **Public Changelog** and the **Internal Changelog**.

9.  Now, [enter the app details](/docs/app-submission-to-the-marketplace#enter-the-app-details) and then follow the next steps from that section.

## Submit an app via publisher portal {#submit-an-app-via-publisher-portal}

### Package your app {#package-your-app}

Before submitting your app, you need to package it. Currently, the Rocket.Chat servers and Marketplace allow the submission of `.zip` files. In your app's directory, run the following command:

```
rc-apps package --no-compile
```

This command will package your app and create a zip file in the `dist` folder. Keep in mind that `--no-compile` is necessary because you need to submit the source code of the app to the Marketplace for us to evaluate the code, instead of the compiled code that is used to execute the app in the workspace.

### Add your app {#add-your-app}

To add your app, go to **Apps** → **New App.**

### ![](/img/d360/image%28427%29.png)

### Upload your app package {#upload-your-app-package1}

Drag and drop your app package or browse your app package `.zip` file and click **Next**.

### ![](/img/d360/image%28428%29.png)

### Enter the app details {#enter-the-app-details1}

Add the required information for the app:

- Set your app's name under **App Name**.

- Select a category for your app in the **Categories** drop-down.

- Select a Language for your app in the **Languages** drop-down.

- Click **Next**.

### ![](/img/d360/image%28429%29.png)

### Define the pricing plan {#define-the-pricing-plan1}

After entering your app information, the next step is to define the pricing plan and how users can purchase your app.

- **Purchase Type** - You can choose how you plan to distribute your app. The pricing model has three types, `One-time purchase`, `Subscription`, and `Free`.

- **Price** - Enter the price (USD) that you want to set.

- Click **Next**.

> For a paid app, you must connect with a [Stripe](https://stripe.com/) account before submission. You can find more information at <https://docs.stripe.com/payouts>.

![](/img/d360/image%28431%29.png)

- **One-time Purchase**: Select **One-time Purchase** when you want your app to have a one-off payment. Your users are allowed to use it forever after that payment.

  - **Price:** Enter the price (USD) you want to set.

Your users are allowed to buy the app per workspace. They must purchase the app separately if they have two workspaces and want to use the app in both.

- **Subscription:** Select the **Subscription** purchase type when you want your app to be subscription-based.

  - Click **Add pricing plan.** A **New Pricing Plan** pane appears.

  - Choose a **monthly** or **yearly** subscription.

  - Enter the **price** (USD) you want to set.

  - Set the number of days for the trial plan.

  - Click **Save** **Plan.**

  - Once done, click **Next.**

- **Free**: Choose this pricing type when you want your app available to your users for free.

### Upload screenshots {#upload-screenshots}

- **Screenshot**: Upload some images of your app (1200x600 px, maximum of 5 images).

- **Short description**: Provide your app's description.

- **Privacy policy summary**: Provide your app users with a summary of the app's privacy and data handling policies.

- **Documentation URL**: Provide a link to your app's documentation.

![](/img/d360/image%28432%29.png)

![](/img/d360/image%28433%29.png)

### Submit your app for review {#submit-your-app-for-review}

Your app is almost ready to submit for review.

- Once you have added the required information, click **Submit for Review.** Our team will review your code and send you a status update via email.

## ![](/img/d360/image%28434%29.png)

## After app submission {#after-app-submission1}

When you upload and submit your app, the app status flow in the portal is as follows:

- **Draft**: After you upload your app, a new submission is created in the **Draft** status. You will receive a status update via email.

- **Compiling** and **Compiled**: After the publisher fills in the required forms mentioned above, the status changes to **Compiling** and **Compiled**. You will receive a compiled status update via email. The status remains this way until an admin approves or reviews the app.

- **Approval**: Once your app is approved, you will receive an **approved** status update via email, as shown below:

  ![](/img/d360/image%281%29.avif)

- **Reviewed:** In some cases, the app might not be approved and instead receive a review. The publisher receives an email with the app status and the reasons why the app has been reviewed by the admins of the Marketplace.

## Publish your app {#publish-your-app}

Once approved, you can go to the portal and publish your app for users!

To successfully publish an app, you need to follow some guidelines. In the following sections, you can learn about the content and graphic guidelines. You can also see how to register a webhook endpoint link to get updates about your apps.
