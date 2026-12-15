---
title: "Block Elements"
description: "Explore block elements in Rocket Chat. Create secure UI components for apps and collaboration features."
slug: /docs/block-elements
sidebar_position: 3
custom_edit_url: null
---

# Block Elements
**Block elements** are components that you can add to the blocks to enhance user interaction.

------------------------------------------------------------------------

## button

A `button` is an interactive block element used to perform a specific action.

**Supported surfaces**: Messages, contextual bars, modals

**Compatible blocks**: `section`, `actions`

<table data-borderstyle="Solid" width="1476">
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="369"><p>Field</p></th>
<th data-colwidth="369"><p>Type</p></th>
<th data-colwidth="369"><p>Required?</p></th>
<th data-colwidth="369"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="369"><p><code>type</code></p></td>
<td data-colwidth="369"><p>String</p></td>
<td data-colwidth="369"><p>Yes</p></td>
<td data-colwidth="369"><p>The type of the block element, in this case, the value is <code>button</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="369"><p><code>text</code></p></td>
<td data-colwidth="369"><p>Object{}</p></td>
<td data-colwidth="369"><p>Yes</p></td>
<td data-colwidth="369"><p>The text that is to be displayed on the menu. The value can either be <code>plain_text</code> or <code>mrkdwn</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="369"><p><code>value</code></p></td>
<td data-colwidth="369"><p>String</p></td>
<td data-colwidth="369"><p>No</p></td>
<td data-colwidth="369"><p>A value sent along with the button information when an action is made upon the element.</p></td>
</tr>
<tr class="even">
<td data-colwidth="369"><p><code>url</code></p></td>
<td data-colwidth="369"><p>String</p></td>
<td data-colwidth="369"><p>No</p></td>
<td data-colwidth="369"><p>A URL that the button points to.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="369"><p><code>style</code></p></td>
<td data-colwidth="369"><p>String</p></td>
<td data-colwidth="369"><p>No</p></td>
<td data-colwidth="369"><p>The style of the button. The options are:</p>
<ul>
<li><p><code>primary</code></p></li>
<li><p><code>secondary</code></p></li>
<li><p><code>danger</code></p></li>
<li><p><code>success</code></p></li>
<li><p><code>warning</code></p></li>
</ul>
<p>If you don’t provide any value for the button style, by default, the button displays <code>Show more…</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="369"><p><code>actionId</code>, <code>appId</code>, <code>blockId</code></p></td>
<td data-colwidth="369"><p>String</p></td>
<td data-colwidth="369"><p>Yes</p></td>
<td data-colwidth="369"><p>See <a href="/rocketchat-docs-docusaurus/docs/building-blocks#parameter-details">Parameter details</a>.</p></td>
</tr>
</tbody>
</table>

<details>
<summary>Example of a button block element</summary>

The following example shows the button types:

```
{
    type: 'actions',
    elements: [
    {
        type: 'button',
        actionId: 'button_action_1',
        appId: appId,
        blockId: 'button_action_block_1',
        text: {
             type: 'plain_text',
             text: 'Primary'
          },
        style: 'primary',
     },
     {
        type: 'button',
        actionId: 'button_action_2',
        appId: appId,
        blockId: 'button_action_block_2',
        text: {
             type: 'plain_text',
             text: 'Danger'
          },
        style: 'danger',
      },
      {
        type: 'button',
        actionId: 'button_action_3',
        appId: appId,
        blockId: 'button_action_block_3',
        text: {
             type: 'plain_text',
             text: 'Secondary'
          },
        style: 'secondary',
      },
      {
        type: 'button',
        actionId: 'button_action_4',
        appId: appId,
        blockId: 'button_action_block_4',
        text: {
             type: 'plain_text',
             text: 'Success'
           },
         style: 'success',
       },
       {
         type: 'button',
         actionId: 'button_action_5',
         appId: appId,
         blockId: 'button_action_block_5',
         text: {
              type: 'plain_text',
              text: 'Warning'
            },
         style: 'warning',
         },
         {
          type: 'button',
          actionId: 'button_action_6',
          appId: appId,
          blockId: 'button_action_block_6',
          text: {
               type: 'plain_text',
               text: 'Default'
            },
      },
  ]
},
```

![](/img/d360/image%28122%29.png)

</details>

------------------------------------------------------------------------

## image

Images can be added as blocks and block elements.

**Supported surfaces**: Messages, contextual bars, modals

**Compatible blocks**: `section`, `context`

|            |        |           |                                                       |
|------------|--------|-----------|-------------------------------------------------------|
| Field      | Type   | Required? | Description                                           |
| `type`     | String | Yes       | The type of the block element, in this case, `image`. |
| `imageUrl` | String | Yes       | The URL of the image.                                 |
| `altText`  | String | Yes       | The text describing the image being displayed.        |

<details>
<summary>Example of the image block element</summary>

The following code snippet shows an example of an `image` block element inside a `section` block:

```
{
   type: 'section',
   accessory: {
       type: 'image',
       imageUrl: 'https://img.freepik.com/free-vector/rocket-background-flat-style_23-2147904992.jpg?size=338&ext=jpg&ga=GA1.1.2008272138.1726444800&semt=ais_hybrid',
       altText: 'An icon of a rocket'
    }
}
```

</details>

------------------------------------------------------------------------

## overflow menu

An overflow menu is displayed in a clickable kebab menu. This element can be used when you want a compact layout or to provide additional options.

**Supported surfaces**: Messages, contextual bars, modals

**Compatible blocks**: The `overflow` block element can be used in the `section` and `actions` blocks.

|                                |             |           |                                                                   |
|--------------------------------|-------------|-----------|-------------------------------------------------------------------|
| Field                          | Type        | Required? | Description                                                       |
| `type`                         | String      | Yes       | The type of the block element, in this case, `overflow`.          |
| `options`                      | Array\[{}\] | Yes       | An array with the options (the `options` object).                 |
| `actionId`, `appId`, `blockId` | String      | Yes       | See [Parameter details](/docs/building-blocks#parameter-details). |

<details>
<summary>Example of the overflow block element</summary>

The following example shows an `overflow` menu inside a `section` block:

```
{
        type: 'section',
        accessory: {
          type: 'overflow',
          actionId: 'overflow_action_1',
          appId: appId,
          blockId: 'overflow_block_1',
          options: [
            {
              value: 'option_1',
              text: {
                type: 'plain_text',
                text: 'Option 1'
              }
            },
            {
              value: 'option_2',
              text: {
                type: 'plain_text',
                text: 'Option 2'
              }
            }
          ]
        }
      }
```

The following example shows the `overflow` element inside an `action` block:

```
{
   type: 'actions',
   elements: [
     {
       type: 'overflow',
       appId: appId,
       actionId: 'overflow_action_1',
       blockId: 'overflow_block_1',
       options: [
          {
            value: 'option_1',
            text: {
                    type: 'plain_text',
                    text: 'Option 1'
                  }
           },
           {
            value: 'option_2',
            text: {
                    type: 'plain_text',
                    text: 'Option 2'
           }
     }]
 }]
}
```

</details>

------------------------------------------------------------------------

## plain text input

This element can be used to allow users to enter some information.

**Supported surfaces**: Messages, contextual bars, modals

**Compatible blocks**: `input`

|                                |          |           |                                                                                                  |
|--------------------------------|----------|-----------|--------------------------------------------------------------------------------------------------|
| Field                          | Type     | Required? | Description                                                                                      |
| `type`                         | String   | Yes       | The type of the block element, in this case, `plain_text_input`.                                 |
| `actionId`, `appId`, `blockId` | String   | Yes       | See [Parameter details](/docs/building-blocks#parameter-details).                                |
| `placeholder`                  | Object{} | Yes       | A placeholder text for the input (`plain text` object).                                          |
| `initialValue`                 | String   | No        | The initial value of the field.                                                                  |
| `multiline`                    | Boolean  | No        | A flag that indicates whether the field should be a single line (default) or a larger text area. |

<details>
<summary>Example of a plain_text_input block element</summary>

The following example shows the text input element:

```
{
   type: 'input',
   label: {
         type: 'plain_text',
         text: 'Plain text input'
     },
   element: {
         type: 'plain_text_input',
         appId: appId,
         blockId: 'text_input_block',
         actionId: 'text_input_action',
     }
}
```

![](/img/d360/image%28123%29.png)

</details>

------------------------------------------------------------------------

## static select menu

In a static select menu, you need to define a set of options that a user can choose from.

**Supported surfaces**: Messages, contextual bars, modals

**Compatible blocks**: `section`, `actions`

|                                |             |           |                                                                       |
|--------------------------------|-------------|-----------|-----------------------------------------------------------------------|
| Field                          | Type        | Required? | Description                                                           |
| `type`                         | String      | Yes       | The type of the block element, in this case, `static_select`.         |
| `actionId`, `appId`, `blockId` | String      | Yes       | See [Parameter details](/docs/building-blocks#parameter-details).     |
| `placeholder`                  | Object{}    | Yes       | A placeholder text for the input (`plain text` object).               |
| `initialValue`                 | String      | No        | The initial value selected (`value` field from the `options` object). |
| `options`                      | Array\[{}\] | Yes       | An array with the possible options (the `options` object).            |

<details>
<summary>Example of a static_select block element</summary>

The following example shows a static menu:

```
{
    type: 'actions',
    elements: [
      {
         type: 'static_select',
         appId: appId,
         blockId: 'select_block',
         actionId: 'select_action',
         placeholder: {
              type: 'plain_text',
              text: 'Select an option'
       },
         options: [
           {
              value: 'option_1',
              text: {
                       type: 'plain_text',
                       text: 'Option 1'
                     },
                },
           {
              value: 'option_2',
              text: {
                        type: 'plain_text',
                        text: 'Option 2'
                  },
             }
       ]
     }]
}
```

![](/img/d360/image%28124%29.png)

</details>

------------------------------------------------------------------------

## radio button

Like the static select element, radio buttons are also used to select options from a pre-defined list.

**Supported surfaces**: Messages, contextual bars, modals

**Compatible blocks**: `actions`

|                                |             |           |                                                                   |
|--------------------------------|-------------|-----------|-------------------------------------------------------------------|
| Field                          | Type        | Required? | Description                                                       |
| `actionId`, `appId`, `blockId` | String      | Yes       | See [Parameter details](/docs/building-blocks#parameter-details). |
| `type`                         | String      | Yes       | The type of the block element, in this case, `radio_button`       |
| `options`                      | Array\[{}\] | Yes       | The options for the radio buttons in text objects.                |

<details>
<summary>Example of a radio_button block element</summary>

The following example shows a radio button element with two options:

```
{
   type: 'radio_button',
   actionId: 'radio_button_action_1',
   appId: appId,
   blockId: 'radio_button_action_block_1',
   options: [{
       text: {
           type: 'plain_text',
           text: 'Option 1' },
       value: 'option_1' },
    {
       text: {
            type: 'plain_text',
            text: 'Option 2' },
       value: 'option_2' }
]}
```

![](/img/d360/image%28125%29.png)

</details>
