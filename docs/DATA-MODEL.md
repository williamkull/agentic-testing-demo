# Data Model

Mirrors the Zod schemas in `backend/src/models/`. Loop 1's Requirements Analyzer and Test Case Generator read this as a human-friendly JSON-schema excerpt alongside `backend/openapi.yaml`.

## Post (`backend/src/models/post.ts`)

The Post resource is the payload of `/api/posts/{id}` and `/api/posts`.

| Field | Type | Constraint |
|---|---|---|
| `userId` | integer | ≥ 1 |
| `id` | integer | ≥ 1 |
| `title` | string | min length 1 |
| `body` | string | min length 1 |

`CreatePost` is the POST request body; it omits `id` (generated server-side, starts at 101).

| Field | Type | Constraint |
|---|---|---|
| `title` | string | min length 1 |
| `body` | string | min length 1 |
| `userId` | integer | ≥ 1 |

Seed: `backend/data/seed.json` contains Posts with `id ∈ [1..100]`, `userId = ((id-1) % 10) + 1`, `title = "Post #<id>"`, `body = "Content for post <id>"`.

## FormSubmission (`backend/src/models/formSubmission.ts`)

Shape of the Practice Form payload. Not currently POSTed to the backend (the UI handles it client-side), but exposed as a schema so Loop 1 can derive field-level assertions.

| Field | Type | Constraint |
|---|---|---|
| `firstName` | string | min length 1 |
| `lastName` | string | min length 1 |
| `email` | string | email format |
| `gender` | enum | `male \| female \| other` |
| `mobile` | string | regex `^\d{10}$` |
| `dob` | string | regex `^\d{4}-\d{2}-\d{2}$` |
| `subjects` | string[] | default [] |
| `hobbies` | enum[] | `sports \| reading \| music`, default [] |
| `filename` | string | optional |
| `address` | string | default "" |
| `state` | string | min length 1 |
| `city` | string | min length 1 |

## TableRow (`backend/src/models/tableRow.ts`)

Row schema used by the Web Tables page (in-memory state, client-side only).

| Field | Type | Constraint |
|---|---|---|
| `id` | integer | ≥ 1 |
| `firstName` | string | min length 1 |
| `lastName` | string | min length 1 |
| `email` | string | email format |
| `age` | integer | 0 ≤ x ≤ 150 |
| `salary` | number | ≥ 0 |
| `department` | string | min length 1 |

## How Loop 1 uses this

The API Scanner imports `openapi.yaml` and this file together. `openapi.yaml` is authoritative for HTTP routes (status codes, paths, request/response bodies); this document is authoritative for the semantic meaning of every field, including UI-only models (`FormSubmission`, `TableRow`) that Loop 1 cannot derive from HTTP traffic alone.
