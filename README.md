### 1. Clone the repository

```bash
git clone https://github.com/Mariarosealex/todo.git
cd todo
```

### 2. Install dependencies

**Backend setup:**

```bash
cd backend
npm config delete proxy
npm config delete https-proxy
npm install
```

**Create a .env file inside backend folder**
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

**Run the backend**
```bash

node server.js
```

**Frontend:**

```bash
cd ../frontend
npm install
npm start
```

---



The frontend runs on `http://localhost:3000` and communicates with the backend on `http://localhost:5000`.

