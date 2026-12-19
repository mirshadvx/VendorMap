"""Domain-level errors. They describe business rule violations only."""

from backend.core.exceptions import AppError


class DomainError(AppError):
    """Base class for errors raised by domain entities and value objects."""

    status_code = 400
    message = "Domain rule violated"
