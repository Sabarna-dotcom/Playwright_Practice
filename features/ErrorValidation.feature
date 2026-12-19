Feature: Ecommarce validations
    @ErrorValidation
    Scenario Outline: Placing the Order
      Given Click login with credentials "<username>" and "<password>"
      Then Verify Error message is displayed

    Examples:
      | username                 | password  |
      | user@example.com         | wrongpass |
      | invalid@example.com      | password123 |