---
title: "File Storage"
description: "Configure file upload in Rocket Chat. Ensure secure sharing, compliance, and collaboration efficiency."
slug: /docs/file-storage
custom_edit_url: null
---

# File Storage
Configure file uploads and storage on your workspace. To access these settings, go to **Manage → Workspace → Settings → File Upload**.

:::warning

The file upload settings are available for self-managed workspaces only. Cloud-hosted workspaces have this pre-configured using the Amazon S3 storage type. For details on cloud-hosting services, see the [Cloud Hosting Service Level Agreement (SLA)](/docs/rocketchat-cloud-hosting-service-level-agreement-sla).

:::

## General file upload settings {#general-file-upload-settings}

These settings control file uploads across your workspace, including size limits, accepted file types, access restrictions, JWT protection, and the storage backend.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Field</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td><p><strong>File Uploads Enabled</strong></p></td>
<td><p>Turns file uploads on or off across the workspace.</p></td>
</tr>
<tr class="even">
<td><p><strong>Maximum File Upload Size (in bytes)</strong></p></td>
<td><p>Maximum allowed file size for uploads. Use <code>-1</code> to remove the limit. Match this value to your proxy's upload limit if you use one.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Accepted Media Types</strong></p></td>
<td><p>A comma-separated list of media types users are allowed to upload. Leave blank to accept all media types.</p></td>
</tr>
<tr class="even">
<td><p><strong>Blocked Media Types</strong></p></td>
<td><p>A comma-separated list of MIME types to block (with or without spaces). Takes priority over <strong>Accepted Media Types</strong>. For example, <code>text/plain,image/jpeg,video/mp4</code> blocks <code>.txt</code>, <code>.jpeg</code>, <code>.jpg</code>, and <code>.mp4</code> files.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Protect Uploaded Files</strong></p></td>
<td><p>When enabled, only authenticated users can access uploaded files. When disabled, anyone with the file URL can download it.</p></td>
</tr>
<tr class="even">
<td><p><strong>Restrict files to rooms' members</strong></p></td>
<td><p>Limits access to files in a room to that room's members.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Restrict files to users who can access the room</strong></p></td>
<td><p>Lets anyone with access to a room download its files, including users outside the member list, such as Livechat managers, monitors, or agents with permission to view closed rooms. Mutually exclusive with <strong>Restrict files to rooms' members</strong>, and disabled while that setting is on.</p></td>
</tr>
<tr class="even">
<td><p><strong>Rotate images on upload</strong></p></td>
<td><p>Automatically rotates images on upload. May reduce image quality.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Enable JSON Web Tokens protection to file uploads</strong></p></td>
<td><p>Appends a JWT to uploaded file URLs.</p>
<p>@@ADM_OPEN warning@@</p>
<p>This option only takes effect when a secret is set in <strong>File Upload Json Web Token Secret</strong>. If the secret is empty, no token is generated and JWT protection is not applied.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="even">
<td><p><strong>File Upload Json Web Token Secret</strong></p></td>
<td><p>The JWT secret used to grant access to uploaded files without authentication.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Storage Type</strong></p></td>
<td><p>The storage backend for file uploads. Options:</p>
<ul>
<li><p><strong>GridFS</strong>: The default MongoDB storage. For details, see <a href="/rocketchat-docs-docusaurus/docs/choose-a-storage-type#gridfs">Choose a Storage Type</a>.</p></li>
<li><p><strong>AmazonS3</strong>: For Amazon S3 storage. Configure the <a href="#configure-amazon-s3-file-storage">Amazon S3 settings</a> below. MinIO is also configured through this option. For details, see <a href="/rocketchat-docs-docusaurus/docs/configure-minio-storage">Configure MinIO Storage</a>.</p></li>
<li><p><strong>Google Cloud Storage</strong>: For Google Cloud Storage. Configure the <a href="#configure-google-cloud-storage">Google Cloud Storage settings</a> below.</p></li>
<li><p><strong>FileSystem</strong>: For local file system storage. Configure the <a href="#configure-file-system-storage">File System settings</a> below.</p></li>
</ul>
<p>We recommend Amazon S3, MinIO, or Google Cloud Storage.</p></td>
</tr>
<tr class="even">
<td><p><strong>File Uploads Enabled in Direct Messages</strong></p></td>
<td><p>Allows file uploads in direct messages.</p></td>
</tr>
</tbody>
</table>

:::warning

If you change the storage type, previously uploaded files won't be available unless you revert the change.

:::

:::note

Unknown file extensions default to `application/octet-stream`. To accept only known file extensions, add `application/octet-stream` to **Blocked Media Types**.

:::

A **Restore defaults** button at the bottom of this section reverts these settings to their original values.

For more details, or if you are facing issues with file uploads, see the [FAQs](#faqs).

------------------------------------------------------------------------

## Configure file system storage {#configure-file-system-storage}

Use these settings if you selected **FileSystem** as your storage type. Go to **Manage → Workspace → Settings → File Upload → File System** and configure the following:

|                 |                                                               |
|-----------------|---------------------------------------------------------------|
| Field           | Description                                                   |
| **System Path** | The local path on the server where uploaded files are stored. |

:::note

For details on how File System storage works, see [Choose a Storage Type](/docs/choose-a-storage-type#file-system).

:::

------------------------------------------------------------------------

## Configure Google Cloud Storage {#configure-google-cloud-storage}

Use these settings if you selected **Google Cloud Storage** as your storage type. For setup details, see the [Google Cloud Storage documentation](https://docs.cloud.google.com/storage/docs/creating-buckets).

Go to **Manage → Workspace → Settings → File Upload → Google Cloud Storage** and configure the following:

|                                |                                                                                                                                                                                                 |
|--------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field                          | Description                                                                                                                                                                                     |
| **Google Storage Bucket Name** | The name of the bucket where files are uploaded.                                                                                                                                                |
| **Google Storage Access ID**   | The access ID, or username, of the service account with access to your Cloud Storage bucket. Usually in email format, for example, `example-test@example.iam.gserviceaccount.com`.              |
| **Google Storage Secret**      | A `.pem` containing your private key and certificate. For how to generate the keys, see the [Meteor Slingshot Google Cloud guide](https://github.com/CulturalMe/meteor-slingshot#google-cloud). |
| **Project ID**                 | The project ID from the Google Cloud console.                                                                                                                                                   |
| **Proxy Avatars**              | Routes avatar files through your server instead of serving them directly from the asset URL.                                                                                                    |
| **Proxy Uploads**              | Routes uploads through your server instead of serving them directly from the asset URL.                                                                                                         |
| **Proxy User Data Files**      | Routes user data files through your server instead of serving them directly from the asset URL. Applies, for example, when [exporting a room as file](/docs/room-options#export-messages).      |

### More about Google Storage Secret {#more-about-google-storage-secret}

The **Google Storage Secret** field expects a PEM file used to connect to your Cloud Storage bucket. When you create a service account, you download a JSON file containing several variables. You need the unescaped private key and one of the certificates linked at the bottom of the JSON.

The format looks like a standard PEM file:

```
-----BEGIN PRIVATE KEY-----
unescaped private key goes here
-----END PRIVATE KEY-----
-----BEGIN CERTIFICATE-----
first certificate goes here
-----END CERTIFICATE-----
```

Paste this into Rocket.Chat to authenticate with Google and store files in the bucket.

------------------------------------------------------------------------

## Configure Amazon S3 file storage {#configure-amazon-s3-file-storage}

Use these settings if you selected **AmazonS3** as your storage type. For Amazon S3 setup, see the [Amazon S3 documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html#creating-bucket).

Go to **Manage → Workspace → Settings → File Upload → Amazon S3** and configure the following:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Field</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td><p><strong>Bucket name</strong></p></td>
<td><p>The name of your Amazon S3 bucket.</p></td>
</tr>
<tr class="even">
<td><p><strong>Acl</strong></p>
<p>(optional)</p></td>
<td><p>A canned ACL configuration. See the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl">complete list of canned ACLs</a>.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Access Key</strong></p></td>
<td><p>Your Amazon access key ID. Leave empty if running on an EC2 instance with an attached instance profile that has the right S3 permissions on the bucket.</p></td>
</tr>
<tr class="even">
<td><p><strong>Secret Key</strong></p></td>
<td><p>Your Amazon secret access key. Leave empty if running on an EC2 instance with an attached instance profile that has the right S3 permissions on the bucket.</p>
<p>If <code>AWSAccessKeyId</code> and <code>AWSSecretAccessKey</code> are both empty, the AWS SDK falls back to the <a href="https://docs.aws.amazon.com/sdk-for-javascript/v2/developer-guide/setting-credentials-node.html">usual credential locations</a>.</p></td>
</tr>
<tr class="odd">
<td><p><strong>CDN Domain for Downloads</strong></p>
<p>(optional)</p></td>
<td><p>The CDN domain associated with your bucket, if any.</p></td>
</tr>
<tr class="even">
<td><p><strong>Region</strong></p>
<p>(optional)</p></td>
<td><p>The region code of your bucket, if it isn't in the US Standard region. See the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html#concepts-available-regions">list of region codes</a>.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Bucket URL</strong></p>
<p>(optional)</p></td>
<td><p>Overrides the URL used for uploads. Also used for downloads unless a CDN is set.</p></td>
</tr>
<tr class="even">
<td><p><strong>Force Path Style</strong></p></td>
<td><p>Forces path-style URLs for the bucket. See the AWS documentation: <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html">Virtual hosting of buckets</a> and <a href="https://docs.aws.amazon.com/sdk-for-swift/latest/api/awss3/documentation/awss3/endpointparams/forcepathstyle/">forcePathStyle</a>.</p></td>
</tr>
<tr class="odd">
<td><p><strong>URLs Expiration Timespan</strong></p></td>
<td><p>How long, in seconds, Amazon S3 generated URLs remain valid. Values under 5 seconds are ignored.</p>
<p>If files load inconsistently for users far from the server, try increasing this value.</p></td>
</tr>
<tr class="even">
<td><p><strong>Proxy Avatars</strong></p></td>
<td><p>Routes avatar files through your server instead of serving them directly from the asset URL.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Proxy Uploads</strong></p></td>
<td><p>Routes uploads through your server instead of serving them directly from the asset URL.</p></td>
</tr>
<tr class="even">
<td><p><strong>Proxy User Data Files</strong></p></td>
<td><p>Routes user data files through your server instead of serving them directly from the asset URL. Applies, for example, when <a href="/rocketchat-docs-docusaurus/docs/room-options#export-messages">exporting a room as file</a>.</p></td>
</tr>
</tbody>
</table>

### Amazon S3 CORS configuration {#amazon-s3-cors-configuration}

Apply the following CORS configuration to your bucket:

```
[
  {
    "AllowedHeaders": [
        "*"
    ],
    "AllowedMethods": [
        "PUT",
        "POST",
        "GET",
        "HEAD"
    ],
    "AllowedOrigins": [
        "*ROCKET_CHAT_DOMAIN*"
    ],
    "ExposeHeaders": [],
    "MaxAgeSeconds": 3000
  }
]
```

:::note

Replace `*ROCKET_CHAT_DOMAIN*` with your Rocket.Chat domain, for example, `https://chat.example.com`. Setting CORS to `*` is a security risk because it allows requests from any host on the internet.

:::

------------------------------------------------------------------------

## FAQs {#faqs}

<details>
<summary>Why am I getting a “Request Entity Too Large” error when uploading files?</summary>

This error usually means the file you’re uploading exceeds the configured upload size limit. To fix it, try the following options.

**Option 1:** Check your workspace [upload limit](#general-file-upload-settings)

1.  Go to **Manage** → **Workspace** → **Settings** → **File Upload**.

2.  Increase the **Maximum File Upload Size (in bytes)** if needed.

**Option 2:** Check your reverse proxy limits

If you’re using a reverse proxy, it may enforce its own file size limits.

- **NGINX:** Update the `client_max_body_size` setting. For details, see this [NGINX troubleshooting guide](https://www.cyberciti.biz/faq/linux-unix-bsd-nginx-413-request-entity-too-large/).

- **Apache:** Apache’s default settings may restrict the file upload size. To support files ≥1GB, add the `LimitRequestBody 2147483647` directive to the relevant `<Directory>` or `<VirtualHost>` block in your configuration file. This increases the limit to ~2GB. Then restart Apache to apply the change.

**Option 3:** Check your container storage

When using any type of containerized storage, consider increasing memory allocation (for example, 6–8GB) during testing to see if this helps stabilize large uploads.

**Option 4:** Web browser upload limitations

If you are using a web browser to upload the files, browsers can be less reliable when uploading very large files due to network timeouts and memory constraints. If possible, try uploading the same file using the Rocket.Chat desktop app to see if it behaves differently.

**Option 5:** File storage type

For reliability, use Amazon S3, MinIO, or Google Cloud Storage. For a comparison, see [Choose a Storage Type](/docs/choose-a-storage-type).

:::note

Uploading very large files can also trigger issues with MongoDB’s sort operations. If that happens, follow [this guide](https://developerslogblog.wordpress.com/2019/11/27/mongodb-sort-how-to-fix-maximum-ram-exceeded-error/) to troubleshoot.

:::

</details>

<details>
<summary>I don’t want to store the files on the Rocket.Chat server. What should I do?</summary>

By default, Rocket.Chat stores uploaded files on the server so they can be accessed and downloaded by other users.

Currently, there is **no setting to send files without storing them**.

If you want to avoid long-term file storage on your server, you can:

- **Use external file-sharing services:** Share links from services like Google Drive or Dropbox instead of uploading files directly.

- **Configure file** [**retention rules**](https://docs.rocket.chat/docs/retention-policy)**:** Automatically delete uploaded files after a set period (for example, 7 or 30 days) so they are not stored permanently.

</details>

<details>
<summary>What are the files in /tmp/ufs on my server?</summary>

`/tmp/ufs` is a temporary staging directory inside the Rocket.Chat container used for processing in-flight files. Rocket.Chat stores data here temporarily while receiving or generating it, then deletes the files once the process finishes.

Files in this directory fall into two categories:

- **In-progress room uploads**: Files actively being uploaded by users. Once the upload succeeds, Rocket.Chat transfers the file to your permanent storage backend and posts the message to the room. If the upload fails, the file is discarded and no message appears.

- **User data exports**: ZIP archives generated when users request their account data. These archives contain an internal `user.json` file identifying the account.

Temporary files are assigned randomized strings. For room uploads, this string does not correspond to the permanent file ID in the database, so you cannot query the database directly using this filename.

</details>

------------------------------------------------------------------------

## Next steps {#next-steps}

To compare the storage types and pick the right one for your deployment, see [Choose a Storage Type](/docs/choose-a-storage-type).
