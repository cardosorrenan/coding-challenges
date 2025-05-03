"""
Main module for Voxus CalcDays application.
"""

from classes.app import App


def main():
    """
    Runs the Voxus CalcDays application.
    """
    application = App()
    application.run()


if __name__ == "__main__":
    main()
