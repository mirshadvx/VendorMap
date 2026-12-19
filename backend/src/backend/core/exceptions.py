"""Base exceptions shared across all layers."""


class AppError(Exception):
    """Base class for all expected application errors."""

    status_code: int = 500
    message: str = "Internal server error"

    def __init__(self, message: str | None = None) -> None:
        if message is not None:
            self.message = message
        super().__init__(self.message)


class NotFoundError(AppError):
    """The requested resource does not exist."""

    status_code = 404
    message = "Resource not found"


class ValidationError(AppError):
    """The input data is not valid."""

    status_code = 422
    message = "Validation error"


class ConflictError(AppError):
    """The request conflicts with the current state."""

    status_code = 409
    message = "Conflict"
