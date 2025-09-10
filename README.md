# Task Manager API

This project provides a simple **Task Manager** backend built with Node.js using the built‑in HTTP module (Express is not required). It allows you to create, read, update and delete tasks stored in memory. No database is needed, making it ideal for learning or small demos or offline environments.

## Features

* **Create tasks** with a title, optional description and status (`To Do`, `In Progress`, or `Completed`).
* **Read tasks** individually or as a list.
* **Update tasks** (title, description, status) while performing basic validation.
* **Delete tasks** by their unique ID.
* **Filter, search and sort** tasks using query parameters:
  * `status` – filter tasks by status
  * `q` – search tasks by title or description (case‑insensitive)
  * `sort` – sort tasks by `title` or `status`

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/en/) 12 or higher installed on your machine.

### Installation

1. Navigate to the project directory:
   ```bash
   cd task-manager
   ```

2. No external dependencies are required. Everything uses Node's built‑in modules. If you want to install additional packages (e.g. for development tooling), you can run `npm install`, but it is optional for this backend.

### Running the Server

To start the API server, run:

```bash
node index.js
```

The server will start listening on port `3000` by default. You can change the port by setting the `PORT` environment variable.

### API Endpoints

All endpoints accept and return JSON.

| Method | Endpoint       | Description                                                                                                                                                                                |
|------:|----------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `GET` | `/`            | Returns a welcome message confirming that the API is running.                                                                                                                              |
| `GET` | `/tasks`       | Returns an array of tasks. Supports optional query parameters: `status` (filter by status), `q` (search by title/description) and `sort` (`title` or `status`).                          |
| `GET` | `/tasks/:id`   | Returns the task with the specified `id`. Returns `404` if not found.                                                                                                                      |
| `POST`| `/tasks`       | Creates a new task. Requires a JSON body with at least a `title`. Optional fields: `description` (string) and `status` (`To Do`, `In Progress`, or `Completed`). Returns the created task.     |
| `PUT` | `/tasks/:id`   | Updates an existing task. Accepts a JSON body containing `title`, `description` and/or `status`. Returns the updated task or `404` if the task does not exist.                          |
|`DELETE`| `/tasks/:id`  | Deletes the task with the specified `id`. Returns the removed task. Returns `404` if not found.                                                                                            |

#### Query Parameters for `/tasks`

* `status` – Filter tasks by their status (e.g. `To Do`, `In Progress`, `Completed`).
* `q` – Search tasks by case‑insensitive substring matching on the title or description.
* `sort` – Sort results by `title` or `status` in ascending alphabetical order.

### Example Usage

**Create a task:**

```bash
curl -X POST http://localhost:3000/tasks \
     -H "Content-Type: application/json" \
     -d '{"title": "Learn Express", "description": "Read Express documentation", "status": "To Do"}'
```

**Get all tasks:**

```bash
curl http://localhost:3000/tasks
```

**Update a task:**

```bash
curl -X PUT http://localhost:3000/tasks/{TASK_ID} \
     -H "Content-Type: application/json" \
     -d '{"status": "In Progress"}'
```

**Delete a task:**

```bash
curl -X DELETE http://localhost:3000/tasks/{TASK_ID}
```

## Notes

* This API uses **in‑memory storage**. All tasks will be lost when the server restarts. For persistent storage, integrate a database like MongoDB, PostgreSQL, or similar.
* Use the `nodemon` script during development for automatic reloads:
  ```bash
  npm run dev
  ```

## License

This project is provided for educational purposes and is open‑sourced under the ISC License.# TASK-MANAGER-local
