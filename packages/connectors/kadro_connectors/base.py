"""Base MCP & Webhook connector abstractions for KadroOS."""

from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Any, Dict, List


@dataclass
class ConnectorResult:
    connector: str
    action: str
    success: bool
    dry_run: bool
    payload: Dict[str, Any] = field(default_factory=dict)
    timestamp: str = field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class BaseMCPConnector(ABC):
    """Abstract base class for KadroOS department tool connectors (MCP / Webhooks)."""

    name: str = "base"
    supported_actions: List[str] = []

    def __init__(self, endpoint_url: str = "", api_key: str = "", dry_run: bool = True) -> None:
        self.endpoint_url = endpoint_url
        self.api_key = api_key
        self.dry_run = dry_run or not bool(endpoint_url)

    @abstractmethod
    def execute(self, action: str, params: Dict[str, Any]) -> ConnectorResult:
        """Execute a tool action against the target system."""
        raise NotImplementedError


class ConnectorRegistry:
    """Central registry of enabled connectors for a 10–15 person KadroOS team."""

    def __init__(self) -> None:
        self._connectors: Dict[str, BaseMCPConnector] = {}

    def register(self, connector: BaseMCPConnector) -> None:
        self._connectors[connector.name] = connector

    def get(self, name: str) -> BaseMCPConnector:
        if name not in self._connectors:
            raise KeyError(f"Kayıtlı bağdaştırıcı bulunamadı: {name}")
        return self._connectors[name]

    def list_connectors(self) -> List[Dict[str, Any]]:
        return [
            {
                "name": c.name,
                "dry_run": c.dry_run,
                "supported_actions": c.supported_actions,
            }
            for c in self._connectors.values()
        ]
