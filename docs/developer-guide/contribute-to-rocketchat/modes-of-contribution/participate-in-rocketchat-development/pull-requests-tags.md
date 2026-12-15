---
title: "Pull Request Tags"
description: "Learn about Rocket Chat pull request tags. Classify contributions and streamline secure development workflows."
slug: /docs/pull-requests-tags
sidebar_position: 3
custom_edit_url: null
---

# Pull Request Tags
Rocket.Chat encourages contributions from developers worldwide. One of the primary ways to contribute is through pull requests (PRs). PRs are a critical part of maintaining and improving the software, and they can range from bug fixes to the addition of new features. However, it's essential to follow specific guidelines when submitting a PR to ensure clarity and ease of understanding for the reviewers.

This guide provides a succinct overview of the best practices for creating PRs for Rocket.Chat.

These PR tags can include:

```
feat|fix|ci|chore|docs|test|refactor|i18n|regression|revert
```

Here's a brief explanation of each:

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="150"><p>PR Tag</p></th>
<th data-colwidth="400"><p>Description</p></th>
<th data-colwidth="405"><p>Bad example</p></th>
<th data-colwidth="405"><p>Good example</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="150"><p><code>feat:</code></p></td>
<td data-colwidth="400"><p>Use this tag when adding a new feature that is significant to the end-user.</p>
<p>The title should describe what’s being added, not how it was added, and shouldn’t start with <code>Add ...</code>, <code>New ...</code>, or <code>Feature ...</code>.</p></td>
<td data-colwidth="405"><ul>
<li><p><code>feat: Add the ability to set tags in the Omnichannel room closing dialog</code></p></li>
<li><p><code>feat: Adds the ability for Rocket.Chat Apps to create discussions</code></p></li>
<li><p><code>feat: Add MMS support to Voxtelesys</code></p></li>
<li><p><code>feat: Add Color variable to the left sidebar</code></p></li>
</ul></td>
<td data-colwidth="405"><ul>
<li><p><code>feat: Ability to set tags in the Omnichannel room closing dialog</code></p></li>
<li><p><code>feat: Ability for Rocket.Chat Apps to create discussions</code></p></li>
<li><p><code>feat: MMS support to Voxtelesys</code></p></li>
<li><p><code>feat: Color variable to the left sidebar</code></p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="150"><p><code>fix:</code></p></td>
<td data-colwidth="400"><p>This tag is for fixing something not working or behaving incorrectly from the end-user perspective.</p>
<p>The title should describe what's being fixed, not how it was fixed.</p></td>
<td data-colwidth="405"><ul>
<li><p><code>fix: Add Content-Type for public files with JWT</code></p></li>
</ul></td>
<td data-colwidth="405"><ul>
<li><p><code>fix: Missing Content-Type header for public files with JWT</code></p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="150"><p><code>chore:</code></p></td>
<td data-colwidth="400"><p>Use this for small tasks such as changing a function name or something very quick that doesn't fit in another category.</p>
<p>The title should describe what's being changed, not how it was changed.</p></td>
<td data-colwidth="405"><ul>
<li><p><code>chore: Renaming `getNewMessage` function and replacing it in all files that use this function</code></p></li>
</ul></td>
<td data-colwidth="405"><ul>
<li><p><code>chore: Rename `getNewMessage` function</code></p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="150"><p><code>docs:</code></p></td>
<td data-colwidth="400"><p>This tag is for documentation such as README.md files, and other markdown and instruction files that bring value to the community.</p>
<p>The title should describe what's being changed, not how it was changed.</p></td>
<td data-colwidth="405"></td>
<td data-colwidth="405"><ul>
<li><p><code>docs: Update Pull Request Template</code></p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="150"><p><code>refactor:</code></p></td>
<td data-colwidth="400"><p>Use this for a code refactor that doesn't change behavior (it doesn't add anything and doesn't fix anything) such as converting a JavaScript file to TypeScript.</p></td>
<td data-colwidth="405"></td>
<td data-colwidth="405"><ul>
<li><p><code>refactor: RoomInfo to typescript</code></p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="150"><p><code>ci:</code></p></td>
<td data-colwidth="400"><p>This tag is for changes that update or add a CI configuration.</p></td>
<td data-colwidth="405"></td>
<td data-colwidth="405"><ul>
<li><p><code>ci: PR title check to use conventional commits</code></p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="150"><p><code>test:</code></p></td>
<td data-colwidth="400"><p>This tag is for adding tests.</p></td>
<td data-colwidth="405"></td>
<td data-colwidth="405"><ul>
<li><p><code>test: RoomInfo e2e tests</code></p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="150"><p><code>i18n:</code></p></td>
<td data-colwidth="400"><p>Use this for updating or adding any translations.</p></td>
<td data-colwidth="405"></td>
<td data-colwidth="405"><ul>
<li><p><code>i18n: Homepage translations to pt-BR</code></p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="150"><p><code>regression:</code></p></td>
<td data-colwidth="400"><p>This tag is for changes made during any release candidate cycle to add something missing or fix something broken during the last development cycle and not published to a final release yet.</p></td>
<td data-colwidth="405"></td>
<td data-colwidth="405"><ul>
<li><p><code>regression: Fix not being able to mark room as read</code></p></li>
<li><p><code>regression: Add missing field to `users` endpoint</code></p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="150"><p><code>revert:</code></p></td>
<td data-colwidth="400"><p>Use this tag when undoing a change that was previously merged. The title should name the change being reverted.</p></td>
<td data-colwidth="405"></td>
<td data-colwidth="405"><ul>
<li><p><code>revert: Phishing resistant multi factor authentication</code></p></li>
</ul></td>
</tr>
</tbody>
</table>

Contributing to Rocket.Chat through pull requests is a valuable way to improve the platform and engage with the open-source community. By following these guidelines for PR tags, contributors can ensure their work is understood and appreciated by the Rocket.Chat team and the broader community.

Remember, the key is to describe what's being changed, fixed, or added, not how it was done. Happy contributing!
