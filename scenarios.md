# Test Scenarios

## Web UI Testing Scenarios

### Application Details

- **Application Name:** DemoQA
- **URL:** https://demoqa.com/

### Test Case 1: Validate that a user can successfully fill and submit the practice form

**Steps:**

1. Navigate to Forms → Practice Form
2. Enter First Name and Last Name
3. Enter Email
4. Select Gender
5. Enter Mobile Number
6. Select Date of Birth
7. Add Subjects
8. Select Hobbies
9. Upload a file (optional)
10. Enter Address
11. Select State and City
12. Click Submit

**Expected Result:**

- Confirmation modal should appear
- Entered data should be displayed correctly in the modal

### Test Case 2: Validate user can add a new record and search it

**Steps:**

1. Navigate to Elements → Web Tables
2. Click on Add button
3. Enter First Name and Last Name
4. Enter Email
5. Enter Age
6. Enter Salary
7. Enter Department
8. Click Submit
9. Use search box to find the added record

**Expected Result:**

- New record should be added to the table
- Search should return the correct record

---

## API Testing Scenarios

### API Details

- **API Name:** JSONPlaceholder
- **Base URL:** https://jsonplaceholder.typicode.com/

### Test Case 1: GET API – Fetch Post Details

- **Test Case Name:** Verify user can successfully retrieve post details
- **API:** `GET /posts/1`
- **Precondition:** API is available

**Steps:**

1. Open Postman / Automation tool
2. Select GET method
3. Enter endpoint: `/posts/1`
4. Click Send

**Expected Result:**

- Status code = `200 OK`
- Response contains `userId`, `id=1`, `title`, `body`
- Response is in JSON format

### Test Case 2: POST API – Create New Post

- **Test Case Name:** Verify user can successfully create a new post
- **API:** `POST /posts`
- **Precondition:** Valid request payload available

**Steps:**

1. Open Postman / Automation tool
2. Select POST method
3. Enter endpoint: `/posts`
4. Add Header: `Content-Type: application/json`
5. Add request body:

   ```json
   {
     "title": "Automation Demo",
     "body": "Testing API",
     "userId": 1
   }
   ```

6. Click Send

**Expected Result:**

- Status code = `201 Created`
- Response contains generated `id`
- Response matches request payload
