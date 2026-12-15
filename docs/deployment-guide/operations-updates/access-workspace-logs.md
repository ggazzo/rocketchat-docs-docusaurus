---
title: "Monitor Workspace Logs and Metrics"
slug: /docs/access-workspace-logs
sidebar_position: 3
custom_edit_url: null
---

# Monitor Workspace Logs and Metrics
Observability allows administrators to monitor workspace health and troubleshoot issues by analyzing system-generated data. This guide covers the two primary signals used in Rocket.Chat: **Logs** and **Metrics**.

:::warning

From Rocket.Chat 8.0, the built‑in Logs Viewer (previously available at *Workspace \> Reports \> Logs*) was removed. Logging is now handled entirely at the infrastructure level. As a result, we recommend configuring a dedicated observability stack.

:::

In this guide, you’ll learn :

- [Why using an external observability stack is strongly recommended](/docs/access-workspace-logs#why-use-an-observability-stack)

- [What observability looks like in Rocket.Chat](/docs/access-workspace-logs#configure-an-observability-stack)

- [How to access workspace logs](/docs/access-workspace-logs#access-workspace-logs)

- [How to access workspace metrics](/docs/access-workspace-logs#access-workspace-metrics)

## Why use an observability stack? {#why-use-an-observability-stack}

By using a dedicated observability stack, you gain:

- **Persistence**: Logs remain available even if containers crash, restart, or are updated.

- **Correlation**: Compare Rocket.Chat logs side-by-side with MongoDB events or other services.

- **Advanced Querying**: Use powerful query languages (like LogQL) to filter by userId, errorCode, or specific timestamps across millions of entries instantly.

------------------------------------------------------------------------

## Configure an observability stack {#configure-an-observability-stack}

Rocket.Chat’s official [Docker Compose](https://github.com/RocketChat/rocketchat-compose/) and [Helm chart](https://github.com/RocketChat/helm-charts) includes a recommended observability stack for monitoring your workspace that can be easily enabled during deployment. This stack uses:

- Prometheus to collect workspace metrics

- Loki to collect and index workspace logs

- Grafana to easily visualize logs and metrics through dashboards

Configuring the recommended observability stack depends on your deployment method and whether you are performing a [new installation](/docs/access-workspace-logs#configure-observability-in-new-deployments) or [updating an existing workspace](/docs/access-workspace-logs#configure-observability-in-existing-deployments).

### Configure observability in new deployments {#configure-observability-in-new-deployments}

If you are setting up a fresh workspace, follow the respective monitoring guides for your deployment method:

- [Configure Monitoring in Docker](/docs/deploy-with-docker-docker-compose#enable-monitoring)

- [Enable Monitoring in Kubernetes](/docs/deploy-with-kubernetes#step-5-deploy-the-monitoring-stack)

### Configure observability in existing deployments {#configure-observability-in-existing-deployments}

If you already have a workspace running but need to add Loki logs support to your current monitoring setup, follow these instructions for **Kubernetes**:

1.  Update your Helm chart:

    ```
    helm upgrade monitoring rocketchat/monitoring \
      -f values-monitoring.yaml \
      -n rocketchat \
    ```

2.  Once the pods restart, log in to Grafana to [view the new Rocket.Chat Logs dashboard](/docs/access-workspace-logs#option-1-via-grafana-dashboard-recommended).

------------------------------------------------------------------------

## Configure logs and metrics output {#configure-logs-and-metrics-output}

While visualization happens in Grafana, workspace administrators can control what Rocket.Chat emits by adjusting log and prometheus settings.

Navigate to **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) \> **Workspace** \> **Settings** \> **Logs** to access the log settings. For detailed configuration options, refer to the [Configure Workspace Logs guide](/docs/configure-workspace-logs).

------------------------------------------------------------------------

## Access workspace logs {#access-workspace-logs}

Logs record individual events that occur in the workspace, such as errors, warnings, or system actions. They are essential for investigating errors, diagnosing performance issues, and understanding unexpected behavior.

In the [recommended observability stack](/docs/access-workspace-logs#configure-an-observability-stack), logs are collected by Loki and visualized in Grafana. You can access them via the Grafana dashboard or directly through your runtime environment.

### Option 1: Via Grafana dashboard (recommended) {#option-1-via-grafana-dashboard-recommended}

1.  Log in to your Grafana instance.

2.  Navigate to **Dashboards** and select the `rocketchat` dashboard.

3.  Click on **Rocket.Chat Logs**.

A dashboard appears showing time‑ordered logs from your workspace.

**To filter the results:**

- Use the **time picke**r in the top-right corner to filter results by specific durations.

- Click the **Refresh** icon to pull the latest entries.

![Logs on Grafana](/img/d360/Screenshot%202026-02-02%20at%2016.34.39.png)

Grafana Logs Dashboard

:::note

If the dashboard is empty, review the dropdown selections at the top of the page. Ensure the Data Source (DS), Namespace, and Pod selections match your current deployment.

:::

### Option 2: Via runtime (CLI) {#option-2-via-runtime-cli}

Rocket.Chat writes logs to standard output (stdout) in your deployment server. How you access these logs depends on how Rocket.Chat is deployed.

Follow the guide for your deployment method:

- [Access runtime logs in Docker](/docs/deploy-with-docker-docker-compose#monitoring-and-logging-your-deployment)

- [Access runtime logs in Podman](/docs/deploy-with-podman#monitoring-and-logging-your-deployment)

- [Access runtime logs in Kubernetes](/docs/deploy-with-kubernetes#logging-your-deployment)

------------------------------------------------------------------------

## Access workspace metrics {#access-workspace-metrics}

Metrics are numerical measurements collected over time, such as resource usage or request counts. They show trends and system behavior, helping you assess the health and performance of the workspace.

The [recommended monitoring stack](/docs/access-workspace-logs#configure-an-observability-stack) uses Promethus to collect metrics and visualizes them in a Grafana dashboard.

**To access workspace metrics:**

1.  Log in to your Grafana instance.

2.  Navigate to **Dashboards** and select the `rocketchat` dashboard.

3.  Click on **Rocket.Chat Metrics**.

A dashboard appears showing charts and graphs for your workspace metrics.

**To filter the results:**

- Use the **time picke**r at the top right to filter results by specific durations.

- Click the **Refresh** icon to pull the latest entries.

![Grafana Metrics Dashboard](/img/d360/image-1770054172923.png)

Now that you have observability configured, you are better equipped to monitor and maintain a healthy Rocket.Chat environment.
