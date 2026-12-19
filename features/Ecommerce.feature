Feature: Ecommerce validations
    @EndToEnd
    Scenario Outline: Placing the Order
      Given a login to application with "<username>" and "<password>"
      When Add "<product>" to cart
      Then Go to Checkout
      Then Enter valid details and Place the Order with country "<country>"
      Then Verify order confirmation message is displayed and extract the order details

    Examples:
      | username                 | password     | product        | country  |
      | rssarkar26@gmail.com     | Test@123     | ZARA COAT 3    | India    |