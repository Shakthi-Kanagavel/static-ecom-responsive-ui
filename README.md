##  System Architecture

Frontend (User Interface)
|
|
↓
API Request
|
|
↓
Node.js + Express Backend
|
|
↓
MongoDB Database

##  Working Flow (pending works)
1. User interacts with the frontend application.
2. Frontend sends requests to the backend through REST API.
3. Node.js + Express server receives and processes the request.
4. Backend performs required operations like:
   - User authentication
   - Product management
   - Cart operations
   - Order processing
5. Backend communicates with MongoDB to store and retrieve data.
6. Response is sent back to the frontend and displayed to the user.
## Technologies Used
### Frontend
- HTML
- CSS
- JavaScript
### Backend
- Node.js
- Express.js
### Database
- MongoDB
### Tools
- Git & GitHub
##  Project Structure

E-Commerce-Project/

├── frontend/
│   ├── components/
│   ├── pages/
│   ├── css/
│   ├── js/
│   └── assets/
│
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── models/
│   ├── config/
│   └── .env
│

THIS PROJECT WORKS STATICALLY
