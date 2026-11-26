# CAT_Design_Customizer
Catalyst Design Client Facing Editor mockup.

## Knowledge Check mockup
Click **Knowledge Check** in the top navigation to open the Knowledge Check configuration screen recreated from the supplied reference videos.

### Included interactions
- Enable/disable Knowledge Check with a simulated saving state.
- Background image placeholders for landscape (1920x1080) and portrait (680x260), image description and alternate text.
- Knowledge Check title, welcome page title, passed message and failed message fields.
- Knowledge Check settings modal with randomisation, question pooling, retry limits, retake-incorrect-only and display options.
- Inline Knowledge Check questions now follow the interaction pattern shown in `Branching.mp4`:
  - **Add Question** opens a question editor modal rather than an inline form.
  - Question text, response type, answer options, correct-answer controls and optional desktop/mobile foreground image uploads with description and alternate text are editable in the modal.
  - Likert questions generate 3, 5 or 7 fixed-count options without correctness or manual add/delete controls.
  - The last completed answer row exposes a **+** control to add another answer; prior rows can be removed and answer rows can be reordered by dragging.
  - Question and answer rows expose `...` option menus.
  - Answer menus include **Add Follow Up Question** and **Delete**.
  - Follow-up questions are nested under the answer that triggered them and can themselves contain further follow-up branches.
  - Follow-up question numbering is hierarchical (for example `1`, `1.1`, `1.1.1`).
  - Branches and questions can be expanded/collapsed independently.
  - Question menus include **Edit** and **Delete**.
  - Incomplete questions show validation styling and a mandatory-fields warning.
- Existing question grouping and top-level drag/drop remain available for Inline Knowledge Checks.

This is a front-end mockup only; no data is persisted.
