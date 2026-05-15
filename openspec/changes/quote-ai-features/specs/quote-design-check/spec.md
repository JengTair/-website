## ADDED Requirements

### Requirement: Uploaded design file is analyzed by AI for print issues

After a customer uploads a design file in Step 01, the system SHALL automatically send the file to the `/api/quote-design-check` route, which uses Claude Vision (claude-haiku-4-5-20251001) to analyze the image for common pre-press problems. The analysis results SHALL be displayed as a list of warnings directly below the file upload area. Each warning SHALL have a severity level: `error` (will likely cause print defects), `warning` (may cause issues), or `info` (suggestion).

Supported formats for AI analysis: JPG, JPEG, PNG, PDF. Files with extensions `.ai` and `.eps` SHALL display a static message "AI 分析不支援向量格式，請轉存為 PDF 或 JPG" without making an API call.

The analysis SHALL check for:
- Font size below 6pt (likely to print blurry)
- Number of colors (more than 4 spot colors may increase cost)
- Thin strokes below 0.25pt (may break during printing)
- Bleed area presence (recommended 3mm bleed)
- Image resolution below 300 DPI (will print blurry)

#### Scenario: Customer uploads a JPG or PNG file and warnings are shown

- **WHEN** the customer selects a JPG or PNG file in the design file upload input
- **THEN** the system SHALL immediately send the file to `/api/quote-design-check`, display a "分析中..." loading indicator, and upon receiving the response, render the warnings list below the upload area

#### Scenario: Analysis returns no issues

- **WHEN** the API returns an empty warnings array `[]`
- **THEN** the system SHALL display a success message "設計稿看起來沒有明顯問題 ✓"

#### Scenario: Customer uploads a PDF file

- **WHEN** the customer selects a PDF file
- **THEN** the system SHALL send the PDF binary to `/api/quote-design-check`, which forwards it to Claude as a document; analysis results SHALL be displayed in the same format as image files

#### Scenario: Customer uploads an .ai or .eps file

- **WHEN** the customer selects a file with extension `.ai` or `.eps`
- **THEN** the system SHALL NOT call the API and SHALL display the static message "AI 分析不支援向量格式，請轉存為 PDF 或 JPG" in an info-level notice

#### Scenario: API call fails

- **WHEN** the `/api/quote-design-check` route returns a non-200 status or network error
- **THEN** the system SHALL display "設計稿分析暫時無法使用" and SHALL NOT block the customer from submitting the form

#### Scenario: Customer replaces the uploaded file

- **WHEN** the customer selects a new file after a previous analysis is already displayed
- **THEN** the previous analysis results SHALL be cleared and a new analysis SHALL begin for the new file
