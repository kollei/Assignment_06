# Inventory Checker — feature contract

Fictional inventory: keyboard = 10, mouse = 4, monitor = 0.

- AC1: A positive quantity consisting only of ASCII digits (maximum 9 digits) is accepted; a value of zero, negative, fractional, empty, or containing other characters is rejected with Invalid quantity.
- AC2: Product names are case-insensitive. Unknown products return Product not found, after quantity validation.
- AC3: If the requested quantity is at most the available stock, return Available.
- AC4: If the requested quantity exceeds stock, return Insufficient stock.
- AC5: Checking stock does not change the sample inventory; repeated identical checks give identical results.

Inputs are product name and quantity as text. Output is one of four messages. No real data, database, network requests, or user accounts are required. The starting JavaScript version is a draft, not an approved release. Use the common test cases before reviewing or modifying it.
