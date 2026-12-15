---
title: "Configure Custom Fields for Users"
description: "Learn how to create and manage custom fields. Enable secure data handling and tailored collaboration."
slug: /docs/custom-fields
sidebar_position: 1
custom_edit_url: null
---

# Configure Custom Fields for Users
You can set custom fields for specific users while registering or updating user information. For example, you can add fields like address or employee ID.

:::note

To define fields other than those in the examples, you need a basic understanding of JSON and how Rocket.Chat stores user data.

:::

## Define custom fields {#define-custom-fields}

To set custom fields, go to **Manage → Workspace → Settings → Accounts → Registration → Custom Fields**. Configure the custom fields using a [JSON object](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/JSON) containing a dictionary of field settings. The setting provides a code editor with line numbers. Click **Full Screen** to expand the editor while working with larger configurations.

**Basic example**

This example adds two custom fields, `team` and `designation`, with the type `text`. This means that the custom fields can take any text values as input.

```
{
    "team": {
        "type": "text"
    },
    "designation": {
        "type": "text"
    }
}
```

:::warning

Custom field keys are case-sensitive. The key you define here (for example, `team`) is the exact name you must use everywhere the field is referenced, such as in **Custom Fields to Show in User Info** or via the API.

:::

After you save the custom fields, they appear when you create a new user or update an existing one, as shown in the following screenshot:

![Custom fields team and designation in the user form](/img/d360/image%2843%29.png)

**Advanced example**

Here, `role` is a custom field consisting of two options (`teacher` and `student`) as the possible values. `twitter` and `dept` are text fields where you can enter values according to the defined settings.

```
{
    "role": {
        "type": "select",
        "defaultValue": "student",
        "options": ["teacher", "student"],
        "required": true,
        "modifyRecordField": {
            "array": true,
            "field": "roles"
        }
    },
    "twitter": {
        "type": "text",
        "required": true,
        "minLength": 2,
        "maxLength": 10
    },
    "dept": {
        "type": "text",
        "required": false,
        "minLength": 12,
        "sendToIntegrations": true
    }
}
```

The following table describes each property:

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Parameter</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td><p><strong>type</strong></p></td>
<td><p>Defines the type of the custom field.</p>
<p>There are two types: <code>select</code> and <code>text</code>, where <code>select</code> creates a drop-down list, and <code>text</code> creates a plain text form. If you enter a URL in the text field, it is interpreted as a hyperlink (it will be clickable on the <strong>User Info</strong> pane).</p></td>
</tr>
<tr class="even">
<td><p><strong>defaultValue</strong></p></td>
<td><p>Used with a <code>select</code> form type to set the default option for the list.</p></td>
</tr>
<tr class="odd">
<td><p><strong>options</strong></p></td>
<td><p>Used with a <code>select</code> form type for the values that should be on the drop-down list, which follows the <code>["item1", "item2","item3"]</code> pattern. Use a <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array">JavaScript Array</a> to create it.</p></td>
</tr>
<tr class="even">
<td><p><strong>required</strong></p></td>
<td><p>Set whether the field is required for registration. Enter <code>true</code> or <code>false</code> for this property.</p></td>
</tr>
<tr class="odd">
<td><p><strong>minLength</strong></p></td>
<td><p>Used with the <code>text</code> type to define the minimum length required for the text.</p></td>
</tr>
<tr class="even">
<td><p><strong>maxLength</strong></p></td>
<td><p>Used with the <code>text</code> type to define the maximum length allowed for the text.</p></td>
</tr>
<tr class="odd">
<td><p><strong>modifyRecordField</strong></p></td>
<td><p>This property is required when you add a field that already exists in Rocket.Chat.</p>
<p>@@ADM_OPEN warning@@</p>
<p>The <code>modifyRecordField</code> property allows users to modify the mapped field on their own profile. If pointed at sensitive fields like <code>roles</code> or <code>permissions</code>, regular users can escalate their own privileges, including granting themselves administrator access. Review this configuration carefully and avoid mapping to security-sensitive fields unless you fully understand the implications.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="even">
<td><p><strong>array</strong></p></td>
<td><p>Used inside the <code>modifyRecordField</code> property to define whether the existing field is an array.</p></td>
</tr>
<tr class="odd">
<td><p><strong>field</strong></p></td>
<td><p>Used inside the <code>modifyRecordField</code> property. It must be the exact (case-sensitive) name of the existing field, for example <code>roles</code>.</p></td>
</tr>
<tr class="even">
<td><p><strong>public</strong></p></td>
<td><p>Defines the field as visible to other users when viewing the user's profile. Enter <code>true</code> or <code>false</code> for this property. By default, the value is <code>true</code>.</p></td>
</tr>
<tr class="odd">
<td><p><strong>private</strong></p></td>
<td><p>Defines the field as private. Only users with <code>view-full-other-user-info</code> permission can see this field when viewing the user's profile. Enter <code>true</code> or <code>false</code> for this property.</p></td>
</tr>
<tr class="even">
<td><p><strong>sendToIntegrations</strong></p></td>
<td><p>Defines the field as shareable with external applications, such as Omnichannel integrations.</p></td>
</tr>
</tbody>
</table>

:::note

- Use tabs for indentation in the JSON object, do not use spaces.

- You can also use the API to create and manage custom fields. See the [Create User](https://docs.rocket.chat/v1-api/apidocs/create-user), [Update User](https://docs.rocket.chat/v1-api/apidocs/update-user), and [Get Users List](https://docs.rocket.chat/v1-api/apidocs/get-users-list) endpoints.

:::

## Display user’s custom fields {#display-users-custom-fields}

You can configure the list of custom fields displayed on the **User Info** panel. Go to **Manage → Workspace → Settings → Accounts → Custom Fields to Show in User Info**.

The value must be a JSON array of objects, where each object's **key is the label** shown to users and its **value is the custom field name** defined previously:

```
[{"label1":"key1"},{"label2":"key2"},...]
```

The label can be the name of the custom field that is displayed for users. The key must be a custom field name defined previously. Based on the advanced example, the field can look like this:

```
[{"Role":"role"},{"Department":"dept"}]
```

This means that the `role` and `dept` custom fields are displayed on the **User Info** panel with the labels **Role** and **Department**. A field is shown only if it is set to `"public": true` or if the viewer has permission to view private fields.

## Set custom field values {#set-custom-field-values}

To enter values for the custom fields, create a new user or edit an existing one, fill in the fields, and save. For instructions, see [Manage Workspace Users](/docs/manage-workspace-users).

## Next steps {#next-steps}

To set rules for message editing, deleting, and link previews, see [Message Settings](/docs/message).
