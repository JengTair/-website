## ADDED Requirements

### Requirement: Natural language input parses into Step 01 form fields

The Step 01 quote form SHALL provide a natural language input area above the structured fields where customers can describe their sticker needs in plain text. Upon triggering analysis, the system SHALL call the `/api/quote-assistant` route, which uses Claude (claude-haiku-4-5-20251001) to extract sticker type, width, height, quantity, and notes from the text, then auto-populate the corresponding form fields with the extracted values.

#### Scenario: Customer describes needs in plain text and fields are populated

- **WHEN** customer types a description such as "我需要1000張防水貼紙，大約5x5公分" and clicks the AI parse button
- **THEN** the system calls `/api/quote-assistant` with the text, receives a JSON response with extracted fields, and auto-fills stickerType, width, height, quantity, and notes fields in the Step 01 form

#### Scenario: AI cannot extract a field value

- **WHEN** the customer's description does not contain enough information for a specific field (e.g., no size mentioned)
- **THEN** the system SHALL leave that field empty and SHALL NOT populate it with a guessed value; the customer fills the remaining fields manually

#### Scenario: API call is in progress

- **WHEN** the customer clicks the parse button and the API call has not yet returned
- **THEN** the parse button SHALL show a loading state and SHALL be disabled to prevent duplicate submissions

#### Scenario: API call fails or returns invalid JSON

- **WHEN** the `/api/quote-assistant` route returns a non-200 status or malformed JSON
- **THEN** the system SHALL display an inline error message "AI 解析失敗，請手動填寫" and leave all form fields unchanged

#### Scenario: Natural language input is empty

- **WHEN** the customer clicks the parse button with an empty text input
- **THEN** the system SHALL NOT call the API and SHALL display an inline validation message prompting the customer to enter a description
