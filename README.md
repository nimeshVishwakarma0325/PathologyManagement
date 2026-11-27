# Pathology Management System

A compact lab workflow for maintaining pathology tests, registering patient orders, and entering completed results. The Angular interface uses Spring Boot REST APIs, and all records are stored in PostgreSQL.

## Technology

- Java 21, Spring Boot 4.2.0, Spring Web MVC, Spring Data JPA, Hibernate, Bean Validation, Maven
- PostgreSQL 18 (PostgreSQL is the only supported database)
- Angular 20, TypeScript, reactive forms

## PostgreSQL configuration

The configured connection is `jdbc:postgresql://localhost:5432/pathology_db`, username `postgres`. The database must already exist. Set the password in the process environment; it is not stored in source files.

PowerShell:

```powershell
$env:POSTGRES_PASSWORD = "your-local-postgres-password"
```

The Spring datasource uses the PostgreSQL JDBC driver. Hibernate updates the mapped `pathology_tests`, `test_orders`, and `test_results` tables while preserving existing records (`spring.jpa.hibernate.ddl-auto=update`).

## Run the backend

From `pathology-management`:

```powershell
./mvnw.cmd spring-boot:run
```

The API listens on `http://localhost:8080`. Ensure PostgreSQL is running and `pathology_db` is accessible to `postgres`.

## Run the Angular frontend

From `pathology-management/frontend`:

```powershell
npm install
npm start
```

Open `http://localhost:4200`. The UI calls the API at `http://localhost:8080/api`.

## Screens

- **Test Master:** add pathology tests, list records, and search by test name.
- **Test Orders:** create a patient order and review today's orders and their statuses.
- **Result Entry:** enter a result for a pending order; the result save and `PENDING` to `COMPLETED` transition share one database transaction. Previously completed results for today's orders can be viewed.

## REST API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/tests` | Create a pathology test |
| `GET` | `/api/tests` | List tests; optional `?search=CBC` filters by name |
| `POST` | `/api/orders` | Create an order; order date, number, and status are assigned by the backend |
| `GET` | `/api/orders/today` | List today's orders |
| `GET` | `/api/orders/pending` | List pending orders |
| `POST` | `/api/orders/{orderId}/result` | Save a result and complete its order |
| `GET` | `/api/orders/{orderId}/result` | Retrieve a saved result |

Example requests:

```json
POST /api/tests
{"testName":"Complete Blood Count","testCode":"CBC","sampleType":"Blood","normalRange":"See lab reference","price":450.00}
```

```json
POST /api/orders
{"patientName":"Asha Patel","phone":"9876543210","testId":1}
```

```json
POST /api/orders/1/result
{"resultValue":"Within normal limits","technicianNotes":"Sample processed successfully"}
```

Validation failures return HTTP 400 with a JSON message. Missing records return HTTP 404; duplicate test codes or result submissions return HTTP 409.

## Verification

Run backend tests/build from `pathology-management` with `./mvnw.cmd test`. Build the UI with `npm run build` from `pathology-management/frontend`. A live database workflow requires the local PostgreSQL service and `POSTGRES_PASSWORD` to be available.
