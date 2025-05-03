def parse_date_string(date_string: str) -> tuple[int, int, int]:
    """
    Parses a date string in the format YYYY-MM-DD and returns a tuple of integers (year, month, day).

    Args:
        date_string: A string representing a date in the format YYYY-MM-DD.

    Returns:
        A tuple of integers (year, month, day).

    Raises:
        ValueError: If the input string is not in the expected format.
    """
    try:
        year, month, day = map(int, date_string.split("-"))
        return year, month, day
    except ValueError:
        raise ValueError("Invalid input format. Expected format: YYYY-MM-DD")


def is_leap_year(year: int) -> bool:
    """
    Checks whether a given year is a leap year.

    Args:
        year: An integer representing a year.

    Returns:
        True if the year is a leap year, False otherwise.
    """
    if (year % 4 == 0) and (year % 100 != 0 or year % 400 == 0):
        return 1
    else:
        return 0


def get_max_day_of_month(month: int, year: int) -> int:
    """
    Returns the maximum number of days in a given month of a given year.

    Args:
        month: An integer representing a month (1-12).
        year: An integer representing a year.

    Returns:
        The maximum number of days in the given month and year.

    Raises:
        ValueError: If the month or year values are invalid.
    """
    if month < 1 or month > 12:
        raise ValueError("Invalid month value. Expected value: 1-12.")
    if year < 1900 or year > 2022:
        raise ValueError("Invalid year value. Expected value: 1900-2022.")

    MONTHS = {
        1: {"name": "January", "days": 31},
        2: {"name": "February", "days": 28 + is_leap_year(year)},
        3: {"name": "March", "days": 31},
        4: {"name": "April", "days": 30},
        5: {"name": "May", "days": 31},
        6: {"name": "June", "days": 30},
        7: {"name": "July", "days": 31},
        8: {"name": "August", "days": 31},
        9: {"name": "September", "days": 30},
        10: {"name": "October", "days": 31},
        11: {"name": "November", "days": 30},
        12: {"name": "December", "days": 31},
    }
    return MONTHS[month]["days"]
