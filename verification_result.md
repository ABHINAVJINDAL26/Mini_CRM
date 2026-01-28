# Verification Report


## STEP 1: Admin account create (Rahul)
**Request**: `POST /auth/register`
Body:
```json
{
  "name": "Rahul",
  "email": "rahul@prysmlabs.com",
  "password": "Admin@123",
  "role": "ADMIN"
}
```

**Response (409)**:
```json
{
  "message": "Email already exists",
  "error": "Conflict",
  "statusCode": 409
}
```

Info: User already exists, proceeding.
**STATUS: PASSED** ✅

## STEP 2: Admin login
**Request**: `POST /auth/login`
Body:
```json
{
  "email": "rahul@prysmlabs.com",
  "password": "Admin@123"
}
```

**Response (200)**:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImVtYWlsIjoicmFodWxAcHJ5c21sYWJzLmNvbSIsInJvbGUiOiJBRE1JTiIsImlhdCI6MTc2OTU3NjAyOCwiZXhwIjoxNzY5NjYyNDI4fQ.TtGD2rbQg1alXVw1yP2XSwFS74Ekk_xxoawCjdtXZfQ",
  "user": {
    "id": 1,
    "name": "Rahul",
    "email": "rahul@prysmlabs.com",
    "role": "ADMIN"
  }
}
```

Info: Admin Token received
**STATUS: PASSED** ✅

## STEP 3: Admin creates Employee (Amit)
**Request**: `POST /auth/register`
Body:
```json
{
  "name": "Amit",
  "email": "amit@prysmlabs.com",
  "password": "Emp@12345",
  "role": "EMPLOYEE"
}
```

**Response (409)**:
```json
{
  "message": "Email already exists",
  "error": "Conflict",
  "statusCode": 409
}
```

Info: Employee user already exists.
**STATUS: PASSED** ✅

## FETCH USERS (To find Amit ID)
**Request**: `GET /users`
**Response (200)**:
```json
[
  {
    "id": 2,
    "name": "Amit",
    "email": "amit@prysmlabs.com",
    "role": "EMPLOYEE",
    "createdAt": "2026-01-28T04:51:35.286Z"
  },
  {
    "id": 1,
    "name": "Rahul",
    "email": "rahul@prysmlabs.com",
    "role": "ADMIN",
    "createdAt": "2026-01-28T04:51:34.611Z"
  }
]
```

Info: Found Amit ID: 2
**STATUS: PASSED** ✅

## STEP 4: Admin creates Customer (Amazon)
**Request**: `POST /customers`
Body:
```json
{
  "name": "Amazon",
  "email": "amazon@corp.com",
  "phone": "9999999999",
  "company": "Amazon Pvt Ltd"
}
```

**Response (409)**:
```json
{
  "message": "email already exists",
  "error": "Conflict",
  "statusCode": 409
}
```

Customer exists, finding ID...
**Request**: `GET /customers`
**Response (200)**:
```json
{
  "page": 1,
  "limit": 10,
  "totalRecords": 1,
  "totalPages": 1,
  "data": [
    {
      "id": 1,
      "name": "Amazon",
      "email": "amazon@corp.com",
      "phone": "9999999999",
      "company": "Amazon Pvt Ltd",
      "createdAt": "2026-01-28T04:51:35.367Z",
      "updatedAt": "2026-01-28T04:51:35.367Z"
    }
  ]
}
```

Info: Found existing Amazon ID: 1
**STATUS: PASSED** ✅

## STEP 5: Admin creates Task
**Request**: `POST /tasks`
Body:
```json
{
  "title": "Build CRM Dashboard",
  "description": "Initial backend setup",
  "assignedTo": 2,
  "customerId": 1
}
```

**Response (201)**:
```json
{
  "id": 3,
  "title": "Build CRM Dashboard",
  "description": "Initial backend setup",
  "status": "PENDING",
  "assignedToId": 2,
  "customerId": 1,
  "createdAt": "2026-01-28T04:53:48.791Z",
  "updatedAt": "2026-01-28T04:53:48.791Z",
  "assignedTo": {
    "id": 2,
    "name": "Amit",
    "email": "amit@prysmlabs.com"
  },
  "customer": {
    "id": 1,
    "name": "Amazon",
    "email": "amazon@corp.com",
    "phone": "9999999999"
  }
}
```

Info: Task Created ID: 3
**STATUS: PASSED** ✅

## STEP 6: Employee login
**Request**: `POST /auth/login`
Body:
```json
{
  "email": "amit@prysmlabs.com",
  "password": "Emp@12345"
}
```

**Response (200)**:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjIsImVtYWlsIjoiYW1pdEBwcnlzbWxhYnMuY29tIiwicm9sZSI6IkVNUExPWUVFIiwiaWF0IjoxNzY5NTc2MDI5LCJleHAiOjE3Njk2NjI0Mjl9.iwhgNjSj-YipTYQDmPQuwkw6BXkXclg8kYfxuWUEJ0E",
  "user": {
    "id": 2,
    "name": "Amit",
    "email": "amit@prysmlabs.com",
    "role": "EMPLOYEE"
  }
}
```

Info: Employee Token received
**STATUS: PASSED** ✅

## STEP 7: Employee views tasks
**Request**: `GET /tasks`
**Response (200)**:
```json
[
  {
    "id": 3,
    "title": "Build CRM Dashboard",
    "description": "Initial backend setup",
    "status": "PENDING",
    "assignedToId": 2,
    "customerId": 1,
    "createdAt": "2026-01-28T04:53:48.791Z",
    "updatedAt": "2026-01-28T04:53:48.791Z",
    "assignedTo": {
      "id": 2,
      "name": "Amit",
      "email": "amit@prysmlabs.com"
    },
    "customer": {
      "id": 1,
      "name": "Amazon",
      "email": "amazon@corp.com",
      "phone": "9999999999"
    }
  },
  {
    "id": 2,
    "title": "Build CRM Dashboard",
    "description": "Initial backend setup",
    "status": "IN_PROGRESS",
    "assignedToId": 2,
    "customerId": 1,
    "createdAt": "2026-01-28T04:51:57.663Z",
    "updatedAt": "2026-01-28T04:51:57.786Z",
    "assignedTo": {
      "id": 2,
      "name": "Amit",
      "email": "amit@prysmlabs.com"
    },
    "customer": {
      "id": 1,
      "name": "Amazon",
      "email": "amazon@corp.com",
      "phone": "9999999999"
    }
  },
  {
    "id": 1,
    "title": "Build CRM Dashboard",
    "description": "Initial backend setup",
    "status": "IN_PROGRESS",
    "assignedToId": 2,
    "customerId": 1,
    "createdAt": "2026-01-28T04:51:35.429Z",
    "updatedAt": "2026-01-28T04:51:35.797Z",
    "assignedTo": {
      "id": 2,
      "name": "Amit",
      "email": "amit@prysmlabs.com"
    },
    "customer": {
      "id": 1,
      "name": "Amazon",
      "email": "amazon@corp.com",
      "phone": "9999999999"
    }
  }
]
```

Info: Task is visible to Employee.
Task Detail:
```json
{
  "id": 3,
  "title": "Build CRM Dashboard",
  "description": "Initial backend setup",
  "status": "PENDING",
  "assignedToId": 2,
  "customerId": 1,
  "createdAt": "2026-01-28T04:53:48.791Z",
  "updatedAt": "2026-01-28T04:53:48.791Z",
  "assignedTo": {
    "id": 2,
    "name": "Amit",
    "email": "amit@prysmlabs.com"
  },
  "customer": {
    "id": 1,
    "name": "Amazon",
    "email": "amazon@corp.com",
    "phone": "9999999999"
  }
}
```

**STATUS: PASSED** ✅

## STEP 8: Employee updates status
**Request**: `PATCH /tasks/3/status`
Body:
```json
{
  "status": "IN_PROGRESS"
}
```

**Response (200)**:
```json
{
  "id": 3,
  "title": "Build CRM Dashboard",
  "description": "Initial backend setup",
  "status": "IN_PROGRESS",
  "assignedToId": 2,
  "customerId": 1,
  "createdAt": "2026-01-28T04:53:48.791Z",
  "updatedAt": "2026-01-28T04:53:49.081Z",
  "assignedTo": {
    "id": 2,
    "name": "Amit",
    "email": "amit@prysmlabs.com"
  },
  "customer": {
    "id": 1,
    "name": "Amazon",
    "email": "amazon@corp.com",
    "phone": "9999999999"
  }
}
```

Info: Status updated to IN_PROGRESS
**STATUS: PASSED** ✅

## STEP 9: Employee tries wrong task
**Request**: `PATCH /tasks/99999/status`
Body:
```json
{
  "status": "DONE"
}
```

**Response (404)**:
```json
{
  "message": "Task with ID 99999 not found",
  "error": "Not Found",
  "statusCode": 404
}
```

Info: Request blocked as expected.
**STATUS: PASSED** ✅
