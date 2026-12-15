---
title: "Interactions with UI Blocks"
description: "Explore UI examples for Rocket Chat apps. Build secure, interactive elements to support collaboration"
slug: /docs/ui-examples
custom_edit_url: null
---

# Interactions with UI Blocks
We have looked at the various visual elements available in the UIKit module. Now we will learn how to create them in our apps and handle user interactions through examples. Interactions can take different forms. They can be invoked with slash commands, buttons, or automated at regular intervals.

## Interaction flow {#interaction-flow}

When a user interacts with any UI components, it triggers other interactions. Based on the UI component being used, the app receives an interaction of the specified type, and the app gets the context of what the interaction was, what data was filled, the inputs provided by the user, and so on.

A typical interaction flow looks something like this:

1.  A user takes an action that invokes an associated trigger.

2.  Your app processes the action.

3.  Then, your app provides the associated response.

This cycle can go on till the final result is achieved.

## Types of interactions {#types-of-interactions}

You can create interactions according to your needs. Some available options are:

- [Slash commands](/docs/apps-engine-slash-commands) that users can enter to access the app’s features.

- [Event interfaces](/docs/event-interfaces-and-handlers) and handlers that can be used to execute an action based on a user or system action.

- [Displaying UI blocks](/docs/using-uikit-blocks) based on a user or system action.

- Adding app [action buttons](/docs/action-buttons) that can be used to access app features.

- Creating interactive UI, such as forms that receive and process user input.

Typically, you will use multiple elements and interactions in an app to produce the desired results.

The following information provides details about handling **interactive UI** in your apps.

## Interaction payload {#interaction-payload}

Before an interaction can happen, the app must define the UI. You do this by defining the app's UI [building blocks](/docs/building-blocks). Interaction parameters are added while defining the blocks and block elements, such as action ID and block ID. Refer to the [Interaction parameter details](/docs/building-blocks#interaction-parameter-details) section in the **Building Blocks** document for details.

## Handling UIKit interactions {#handling-uikit-interactions}

The `IUIKitInteractionHandler` interface must be implemented by the main `App` class to handle interactions. When a user interacts with the UI, Apps-Engine calls one of four handler methods and sends the interaction payload. You choose which to implement by including them in your class. All four implement the `IUIKitInteractionHandler` interface. The methods are as follows:

- `executeBlockActionHandler`: Method called when a block action is invoked. It is called whenever a user interacts with an interactive element (button, select, overflow menu, date picker). This is the most frequently used handler.

- `executeActionButtonHandler`: Method called when an action button is clicked.

- `executeViewSubmitHandler`: Method called when a modal is submitted. This is called when the user clicks the primary submit button of a modal or contextual bar. This is where you read form field values, validate them, and act on the data.

- `executeViewClosedHandler`: Method called when a modal is closed. It is called when the user dismisses a modal or contextual bar without submitting, by pressing the cancel button, pressing Escape, or clicking outside the UI surface. Common uses include logging analytics events, cleaning up persisted draft state, or displaying a "you may have unsaved changes" warning via a follow-up message.

For further details on the methods, refer to the [Rocket.Chat Apps TypeScript Definition](https://rocketchat.github.io/Rocket.Chat.Apps-engine/interfaces/uikit_IUIKitActionHandler.IUIKitInteractionHandler.html).

For example, the following code snippet shows a sample structure of the main `App` class:

```
import { App } from '@rocket.chat/apps-engine/definition/App';
import {
    IUIKitInteractionHandler,
    UIKitBlockInteractionContext,
    UIKitViewSubmitInteractionContext,
    UIKitViewCloseInteractionContext,
    IUIKitResponse
} from '@rocket.chat/apps-engine/definition/uikit'; // Importing the necessary interfaces
// Add any other required interfaces
export class MyApp extends App implements IUIKitInteractionHandler { // Implement the IUIKitInteractionHandler interface
    constructor(info: IAppInfo, logger: ILogger, accessors: IAppAccessors) {
        super(info, logger, accessors);
    }
    public async executeBlockActionHandler(
        context: UIKitBlockInteractionContext,
        read: IRead,
        http: IHttp,
        persistence: IPersistence,
        modify: IModify
    ): Promise<IUIKitResponse> {
     // ... function definition goes here
         return context.getInteractionResponder().successResponse();
    }
    public async executeActionButtonHandler(
        context: UIKitActionButtonInteractionContext,
        _read: IRead,
        _http: IHttp,
        _persistence: IPersistence,
        modify: IModify,
    ): Promise<IUIKitResponse> {
      // ... function definition goes here
         return context.getInteractionResponder().successResponse();
      }
    public async executeViewSubmitHandler(
        context: UIKitViewSubmitInteractionContext,
        read: IRead,
        http: IHttp,
        persistence: IPersistence,
        modify: IModify
    ): Promise<IUIKitResponse> {
        return context.getInteractionResponder().successResponse();
    }
    public async executeViewClosedHandler(
        context: UIKitViewCloseInteractionContext,
        read: IRead,
        http: IHttp,
        persistence: IPersistence,
        modify: IModify
    ): Promise<IUIKitResponse> {
        return context.getInteractionResponder().successResponse();
    }
}
```

As shown in the code sample, each method receives five standard parameters, described as follows:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="244"><p>Parameter</p></th>
<th data-colwidth="244"><p>Interface</p></th>
<th data-colwidth="244"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="244"><p><code>context</code></p></td>
<td data-colwidth="244"><p>The interface depends on the method used.</p>
<ul>
<li><p><code>executeBlockActionHandler</code> uses <code>UIKitBlockInteractionContext</code></p></li>
<li><p><code>executeActionButtonHandler</code> uses <code>UIKitActionButtonInteractionContext</code></p></li>
<li><p><code>executeViewClosedHandler</code> uses <code>UIKitViewCloseInteractionContext</code></p></li>
<li><p><code>executeViewSubmitHandler</code> uses <code>UIKitViewSubmitInteractionContext</code></p></li>
</ul></td>
<td data-colwidth="244"><p>This accessor includes all data about the interaction.</p></td>
</tr>
<tr class="even">
<td data-colwidth="244"><p><code>read</code></p></td>
<td data-colwidth="244"><p><code>IRead</code></p></td>
<td data-colwidth="244"><p>This accessor has read-only access to rooms, users, messages, settings, and persistence.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="244"><p><code>http</code></p></td>
<td data-colwidth="244"><p><code>IHttp</code></p></td>
<td data-colwidth="244"><p>This accessor is used to make outbound HTTP requests (REST APIs, webhooks).</p></td>
</tr>
<tr class="even">
<td data-colwidth="244"><p><code>persistence</code></p></td>
<td data-colwidth="244"><p><code>IPersistence</code></p></td>
<td data-colwidth="244"><p>This accessor is used for the app's persistence storage.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="244"><p><code>modify</code></p></td>
<td data-colwidth="244"><p><code>IModify</code></p></td>
<td data-colwidth="244"><p>This accessor is used to make modifications with the app, such as sending messages and opening another UI block.</p></td>
</tr>
</tbody>
</table>

## Interaction responses {#interaction-responses}

Each handler method must return `IUIKitResponse`. Use `context.getInteractionResponder()` to create the appropriate response. The response determines what happens to the UI after the interaction. The following options are available for returning responses:

- `successResponse()`: This closes the current interaction. No visible changes are made to the UI beyond any message updates that you may have defined. This is the most common return value. The following code snippet shows the format of the response that you need to include:

```
return context.getInteractionResponder().successResponse();
```

- `viewErrorResponse()`: You can use this in cases when the user enters incorrect input or leaves a mandatory field blank. This keeps the UI surface open and highlights the specific input fields with error messages. The user sees an error message displayed below the input field without the modal closing, based on what you have added in your code. The following code snippet shows an example:

```
return context.getInteractionResponder().viewErrorResponse({
    viewId: data.view.id,
    errors: {
        name:     'Name is required.',
        category: 'Please select a category.',
        // here, the key is the actionId of the input field to highlight
        // value is the the error message to display
    },
});
```

Each handler invocation is stateless. You must explicitly persist any data you want available across interactions.

## `state` object {#state-object}

The `state` property is a member of the [IUIKitSurface interface](https://rocketchat.github.io/Rocket.Chat.Apps-engine/interfaces/uikit_IUIKitSurface.IUIKitSurface.html#state). It is a collection of all user inputs from interactive elements present within a surface (modal or contextual bar). The Rocket.Chat client automatically populates it when a user submits a view, and it is delivered to your app through the interaction context.

For example: Consider a form submission modal containing interactive elements, such as input fields and drop-down menus. When a user fills out the form, the values are bundled together into `state` and sent to your app's submit handler, including the block ID and the action ID.

The `state` object is useful when you want to take additional actions with the data that users enter. You can implement [data persistence](/docs/app-data-persistence), add app logs, and update or open a UI surface based on the user’s input.

Let’s look at the ways in which you can use the `state` object in your apps.

- Within the `executeViewSubmitHandler` method, the `state` object can be used to store the user input values when the user clicks the submit button on the surface. For example, refer to the following code snippet:

```
public async executeViewSubmitHandler(
    context: UIKitViewSubmitInteractionContext,
    read: IRead,
    http: IHttp,
    persistence: IPersistence,
    modify: IModify
): Promise<IUIKitResponse> {

    const data = context.getInteractionData();

    // Type the state explicitly since the interface uses the broad `object` type
    const { state }: { state?: Record<string, Record<string, string>> } = data.view;
    // ... rest of the code
    return { success: true };
}
```

- The `state` object can also be used in the `executeViewClosedHandler` method to clean up persistence storage or to capture any partial data. Refer to the following code snippet:

```
public async executeViewClosedHandler(
    context: UIKitViewCloseInteractionContext,
    read: IRead,
    http: IHttp,
    persistence: IPersistence,
    modify: IModify
): Promise<IUIKitResponse> {

    const data = context.getInteractionData();
    const { state } = data.view;

    // Capture any partial input if needed
    this.getLogger().debug('View closed with state:', JSON.stringify(state));

    return { success: true };
}
```

Explore the examples in the sub-section and learn how to create visual elements and handle user interactions.
