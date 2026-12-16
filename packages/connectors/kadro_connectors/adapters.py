"""Built-in connectors for Slack, CRM, GitHub, and Activepieces/n8n MCP."""

from typing import Any, Dict
from .base import BaseMCPConnector, ConnectorResult


class SlackConnector(BaseMCPConnector):
    name = "slack"
    supported_actions = ["notify_approval_needed", "post_daily_ritim_summary"]

    def execute(self, action: str, params: Dict[str, Any]) -> ConnectorResult:
        return ConnectorResult(
            connector=self.name,
            action=action,
            success=True,
            dry_run=self.dry_run,
            payload={"channel": params.get("channel", "#kadro-approvals"), "message": params.get("message", "")},
        )


class CRMConnector(BaseMCPConnector):
    name = "crm"
    supported_actions = ["enrich_lead", "attach_proposal_draft", "update_deal_stage"]

    def execute(self, action: str, params: Dict[str, Any]) -> ConnectorResult:
        return ConnectorResult(
            connector=self.name,
            action=action,
            success=True,
            dry_run=self.dry_run,
            payload={"lead_id": params.get("lead_id"), "updates": params.get("updates", {})},
        )


class GitHubConnector(BaseMCPConnector):
    name = "github"
    supported_actions = ["open_pr_draft", "comment_eval_report"]

    def execute(self, action: str, params: Dict[str, Any]) -> ConnectorResult:
        return ConnectorResult(
            connector=self.name,
            action=action,
            success=True,
            dry_run=self.dry_run,
            payload={"repo": params.get("repo"), "pr_number": params.get("pr_number")},
        )


class ActivepiecesMCPConnector(BaseMCPConnector):
    name = "activepieces_mcp"
    supported_actions = ["trigger_flow", "list_mcp_tools"]

    def execute(self, action: str, params: Dict[str, Any]) -> ConnectorResult:
        return ConnectorResult(
            connector=self.name,
            action=action,
            success=True,
            dry_run=self.dry_run,
            payload={"flow_id": params.get("flow_id"), "mcp_endpoint": self.endpoint_url or "dry-run://activepieces"},
        )
