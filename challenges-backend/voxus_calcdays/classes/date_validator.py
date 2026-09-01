import re

from .utils.index import get_max_day_of_month, parse_date_string


class DateValidator:
    """
    Class for validating date strings in the format "YYYY-MM-DD".
    """

    def __init__(self):
        self.is_valid: bool = False

    def date_range_checker(self, date_string: str) -> bool:
        """
        Check if the date is within a valid range.

        Args:
            date_string: A string representing a date in the format "YYYY-MM-DD".

        Returns:
            A boolean indicating whether the date is within a valid range.
        """
        year, month, day = parse_date_string(date_string)

        if not (year >= 1900 and year <= 2022):
            return False

        if not (month >= 1 and month <= 12):
            return False

        if not (day >= 1 and day <= get_max_day_of_month(month, year)):
            return False

        return True

    def string_checker(self, date_string: str) -> bool:
        """
        Check if the date is in the format "YYYY-MM-DD".

        Args:
            date: A string representing a date.

        Returns:
            A boolean indicating whether the date is valid or not.
        """
        return re.match(r"^\d{4}-\d{2}-\d{2}$", date_string)

    def validate_date_format(self, date_string: str) -> bool:
        """
        Validate the date format.

        Args:
            date: A string representing a date in the format "YYYY-MM-DD".

        Returns:
            A boolean indicating whether the date is valid or not.
        """
        try:
            if not self.string_checker(date_string):
                raise ValueError("Invalid input format")

            if not self.date_range_checker(date_string):
                raise ValueError(
                    "The date must be between Jan 1st, 1900 and Dec 31th, 2022."
                )

        except ValueError as e:
            print(str(e), end="\n\n")
            return False

        return True

    def perform_tests(self, date_string: str) -> None:
        """
        Perform the validation tests.

        Args:
            date: A string representing a date in the format "YYYY-MM-DD".
        """
        if self.validate_date_format(date_string):
            self.is_valid = True
