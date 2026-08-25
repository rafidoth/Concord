# API Specification

This document outlines the REST API endpoints, including expected payload structures and response structures.

## Conventions

- **Base URL:** `/api` (served by the Concord .NET backend, e.g. `http://localhost:5056/api`)
- **Authentication:** All endpoints require a valid Auth0 access token:
  `Authorization: Bearer <token>`
- **Content-Type:** `application/json`
- **Field casing:** Matches the current frontend types exactly. User objects (`FirstName`, `LastName`, `AvatarUrl`, `Email`) are PascalCase; all other fields are camelCase.
- **Error responses:** Non-2xx responses carry a JSON body, e.g.:
  ```json
  { "message": "Question set not found" }
  ```
  Frontend throws on any non-2xx status; no `success` envelope is required for errors.
- **Mutation responses:** Unless stated otherwise, mutations return `{ "success": true, "message": "..." }`. The frontend ignores the returned payload and refetches affected queries via React Query invalidation, so response bodies beyond this envelope are optional.

---

## 1. Questions API

### 1.1 Create Question
Creates a new question within a specific question set.

**Endpoint:** `POST /api/question-sets/{setId}/questions`

**Payload Structure:**
The payload depends on the question `type`. The `position` field is NOT sent by the frontend — it must be assigned server-side (next available position within the set).

*For Multiple Choice Question (MCQ)*
```json
{
  "type": "MCQ",
  "questionText": "string",
  "difficulty": "Easy" | "Medium" | "Hard",
  "choices": ["string"],
  "correctOptionIndices": 0
}
```
> Note: `correctOptionIndices` is a single number (index of the correct choice). The field name is kept plural for consistency with existing frontend types.

*For Fill in the Blank (FIB)*
```json
{
  "type": "FIB",
  "questionText": "string",
  "difficulty": "Easy" | "Medium" | "Hard",
  "blankSpaceIndices": 0,
  "correctAnswers": ["string"]
}
```
> Note: `blankSpaceIndices` is the zero-based word index (within `questionText` split by spaces) where the blank appears. `correctAnswers` holds one or more accepted answers (match is case-insensitive against any entry).

*For True/False (TF)*
```json
{
  "type": "TF",
  "questionText": "string",
  "difficulty": "Easy" | "Medium" | "Hard",
  "correctAnswer": true
}
```

*For Short Question (SQ)*
```json
{
  "type": "SQ",
  "questionText": "string",
  "difficulty": "Easy" | "Medium" | "Hard",
  "sampleAnswer": "string", // optional
  "maxWords": 100 // optional
}
```

**Expected Response Structure:**
```json
{
  "success": true,
  "message": "Question created successfully"
}
```

### 1.2 Get Questions by Set ID
Fetches all questions belonging to a specific question set, ordered by `position` ascending.

**Endpoint:** `GET /api/question-sets/{setId}/questions`

**Expected Response Structure:**
An array containing all four question shapes (fields vary by `type`):
```json
[
  {
    "id": "string",
    "position": 1,
    "type": "MCQ",
    "questionText": "string",
    "difficulty": "Easy",
    "choices": ["string"],
    "correctOptionIndices": 0
  },
  {
    "id": "string",
    "position": 2,
    "type": "FIB",
    "questionText": "string",
    "difficulty": "Easy",
    "blankSpaceIndices": 0,
    "correctAnswers": ["string"]
  },
  {
    "id": "string",
    "position": 3,
    "type": "TF",
    "questionText": "string",
    "difficulty": "Medium",
    "correctAnswer": true
  },
  {
    "id": "string",
    "position": 4,
    "type": "SQ",
    "questionText": "string",
    "difficulty": "Hard",
    "sampleAnswer": "string",
    "maxWords": 100
  }
]
```

### 1.3 Update Question
Updates an existing question. The frontend sends the complete question object (the `id` also appears in the URL).

**Endpoint:** `PUT /api/questions/{questionId}`

**Payload Structure:**
The complete question object with updated fields (same shapes as 1.2; example for MCQ):
```json
{
  "id": "string",
  "position": 1,
  "type": "MCQ",
  "questionText": "string",
  "difficulty": "Easy",
  "choices": ["string"],
  "correctOptionIndices": 0
}
```
> The `type` cannot be changed via the UI (edit modal shows it as read-only), but the full object is sent for simplicity.

**Expected Response Structure:**
```json
{
  "success": true,
  "message": "Question updated successfully"
}
```

### 1.4 Delete Question
Deletes an existing question.

**Endpoint:** `DELETE /api/questions/{questionId}`

**Expected Response Structure:**
```json
{
  "success": true,
  "message": "Question deleted successfully"
}
```

---

## 2. Question Sets API

### 2.1 Get Question Sets (Paginated)
Fetches a paginated list of question sets.

**Endpoint:** `GET /api/question-sets`

**Query Parameters:**
- `page` (integer, e.g., 1) — required
- `pageSize` (integer, e.g., 10) — required
- `search` (string, optional) — matches against title AND author full name
- `visibility` (string: "Public", "Private", "Unlisted", or "All") — required (defaults to "All" on the frontend)
- `sortBy` (string: "title", "author", "visibility", or "lastModified") — required
- `sortDirection` (string: "asc" or "desc") — required

**Expected Response Structure:**
```json
{
  "items": [
    {
      "id": "string",
      "title": "string",
      "author": {
        "FirstName": "string",
        "LastName": "string",
        "AvatarUrl": "string"
      },
      "visibility": "Public",
      "lastModified": "2023-10-12T10:00:00Z"
    }
  ],
  "totalItemsCount": 100,
  "curentPageNumber": 1,
  "pageSize": 10,
  "totalPagesCount": 10
}
```
> Note: `curentPageNumber` (sic) is a known typo shared with the frontend `PaginatedResponse` type. The backend must return this exact key name until the frontend is fixed.

### 2.2 Get Single Question Set
Fetches details of a specific question set.

**Endpoint:** `GET /api/question-sets/{setId}`

**Expected Response Structure:**
```json
{
  "id": "string",
  "title": "string",
  "author": {
    "FirstName": "string",
    "LastName": "string",
    "AvatarUrl": "string"
  },
  "visibility": "Public",
  "lastModified": "2023-10-12T10:00:00Z"
}
```

### 2.3 Update Question Set
Updates the basic details of a question set. The frontend always sends `id`, `title`, and `visibility` together (title and visibility edits share this endpoint).

**Endpoint:** `PUT /api/question-sets/{setId}`

**Payload Structure:**
```json
{
  "id": "string",
  "title": "string",
  "visibility": "Public" // "Public", "Private", or "Unlisted"
}
```

**Expected Response Structure:**
```json
{
  "success": true,
  "message": "Question set updated successfully"
}
```

### 2.4 Delete Question Set
Deletes a question set (and all its questions).

> **Frontend gap:** No UI exists for this yet (requirement 1.d of the next update). The endpoint is specified so the backend can implement it in parallel.

**Endpoint:** `DELETE /api/question-sets/{setId}`

**Expected Response Structure:**
```json
{
  "success": true,
  "message": "Question set deleted successfully"
}
```

---

## 3. Set Editors API

### 3.1 Get Set Editors
Fetches all editors assigned to a specific question set.

**Endpoint:** `GET /api/question-sets/{setId}/editors`

**Expected Response Structure:**
```json
[
  {
    "id": "string",
    "FirstName": "string",
    "LastName": "string",
    "Email": "string",
    "AvatarUrl": "string"
  }
]
```

### 3.2 Add Editor to Set
Adds a user as an editor to a question set by email.

**Endpoint:** `POST /api/question-sets/{setId}/editors`

**Payload Structure:**
```json
{
  "email": "string"
}
```

**Expected Response Structure:**
Always HTTP 200 with a result envelope. The `message` is user-facing and is shown inline next to the input field.
```json
{
  "success": true,
  "message": "Editor added successfully"
}
```
On failure (e.g. unknown email, user already an editor), `success` is `false` and `message` explains why:
```json
{
  "success": false,
  "message": "No user found with email \"foo@example.com\"."
}
```

### 3.3 Remove Editor from Set
Removes an editor from a question set.

**Endpoint:** `DELETE /api/question-sets/{setId}/editors/{userId}`

**Expected Response Structure:**
```json
{
  "success": true,
  "message": "Editor removed successfully"
}
```

---

## Requirements Coverage Summary

| Requirement | Endpoint | Status |
|---|---|---|
| 1.a List question sets (paginated/filter/sort) | `GET /api/question-sets` | Covered |
| 1.b Retrieve single question set | `GET /api/question-sets/{setId}` | Covered |
| 1.c Update question set (title, visibility) | `PUT /api/question-sets/{setId}` | Covered |
| 1.d Delete question set | `DELETE /api/question-sets/{setId}` | Added in this revision — was missing; frontend UI still to be built |
| 1.e Editing ACL (add/remove editor) | `POST` / `DELETE` `/api/question-sets/{setId}/editors...` | Covered — add is by email; failure returns `success: false` + message shown inline |
| 2.a Create 4 question types | `POST /api/question-sets/{setId}/questions` | Covered |
| 2.b Retrieve all questions of a set | `GET /api/question-sets/{setId}/questions` | Covered (all 4 type shapes documented) |
| 2.c Edit/update a question | `PUT /api/questions/{questionId}` | Covered |
| 2.d Delete a question | `DELETE /api/questions/{questionId}` | Covered |

> The Users Directory endpoint (`GET /api/users`) has been removed from this spec — the Add Editor flow now looks users up by email server-side, so the frontend no longer needs to list all users.
