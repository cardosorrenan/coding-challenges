from classes.date_validator import DateValidator

from .utils.index import get_max_day_of_month, parse_date_string


class App:
    def __init__(self):
        self.input_date: str = None

    def get_user_input(self) -> None:
        """
        Gets user input for the date and validates it using the DateValidator class.
        """
        validator = DateValidator()

        while True:
            date = input("Your date (YYYY-MM-DD): ")
            validator.perform_tests(date)

            if validator.is_valid:
                break

        self.input_date = date

    def get_output(self) -> None:
        """
        Calculates the output using the parse_date_string and get_max_day_of_month
        functions and prints it to the console.
        """
        year, month, day = parse_date_string(self.input_date)
        output = sum([get_max_day_of_month(m, year) for m in range(1, month)]) + day
        print(f"Output: {output}", end="\n\n")

    def run(self) -> None:
        """
        Runs the application by getting user input and calculating the output.
        """
        self.get_user_input()
        self.get_output()

    def run_with_provided_input(self, date: str) -> None:
        """
        Runs the application with the given date as input.

        Args:
            date: A string representing a date in the format YYYY-MM-DD.
        """
        self.input_date = date
        validator = DateValidator()
        validator.perform_tests(date)
        if validator.is_valid:
            self.get_output()
