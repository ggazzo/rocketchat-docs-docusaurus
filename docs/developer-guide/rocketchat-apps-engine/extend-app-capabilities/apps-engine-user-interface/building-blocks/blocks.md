---
title: "Blocks"
description: "Learn to use UI blocks in Rocket Chat. Build secure, modular interfaces that improve collaboration and usability."
slug: /docs/blocks
sidebar_position: 2
custom_edit_url: null
---

# Blocks
**Blocks** are the components you will use to create the UI layout in surfaces. Within some of these blocks, you can add block elements and objects. The available blocks are:

- `section`

- `divider`

- `image`

- `actions`

- `context`

- `input`

- `preview`

We will now look at the JSON payload and more details to define each of these blocks in your apps.

------------------------------------------------------------------------

## section {#section}

A `section` is used to display text and can contain additional block elements.

**Supported surfaces**: Messages, contextual bars, modals

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="368"><p>Field</p></th>
<th data-colwidth="368"><p>Type</p></th>
<th data-colwidth="368"><p>Required?</p></th>
<th data-colwidth="368"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="368"><p><code>blockId</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>No</p></td>
<td data-colwidth="368"><p>A unique identifier for the block.</p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>type</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>The type of the block, in this case, the value is <code>section</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="368"><p><code>text</code></p></td>
<td data-colwidth="368"><p>Object{}</p></td>
<td data-colwidth="368"><p>No</p></td>
<td data-colwidth="368"><p>An array of text elements that should contain the following:</p>
<ul>
<li><p><code>type</code>: The type in which you want to enter the text. It can either be <code>plain_text</code> or <code>mrkdown</code>.</p></li>
<li><p><code>text</code>: The text that you want to enter.</p></li>
<li><p><code>emoji</code>: A boolean that indicates whether the text should display emojis or not. This field is optional.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>fields</code></p></td>
<td data-colwidth="368"><p>Array[{}]</p></td>
<td data-colwidth="368"><p>No</p></td>
<td data-colwidth="368"><p>An array of text elements that should contain the following:</p>
<ul>
<li><p><code>type</code>: The type in which you want to enter the text. It can either be <code>plain_text</code> or <code>mrkdown</code>.</p></li>
<li><p><code>text</code>: The text that you want to enter.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="368"><p><code>accessory</code></p></td>
<td data-colwidth="368"><p>Object{}</p></td>
<td data-colwidth="368"><p>No</p></td>
<td data-colwidth="368"><p>A section can contain the following block elements:</p>
<ul>
<li><p><code>button</code></p></li>
<li><p><code>image</code></p></li>
<li><p><code>datepicker</code></p></li>
<li><p><code>overflow</code></p></li>
<li><p><code>static_select</code></p></li>
</ul></td>
</tr>
</tbody>
</table>

<details>
<summary>Example of a section block</summary>

The following `section` block example contains a text object

```
{
  type: 'section',
  blockId: 'section_1',
  text: {
      type: 'plain_text',
      text: 'lorem ipsum 🚀',
      emoji: true,
    },
  fields: [{
      type: 'plain_text',
      text: 'field section'
    },
    {
      type: 'plain_text',
      text: 'field section'
    }
  ],
 accessory: { /* define any of the block elements in this object */ }
}
```

The UI looks something like this:

![](/img/d360/image%28409%29.png)

With the `fields` array:

![](/img/d360/image%28410%29.png)

</details>

------------------------------------------------------------------------

## divider {#divider}

A divider is a horizontal line used to visually separate different pieces of content.

**Supported surfaces**: Messages, contextual bars, modals

|           |        |           |                                                              |
|-----------|--------|-----------|--------------------------------------------------------------|
| Field     | Type   | Required? | Description                                                  |
| `blockId` | String | No        | A unique identifier for the block.                           |
| `type`    | String | Yes       | The type of the block, in this case, the value is `divider`. |

<details>
<summary>Example of a divider block</summary>

The following example shows the `divider` block:

```
{
  type: 'divider',
  blockId: 'divider_1',
}
```

On a message surface, the divider looks like this:

![](/img/d360/image%28411%29.png)

</details>

------------------------------------------------------------------------

## image {#image}

Add images to make your app more appealing.

**Supported surfaces**: Messages, contextual bars, modals

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="368"><p>Field</p></th>
<th data-colwidth="368"><p>Type</p></th>
<th data-colwidth="368"><p>Required?</p></th>
<th data-colwidth="368"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="368"><p><code>blockId</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>No</p></td>
<td data-colwidth="368"><p>A unique identifier for the block.</p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>type</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>The type of the block, in this case, the value is <code>image</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="368"><p><code>imageUrl</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>The URL of the image.</p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>altText</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>A text describing the image being displayed.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="368"><p><code>title</code></p></td>
<td data-colwidth="368"><p>Object{}</p></td>
<td data-colwidth="368"><p>No</p></td>
<td data-colwidth="368"><p>The text is displayed as the image's title. The object should contain the following fields:</p>
<ul>
<li><p><code>type</code>: The type in which you want to enter the text. It can either be <code>plain_text</code> or <code>mrkdown</code>.</p></li>
<li><p><code>text</code>: The text that you want to enter.</p></li>
<li><p><code>emoji</code>: A boolean that indicates whether the text should display emojis or not. This field is optional.</p></li>
</ul></td>
</tr>
</tbody>
</table>

<details>
<summary>Example of an image block</summary>

The following example shows an `image` block with a title and alternate text.

```
{
  type: 'image',
  blockId: 'image_1',
  imageUrl: 'https://picsum.photos/200/300',
  altText: 'An image',
  title: {
      type: 'plain_text',
      text: 'lorem ipsum 🚀',
      emoji: true,
    }
}
```

![](/img/d360/image%28412%29.png)

</details>

------------------------------------------------------------------------

## actions {#actions}

An `actions` block contains interactive elements and can be used to provide options.

**Supported surfaces**: Messages, contextual bars, modals

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="368"><p>Field</p></th>
<th data-colwidth="368"><p>Type</p></th>
<th data-colwidth="368"><p>Required?</p></th>
<th data-colwidth="368"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="368"><p><code>blockId</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>No</p></td>
<td data-colwidth="368"><p>A unique identifier for the block.</p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>type</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>The type of the block, in this case, the value is <code>actions</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="368"><p><code>elements</code></p></td>
<td data-colwidth="368"><p>Array[{}]</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>A list of interactive block elements. The available options are:</p>
<ul>
<li><p><code>button</code></p></li>
<li><p><code>checkbox</code></p></li>
<li><p><code>datepicker</code></p></li>
<li><p><code>linear_scale</code></p></li>
<li><p><code>overflow</code></p></li>
<li><p><code>radio_button</code></p></li>
<li><p><code>static_select</code></p></li>
<li><p><code>timepicker</code></p></li>
</ul></td>
</tr>
</tbody>
</table>

<details>
<summary>Example of an actions block</summary>

The following example shows an `actions` block containing a `static_select` block element.

```
{
  type: 'actions',
  blockId: 'actions_1',
  elements: [
      {
           type: 'static_select',
           appId: appId,
           blockId: 'static_select_action_block',
           actionId: 'static_select_action_1',
           placeholder: {
                type: 'plain_text',
                text: 'Select an option'
      },
           options: [
      {
               value: 'option_1',
               text: {
               type: 'plain_text',
               text: 'This is your first option'
      }},
      {
           value: 'option_2',
           text: {
                type: 'plain_text',
                text: 'This is your second option'
       }}
  ]}
]
}
```

![](/img/d360/image%28413%29.png)

</details>

------------------------------------------------------------------------

## context {#context}

You can use the `context` block to provide quick information or notifications to your users.

**Supported surfaces**: Messages, contextual bars, modals

|            |             |           |                                                                                         |
|------------|-------------|-----------|-----------------------------------------------------------------------------------------|
| Field      | Type        | Required? | Description                                                                             |
| `blockId`  | String      | No        | A unique identifier for the block.                                                      |
| `type`     | String      | Yes       | The type of the block, in this case, the value is `context`.                            |
| `elements` | Array\[{}\] | Yes       | A list of block elements. Allowed elements are `plain text object` and `image element`. |

<details>
<summary>Example of a context block</summary>

The following example shows a `context` block with text and image elements.

```
{
  type: 'context',
  blockId: 'context_1',
  elements: [
      {
            type: 'plain_text',
            text: 'This is a context block'
      },
      {
            type: 'image',
            imageUrl: 'https://img.freepik.com/free-vector/rocket-background-flat-style_23-2147904992.jpg?size=338&ext=jpg&ga=GA1.1.2008272138.1726444800&semt=ais_hybrid',
            altText: 'An icon of a rocket'
       }]
}
```

![](/img/d360/image%28414%29.png)

</details>

------------------------------------------------------------------------

## input {#input}

Similar to the `actions` block, an `input` block can contain elements to provide options and get information from users.

**Supported surfaces**: Messages, contextual bars, modals

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="368"><p>Field</p></th>
<th data-colwidth="368"><p>Type</p></th>
<th data-colwidth="368"><p>Required?</p></th>
<th data-colwidth="368"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="368"><p><code>blockId</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>No</p></td>
<td data-colwidth="368"><p>A unique identifier for the block.</p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>type</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>The type of the block, in this case, <code>input</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="368"><p><code>element</code></p></td>
<td data-colwidth="368"><p>Object{}</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>A list of interactive block elements. The available options are:</p>
<ul>
<li><p><code>checkbox</code></p></li>
<li><p><code>datepicker</code></p></li>
<li><p><code>linear_scale</code></p></li>
<li><p><code>plain_text_input</code></p></li>
<li><p><code>radio_button</code></p></li>
<li><p><code>static_select</code></p></li>
<li><p><code>timepicker</code></p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>label</code></p></td>
<td data-colwidth="368"><p>Object{}</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>The label for the block. The object should contain the following fields:</p>
<ul>
<li><p><code>type</code>: The type in which you want to enter the text. It can either be <code>plain_text</code> or <code>mrkdown</code>.</p></li>
<li><p><code>text</code>: The text that you want to enter.</p></li>
</ul></td>
</tr>
</tbody>
</table>

<details>
<summary>Example of an input block</summary>

The following example shows an `input` block with the `plain_text_input` element:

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
             actionId: 'plain_text_input_action_1',
             blockId: 'plain_text_input_block_1',
             placeholder: {
             type: 'plain_text',
             text: 'Enter the text input here'
       },
}},
```

![](/img/d360/image%28415%29.png)

</details>

------------------------------------------------------------------------

## preview {#preview}

Previews can be used to share notices or a block of information with users.

**Supported surfaces**: Messages, contextual bars, modals

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="368"><p>Field</p></th>
<th data-colwidth="368"><p>Type</p></th>
<th data-colwidth="368"><p>Required?</p></th>
<th data-colwidth="368"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="368"><p><code>blockId</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>No</p></td>
<td data-colwidth="368"><p>A unique identifier for the block.</p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>type</code></p></td>
<td data-colwidth="368"><p>String</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>The type of the block, in this case, the value is <code>preview</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="368"><p><code>description</code></p></td>
<td data-colwidth="368"><p>Array[{}]</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>The preview description object should contain the following fields:</p>
<ul>
<li><p><code>type</code>: The type in which you want to enter the text. It can either be <code>plain_text</code> or <code>mrkdown</code>.</p></li>
<li><p><code>text</code>: The text that you want to enter.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>title</code></p></td>
<td data-colwidth="368"><p>Array[{}]</p></td>
<td data-colwidth="368"><p>Yes</p></td>
<td data-colwidth="368"><p>The preview title object should contain the following fields:</p>
<ul>
<li><p><code>type</code>: The type in which you want to enter the text. It can either be <code>plain_text</code> or <code>mrkdown</code>.</p></li>
<li><p><code>text</code>: The text that you want to enter.</p></li>
</ul></td>
</tr>
</tbody>
</table>

<details>
<summary>Example of a preview block</summary>

The following example shows a `preview` block:

```
{
  type: 'preview',
  description: [
      {
           type: 'plain_text',
           text: 'Description of preview'
       }],
  title: [
  {
    type: 'plain_text',
    text: 'Title of preview'
   }
]}
```

![](/img/d360/image%28416%29.png)

</details>

------------------------------------------------------------------------

## callout {#callout}

A `callout` block can be used to bring attention to specific information.

**Supported surfaces**: Contextual bars, modals

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="374"><p>Field</p></th>
<th data-colwidth="374"><p>Type</p></th>
<th data-colwidth="374"><p>Required?</p></th>
<th data-colwidth="374"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="374"><p><code>appId</code>, <code>blockId</code></p></td>
<td data-colwidth="374"><p>String</p></td>
<td data-colwidth="374"><p>No</p></td>
<td data-colwidth="374"><p>See <a href="/rocketchat-docs-docusaurus/docs/building-blocks#parameter-details">Parameter details</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="374"><p><code>type</code></p></td>
<td data-colwidth="374"><p>String</p></td>
<td data-colwidth="374"><p>Yes</p></td>
<td data-colwidth="374"><p>The type of the block, in this case, the value is <code>callout</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="374"><p><code>text</code></p></td>
<td data-colwidth="374"><p>Object{}</p></td>
<td data-colwidth="374"><p>Yes</p></td>
<td data-colwidth="374"><p>The text object should contain the following fields:</p>
<ul>
<li><p><code>type</code>: The type in which you want to enter the text. It can either be <code>plain_text</code> or <code>mrkdown</code>.</p></li>
<li><p><code>text</code>: The text that you want to enter.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="374"><p><code>title</code></p></td>
<td data-colwidth="374"><p>Object{}</p></td>
<td data-colwidth="374"><p>No</p></td>
<td data-colwidth="374"><p>The callout title object should contain the following fields:</p>
<ul>
<li><p><code>type</code>: The type in which you want to enter the text. It can either be <code>plain_text</code> or <code>mrkdown</code>.</p></li>
<li><p><code>text</code>: The text that you want to enter.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="374"><p><code>variant</code></p></td>
<td data-colwidth="374"><p>String</p></td>
<td data-colwidth="374"><p>No</p></td>
<td data-colwidth="374"><p>The callout style that will be displayed. The options are:</p>
<ul>
<li><p><code>info</code></p></li>
<li><p><code>warning</code></p></li>
<li><p><code>success</code></p></li>
<li><p><code>danger</code></p></li>
</ul></td>
</tr>
</tbody>
</table>

<details>
<summary>Example of a callout block</summary>

The following example shows the callout types in a contextual bar:

```
{
        type: 'callout',
        text: {
          type: 'plain_text',
          text: 'Text of callout'
        },
        title: {
          type: 'plain_text',
          text: 'Title of callout'
        },
        variant: 'info'
      },
      {
        type: 'callout',
        text: {
          type: 'plain_text',
          text: 'Text of callout'
        },
        title: {
          type: 'plain_text',
          text: 'Title of callout'
        },
        variant: 'danger'
      },
      {
        type: 'callout',
        text: {
          type: 'plain_text',
          text: 'Text of callout'
        },
        title: {
          type: 'plain_text',
          text: 'Title of callout'
        },
        variant: 'success'
      },
      {
        type: 'callout',
        text: {
          type: 'plain_text',
          text: 'Text of callout'
        },
        title: {
          type: 'plain_text',
          text: 'Title of callout'
        },
        variant: 'warning'
}
```

![](/img/d360/image%28417%29.png)

</details>

------------------------------------------------------------------------

## tab navigation {#tab-navigation}

**Supported surfaces**: Contextual bars

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="374"><p>Field</p></th>
<th data-colwidth="374"><p>Type</p></th>
<th data-colwidth="374"><p>Required?</p></th>
<th data-colwidth="374"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="374"><p><code>actionId</code>, <code>appId</code>, <code>blockId</code></p></td>
<td data-colwidth="374"><p>String</p></td>
<td data-colwidth="374"><p>Yes</p></td>
<td data-colwidth="374"><p>See <a href="/rocketchat-docs-docusaurus/docs/building-blocks#parameter-details">Parameter details</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="374"><p><code>type</code></p></td>
<td data-colwidth="374"><p>String</p></td>
<td data-colwidth="374"><p>Yes</p></td>
<td data-colwidth="374"><p>The type of the block, in this case, the value is <code>tab_navigation</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="374"><p><code>title</code></p></td>
<td data-colwidth="374"><p>Object{}</p></td>
<td data-colwidth="374"><p>Yes</p></td>
<td data-colwidth="374"><p>The tab title object should contain the following fields:</p>
<ul>
<li><p><code>type</code>: The type in which you want to enter the text. It can either be <code>plain_text</code> or <code>mrkdown</code>.</p></li>
<li><p><code>text</code>: The text that you want to enter.</p></li>
</ul></td>
</tr>
</tbody>
</table>

<details>
<summary>Example of a tab_navigation block</summary>

The following example shows two tabs:

```
{
        type: 'tab_navigation',
        tabs: [
          {
            type: 'tab',
            appId: appId,
            blockId: 'tab_block_1',
            actionId: 'tab_action_1',
            title: {
              type: 'plain_text',
              text: 'Tab Title'
            },
          },
          {
            type: 'tab',
            appId: appId,
            blockId: 'tab_block_2',
            actionId: 'tab_action_2',
            title: {
              type: 'plain_text',
              text: 'Tab Title'
            },
          }
        ]
}
```

![](/img/d360/image%28420%29.png)

</details>

------------------------------------------------------------------------

## conditional block {#conditional-block}

A conditional block is used to specify where the blocks can be rendered. It works with the Livechat client and in the Rocket.Chat client.

**Supported surfaces**: Messages, contextual bars, modals

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="323"><p>Field</p></th>
<th data-colwidth="323"><p>Type</p></th>
<th data-colwidth="323"><p>Required?</p></th>
<th data-colwidth="323"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="323"><p><code>appId</code>, <code>blockId</code></p></td>
<td data-colwidth="323"><p>String</p></td>
<td data-colwidth="323"><p>No</p></td>
<td data-colwidth="323"><p>See <a href="/rocketchat-docs-docusaurus/docs/building-blocks#parameter-details">Parameter details</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="323"><p><code>type</code></p></td>
<td data-colwidth="323"><p>String</p></td>
<td data-colwidth="323"><p>Yes</p></td>
<td data-colwidth="323"><p>The type of the block, in this case, the value is <code>conditional</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="323"><p><code>render</code></p></td>
<td data-colwidth="323"><p>Array[{}]</p></td>
<td data-colwidth="323"><p>Yes</p></td>
<td data-colwidth="323"><p>This array contains the blocks that will be displayed. The options are:</p>
<ul>
<li><p><code>actions</code></p></li>
<li><p><code>callout</code></p></li>
<li><p><code>context</code></p></li>
<li><p><code>divider</code></p></li>
<li><p><code>image</code></p></li>
<li><p><code>input</code></p></li>
<li><p><code>preview</code></p></li>
<li><p><code>section</code></p></li>
<li><p><code>tab_navigation</code></p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="323"><p><code>when</code></p></td>
<td data-colwidth="323"><p>Array[]</p></td>
<td data-colwidth="323"><p>No</p></td>
<td data-colwidth="323"><p>Determine where the blocks will be displayed. The options are <code>livechat</code> and <code>rocket.chat</code>.</p></td>
</tr>
</tbody>
</table>

<details>
<summary>Example of a conditional block</summary>

The following example shows the block in a message surface:

```
{
        type: 'conditional',
        render: [
          {
            type: 'section',
            text: {
              type: 'plain_text',
              text: 'Conditional block'
            }
          }
        ],
      when: {
              engine: ['rocket.chat', 'livechat']
    }
}
```

![](/img/d360/image%28419%29.png)

</details>

:::note

- For more examples on using these blocks, see [Using UIKit Blocks](/docs/using-uikit-blocks).

- See the [Parameter details](/docs/building-blocks#interaction-parameter-details) section to learn more about the common identifiers that you may need to provide.

:::
