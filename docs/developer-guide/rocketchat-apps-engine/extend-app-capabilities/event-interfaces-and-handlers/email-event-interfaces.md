---
title: "Email - Event Interfaces"
description: "Explore email event interfaces in Rocket Chat. Build secure integrations and enhance messaging workflows."
slug: /docs/email-event-interfaces
sidebar_position: 1
custom_edit_url: null
---

# Email - Event Interfaces
The table below lists email-related events and their purposes. If you want to execute actions based on email events, you can use the event mentioned below as an event interface. For further details, you can refer to the [Apps-Engine TypeScript definition](https://rocketchat.github.io/Rocket.Chat.Apps-engine/interfaces/email_IPreEmailSent.IPreEmailSent.html).

<table data-borderstyle="Solid" width="738">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="369"><p>Interface</p></th>
<th data-colwidth="369"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="369"><p><code>IPreEmailSent</code></p></td>
<td data-colwidth="369"><p>The event interface allows apps to register as a handler of the <code>IPreEmailSent</code> event.</p>
<p>This event is triggered before the mailer sends an email.</p>
<p>To prevent the email from being sent, you can throw an error with a message specifying the reason for rejection.</p></td>
</tr>
</tbody>
</table>
