---
title: "Configure External MongoDB"
slug: /docs/configure-external-mongodb-for-rocket-chat
sidebar_position: 6
custom_edit_url: null
---

# Configure External MongoDB
This guide explains how to run Rocket.Chat with the Docker Compose stack against a MongoDB instance you manage yourself, for example on a separate host, on MongoDB Atlas, or on another managed service, instead of the bundled MongoDB that ships with the stack.

By default, the stack provisions a MongoDB container for you. Connect to an external MongoDB when you run a managed database service, when you maintain MongoDB separately from Rocket.Chat, or when your production setup keeps the database on its own host.

:::note

When you replace a bundled component with an external one, the monitoring stack cannot scrape metrics from that component. To collect those metrics in Grafana, see [Metrics for external services.](/docs/configure-external-mongodb-for-rocket-chat#metrics-for-external-services)

:::

## Prerequisites {#prerequisites}

:::warning

This guide assumes you already have the Rocket.Chat Docker Compose stack set up, including the repository cloned and a working `.env` file. If you have not done this yet, follow [Deploy with Docker and Docker Compose](/docs/deploy-with-docker-docker-compose) first.

:::

Before connecting Rocket.Chat to an external MongoDB instance, ensure the following requirements are met:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="1418">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="709"><p>Prerequisite</p></th>
<th data-colwidth="709"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="709"><ol>
<li><p><strong>Replica set</strong></p></li>
</ol></td>
<td data-colwidth="709"><p>Rocket.Chat requires the database to run as a replica set:</p>
<ul>
<li><p>A single-node replica set is supported.</p></li>
<li><p>The replica set name must match the value used in MONGO_URL.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="709"><ol>
<li><p><strong>Database access</strong></p></li>
</ol></td>
<td data-colwidth="709"><p>Create or use the MongoDB user that Rocket.Chat will use for the final database, and make sure it has <code>readWrite</code> permission on that database:</p>
<ul>
<li><p>The user should have <code>readWrite</code> on the <code>rocketchat</code> database, or on whatever database name is used in <code>MONGO_URL</code>.</p></li>
<li><p>If the user is authenticated against a different database, specify the correct <code>authSource</code> in <code>MONGO_URL</code>.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="709"><ol>
<li><p><strong>Network reachability</strong></p></li>
</ol></td>
<td data-colwidth="709"><p>The Rocket.Chat container must be able to connect to the database:</p>
<ul>
<li><p>All hosts in the connection string must be reachable.</p></li>
<li><p>Required ports (typically 27017) must be open.</p></li>
<li><p>Hostnames or IP addresses must resolve correctly from inside the container.</p></li>
</ul></td>
</tr>
</tbody>
</table>

## Step 1: Configure `Mongo_URL` {#step-1-configure}

Copy `.env` example to `.env` , then set the `MONGO_URL` environment variable. This variable defines how Rocket.Chat connects to your external MongoDB instance.

#### Standard replica set

```
MONGO_URL=mongodb://USERNAME:PASSWORD@mongo1.example.com:27017,mongo2.example.com:27017/rocketchat?replicaSet=rs0&authSource=admin
```

- Replace `USERNAME` and `PASSWORD` with the MongoDB database user credentials.

#### MongoDB Atlas (SRV)

```
MONGO_URL=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/rocketchat?retryWrites=true&w=majority
```

- Replace `USERNAME` and `PASSWORD` with the MongoDB database user credentials. These are not the same as your MongoDB Atlas account login credentials.

- If the password contains special characters such as `@`, `#`, `/`, `:`, `%`, or `&`, URL-encode the password before adding it to `MONGO_URL`.

:::warning

SRV (`mongodb+srv`) URLs are resolved through DNS. When using MongoDB Atlas, make sure the Rocket.Chat container can resolve and reach all hosts returned by the SRV record. Also ensure that the server running Rocket.Chat is allowed in the Atlas IP Access List.

:::

#### MongoDB on the Docker host

If MongoDB runs on the Docker host (not inside the stack), use a hostname or IP address that is accessible from inside the container.

```
MONGO_URL=mongodb://user:pass@172.17.0.1:27017/rocketchat?replicaSet=rs0&authSource=admin
```

- Alternatively, you can configure Docker to resolve `host.docker.internal` using `extra_hosts`.

- The hostname used in the replica set configuration must match the hostname used in `MONGO_URL` .

## Step 2: Update the Docker Compose command {#step-2}

The default deployment includes MongoDB via `compose.database.yml`.

When using an external MongoDB instance, do not include this file and run Rocket.Chat **without the bundled database:**

```
docker compose \
  -f compose.monitoring.yml \
  -f compose.traefik.yml \
  -f compose.yml \
  -f compose.nats.yml \
  -f docker.yml \
  up -d
```

:::warning

If you are not using monitoring or Traefik, you can omit those files as needed.

:::

## Step 3: Monitoring considerations {#step-3-monitoring-considerations}

When using an external MongoDB instance:

- The included `mongodb-exporter` will not collect metrics from your external database

- Prometheus and Grafana dashboards may not show MongoDB metrics

- You may need to configure external monitoring separately

Additionally:

- Variables such as `MONGODB_BIND_IP` and `MONGODB_PORT_NUMBER `only apply to the bundled MongoDB service

- These variables do not affect external MongoDB deployments

------------------------------------------------------------------------

## Configuring external NATS {#configuring-external-nats}

By default, the stack runs a NATS service and its exporter for you. Connect to an external NATS when you operate a NATS server separately from [Rocket.Chat](http://Rocket.Chat), or when your infrastructure already provides one.

:::note

When you replace a bundled component with an external one, the monitoring stack cannot scrape metrics from that component. To collect those metrics in Grafana, see [Metrics for external services.](/docs/configure-external-mongodb-for-rocket-chat#metrics-for-external-services)

:::

### Prerequisites {#prerequisites1}

Before connecting Rocket.Chat to an external NATS server, make sure the following requirements are met:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="1418">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="709"><p>Prerequisite</p></th>
<th data-colwidth="709"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="709"><ol>
<li><p><strong>Reachable broker</strong></p></li>
</ol></td>
<td data-colwidth="709"><p>The Rocket.Chat container must be able to open a client connection to your NATS server.</p>
<ul>
<li><p>The NATS host and port must be reachable from inside the container.</p></li>
<li><p>The default NATS client port is <code>4222</code>.</p></li>
<li><p>Required firewall rules and security groups must allow the connection.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="709"><ol>
<li><p><strong>Transporter URL</strong></p></li>
</ol></td>
<td data-colwidth="709"><p>Rocket.Chat connects to NATS through the <code>TRANSPORTER</code> environment variable, which is set from <code>NATS_URL</code> in <code>compose.yml</code>.</p>
<ul>
<li><p>When <code>NATS_URL</code> is unset, it defaults to <code>monolith+nats://nats:4222</code>, where the hostname <code>nats</code> refers to the bundled service. The <code>monolith+nats://</code> prefix is only for non-microservice deployments.</p></li>
<li><p>For an external broker in a non-microservice deployment, use the same <code>monolith+nats://</code> scheme with your own host and port, for example <code>monolith+nats://nats.example.com:4222</code>.</p></li>
<li><p>For microservices deployments, use <code>nats://</code> instead. Microservices deployments are recommended to run with an orchestrator such as Kubernetes.</p></li>
</ul></td>
</tr>
</tbody>
</table>

### Step 1: Configure `NATS_URL` {#step-1}

Copy `.env.example` to `.env`, then set the `NATS_URL` environment variable. This variable defines how Rocket.Chat connects to your external NATS server.

**Example: external NATS**

```
NATS_URL=monolith+nats://YOUR_NATS_HOST:4222
```

:::warning

Use the hostname or IP address that is reachable from inside the Rocket.Chat container, not only from your local machine. For NATS running on the Docker host from a Linux container, you may need to use the host gateway IP or configure an `extra_hosts` entry.

If your external NATS server uses TLS or a non-default port, use the URL form that your Rocket.Chat and NATS deployment expects for that setup.

:::

### Step 2: Update the Docker Compose command {#step-2-update-the-docker-compose-command}

The default deployment includes NATS through `compose.nats.yml`. When you use an external NATS server, do not include this file.

Run Rocket.Chat without the bundled NATS service:

```
docker compose \
  -f compose.monitoring.yml \
  -f compose.traefik.yml \
  -f compose.yml \
  -f docker.yml \
  up -d
```

Adjust the file list to match your deployment. For example, also omit `compose.database.yml` when you use an external MongoDB. Use the same `-f` list consistently for `up`, `logs`, and `down`.

### Step 3: Review monitoring considerations {#step-3-review-monitoring-considerations}

When you use an external NATS server:

- The included `nats-exporter` does not collect metrics from your external broker.

- Prometheus and Grafana dashboards may not show NATS metrics.

- You may need to configure external monitoring separately.

Additionally:

- Variables such as `NATS_BIND_IP` and `NATS_PORT_NUMBER` apply only to the bundled NATS service.

- These variables do not affect external NATS deployments.

------------------------------------------------------------------------

## Metrics for external services {#metrics-for-external-services}

When you replace a bundled component with an external service, the monitoring stack cannot scrape metrics from that service. As a result, those metrics do not appear in the Grafana dashboards. To show them, deploy an exporter for the external service and point Prometheus to it.

### Step 1: Deploy a metrics exporter {#step-11}

Deploy a metrics exporter for the external service, unless the service already provides its own exporter. The exporter exposes the service metrics in a format that Prometheus can scrape.

### Step 2: Update the Prometheus scrape configuration {#step-2-update-the-prometheus-scrape-configuration}

Add a new file under `files/prometheus/file_sd_configs.d` instead of editing the existing files under `files/prometheus/file_sd_configs`. This keeps your changes separate and avoids conflicts when the stack is updated.

:::note

Prometheus handles scrape failures gracefully for the exporters that ship with the stack, so the dashboards continue to work while you configure the external targets.

:::
