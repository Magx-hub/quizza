## Enhancement: Advanced Study Notes Features

    This plan outlines the addition of Rich Content (Markdown), Curricular Integration (Question Linking), Presentation Mode, and Interactive Flashcards to the Study Notes feature.

## Proposed Changes

🔧 Backend & Database
## ------------------------
[MODIFY] mod.rs
    Add migration to add is_flashcard, flashcard_answer, and linked_questions columns to the 
    slides table.

[MODIFY] study_note.rs
        Update Slide struct and CreateSlideDto to include the new fields.

[MODIFY] study_notes.rs
        Update CRUD functions to handle the new slide fields.

[MODIFY] study_note_commands.rs
        Update Tauri commands to accept and return the new slide data.


🎨 Frontend UI
## ------------------------
[MODIFY] StudyNotesBuilder.jsx
    1Markdown Support: Add a "Preview" toggle to switch between editor and rendered markdown.
    
    Flashcard Settings: Add a toggle to mark a slide as a flashcard and an input for the "Answer" or "Back" of the card.
    
    Question Linking: Add a button to open a question picker (searching by indicator) and link questions to the current slide.

[NEW] StudyNotesViewer.jsx
    A reader-focused view for study notes.

    Presentation Mode: Fullscreen slide-by-slide navigation.
    
    Interactive Flashcards: Click to flip slides marked as flashcards.
    
    Linked Questions: Show practice questions at the end of relevant slides.

📦 Dependencies
## ------------------------
Install react-markdown for content rendering.

Verification Plan
    Automated Tests
        cargo check for backend changes.
        Verify that linked questions (stored as JSON) are correctly parsed and returned to the frontend.

    Manual Verification
        Markdown Test: Write markdown in the builder and verify it renders correctly in preview/viewer.
        Flashcard Test: Create a flashcard slide and verify it has a "Flip" interaction in the viewer.
        Question Linking: Link a question to a slide and verify it appears in the viewer's "Practice" section.
        Presentation Mode: Enter fullscreen and navigate through slides.







