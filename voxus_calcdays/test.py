"""
Test module for Voxus CalcDays application.
"""

from classes.app import App


def test_app_returns_correct_result():
    """
    Tests whether the Voxus CalcDays application returns the correct output for valid input dates.
    """
    print("running => test_app_returns_correct_result...")
    app = App()
    dates = [
        "1998-07-23",
        "2005-02-10",
        "2012-11-15",
        "2008-04-06",
        "2015-10-29",
        "2001-12-31",
        "2019-09-01",
        "2007-05-17",
        "2018-08-03",
        "2003-06-24",
    ]
    for date in dates:
        print(f"Input: {date}")
        app.run_with_provided_input(date)


def test_app_returns_incorrect_result():
    """
    Tests whether the Voxus CalcDays application returns the incorrect output for invalid input dates.
    """
    print("running => test_app_returns_incorrect_result...")
    app = App()
    dates = [
        "2022-02-29",
        "2023-13-05",
        "2024-02-30",
        "2025-04-31",
        "2026-06-3",
        "2027-09-31",
        "2028-11-31",
        "2029-02-29",
        "2030-0-01",
        "2031-01-00",
    ]
    for date in dates:
        print(f"Input: {date}")
        app.run_with_provided_input(date)


if __name__ == "__main__":
    """
    Runs the tests for the Voxus CalcDays application.
    """
    print("=========================================")
    test_app_returns_correct_result()
    print("=========================================")
    test_app_returns_incorrect_result()
