---
title: Nexus Connect 2.4 release notes
description: Review new features, required actions, resolved issues, and a known limitation in a fictional Nexus Connect release.
sidebar_label: Release notes
pagination_next: null
portfolio:
  kind: release-notes
  audience: System administrators and platform operators
  environment: simulation
---
import WritingStyleSwitch from '@site/src/components/WritingStyleSwitch';
import {StyleGuideLink} from '@site/src/components/WritingStyle';

# Nexus Connect 2.4 release notes

<WritingStyleSwitch />

:::info Portfolio demonstration
Nexus Connect is fictional. The versions, release date, changes, and issue ID on this page are invented for this writing sample. They describe a release scenario, not tested product behavior.

This version follows the <StyleGuideLink />.
:::

Review these notes before upgrading to version 2.4.0. Check the required actions and known issue before scheduling the change.

| Release information | Details |
| --- | --- |
| Version | 2.4.0 |
| Release date | December 8, 2026 (fictional) |
| Applies to | Nexus Connect Workspace, the administration console, and the CRM integration service in self-managed and hybrid deployments |
| Audience | Administrators planning the upgrade and operators validating the deployment |

The infrastructure lab samples are separate exercises. This release does not change their commands or recovery scope.

## Required actions

### Retest CRM connections before saving changes

In version 2.4, you must pass **Test connection** before saving a new or edited CRM connection. Editing the settings after a successful test requires another test before you can save. This requirement applies to connections created in earlier versions when you edit them in 2.4.

Existing saved connections remain enabled after the upgrade. You don't need to edit or reauthorize them solely because of this change.

**Action:** After configuring or editing a connection, select **Test connection**. Resolve any failure, rerun the test, and then select **Save**. A passed test confirms connectivity and authentication; it does not confirm the customer ID mapping or field access. Complete the [agent verification checks](../integrations/crm-connection.md#verify-the-integration) before closing the change.

## New features and improvements

### Longest-idle routing

Administrators can now select **Longest idle** for a queue. Among eligible agents, the agent with the longest idle time receives the first offer. Idle time starts when an agent becomes **Available**, including after wrap-up.

Existing queues keep their current routing policy. To use the new policy, [configure and validate longest-idle routing](../admin-guide/configure-routing.md) in a test queue before applying it to the target queue.

### More specific CRM connection-test results

Connection tests now distinguish **Authorization rejected** from **Connection timed out**. Integration administrators can use the result to choose between checking account access and investigating connectivity.

For the checks to run before retrying, see [Troubleshoot the integration](../integrations/crm-connection.md#if-the-test-fails).

## Resolved issues

### Customer panel retains a record from the previous interaction

Previously, the **Customer** panel could retain the previous customer's record when the next interaction had no matching CRM record. In version 2.4, the panel clears the previous record and displays **No matching record**.

**Verify:** Open a test interaction with a customer ID that has no CRM match. Confirm that the panel displays the message and no previous customer data. See [Verify the integration](../integrations/crm-connection.md#verify-the-integration).

### Offer timeout changes do not persist

Previously, the queue editor could display a save confirmation without retaining a changed **Offer timeout** value. Version 2.4 retains the saved value.

**Verify:** Save an approved timeout in a test queue, reopen the queue, and confirm the value. Then complete the [routing validation](../admin-guide/configure-routing.md#validate-routing).

## Known issue

### CRM connection status can remain Connected after access is revoked

**Issue ID:** NXC-2401 (fictional)

**Affected configuration:** New and existing CRM connections in version 2.4.0 after the CRM administrator revokes the integration account's authorization.

**Impact:** The connection list can continue to display **Connected** until the next connection test, although customer record lookups fail. The displayed status is not proof of current access.

**Workaround:** As an **Integration administrator**, run **Test connection** to refresh the status. If authorization is rejected, ask the CRM administrator to confirm the account's approved access, reauthorize the connection, and repeat the connection and agent verification checks. See [Troubleshoot the integration](../integrations/crm-connection.md#if-the-test-fails).

This workaround refreshes the displayed status; it does not restore revoked access. No permanent fix is included in this release scenario.

## Upgrade and validation

Follow the approved runbook and recovery plan for your deployment. These release notes do not define a supported upgrade path or replace the runbook.

- [Upgrade a deployment](../operations/upgrade-workflow.md) to compare interaction delivery before and after the change.
- [Verify the CRM integration](../integrations/crm-connection.md#verify-the-integration) to check the matching record, approved fields, and no-match behavior.
- [Troubleshoot common issues](../operations/troubleshooting.md) if post-upgrade validation fails. Hold dependent changes and escalate to the change lead before continuing.
