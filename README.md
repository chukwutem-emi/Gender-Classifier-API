![TypeScript](https://img.shields.io/bage/TypeScript-5.x-blue) ![Node.js](https://img.shields.io/bage/Node.js-18+-green) ![Express](https://img.shields.io/bage/Express-5.x-black) ![License](https://img.shields.io/bage/license-ISC-orange)

# Gender Classifier API (HNG Stage 0 Backend Task)

## 📌 Overview

This API classifies a given name by predicting its gender using the Genderize API.
It processes the response and returns a structured output with confidence logic.

- Repository: https://github.com/chukwutem-emi/Vehicle-Parking-Lot-System.
- Author: Chukwutem Stephen Emi.
- Github: [chukwutem-emi](https://github.com/chukwutem-emi)
- License: ISC.
- Language: TypeScript.
---

## 🚀 Base URL

```
https://your-live-url.com
```

---

## 📡 Endpoint

### GET `/api/classify?name=<name>`

#### Example:

```
/api/classify?name=chukwutem
```

---

## ✅ Success Response

```json
{
    "status": "success",
    "data": {
        "name": "chukwutem",
        "gender": "male",
        "probability": 1,
        "sample_size": 14,
        "is_confident": false,
        "processed_at": "2026-04-10T18:56:45.689Z"
    }
}
```

---

## ❌ Error Responses

### 400 - Missing name

```json
{
  "status": "error",
  "message": "Name is required"
}
```

---

### 422 - Invalid name type

```json
{
  "status": "error",
  "message": "Name must be a string"
}
```

---

### 422 - No prediction

```json
{
  "status": "error",
  "message": "No prediction available for the provided name"
}
```

---

### 500 - Server error

```json
{
  "status": "error",
  "message": "Internal server error"
}
```

---

## ⚙️ How It Works

1. Accepts a `name` query parameter
2. Calls the Genderize API
3. Extracts:

   * gender
   * probability
   * count → renamed to `sample_size`
4. Computes confidence:

   * `probability >= 0.7`
   * `sample_size >= 100`
5. Returns structured JSON response

---

## 🛠️ Tech Stack

* Node.js
* Express
* TypeScript

---

## ▶️ Run Locally

```bash
git clone <your-repo-link>
cd your-project

npm install
npm run dev
```

Server runs on:

```
http://localhost:3000
```

---

## 🌐 CORS

CORS is enabled to allow cross-origin requests.

---

## ⚡ Performance

* API logic executes in under 1ms
* External API latency excluded from performance requirement

---

## 📎 Submission Details

* Public GitHub repository
* Live API URL
