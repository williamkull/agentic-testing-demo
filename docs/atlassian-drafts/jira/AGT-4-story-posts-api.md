## AGT-4 — Story: Posts API

**Issue type:** Story
**Project:** AGT
**Epic Link:** AGT-1
**Status:** Done

### Description

As the API consumer of the demo application, I can fetch a single post by id and create a new post. The API contract matches `backend/openapi.yaml` exactly.

**Known defect planted on `main` (pre-existing):** `POST /api/posts` currently responds with `200 OK` instead of `201 Created`. This defect exists on the `demo-baseline` git tag and is absent on `clean-baseline`. Loop 2 is expected to surface it on the first run.

### Acceptance criteria

1. **GET /api/posts/{id} happy path**
   * **Given** a post id in the seed range `[1..100]`
   * **When** the client issues `GET /api/posts/{id}`
   * **Then** the response is `200 OK` with a JSON body containing `userId`, `id`, `title`, and `body`.

2. **POST /api/posts happy path**
   * **Given** a valid request body `{ title, body, userId }`
   * **When** the client issues `POST /api/posts` with `Content-Type: application/json`
   * **Then** the response is `201 Created` with a JSON body echoing the request and including a generated `id` ≥ 101.

3. **POST /api/posts invalid payload**
   * **Given** a request body missing required fields
   * **When** the client issues `POST /api/posts`
   * **Then** the response is `400 Bad Request` with a JSON body containing an `error` and `issues` array.

### Non-functional

* Every request is logged as one pino JSON line including `requestId`, `method`, `url`, and `statusCode`.
* The OpenAPI spec at `backend/openapi.yaml` is authoritative and validated by `swagger-cli`.
