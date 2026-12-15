---
title: "Android - WCAG 2.1 report"
description: "Explore Rocket.Chat Android app accessibility: compliance, inclusive UI/UX design and support for users with disabilities."
slug: /docs/mobile-application-accessibility-android
sidebar_position: 7
custom_edit_url: null
---

# Android - WCAG 2.1 report
**WCAG 2.1 Edition**

**(Based on VPAT® Version 2.5)**

**Name of Product:** [Rocket.Chat](http://Rocket.Chat)

**Platform:** Android

**Report Date:** May 20, 2025

**Product Description:** Rocket.Chat is a customizable open source communications platform for organizations with high standards of data protection. It enables real-time conversations between colleagues, with other companies or with your customers, across devices on web, desktop or mobile. While our commitment is to ensure accessibility within the team collaboration product, we acknowledge that users may interact with third-party integrations, plugins, or content. These components are beyond our direct control, and their accessibility may vary.

**Contact information:** <support@rocket.chat>

**Website:** [Accessibility Statement](/docs/accessibility-statement)

**Applicable Standards/Guidelines**

This report covers the degree of conformance with the following accessibility standards/guidelines:

<table data-borderstyle="solid" width="2458">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="1229"><p>Standard/Guideline</p></th>
<th data-colwidth="1229"><p>Included in report</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="1229"><p><a href="https://www.w3.org/TR/WCAG20/">Web Content Accessibility Guidelines 2.0</a></p></td>
<td data-colwidth="1229"><p>Level A: Yes</p>
<p>Level AA: Yes</p>
<p>Level AAA: No</p></td>
</tr>
<tr class="even">
<td data-colwidth="1229"><p><a href="https://www.w3.org/TR/WCAG21/">Web Content Accessibility Guidelines 2.1</a></p></td>
<td data-colwidth="1229"><p>Level A: Yes</p>
<p>Level AA: Yes</p>
<p>Level AAA: No</p></td>
</tr>
</tbody>
</table>

**Terms**

The terms used in the Conformance Level information are defined as follows:

- Supports: The functionality of the product has at least one method that meets the criterion without known defects or meets with equivalent facilitation.

- Partially Supports: Some functionality of the product does not meet the criterion.

- Does Not Support: The majority of product functionality does not meet the criterion.

- Not Applicable: The criterion is not relevant to the product.

- Not Evaluated: The product has not been evaluated against the criterion. This can only be used in WCAG 2.0 Level AAA.

:::note

For criteria marked “Supports,” substantial conformance with the criterion by the product or service has been determined through the Evaluation Testing, which includes a mix of external audit—conducted by an expert in the field—and self-assessment by the [Rocket.Chat](http://Rocket.Chat) team.

:::

:::note

In the tables below, for all criteria marked “Not Applicable,” the specific feature covered by that criterion is not part of the product. For example: If keyboard navigation is not the main form of navigation in the mobile platform and by design the content is optimized for easier vertical scrolling, then WCAG criterion 2.4.1 Bypass Blocks, will be marked “Not Applicable."

:::

<table data-borderstyle="solid" width="729">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="243"><p>WCAG Criterion</p></th>
<th data-colwidth="243"><p>Results</p></th>
<th data-colwidth="243"><p>Remarks and explanations</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/WAI/WCAG21/Understanding/non-text-content.html">1.1.1 Non-text content (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/WAI/WCAG21/Understanding/audio-only-and-video-only-prerecorded.html">1.2.1 Audio-only and Video-only (Prerecorded) (A)</a></p></td>
<td data-colwidth="243"><p>Not Applicable</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html">1.2.2 Captions (Prerecorded) (A)</a></p></td>
<td data-colwidth="243"><p>Not Applicable</p></td>
<td data-colwidth="243"><p><a href="http://Rocket.Chat">Rocket.Chat</a> Mobile does not provide automated captioning for prerecorded videos. Content authors must ensure that captions are included in the file before uploading to the chat.</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/WAI/WCAG21/Understanding/audio-description-or-media-alternative-prerecorded.html">1.2.3 Audio Description or Media Alternative (Prerecorded) (A)</a></p></td>
<td data-colwidth="243"><p>Does Not Support</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/WAI/WCAG21/Understanding/captions-live.html">1.2.4 Captions (Live) (AA)</a></p></td>
<td data-colwidth="243"><p>Not Applicable</p></td>
<td data-colwidth="243"><p><a href="http://Rocket.Chat">Rocket.Chat</a> does not provide native live-streaming services or live captioning. If live video or audio is shared through external services, captions must be handled by the respective platform or tool used</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/WAI/WCAG21/Understanding/audio-description-prerecorded.html">1.2.5 Audio Description (Prerecorded) (AA)</a></p></td>
<td data-colwidth="243"><p>Not Applicable</p></td>
<td data-colwidth="243"><p><a href="http://Rocket.Chat">Rocket.Chat</a> Mobile does not modify or process uploaded media files. Content authors must embed audio descriptions within the video file before uploading to the chat.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html">1.3.1 Info and Relationships (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#content-structure-separation-sequence">1.3.2 Meaningful Sequence (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#content-structure-separation-understanding">1.3.3 Sensory Characteristics (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#orientation">1.3.4 Orientation (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#identify-input-purpose">1.3.5 Identify Input Purpose (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#visual-audio-contrast-without-color">1.4.1 Use of Color (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#visual-audio-contrast-dis-audio">1.4.2 Audio Control (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#visual-audio-contrast-contrast">1.4.3 Contrast (Minimum) (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/WAI/WCAG21/Understanding/resize-text.html">1.4.4 Resize text (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#visual-audio-contrast-text-presentation">1.4.5 Images of Text (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#reflow">1.4.10 Reflow (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#non-text-contrast">1.4.11 Non-text Contrast (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#text-spacing">1.4.12 Text Spacing (AA)</a></p></td>
<td data-colwidth="243"><p>Not Applicable</p></td>
<td data-colwidth="243"><p>This is not required for native mobile</p>
<p>applications</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#content-on-hover-or-focus">1.4.13 Content on Hover or Focus (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html">2.1.1 Keyboard (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#keyboard-operation-trapping">2.1.2 No Keyboard Trap (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#character-key-shortcuts">2.1.4 Character Key Shortcuts (A)</a></p></td>
<td data-colwidth="243"><p>Not Applicable</p></td>
<td data-colwidth="243"><p>This is not required for native mobile</p>
<p>applications</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#time-limits-required-behaviors">2.2.1 Timing Adjustable (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#time-limits-pause">2.2.2 Pause, Stop, Hide (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#seizure-does-not-violate">2.3.1 Three Flashes or Below Threshold (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#navigation-mechanisms-skip">2.4.1 Bypass Blocks (A)</a></p></td>
<td data-colwidth="243"><p>Not Applicable</p></td>
<td data-colwidth="243"><p>On mobile devices, the primary mode of interaction is touch-based rather than keyboard navigation. The screen size is much smaller, and content is generally optimized for easier vertical scrolling. In mobile app design, interfaces are streamlined to fit smaller displays and minimize the repetition of elements like navigation bars or footers, which would require a "bypass" feature on desktop web environments. The app’s structure and layout are designed to be mobile-first, where the content flow and navigation are more straightforward</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#navigation-mechanisms-title">2.4.2 Page Titled (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#navigation-mechanisms-focus-order">2.4.3 Focus Order (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#navigation-mechanisms-refs">2.4.4 Link Purpose (In Context) (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#navigation-mechanisms-mult-loc">2.4.5 Multiple Ways (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#navigation-mechanisms-descriptive">2.4.6 Headings and Labels (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#navigation-mechanisms-focus-visible">2.4.7 Focus Visible (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#pointer-gestures">2.5.1 Pointer Gestures (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#pointer-cancellation">2.5.2 Pointer Cancellation (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#label-in-name">2.5.3 Label in Name (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#motion-actuation">2.5.4 Motion Actuation (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#meaning-doc-lang-id">3.1.1 Language of Page (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#meaning-other-lang-id">3.1.2 Language of Parts (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#consistent-behavior-receive-focus">3.2.1 On Focus (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#consistent-behavior-unpredictable-change">3.2.2 On Input (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#consistent-behavior-consistent-locations">3.2.3 Consistent Navigation (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#consistent-behavior-consistent-functionality">3.2.4 Consistent Identification (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html">3.2.6 Consistent Help (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#minimize-error-identified">3.3.1 Error Identification (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#minimize-error-cues">3.3.2 Labels or Instructions (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#minimize-error-suggestions">3.3.3 Error Suggestion (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#minimize-error-reversible">3.3.4 Error Prevention (Legal, Financial, Data) (AA)</a></p></td>
<td data-colwidth="243"><p>Not Applicable</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#ensure-compat-parses">4.1.1 Parsing (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="even">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG20/#ensure-compat-rsv">4.1.2 Name, Role, Value (A)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
<tr class="odd">
<td data-colwidth="243"><p><a href="https://www.w3.org/TR/WCAG21/#status-messages">4.1.3 Status Messages (AA)</a></p></td>
<td data-colwidth="243"><p>Supports</p></td>
<td data-colwidth="243"><p>No remarks</p></td>
</tr>
</tbody>
</table>

© 2026 Rocket.Chat Inc. All rights reserved. The names of actual companies and products mentioned herein may be the trademarks of their respective owners. The information contained in this document represents the current view of Rocket.Chat Inc. on the issues discussed as of the date of publication. Rocket.Chat cannot guarantee the accuracy of any information presented after the date of publication.

Rocket.Chat's WCAG 2.1 conformance report provides the information included in ITI's "VPAT® 2.5 WCAG Edition (2024)" template. The VPAT® 2.5 WCAG Edition supports reporting against WCAG 2.0, 2.1, and 2.2; the criteria evaluated in this document correspond to WCAG 2.1 Levels A and AA. "Voluntary Product Accessibility Template" and "VPAT" are registered service marks of the Information Technology Industry Council (ITI). This document includes material copied from or derived from the Web Content Accessibility Guidelines (WCAG 2.1). Copyright © 2017-2018 W3C® (MIT, ERCIM, Keio, Beihang). This document is not the Web Content Accessibility Guidelines (WCAG) and should not be used as a substitute for it. Excerpts of WCAG are referenced solely for purposes of detailing Rocket.Chat's conformance with the relevant provisions. A full and complete copy of the Guidelines is available from the W3C WAI.

Rocket.Chat regularly updates its websites and provides new information about the accessibility of products as that information becomes available.

Customization of the product voids this conformance statement from Rocket.Chat. Customers may make independent conformance statements if they have conducted due diligence to meet all relevant requirements for their customization.

This document is for informational purposes only. ROCKET.CHAT MAKES NO WARRANTIES, EXPRESS OR IMPLIED, IN THIS DOCUMENT.
