---
title: "Handle User Interactions Example"
slug: /docs/handle-user-interactions-example
sidebar_position: 6
custom_edit_url: null
---

# Handle User Interactions Example
In this document, we will go over a sample app that demonstrates the full lifecycle of a UIKit interaction: a user triggers a slash command, a modal is displayed, the user fills it in and submits, and the app persists the data and logs it. This document walks through each part of the flow.

## Overview of the interaction flow {#overview-of-the-interaction-flow}

A typical UIKit interaction in Rocket.Chat apps follows this pattern:

1.  A user performs an action such as typing a slash command or clicking a button. This produces a `triggerId`.

2.  The app uses that triggerId to open a surface (a modal or a contextual bar) via `modify.getUiController().openSurfaceView()`.

3.  The user interacts with the surface. Rocket.Chat sends the interaction back to the app by calling the relevant handler method on your app class.

4.  The handler reads the interaction data, does its work (validation, persistence, messaging), and returns a response.

In this sample app, the surface is a feedback form modal, the trigger is the `/feedback` slash command, and the app handles three interaction types: block actions, submissions, and closures.

## Step 1: Implement `IUIKitInteractionHandler` {#step-1-implement}

For your app class to receive UIKit interaction events, it must implement the [IUIKitInteractionHandler](https://rocketchat.github.io/Rocket.Chat.Apps-engine/interfaces/uikit_IUIKitActionHandler.IUIKitInteractionHandler.html) interface. Modify the main class as follows:

```
export class SampleApp extends App implements IUIKitInteractionHandler {
    constructor(info: IAppInfo, logger: ILogger, accessors: IAppAccessors) {
        super(info, logger, accessors);
    }
    // handler methods go here
}
```

`IUIKitInteractionHandler` declares four optional methods:

- `executeBlockActionHandler`

- `executeViewSubmitHandler`

- `executeViewClosedHandler`

- `executeActionButtonHandler`

You only need to implement the ones your app uses. The framework will automatically call the appropriate method based on the user's actions. See the [Interactions with UI Blocks](/docs/ui-examples) document for more details.

## Step 2: Define the modal {#step-2-define-the-modal}

The feedback form modal is defined by the `formModal()` function, which returns an `IUIKitSurface` object. This object describes the visual structure of the modal and contains the block definitions.

Each block and input element needs an `actionId` assigned to it. Rather than scattering raw strings like 'feedback-topic' across the file, the app defines them once as constants at the top and references them by name everywhere else. These constants are string identifiers used to connect two parts of the interaction lifecycle: defining the modal and reading back its data on submission.

Add the constants and function as follows:

```
const FEEDBACK_MODAL_ID = 'feedback-form-modal';
const ACTION_TOPIC = 'feedback-topic';
const ACTION_CATEGORY = 'feedback-category';
const ACTION_PRIORITY = 'feedback-priority';
const ACTION_DESCRIPTION = 'feedback-description';

function formModal(appId: string, viewId?: string): IUIKitSurface {
    const introBlock = {
        type: 'section',
        blockId: 'intro-block',
        text: {
            type: 'plain_text',
            text: 'We would love to hear your feedback!',
        },
    };

    const dividerBlock = {
        type: 'divider',
        blockId: 'divider-block',
    };

    const topicBlock = {
        type: 'input',
        blockId: 'topic-block',
        label: {
            type: 'plain_text',
            text: 'Topic',
        },
        element: {
            type: 'plain_text_input',
            actionId: ACTION_TOPIC,
            appId,
            blockId: 'topic-block',
            placeholder: {
                type: 'plain_text',
                text: 'e.g. Search is slow',
            },
            multiline: false,
        },
        optional: false,
    };

    const categoryBlock = {
        type: 'input',
        blockId: 'category-block',
        label: {
            type: 'plain_text',
            text: 'Category',
        },
        element: {
            type: 'static_select',
            actionId: ACTION_CATEGORY,
            appId,
            blockId: 'category-block',
            placeholder: {
                type: 'plain_text',
                text: 'Select a category',
            },
            options: [
                { text: { type: 'plain_text', text: 'UI' }, value: 'ui' },
                { text: { type: 'plain_text', text: 'Bug' }, value: 'bug' },
                { text: { type: 'plain_text', text: 'Feature Request' }, value: 'feature' },
                { text: { type: 'plain_text', text: 'Other' }, value: 'other' },
            ],
        },
        optional: false,
    };

    const priorityBlock = {
        type: 'input',
        blockId: 'priority-block',
        label: {
            type: 'plain_text',
            text: 'Priority'
        },
        element: {
            type: 'static_select',
            actionId: ACTION_PRIORITY,
            appId,
            blockId: 'priority-block',
            options: [
                { text: { type: 'plain_text', text: '🟢 Low', emoji: true }, value: 'low' },
                { text: { type: 'plain_text', text: '🟡 Medium', emoji: true }, value: 'medium' },
                { text: { type: 'plain_text', text: '🔴 High', emoji: true }, value: 'high' },
            ],
        },
        optional: false,
    };

    const descriptionBlock = {
        type: 'input',
        blockId: 'description-block',
        label: {
            type: 'plain_text',
            text: 'Description',
        },
        element: {
            type: 'plain_text_input',
            actionId: ACTION_DESCRIPTION,
            appId,
            blockId: 'description-block',
            placeholder: {
                type: 'plain_text',
                text: 'Please provide a detailed description of your feedback.',
            },
            multiline: true,
        },
        optional: true,
    };
```

In the same function, we will return the modal with the title, submit and cancel buttons, and blocks.

```
    return {
        id: viewId || FEEDBACK_MODAL_ID,
        type: UIKitSurfaceType.MODAL,
        appId,

        title: {
            type: 'plain_text',
            text: 'Feedback form',
        } as any,

        submit: {
            type: 'button',
            actionId: 'submit-action',
            appId,
            text: {
                type: 'plain_text',
                text: 'Submit',
            },
        } as any,

        close: {
            type: 'button',
            actionId: 'close-action',
            appId,
            text: {
                type: 'plain_text',
                text: 'Cancel',
            },
        } as any,

        blocks: [
            introBlock,
            dividerBlock,
            topicBlock,
            categoryBlock,
            priorityBlock,
            descriptionBlock,
        ] as any,
    };
```

The `type` field tells Rocket.Chat what kind of surface to render. Using `UIKitSurfaceType.MODAL` produces a pop-up window. If you wanted a sidebar instead, you would use `UIKitSurfaceType.CONTEXTUAL_BAR` here.

Each block in the `blocks` array is a JSON object describing one section of the form that we defined earlier.

## Step 3: Open the modal from a slash command {#step-3}

The `FeedbackForm` class implements `ISlashCommand`. Its `executor` method runs whenever a user types `/feedback` in a room. Add the class as follows:

```
class FeedbackForm implements ISlashCommand {
    public command = 'feedback';
    public i18nParamsExample = 'slashcommand_params';
    public i18nDescription = 'slashcommand_description';
    public providesPreview = false;

    constructor(private readonly appId: string) { }

    public async executor(context: SlashCommandContext, _read: IRead, modify: IModify): Promise<void> {
        const triggerId = context.getTriggerId();
        if (!triggerId) {
            return;
        }

        const sender = context.getSender();
        const modal = formModal(this.appId);

        await modify.getUiController().openSurfaceView(
            modal,
            { triggerId },
            sender,
        );
    }
}
```

- - The `triggerId` is a short-lived token that [Rocket.Chat](http://Rocket.Chat) generates whenever a user takes an action. It is the framework's way of confirming that a real user interaction happened before showing a surface. If `getTriggerId()` returns `undefined`, the call to `openSurfaceView()` would fail silently. `getTriggerId()` can return `undefined` when an interaction is triggered programmatically without a user action.

- `openSurfaceView()` takes three arguments: the surface definition, an object containing the `triggerId`, and the user the surface should be shown to.

Now register the slash command in `extendConfiguration` on the main app class. So the main class looks like this:

```
export class DocsampleApp extends App implements IUIKitInteractionHandler {
    constructor(info: IAppInfo, logger: ILogger, accessors: IAppAccessors) {
        super(info, logger, accessors);
    }

    protected async extendConfiguration(configuration: IConfigurationExtend): Promise<void> {
        await configuration.slashCommands.provideSlashCommand(new FeedbackForm(this.getID()));
    }
```

`this.getID()` returns the app's unique identifier, which is passed into `formModal()` so that every block and element can be associated with the correct app.

## Step 4: Handle submission {#step-5-handle-submission}

`executeViewSubmitHandler` is called when the user presses the **Submit** button on a modal or contextual bar. Adding the following method to the main class:

```
public async executeViewSubmitHandler(
        context: UIKitViewSubmitInteractionContext,
        _read: IRead,
        _http: IHttp,
        persistence: IPersistence,
        modify: IModify,
    ): Promise<IUIKitResponse> {

        const { view, user, room } = context.getInteractionData();

        const state = view.state as Record<string, Record<string, string>>;

        const topic = state?.['topic-block']?.[ACTION_TOPIC] || '';
        const categoryKey = state?.['category-block']?.[ACTION_CATEGORY] || 'other';
        const priorityKey = state?.['priority-block']?.[ACTION_PRIORITY] || 'medium';
        const description = state?.['description-block']?.[ACTION_DESCRIPTION] || '';

        if (!topic || topic.trim().length === 0) {
            return context.getInteractionResponder().viewErrorResponse({
                viewId: view.id,
                errors: {
                    [ACTION_TOPIC]: 'Topic is required.',
                },
            });
        }

        const record = {
            topic,
            category: categoryKey,
            priority: priorityKey,
            description,
            submittedAt: new Date().toISOString(),
            roomId: room ? room.id : null,
        };

        const userAssoc = new RocketChatAssociationRecord(
            RocketChatAssociationModel.USER,
            user.id,
        );

        await persistence.createWithAssociation(record, userAssoc);

        this.getLogger().info( // logging the feedback
            `[ViewSubmit] persisted feedback — user=${user.username} details: ${JSON.stringify(record, null, 2)}`
        );

        if (room) {     // posting acknowledgment to the room
            const msgCreator = modify.getCreator().startMessage();
            msgCreator.setRoom(room);
            msgCreator.setBlocks([
                {
                    type: 'section',
                    blockId: 'feedback-ack',
                    text: {
                        type: 'mrkdwn',
                        text: `Thanks *@${user.username}*, your feedback on *${topic}* has been received!`,
                    },
                    accessory: {
                        type: 'button',
                        actionId: 'view-my-feedback',
                        appId: this.getID(),
                        blockId: 'feedback-ack',
                        text: {
                            type: 'plain_text',
                            text: 'View feedback count',
                        },
                    },
                },
            ] as any);
            await modify.getCreator().finish(msgCreator);
        }

        return context.getInteractionResponder().successResponse();
    }
```

Let’s look at some details of this method:

- The `room` field on the interaction data is the room from which the modal was opened. It is available directly on the interaction payload as of Rocket.Chat 8.5.0.

- `view.state` is a nested object where the outer key is the `blockId` and the inner key is the `actionId` of the element. For example, to get the value of the topic field, you look up `state['topic-block']['feedback-topic']`, matching the `blockId` and `actionId` defined in the modal.

- Validating required fields: Even though `optional: false` is set on the topic block, we added server-side validation. If the **Topic** field is empty, the handler returns a `viewErrorResponse`. This keeps the modal open and shows an error message next to the field. The keys in the errors object must match the `actionId` values of the fields you want to mark as invalid.

- Persisting the data: Once validated, the submission is stored using `IPersistence`. A `RocketChatAssociationRecord` scopes the record to the submitting user, so it can be retrieved later by querying against the same user ID.

- Posting the acknowledgment to the room: After persisting, the handler posts a block-based message to the originating room.

## Step 5: Handle block action {#step-6}

`executeBlockActionHandler` is called when the user clicks the **View feedback count** button on the acknowledgment message.

```
public async executeBlockActionHandler(
        context: UIKitBlockInteractionContext,
        read: IRead,
        _http: IHttp,
        _persistence: IPersistence,
        modify: IModify,
    ): Promise<IUIKitResponse> {

        const { actionId, user, room, message } = context.getInteractionData();

        this.getLogger().info(
            `Received block action with id ${actionId} from user ${user.username} in room ${room?.id ?? 'unknown'}`,
        );

        if (actionId === 'view-my-feedback' && message?.id) { // action ID and message ID check
            const persistenceRead = read.getPersistenceReader();
            const userAssoc = new RocketChatAssociationRecord(
                RocketChatAssociationModel.USER, user.id
            );
            const records = await persistenceRead.readByAssociation(userAssoc);
            const count = records.length;

            const msgUpdater = await modify.getUpdater().message(message.id, user);
            msgUpdater.setBlocks([
                {
                    type: 'section',
                    blockId: 'feedback-count',
                    text: {
                        type: 'mrkdwn',
                        text: `You have submitted *${count}* feedback item(s) in total.`,
                    },
                },
            ] as any);
            await modify.getUpdater().finish(msgUpdater);
        }

        return context.getInteractionResponder().successResponse();
    }
```

:::warning

The `room` field on the interaction data is the room where the block action was triggered, available directly on the payload as of Rocket.Chat 8.5.0.

:::

## Step 6: Handle a view closure {#step-6-handle-a-view-closure}

`executeViewClosedHandler` is called when the user clicks **Cancel** or closes the modal without submitting. In this app, the handler only logs the event and returns success, no data needs to be cleaned up.

```
    public async executeViewClosedHandler(
        context: UIKitViewCloseInteractionContext,
        _read: IRead,
        _http: IHttp,
        _persistence: IPersistence,
        _modify: IModify,
    ): Promise<IUIKitResponse> {
        const { user, view, room } = context.getInteractionData();
        this.getLogger().info(`User ${user.username} closed modal ${view.id} in room ${room?.id ?? 'unknown'} without submitting`);
        return context.getInteractionResponder().successResponse();
    }
```

You can use this handler for cleanup tasks. For example, releasing a lock, canceling a pending draft, or recording an analytics event. You must still return `successResponse()` even when there is nothing to do.

The following block shows the complete interaction loop for the sample app:

```
User enters /feedback in a room
        │
        ▼
FeedbackForm.executor()
  └── opens modal via openSurfaceView()
        │
        ├──> User clicks Cancel
        │       │
        │       ▼
        │   executeViewClosedHandler() — logs and returns success
        │
        └──> User fills form and clicks Submit
                │
                ▼
        executeViewSubmitHandler()
          ├── reads room directly from interaction data
          ├── reads view.state using blockId → actionId keys
          ├── validates topic field in the form; returns viewErrorResponse if empty
          ├── persists record
          └── posts acknowledgment message with "View feedback count" button
                                │
                                └──> User clicks the button
                                            │
                                            ▼
                                executeBlockActionHandler()
                                  ├── uses actionId 'view-my-feedback'
                                  ├── reads all USER records for this user
                                  └── updates message in place with count
```

## Testing the app {#testing-the-app}

Upload the private app to your workspace. Send the `/feedback` slash command to any channel. The modal opens as shown in the following screenshot:

![](/img/d360/image%28363%29.png)

After you submit the form, the app bot sends an acknowledgment message to the channel:

![](/img/d360/image%28364%29.png)

Click **View feedback count** to view the total number of feedback you submitted.

You can also check the app logs for more details. Go to the **Private apps** section in **Marketplace**, where you uploaded the app. Select the **Logs** tab for your app. The following screenshot shows an example:

![](/img/d360/image%28365%29.png)

In this way, your apps can handle user interactions.
