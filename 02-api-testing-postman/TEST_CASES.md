# Test Cases – DummyJSON API

Generated from [`collections/dummyjson-api-tests.postman_collection.json`](collections/dummyjson-api-tests.postman_collection.json).
Every request also asserts a response time under 2000 ms.
**14 test cases, 50 assertions.**


## Auth

| ID | Test case | Method & endpoint | Assertions |
|---|---|---|---|
| TC-01 | Login (Valid Credentials) | `POST /auth/login` | Status is 200 OK<br>Response has accessToken<br>Response has refreshToken |
| TC-02 | Get Current User (Protected) | `GET /auth/me` | Status is 200 OK<br>Response has id field<br>Response has username field |
| TC-03 | Refresh Token | `POST /auth/refresh` | Status is 200 OK<br>Response has new accessToken |

## Posts (CRUD)

| ID | Test case | Method & endpoint | Assertions |
|---|---|---|---|
| TC-04 | Get All Posts | `GET /posts` | Status is 200 OK<br>Response has posts array<br>Posts array is not empty |
| TC-05 | Get Single Post | `GET /posts/1` | Status is 200 OK<br>Response has id equal to 1<br>Response has title field |
| TC-06 | Create Post | `POST /posts/add` | Status is 201 Created<br>Response has id field<br>Title matches sent value |
| TC-07 | Update Post | `PUT /posts/1` | Status is 200 OK<br>Response has id equal to 1<br>Title is updated |
| TC-08 | Delete Post | `DELETE /posts/1` | Status is 200 OK<br>Response has isDeleted true |

## Negative Tests

| ID | Test case | Method & endpoint | Assertions |
|---|---|---|---|
| TC-09 | Login - Wrong Password | `POST /auth/login` | Status is 400 Bad Request<br>Response has message field |
| TC-10 | Login - Missing Username | `POST /auth/login` | Status is 400 Bad Request<br>Response has message field |
| TC-11 | Login - Empty Body | `POST /auth/login` | Status is 400 Bad Request<br>Response has message field |
| TC-12 | Get Protected Route - No Token | `GET /auth/me` | Status is 401 or 200 (no token sent)<br>Response is valid JSON<br>No accessToken exposed in response |
| TC-13 | Get Protected Route - Invalid Token | `GET /auth/me` | Status is 401 or 500 (invalid token rejected)<br>Response is valid JSON<br>No user data exposed with invalid token |
| TC-14 | Get Post - Non-existent ID | `GET /posts/999999` | Status is 404 Not Found<br>Response has message field |
