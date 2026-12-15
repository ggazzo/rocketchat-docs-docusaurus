---
title: "Integrations"
slug: /docs/integrations
custom_edit_url: null
---

# Integrations
Rocket.Chat integrations let you connect external tools and services to your workspace using **webhooks**. Integrations enable automated message delivery, event notifications, and data exchange between Rocket.Chat and other systems.

There are two types of integrations:

1.  **Incoming integrations:** Receive data from external services and post messages into Rocket.Chat rooms.

2.  **Outgoing integrations:** Send data from Rocket.Chat to external services when specific events occur.

Both integration types support **custom JavaScript scripting** for advanced data transformation and processing. Scripts run in an isolated virtual machine (VM) environment for security.

For deeper integrations beyond messaging, consider using [Rocket.Chat Marketplace Apps](https://www.rocket.chat/marketplace#apps). You can also manage integrations programmatically using the [**Integration API.**](https://docs.rocket.chat/v1-api/apidocs/integrations-api)

------------------------------------------------------------------------

## Incoming integrations {#incoming-integrations}

Incoming integrations allow external applications to send data into Rocket.Chat. When you create an incoming integration, Rocket.Chat generates a **unique webhook URL**. External services can send HTTP `POST` requests to this URL to deliver messages or data into one or more rooms.

### Common use cases {#common-use-cases}

- CI/CD notifications

- Monitoring and alerting systems

- Custom APIs and internal tools

### Key capabilities {#key-capabilities}

Incoming integrations support the following features:

- Post messages from external services (for example, CI/CD pipelines, monitoring tools, or APIs)

- Rich message formatting, including attachments, colors, and structured fields

- Custom JavaScript scripts for transforming incoming data

- Posting to multiple channels from a single integration

### Create an incoming integration {#create-an-incoming-integration}

To create a new incoming integration:

1.  In your workspace, go to **Manage → Workspace → Integrations**.

2.  Click **New** in the top-right corner.

3.  Select the **Incoming** tab.

4.  Under the **Settings** tab, enable the **Enabled** toggle.

5.  Configure the required settings:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="375"><p>Field</p></th>
<th data-colwidth="375"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="375"><p><strong>Name</strong></p></td>
<td data-colwidth="375"><p>A descriptive name to help you identify this integration in the list.</p></td>
</tr>
<tr class="even">
<td data-colwidth="375"><p><strong>Post to Channel*</strong></p></td>
<td data-colwidth="375"><p>The destination for messages sent by this integration. Enter:</p>
<p>• <code>#channel-name</code> to post to a channel</p>
<p>• <code>@username</code> to send a direct message</p></td>
</tr>
<tr class="odd">
<td data-colwidth="375"><p><strong>Post as*</strong></p></td>
<td data-colwidth="375"><p>The username that appears as the sender of the message. The selected user must meet the following requirements:</p>
<ul>
<li><p>The user already exists in your workspace.</p></li>
<li><p>The user is a member of the destination channel.</p></li>
<li><p>The user has the <code>Impersonate Other Users</code> <a href="/rocketchat-docs-docusaurus/docs/permissions">permission</a>.</p></li>
</ul>
<p>For information on creating users, see the <a href="/rocketchat-docs-docusaurus/docs/manage-workspace-users"><strong>Manage Workspace Users</strong></a> guide.</p></td>
</tr>
<tr class="even">
<td data-colwidth="375"><p><strong>Alias</strong></p></td>
<td data-colwidth="375"><p>An optional display name that appears instead of the username when messages are posted.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="375"><p><strong>Avatar URL</strong></p></td>
<td data-colwidth="375"><p>A URL to an image used as the avatar for messages sent by this integration. This overrides the default avatar.</p></td>
</tr>
<tr class="even">
<td data-colwidth="375"><p><strong>Emoji</strong></p></td>
<td data-colwidth="375"><p>An optional emoji to use as the avatar instead of an image. See the <a href="https://github.com/ikatyang/emoji-cheat-sheet/blob/master/README.md">emoji cheat sheet</a> for supported values.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="375"><p><strong>Allow to overwrite destination channel in the body parameters</strong></p></td>
<td data-colwidth="375"><p>Allows the integration payload to override the <strong>Post to Channel</strong> setting by specifying a channel or user in the request body.</p></td>
</tr>
<tr class="even">
<td data-colwidth="375"><p><strong>Script Enabled</strong></p></td>
<td data-colwidth="375"><p>Enables custom JavaScript processing for incoming requests. Scripts run in an isolated VM environment and allow you to transform or validate incoming data before it is posted.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="375"><p><strong>Script</strong></p></td>
<td data-colwidth="375"><p>The JavaScript code executed when a request is received. Use this field to customize message content or routing. For example, see <a href="/rocketchat-docs-docusaurus/docs/integrations#script-for-incoming-integration"><strong>Script for incoming integration</strong></a>.</p>
<p>Note that class method bodies execute in strict mode. To ensure compatibility, refer to the <a href="/rocketchat-docs-docusaurus/docs/integrations#script-compatibility">Script compatibility</a> section.</p></td>
</tr>
</tbody>
</table>

1.  Click **Save**.

------------------------------------------------------------------------

### Access incoming webhook integration details {#webhook-details}

After you click **Save**, Rocket.Chat automatically generates the integration details and displays them in the **Instructions** section above. These details are required to connect your external service to Rocket.Chat.

The **Instructions** section includes:

- **Webhook URL:** A unique endpoint where external services can send HTTP `POST` requests.

- **Webhook token:** A token used to authorize requests sent to the webhook.

- **Example payload:** A sample JSON payload showing how to format a message, including text, emojis, and attachments.

- **cURL example:** A ready-to-use `curl` command you can run to test the webhook and verify that messages are delivered successfully.

![](/img/d360/Screenshot%202025-07-28%20155505.png)

------------------------------------------------------------------------

### Test an incoming integration {#test-an-incoming-integration}

After creating an incoming integration, you can test it by sending a request to the generated webhook URL.

#### Webhook URL format {#webhook-url-format}

Each incoming integration uses a webhook URL in the following format:

```
https://{your-server}/hooks/{integrationId}/{token}
```

Incoming integrations use the [**Post Message** endpoint](https://docs.rocket.chat/v1-api/apidocs/post-message). The request body must follow the Post Message payload schema.

#### Send a test request {#send-a-test-request}

The Instructions section provides a ready-to-use cURL command containing your workspace URL, integration ID, webhook token, and a sample payload. Copy the generated command and run it from your terminal.

You can also send a `POST` request to the webhook URL using `curl` following this example:

```
curl https://{your-server}/hooks/{integrationId}/{token} \
     -X POST \
     -H 'Content-Type: application/json' \
     --data '{
       "emoji": ":ghost:",
       "text": "Example message",
       "attachments": [
         {
           "title": "Rocket.Chat",
           "title_link": "https://rocket.chat",
           "text": "Rocket.Chat, the best open source chat",
           "color": "#764FA5",
           "fields": [
             { "title": "Owner", "value": "John Doe" },
             { "title": "Type", "value": "New Contributor" }
           ]
         }
       ]
     }'
```

If the integration is configured correctly, you will receive the test message in the rooms where you want to post. The following screenshot shows the displayed test message:

![](/img/d360/image%28225%29.png)

If you don’t receive this message, try disabling the **Script Enabled** option in the integration settings. Once you’re done, enable it again to use the integration.

------------------------------------------------------------------------

### Script for incoming integration {#script-for-incoming-integration}

Incoming integrations support custom JavaScript for transforming and validating data before it is posted to Rocket.Chat.

#### Script requirements {#script-requirements}

- Scripts must be written in **ES2015 (ECMAScript 6)**. Scripts run natively in a [V8 environment](https://v8.dev/docs), so contemporary JavaScript syntax is supported. Class method bodies always execute in strict mode per the ES2015 specification.

- The script must define a global class named `Script`.

- The `Script` class is instantiated **once** during the first execution and kept in memory.

#### How the script is executed {#how-the-script-is-executed}

Rocket.Chat calls the `process_incoming_request` method **every time a request is received** by the webhook.

```
process_incoming_request(data)
```

- The method receives an object containing the incoming request.

- It must return:

  - A valid Rocket.Chat message object, **or**

  - An object with an `error` property.

If an error object is returned, Rocket.Chat responds to the webhook request with a **400 HTTP status** and a JSON error message.

#### Message requirements {#message-requirements}

A valid Rocket.Chat message must include at least a `text` field, which becomes the message body.

#### Redirecting messages {#redirecting-messages1}

By default, messages are posted to the destination configured in **Post to Channel**. You can override this behavior in the script by specifying a `channel` field. Use a **room ID**, or prefix with `#` for a channel name or `@` for a username.

For example:

- `#general`

- `@john`

Following is a sample script to help you understand the structure:

```
/* exported Script */
/* globals console, _, s */

/** Global Helpers
 *
 * console - A normal console instance
 * _       - An underscore instance
 * s       - An underscore string instance
 */

class Script { // This is the global class instantiated only once during the first execution and then kept in memory.
  /**
   * @params {object} request
   */
  process_incoming_request({ request }) { 
  /** This method takes an object as a parameter with the request property and returns an object with a content property 
      containing a valid Rocket.Chat message, or an object with an error property, which is returned as the response to the request in JSON format 
      with a Code 400 status. **/
    // request.url.hash
    // request.url.search
    // request.url.query
    // request.url.pathname
    // request.url.path
    // request.url_raw
    // request.url_params
    // request.headers
    // request.user._id
    // request.user.name
    // request.user.username
    // request.content_raw
    // request.content

    // console is a global helper to improve debug
    console.log(request.content);

    return {
      content:{ // The content property returns the valid response
        text: request.content.text
        // "attachments": [{
        //   "color": "#FF0000",
        //   "author_name": "Rocket.Cat",
        //   "author_link": "https://open.rocket.chat/direct/rocket.cat",
        //   "author_icon": "https://open.rocket.chat/avatar/rocket.cat.jpg",
        //   "title": "Rocket.Chat",
        //   "title_link": "https://rocket.chat",
        //   "text": "Rocket.Chat, the best open source chat",
        //   "fields": [{
        //     "title": "Priority",
        //     "value": "High",
        //     "short": false
        //   }],
        //   "image_url": "https://rocket.chat/images/mockup.png",
        //   "thumb_url": "https://rocket.chat/images/mockup.png"
        // }]
       }
    };

    // return { // The error response
    //   error: {
    //     success: false,
    //     message: 'Error example'
    //   }
    // };
  }
}
```

#### Handling separate responses {#handling-separate-responses}

When an incoming integration sends messages to more than one room, either by specifying multiple destinations in the **Post to Channel** field or by defining multiple rooms in the script body, Rocket.Chat can return responses for each room individually.

By default, `separateResponse` is set to `false`. In this case, if the message fails to send to any one room, the entire request returns an error.

When `separateResponse` is set to `true`, [Rocket.Chat](http://Rocket.Chat) returns an array of results, one for each room. Each result indicates whether the message was sent successfully or failed. This is useful when posting to multiple destinations, especially when some rooms may be inaccessible to the integration bot.

The following code snippet shows a sample response:

```
{
    "responses": [
        {
            "channel": "#publicChannel", // This is the public channel to which the message is sent
            "message": {
                "alias": "",
                "msg": "Example message",
                "attachments": [
                    {
                        "color": "#764FA5",
                        "text": "Rocket.Chat, the best open source chat",
                        "title": "Rocket.Chat",
                        "title_link": "https://rocket.chat"
                    }
                ],
                "parseUrls": false,
                "bot": {
                    "i": "68874863e327ad8138c3a3df"
                },
                "groupable": false,
                "emoji": ":ghost:",
                "ts": "2025-07-28T11:43:39.154Z",
                "u": {
                    "_id": "C38WSSzrGd2NCjzqJ",
                    "username": "test.cat",
                    "name": "Test Cat"
                },
                "rid": "67b451c857422a89b02e2ec9",
                "_id": "Dz8zc5H3aX8Bp6LtK",
                "_updatedAt": "2025-07-28T11:43:39.204Z",
                "mentions": [],
                "channels": [],
                "md": [
                    {
                        "type": "PARAGRAPH",
                        "value": [
                            {
                                "type": "PLAIN_TEXT",
                                "value": "Example message"
                            }
                        ]
                    }
                ]
            }
        },
        {
            "channel": "#privateChannel", // This is the private channel to which the message is not sent as the bot user does not have access to it
            "error": "error-invalid-room"
        }
    ],
    "success": true
}
```

------------------------------------------------------------------------

## Outgoing integration {#outgoing-integration}

Outgoing integrations send data from Rocket.Chat to external services when specific events occur. They can be triggered by messages, file uploads, room events, or user events.

### Key capabilities {#key-capabilities1}

- React to Rocket.Chat events (messages, file uploads, user actions)

- Send data to external webhooks and APIs

- Trigger word detection for bot commands

- Automatic retry mechanism for failed requests

### Create new outgoing integration {#create-new-outgoing-integration}

To create a new outgoing webhook:

1.  In your workspace, go to **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) \> **Workspace** \> **Integrations**.

2.  Click **New** in the top right corner.

3.  Switch to the **Outgoing** tab.

4.  Update the following settings:

    <table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
    <colgroup>
    <col style="width: 50%" />
    <col style="width: 50%" />
    </colgroup>
    <tbody>
    <tr class="header">
    <th data-colwidth="358"><p>Field</p></th>
    <th data-colwidth="358"><p>Description</p></th>
    </tr>
    &#10;<tr class="odd">
    <td data-colwidth="358"><p><strong>Event Trigger</strong></p></td>
    <td data-colwidth="358"><p>Select the type of event that triggers this outgoing webhook integration. The options are:</p>
    <ul>
    <li><p><strong>Message Sent</strong></p></li>
    <li><p><strong>File Uploaded</strong></p></li>
    <li><p><strong>Room Archived</strong></p></li>
    <li><p><strong>Room Created (public and private)</strong></p></li>
    <li><p><strong>User Joined Room</strong></p></li>
    <li><p><strong>User Left Room</strong></p></li>
    <li><p><strong>User Created</strong></p></li>
    </ul></td>
    </tr>
    <tr class="even">
    <td data-colwidth="358"><p><strong>Enabled</strong></p></td>
    <td data-colwidth="358"><p>Select this option to enable the webhook.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="358"><p><strong>Name</strong></p></td>
    <td data-colwidth="358"><p>Enter a name for your webhook.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="358"><p><strong>Channel</strong></p></td>
    <td data-colwidth="358"><p>Enter the channel to listen on. Enter the name with <code>@</code> for a user or <code>#</code> for a channel. For example, <code>@john</code> or <code>#general</code>. Enter <code>all_public_channels</code> to listen on all public channels, <code>all_private_groups</code> to listen on all private groups, and <code>all_direct_messages</code> to listen to all direct messages.</p>
    <p>The values you can save depend on your permissions:</p>
    <ul>
    <li><p><code>all_public_channels</code>: no extra permission is needed.</p></li>
    <li><p><code>all_private_groups</code> and <code>all_direct_messages</code>: you need the Manage Outgoing Integrations permission (<code>manage-outgoing-integrations</code>). Without it, saving fails with an <strong>Invalid Channel</strong> error.</p></li>
    <li><p>A specific channel (<code>#channel</code>): you must be a member of the channel, unless you have both the Manage Outgoing Integrations and Manage Own Outgoing Integrations permissions.</p></li>
    </ul></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="358"><p><strong>Trigger Words</strong></p></td>
    <td data-colwidth="358"><p>If your event trigger is <strong>Message Sent</strong>, enter the words that should trigger this webhook, separated by commas.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="358"><p><strong>URLs*</strong></p></td>
    <td data-colwidth="358"><p>Enter the one or more URLs that recieves the event data when a trigger occurs. Separate multiple URLs with commas. You can modify this URL inside the script.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="358"><p><strong>Impersonate User</strong></p></td>
    <td data-colwidth="358"><p>Select this option to impersonate a user.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="358"><p><strong>Post as*</strong></p></td>
    <td data-colwidth="358"><p>Specify the username that the integration uses when posting messages. The user must already exist in the workspace.</p>
    <p>For details on how to create users, see the <a href="/users">Users</a> document.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="358"><p><strong>Alias</strong></p></td>
    <td data-colwidth="358"><p>Enter a nickname that appears before the username in messages.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="358"><p><strong>Avatar URL</strong></p></td>
    <td data-colwidth="358"><p>Optionally enter an image URL as the avatar for each message the webhook posts.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="358"><p><strong>Emoji</strong></p></td>
    <td data-colwidth="358"><p>Optionally enter an emoji to use as an avatar.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="358"><p><strong>Token*</strong></p></td>
    <td data-colwidth="358"><p>Enter a token to verify authorized webhook calls. The token is optional but essential to avoid cross-site request forgery (CSRF) or replay attacks.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="358"><p><strong>Script Enabled</strong></p></td>
    <td data-colwidth="358"><p>Select this option to enable the script. You can use scripts to process all messages from a channel and modify how Rocket.Chat creates or cancels the request. You can either cancel the request and return a message or take no action. Additionally, you can create another request within the script using the HTTP global helper. When a response is received from the request, it executes the script, calling another method that allows you to process the response, similar to incoming webhooks.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="358"><p><strong>Script</strong></p></td>
    <td data-colwidth="358"><p>Enter the script used to process requests and responses. For details, see <a href="/rocketchat-docs-docusaurus/docs/integrations#script-for-outgoing-integrations">Script for outgoing integrations</a>. Class method bodies execute in strict mode. Refer to <a href="/rocketchat-docs-docusaurus/docs/integrations#script-compatibility">Script compatibility</a> for supported syntax.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="358"><p><strong>Responding</strong></p></td>
    <td data-colwidth="358"><p>If the handler wishes to post a response back into the channel, a JSON response should be returned as the body. The response body must not be empty for the call to count as successful. A JSON body without text, such as <code>{}</code> or a body with an empty <code>text</code> property, counts as successful, but nothing is posted to the room. An empty body is recorded as a failure in the integration history and is retried when <strong>Retry Failed Url Calls</strong> is on. Non-200 responses will be retried a reasonable number of times. A response will be posted using the alias and avatar specified in this JSON code. It overrides the <strong>Alias</strong> and <strong>Avatar URL</strong> settings.</p></td>
    </tr>
    <tr class="even">
    <td colspan="2" data-colwidth="358,358"><p><strong>Advanced settings</strong></p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="358"><p><strong>Retry Failed Url Calls</strong></p></td>
    <td data-colwidth="358"><p>Select whether the integration should retry a reasonable amount of time if the call out to the URL fails.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="358"><p><strong>Retry Count</strong></p></td>
    <td data-colwidth="358"><p>Set the number of times the integration should be retried if the call to the URL fails.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="358"><p><strong>Retry Delay</strong></p></td>
    <td data-colwidth="358"><p>Select the delay algorithm to be used to call the URLs again. The options are:</p>
    <ul>
    <li><p><strong>powers of ten</strong> (10 ^ x)</p></li>
    <li><p><strong>powers of two</strong> (2 ^ x)</p></li>
    <li><p><strong>increments of two</strong> (x * 2)</p></li>
    </ul></td>
    </tr>
    <tr class="even">
    <td data-colwidth="358"><p><strong>Word Placement Anywhere</strong></p></td>
    <td data-colwidth="358"><p>Select whether the trigger words can be placed anywhere in the sentence other than the beginning.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="358"><p><strong>Run On Edits</strong></p></td>
    <td data-colwidth="358"><p>Select whether the integration runs when the message is edited. Setting this to false will cause the integration to only run on <strong>new</strong> messages.</p></td>
    </tr>
    </tbody>
    </table>

5.  Click **Save**.

### Test an outgoing integration {#test-an-outgoing-integration}

After saving the integration, trigger the event you configured and verify that Rocket.Chat sends a request to the configured **URL**.

For example, if the *Event Trigger* is *Message Sent* and you configured one or more *Trigger Words*, send a message containing one of those trigger words in the selected channel. Rocket.Chat sends a POST request to the configured URL with information about the message and the user who sent it.

To confirm that the integration is working, verify that your webhook endpoint receives the request and review the request payload received by your service.

------------------------------------------------------------------------

### Script for outgoing integrations {#script-for-outgoing-integrations}

#### Overview {#overview}

Outgoing integrations allow Rocket.Chat to send messages and events to external services using HTTP requests.

- Each integration is implemented as a **JavaScript script written in ES2015 (ECMAScript 6)**. Scripts run natively in a [V8 environment](https://v8.dev/docs), so contemporary JavaScript syntax is supported. Class method bodies always execute in strict mode per the ES2015 specification.

- The script must define a global class named `Script`.

- Rocket.Chat instantiates this class **once during the first execution** and reuses the same instance for all subsequent events.

The `Script` class can implement two methods:

- `prepare_outgoing_request`

- `process_outgoing_response`

These methods control how requests are sent to external services and how responses are handled.

#### Event triggers {#event-triggers}

The `prepare_outgoing_request` method is executed when one of the following events occurs in the configured channel.

- **Message Sent**: Triggered when a message starts with one of the configured **Trigger Words**.

- **File Uploaded**: Triggered when a file is uploaded in the channel.

- **Room Archived**: Triggered when the channel is archived.

- **Room Created**: Triggered when a new channel is created.

- **User Joined Room**: Triggered when a user joins the channel.

#### Request handling {#request-handling}

The `prepare_outgoing_request` method must return an object containing at least the `url` and `method` properties. You can also modify or replace the request object before returning it. It is also possible to:

- return nothing to cancel the request

- return a message instead of sending a request

#### Response handling {#response-handling}

The `Script` class may also include another method called `process_outgoing_response`. This method is called for every response received from the request.

**Response parameters**

The method receives an object containing two properties:

- `request`: the object returned by `prepare_outgoing_request`

- `response`: the HTTP response from the request

**Return values**

The `process_outgoing_response` method can return:

- nothing, to continue with the default processing

- `false`, to stop the process

- an object with a `content` property containing a valid Rocket.Chat message

#### Example {#example}

The following example script sends commands such as issues, comments, and pull requests to GitHub:

```
/* exported Script */
/* globals console, _, s, HTTP */

/** Global Helpers
 *
 * console - A standard console instance
 * _       - An underscore instance
 * s       - An underscore string instance
 * HTTP    - The Meteor HTTP object to do sync http calls
 */

class Script {
  /**
   * @params {object} request
   */
  prepare_outgoing_request({ request }) {
    // request.params            {object}
    // request.method            {string}
    // request.url               {string}
    // request.auth              {string}
    // request.headers           {object}
    // request.data.token        {string}
    // request.data.channel_id   {string}
    // request.data.channel_name {string}
    // request.data.timestamp    {date}
    // request.data.user_id      {string}
    // request.data.user_name    {string}
    // request.data.text         {string}
    // request.data.trigger_word {string}

    let match;

    // Change the URL and method of the request
    match = request.data.text.match(/^pr\s(ls|list)/);
    if (match) {
      return {
        url: request.url + '/pulls',
        headers: request.headers,
        method: 'GET'
      };
    }

    // Prevent the request and return a new message
    match = request.data.text.match(/^help$/);
    if (match) {
      return {
        message: {
          text: [
            '**commands**',
            '```',
              '  pr ls [open|closed|all]  List Pull Requests',
            '```'
          ].join('\n')
          // "channel": "#name-of-channel",
          // "attachments": [{
          //   "color": "#FF0000",
          //   "author_name": "Rocket.Cat",
          //   "author_link": "https://open.rocket.chat/direct/rocket.cat",
          //   "author_icon": "https://open.rocket.chat/avatar/rocket.cat.jpg",
          //   "title": "Rocket.Chat",
          //   "title_link": "https://rocket.chat",
          //   "text": "Rocket.Chat, the best open source chat",
          //   "fields": [{
          //     "title": "Priority",
          //     "value": "High",
          //     "short": false
          //   }],
          //   "image_url": "https://rocket.chat/images/mockup.png",
          //   "thumb_url": "https://rocket.chat/images/mockup.png"
          // }]
        }
      };
    }
  }

  /**
   * @params {object} request, response
   */
  process_outgoing_response({ request, response }) {
    // request              {object} - the object returned by prepare_outgoing_request

    // response.error       {object}
    // response.status_code {integer}
    // response.content     {object}
    // response.content_raw {string/object}
    // response.headers     {object}

    var text = [];
    response.content.forEach(function(pr) {
      text.push('> '+pr.state+' [#'+pr.number+']('+pr.html_url+') - '+pr.title);
    });

    // Return false will abort the response
    // return false;

    // Return empty will proceed with the default response process
    // return;

    return {
      content: {
        text: text.join('\n'),
        parseUrls: false
        // "attachments": [{
        //   "color": "#FF0000",
        //   "author_name": "Rocket.Cat",
        //   "author_link": "https://open.rocket.chat/direct/rocket.cat",
        //   "author_icon": "https://open.rocket.chat/avatar/rocket.cat.jpg",
        //   "title": "Rocket.Chat",
        //   "title_link": "https://rocket.chat",
        //   "text": "Rocket.Chat, the best open source chat",
        //   "fields": [{
        //     "title": "Priority",
        //     "value": "High",
        //     "short": false
        //   }],
        //   "image_url": "https://rocket.chat/images/mockup.png",
        //   "thumb_url": "https://rocket.chat/images/mockup.png"
        // }]
      }
    };
  }
}
```

------------------------------------------------------------------------

## Integration pattern {#integration-pattern}

<details>
<summary>Pattern for Incoming Webhooks</summary>

Incoming webhooks allow another platform to notify Rocket.Chat through webhook requests. The process typically follows these steps:

1.  Create an **incoming webhook** in Rocket.Chat.

2.  Understand the data structure sent by the source platform. Most platforms send data in **JSON** format, so you need to know the structure of the data that will be sent to your webhook.

3.  Construct a **Rocket.Chat message** using the data returned by the third-party platform. The message payload should follow the Rocket.Chat message structure.

</details>

<details>
<summary>Pattern for Outgoing Webhooks</summary>

Outgoing webhooks notify a third-party platform about events occurring in your Rocket.Chat workspace. The typical process is as follows:

1.  Generate a **webhook URL** on the third-party platform (for example, Slack).

2.  Create an **outgoing webhook** in Rocket.Chat and replace the **URLs** field with the generated webhook URL.

3.  Understand the data format expected by the third-party platform so you can map Rocket.Chat message data to that structure.

4.  Construct the payload in the format required by the third-party platform.

All data manipulation is handled within the webhook's `Script` **class**.

</details>

## Script compatibility {#script-compatibility}

This section covers the categories of script patterns that can break and the correct alternatives you must use.

Earlier versions of Rocket.Chat transpiled integration scripts with Babel, which converted classes to ES5 prototypes (not strict mode). From Rocket.Chat 9.0.0, Babel is no longer used: scripts are stored and run as written, and class method bodies are always in strict mode (ES2015).

Integrations saved before the upgrade keep running their old transpiled script. The strict-mode rules apply the next time an admin edits and saves the script on 9.0.0 or later, so a script can break on its next edit rather than at the upgrade. Review your integration scripts before you edit them. Any script using `class Script { ... }` that contains the following patterns must be updated.

### Implicit global (high risk) {#implicit-global}

Variables declared without `let`, `const`, or `var` inside a class method throw a `ReferenceError` at runtime.

```
// fails
class Script {
    process_incoming_request({ request }) {
      msg = buildMessage(request.content);  // ReferenceError in strict
      return { content: { text: msg.text } };
    }
  }
// correct
class Script {
    process_incoming_request({ request }) {
      const msg = buildMessage(request.content);
      return { content: { text: msg.text } };
    }
  }
```

### `this` in nested regular functions (high risk) {#this-in-nested-regular-functions-high-risk}

Inside a class method, a nested `function` declaration has `this === undefined` in strict mode. Code that relied on `this` resolving to `globalThis` (for accessing globals like `JSON`) throw a `TypeError`.

```
// fails
class Script {
    process_incoming_request({ request }) {
      function helper() {
        return this.JSON.stringify(request);  // this === undefined in strict, TypeError: Cannot read properties of undefined
      }
      return { content: { text: helper() } };
    }
  }
// correct
class Script {
    process_incoming_request({ request }) {
      const helper = () => {
        return JSON.stringify(request);  // use an arrow function, this inherits the outer scope
      };
      return { content: { text: helper() } };
    }
  }
```

### `arguments.callee` (medium risk) {#argumentscallee-medium-risk}

Referencing `arguments.callee` inside a class method throws a `TypeError` in strict mode. Use a named function expression instead.

```
// fails  
class Script {
    process_incoming_request({ request }) {
      const factorial = function(n) {
        return n <= 1 ? 1 : n * arguments.callee(n - 1);  // TypeError
      };
    }
  }
// correct
class Script {
    process_incoming_request({ request }) {
      const factorial = function f(n) {
        return n <= 1 ? 1 : n * f(n - 1);  // named expression
      };
    }
  }
```

### Octal literals (low risk) {#octal-literals-low-risk}

```
// fails
const perms = 0777;   // SyntaxError in strict
//correct
const perms = 0o777;  // ES2015 octal
```

### Duplicate parameter names (low risk) {#duplicate-parameter-names-low-risk}

```
// fails
function merge(a, a) { ... }  // SyntaxError in strict
// correct
function merge(a, b) { ... }
```

### How script errors are reported {#how-script-errors-are-reported}

A script that breaks a strict-mode rule still saves without an error. What happens next depends on whether the error is a syntax error or a runtime error. The following table shows how each type behaves in an incoming integration.

|                                                                                                        |                                                                                                                                                                                        |                                                                                                                                                             |
|--------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Error type                                                                                             | When you save the integration                                                                                                                                                          | When the webhook receives a request                                                                                                                         |
| **Syntax error**, such as octal literals or duplicate parameter names                                  | The integration saves. The error is stored in the `scriptError` field of the integration, which you can read through the REST API. The integration edit screen doesn't show the error. | The script doesn't run. The webhook returns `200` with `{"success":true}` and posts the raw payload to the destination channel.                             |
| **Runtime error**, such as implicit globals, `this` in nested regular functions, or `arguments.callee` | The integration saves with no error.                                                                                                                                                   | The webhook returns `400` with `{"success":false,"error":"error-running-script"}` and no message is posted. The response doesn't include the error details. |

:::warning

A script with a syntax error passes incoming messages through unchanged. To check a saved script, call `GET /api/v1/integrations.get` and look for the `scriptError` field, which holds the error name and message (for example, `SyntaxError` and `Octal literals are not allowed in strict mode.`).

:::

After you correct the script and save it, the `scriptError` field is cleared and the script runs on the next request.
