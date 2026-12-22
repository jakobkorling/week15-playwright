# Week 15 – API testing with Playwright

## Exercise 1 – Explore the API

**Question: Write down the URL of the products endpoint and three fields that every product has.**

URL: https://api.practicesoftwaretesting.com/products

Three fields:

- `id`
- `name`
- `price`

**Question: The website and the API show the same products. Why?**

The website gets its product data from the API. The frontend sends a GET request to the API and uses the JSON response to display the products.

## Exercise 2 – Your first API tests

**Question: Run npx playwright show-report. What do you see? How can this report help you when a test fails?**

The report shows all four tests, including three passed tests and one failed test. It also shows the execution time and the location of each test.

When a test fails, the report helps me identify which test failed and understand what went wrong. I intentionally changed the expected status code from 200 to 404 to verify that the test could detect an incorrect result.

## Exercise 3 – One product

**Question: Which status code did you get for the product that does not exist? Is this the code you expected? Why?**

I received status code 404 (Not Found). This was the expected status code because the requested product does not exist. The API also returned the message "Requested item not found".
