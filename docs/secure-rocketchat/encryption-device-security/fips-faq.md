---
title: "FIPS FAQ"
slug: /docs/fips-faq
sidebar_position: 7
custom_edit_url: null
---

# FIPS FAQ
<details>
<summary>Is FIPS included in all Rocket.Chat plans?</summary>

FIPS is available on [Government](/docs/our-plans#government-plan) and [Defense](/docs/our-plans#defense-plan) plans and requires the FIPS license add-on.

</details>

<details>
<summary>Do users see any changes in a FIPS-complaint workspace UI ?</summary>

FIPS mode affects only the underlying cryptographic implementation used by the workspace. It does not introduce any changes to the user interface or standard user workflows.

</details>

<details>
<summary>Do I need a special deployment for FIPS in Rocket.Chat?</summary>

Organizations that require FIPS compliance must deploy Rocket.Chat using the designated FIPS-compliant Docker images while [deploying their workspace](/docs/fips-compliance-guide#deploy-rocketchat-in-fips-mode).

</details>

<details>
<summary>Are Marketplace apps and custom apps supported in FIPS mode?</summary>

Yes. Marketplace and custom apps are supported in FIPS deployments.

</details>

<details>
<summary>Are external integrations covered by FIPS mode?</summary>

External integrations operate outside Rocket.Chat's cryptographic boundary and may implement their own cryptographic mechanisms. If FIPS compliance is required for an integration, it must be evaluated independently.

</details>

<details>
<summary>Can I migrate an existing standard Rocket.Chat deployment to the FIPS image?</summary>

Yes. You can migrate an existing workspace from the standard Rocket.Chat image to the FIPS image. However, this migration is not recommended without taking a [full database backup first](/docs/mongodb-backup-and-restore).

Before migrating, review the [known FIPS limitations](/docs/fips-compliance-guide#known-limitations) and verify that your workspace does not depend on unsupported functionality. A full backup allows you to roll back safely if you encounter any issues during or after the migration.

</details>
