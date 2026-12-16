from .base import BaseMCPConnector, ConnectorRegistry, ConnectorResult
from .adapters import (
    ActivepiecesMCPConnector,
    CRMConnector,
    GitHubConnector,
    SlackConnector,
)

__all__ = [
    "BaseMCPConnector",
    "ConnectorRegistry",
    "ConnectorResult",
    "SlackConnector",
    "CRMConnector",
    "GitHubConnector",
    "ActivepiecesMCPConnector",
]
