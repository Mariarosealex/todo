### 1. Clone the repository

```bash
git clone https://github.com/Mariarosealex/todo.git
cd todo
```

### 2. Install dependencies

**Backend:**

```bash
cd backend
npm install
```

**Frontend:**

```bash
cd ../frontend
npm install
```

---

### 3. Setup Environment Variables

Create a `.env` file in the `backend` folder with the following variables:

```env
PORT=5000
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_jwt_secret>
```

---

### 4. Run the Application

**Start backend server:**

```bash
cd backend
npm start
```

**Start frontend server:**

```bash
cd ../frontend
npm start
```

The frontend runs on `http://localhost:3000` and communicates with the backend on `http://localhost:5000`.

