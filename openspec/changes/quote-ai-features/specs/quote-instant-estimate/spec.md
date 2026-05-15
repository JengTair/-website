## ADDED Requirements

### Requirement: Step 01 form displays an instant price range estimate

The Step 01 form SHALL display a real-time price range estimate (in NT$) below the quantity field whenever sticker type, width, height, and quantity are all filled in. The estimate SHALL be calculated entirely on the client side using a fixed pricing formula and SHALL update immediately when any of the four input values changes. The estimate SHALL be clearly labeled as a reference range, not a binding quote.

The pricing formula SHALL be:
- Unit base price (NT$/sheet at 5×5 cm reference): 防水貼紙 0.8, 透明貼紙 0.9, 燙金貼紙 2.5, 反光貼紙 1.8, 鐳射貼紙 2.0, 其他 1.0
- Area multiplier: (width × height) / 25 (normalized to 5×5 cm baseline)
- Quantity discount: qty < 1,000 → 1.0×; 1,000–4,999 → 0.85×; 5,000+ → 0.70×
- Lower bound: unit_base × area_multiplier × quantity × qty_discount × 0.9, rounded down to nearest NT$1,000
- Upper bound: unit_base × area_multiplier × quantity × qty_discount × 1.1, rounded up to nearest NT$1,000

#### Scenario: All four required inputs are filled and estimate is shown

- **WHEN** the customer has selected a sticker type, entered width, height, and quantity in Step 01
- **THEN** the estimate section SHALL appear immediately below the quantity field showing "參考報價區間：NT$ X,000 – NT$ Y,000（以業務正式報價為準）"

#### Scenario: Any required input is missing or invalid

- **WHEN** one or more of sticker type, width, height, or quantity is empty or non-positive
- **THEN** the estimate section SHALL NOT be displayed

#### Scenario: Estimate updates reactively

- **WHEN** the customer changes any of the four inputs after the estimate is already visible
- **THEN** the estimate SHALL update immediately without any loading delay or API call

#### Scenario: Quantity reaches a discount tier boundary

- **WHEN** the customer enters a quantity that crosses a discount tier (e.g., 1,000 or 5,000)
- **THEN** the displayed estimate SHALL reflect the new discount multiplier for the updated quantity
