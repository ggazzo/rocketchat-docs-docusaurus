---
title: "ABAC FAQs"
slug: /docs/abac-faqs
sidebar_position: 4
custom_edit_url: null
---

# ABAC FAQs
This article serves as a troubleshooting reference for administrators managing Attribute-Based Access Control (ABAC).

<details>
<summary>I accidentally removed all users from a room after setting a room attribute. What should I do?</summary>

If users were unintentionally removed from a room after updating a room attribute, the attribute configuration may be incorrect.

**Resolution:**

- Remove the incorrect attribute from the room or update it with the correct value.

- Re-invite users to the room using the `/v1/groups.invite` API endpoint. Only users who hold the room's attributes can be added back.

**Prevention:** When you edit a room's attributes, click **Review changes** to see which members will lose access before you save. If a change would remove every member, an **Empty ABAC room** confirmation appears. See [Review the membership impact](/docs/manage-abac-rooms-and-attributes#review-the-membership-impact).

</details>

<details>
<summary>Why isn’t a user attribute appearing in the user's User Info?</summary>

Missing user attributes are typically caused by mapping or synchronization issues. You can check a user's attributes at **Manage → Workspace → Users** by opening the user's **User Info**.

**Resolution:**

- Verify that attribute mappings are correctly configured in LDAP.

- Check whether the background synchronization process is running successfully.

- Trigger a manual synchronization by clicking **Sync now** on the ABAC settings page, or by calling the `/v1/abac/users/sync` endpoint, to force an attribute update.

</details>

<details>
<summary>A user was unexpectedly removed from a room after I changed a room attribute. Why did this happen?</summary>

This usually occurs when there is a mismatch between LDAP attribute mappings and the room configuration.

**Resolution:**

- Confirm that LDAP mappings are properly configured. Remember that attribute values are **case-sensitive**.

- In the user's **User Info** (**Manage → Workspace → Users**), verify that the capitalization and spelling of both user and room attributes match exactly.

</details>

<details>
<summary>Why didn’t my ABAC changes apply after I ran LDAP Sync Now?</summary>

The standard LDAP Sync Now action does not trigger an ABAC sync. If you changed LDAP attributes used by ABAC, click **Sync now** on the ABAC settings page or call `/api/v1/abac/users/sync` to refresh ABAC attributes and update room membership. Also verify that the relevant attributes are included in the ABAC attribute mapping.

</details>

<details>
<summary>Why can't I see one of the ABAC admin tabs (Settings, Room attributes, Rooms, or Logs)?</summary>

Each ABAC admin tab is gated by its own permission. If a tab is missing, your role does not have the matching permission assigned.

**Resolution:**

- Confirm your role has **Manage ABAC configuration** to see the ABAC admin area at all.

- Confirm your role has the per-tab permission for the tab you need: **Manage ABAC settings**, **Manage ABAC room attributes**, **Manage ABAC rooms**, or **View ABAC audit log**.

- Admins can review and assign permissions at **Manage → Workspace → Permissions**.

</details>

<details>
<summary>Why can't I edit the topic, announcement, or description of a room?</summary>

The room is ABAC-managed, and those fields are intentionally disabled in the room information edit view to prevent conflicts with ABAC policy enforcement.

**Resolution:**

- Remove the room from ABAC management at **Manage → Workspace → Attribute-based access control → Rooms**, then edit the fields as normal. While **Enforce ABAC across all workspace rooms** is on, a room without the required attributes is locked, so this option may not be available.

</details>

<details>
<summary>Why can't anyone send messages or add members in a room?</summary>

The room is locked because **Enforce ABAC across all workspace rooms** is on. A private room is locked when it is missing an attribute listed in **Required attributes**. Public channels and discussions are always locked while enforcement is on.

**Resolution:**

- For a private room, assign the missing required attributes to the room.

- For a public channel, make the channel private first, then assign the attributes.

See [Enforce ABAC across all workspace rooms](/docs/configure-abac#enforce-abac-across-all-workspace-rooms).

</details>

<details>
<summary>Why can't I create a public channel or a discussion?</summary>

While **Enforce ABAC across all workspace rooms** is on, every new room must be ABAC-managed, so public channels and discussions cannot be created. The **Enable** setting at **Manage → Workspace → Settings → Discussion** is also switched off automatically.

**Resolution:**

- Create a private, ABAC-managed room instead, or ask an administrator whether enforcement needs to stay on.

</details>

<details>
<summary>Why is the ABAC managed option disabled when I create a channel or team?</summary>

Your role does not have the **Create ABAC-managed rooms** permission (`create-abac-managed-room`). The option shows *You do not have permission to create ABAC-managed rooms.*

**Resolution:**

- Ask an administrator to assign the permission at **Manage → Workspace → Permissions**.

</details>

<details>
<summary>Why can't I add a certain value to a room's attributes?</summary>

When **Restrict room creators and editors to attributes they hold** is on, you can only add attribute values you hold yourself. ABAC administrators are not restricted.

**Resolution:**

- Ask an ABAC administrator to add the value, or check your own attributes in your **User Info**. See [Manage attributes from the room](/docs/manage-abac-rooms-and-attributes#manage-attributes-from-the-room).

</details>

<details>
<summary>Why did a room lose its ABAC attributes?</summary>

ABAC attributes are removed when a room is converted to a team, a team is converted to a channel, or a room is moved into a team. Each removal is recorded on the **Logs** tab as an **All attributes deleted** entry.

**Resolution:**

- Re-assign the attributes at **Manage → Workspace → Attribute-based access control → Rooms**. See [Room changes that remove ABAC attributes](/docs/manage-abac-rooms-and-attributes#room-changes-that-remove-abac-attributes).

</details>
