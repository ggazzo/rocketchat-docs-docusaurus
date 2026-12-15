---
title: "Invoices and Payment Methods"
description: "Learn how to manage invoices and payments in Rocket Chat Cloud. Ensure secure billing and subscription management."
slug: /docs/invoices-and-payment-methods
sidebar_position: 5
custom_edit_url: null
---

# Invoices and Payment Methods
From your [Rocket.Chat Cloud account](https://cloud.rocket.chat/), you can view invoices for self-service subscriptions and manage the payment methods associated with your Cloud account.

:::note

Only invoices and payment methods for [self-service subscriptions](/docs/manage-cloud-workspaces) can be managed through the Cloud Portal. For subscriptions managed by the Rocket.Chat Sales team, contact your Rocket.Chat representative.

:::

## View and download invoices {#view-and-download-invoices1}

The **Invoices** page displays invoices associated with your self-service subscriptions. You can filter invoices by product or workspace and export one or more invoices.

To view your invoices:

1.  Sign in to your Rocket.Chat [Cloud account](https://cloud.rocket.chat/).

2.  From the sidebar, select **Invoices**.

3.  Review the available invoices.

Each invoice contains the following information:

|                     |                                                     |
|---------------------|-----------------------------------------------------|
| Field               | Description                                         |
| **Invoice Number**  | The invoice’s identifier                            |
| **Date**            | The invoice’s billing date                          |
| **Workspaces**      | The workspace associated with the invoice           |
| **Product**         | The subscription or service included in the invoice |
| **Status**          | The invoice’s payment status                        |
| **Total (inc.tax)** | The total billed amount, including applicable taxes |

Invoices are available in **PDF** or **CSV** format, and you can select multiple invoices for batch downloads.

------------------------------------------------------------------------

## Add a payment method {#add-a-payment-method}

You can add multiple credit or debit cards to your Rocket.Chat Cloud account and designate one as the default payment method.

To add a card:

1.  From the sidebar, select **Payment methods**.

2.  Select **Add payment method**.

3.  Enter the following card and billing information:

    - Card number

    - Expiration date

    - CVC

    - Name on card

    - Street address

    - State

    - City

    - ZIP or postal code

    - Country

4.  Select **Add card**.

The card is added to the list of available payment methods.

### Set a default payment method {#set-a-default-payment-method}

The default payment method is used for applicable subscription payments.

To set a card as the default payment method:

1.  From the sidebar, select **Payment methods**.

2.  Locate the card you want to use.

3.  Select the **⋮** (three-dots icon) next to the card.

4.  Select **Make default**.

### Delete a payment method {#delete-a-payment-method}

To remove a saved card:

1.  From the sidebar, select **Payment methods**.

2.  Locate the card you want to remove.

3.  Select the **⋮** (three-dots icon) next to the card.

4.  Select **Delete**.

:::note

If only one card is associated with the account, you cannot delete it from the Cloud Portal. Contact [Rocket.Chat Support](mailto:support@rocket.chat) for assistance.

:::

### Accepted payment methods {#accepted-payment-methods1}

Available payment methods depend on how the subscription is managed:

|                                |                                                                                                                                              |
|--------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------|
| Subscription type              | Payment methods                                                                                                                              |
| **Self-service subscription**  | Credit or debit card; US bank account through [ACH debit](https://stripe.com/in/resources/more/ach-debit-an-in-depth-guide), where available |
| **Sales-managed subscription** | [Wire transfer](https://www.investopedia.com/terms/w/wiretransfer.asp)                                                                       |

------------------------------------------------------------------------

## FAQs {#faqs}

<details>
<summary>Are there alternative payment methods to credit or debit cards?</summary>

Currently, **credit and debit cards** are the default and required payment method for most Rocket.Chat subscriptions.

However, we do support alternative methods in the following cases:

- Customers paying up front for a defined period can request **invoice-based billing** via **wire transfer**.

- **Brazil-based customers** can also pay using a **bank slip (boleto bancário)**.

To explore alternative billing arrangements, [contact our Sales team](https://www.rocket.chat/sales-contact).

</details>

<details>
<summary>How do I change or remove my credit card information?</summary>

You cannot delete the only payment method linked to your workspace, or the card that was most recently charged. If you attempt to do so, you will receive the error "Can’t delete last payment option."

To change your card:

1.  [Add a new card](#add-a-payment-method).

2.  [Set the new card as your default payment method](#set-a-default-payment-method).

3.  [Delete](#delete-a-payment-method) any other cards that are no longer needed.

If you wish to remove your card before canceling your subscription, note that payment information can only be deleted by removing all workspace data. This is a permanent action and will delete your subscription, users, and related data.

To request this, [submit a support ticket](https://desk.rocket.chat/portal/en/signin) or contact <support@rocket.chat>.

</details>

## Next steps {#next-steps}

You've reached the end of the Rocket.Chat Cloud section. To review the full admin journey, see [Admin Onboarding Overview](/docs/admin-onboarding-overview).
