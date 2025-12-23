# USer Management APIs
A RESTful User Management Backend built using the NodeJS, MongoDB, Exprss, Redis
The API supports CRUD, bulk create/update and redis caching for the faster reads
## Base URL : https://task1-irc5.onrender.com/api/v1/user

## Features 
- Create, GetAll, GetOne, Update, Delete users
- Bulk Create User
- Bulk Update User
- Redis Caching for the GetOne
- Cache Invalidation for the update, delete

## API Endpoints
### Create User
POST https://task1-irc5.onrender.com/api/v1/user

** Payload **
```json
{
  "name" : "user1",
  "email" : "user1@email.co"
}
```

### Get All Users : 
GET https://task1-irc5.onrender.com/api/v1/user?page=1&limit=5

### Get User By Id (Redis Cached : TTL 1 hr) 
GET https://task1-irc5.onrender.com/api/v1/user/:id

### Update User By Id (Invalidate Cache for the Id)
PUT https://task1-irc5.onrender.com/api/v1/user/:id

### Delete User By Id (Invalidate Cache for the Id)
DELETE https://task1-irc5.onrender.com/api/v1/user/:id


### Bulk Create User
POST https://task1-irc5.onrender.com/api/v1/user/bulk

** Payload **
```json
[
  {
    "name" : "user100",
    "email" : "user100@email.co"
  },
  {
      "name" : "user101",
      "email" : "user101@email.co"
  },
  {
    "name" : "user102",
    "email" : "user102@email.co"
  },
]
```

### Bulk Update User
PUT https://task1-irc5.onrender.com/api/v1/user/bulk

** Payload **
```json
[
  {
    "_id" : "",
    "name" : "user100",
    "email" : "user100@email.co"
  },
  {
      "_id" : "",
      "name" : "user101",
      "email" : "user101@email.co"
  },
  {
    "_id" : "",
    "name" : "user102",
    "email" : "user102@email.co"
  },
]
```

### Deployment : 
- Deployed on Render
- Connected to MongoDB Atlas,
- Redis Caching using the Redis Cloud

### Notes :
- API versioning
- Redis for speed up the reads
- invalidate on update and delete for the ID for the consistency
- handled the errors
- Clean RESTFUL routes structure


