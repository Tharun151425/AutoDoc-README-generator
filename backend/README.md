# AutoDoc Backend

Flask backend for extracting repository features and generating documentation.

## 🚀 Setup

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Set Environment Variable

Make sure you have your GROQ API key set:

```bash
export GROQ_API_KEY="your_api_key_here"
```

Or the default key in `repo_extractor.py` will be used.

### 3. Run the Server

```bash
python app.py
```

The server will start on `http://localhost:8080`

## 📡 API Endpoints

### Health Check

```bash
GET /healthy
```

Response:

```json
{
  "status": "healthy",
  "message": "Backend is running successfully"
}
```

### Extract Repository

```bash
POST /api/extract-repo
Content-Type: application/json

{
  "repo_url": "https://github.com/username/repository"
}
```

Response:

```json
{
  "success": true,
  "message": "Repository extracted successfully",
  "output_file": "repository_20231231_123456.json",
  "data": {
    "repo_url": "...",
    "tech_stack": [...],
    "file_summaries": [...],
    "installation_steps": [...],
    "usage_examples": [...],
    "contributors": [...],
    ...
  }
}
```

### Get Extracted File

```bash
GET /api/get-extracted/<filename>
```

Response:

```json
{
  "success": true,
  "data": { ... }
}
```

## 📁 Project Structure

```
backend/
├── app.py                 # Flask application with API routes
├── repo_extractor.py      # Repository feature extraction logic
├── requirements.txt       # Python dependencies
├── extracted_repos/       # Stored JSON outputs (created automatically)
└── temp_repos/           # Temporary cloned repos (auto-cleaned)
```

## 🔧 How It Works

1. **Frontend sends repo URL** → POST to `/api/extract-repo`
2. **Backend clones the repo** → Temporarily stored in `temp_repos/`
3. **Extracts features**:
   - File structure analysis
   - Tech stack detection
   - File summaries using LLM
   - Installation steps generation
   - Usage examples
   - Contributors list
   - API endpoints
   - Screenshots
4. **Saves JSON locally** → Stored in `extracted_repos/`
5. **Returns data to frontend** → JSON response with all features
6. **Cleans up** → Removes cloned repo from temp directory

## 🧪 Testing

Test the API with curl:

```bash
# Health check
curl http://localhost:8080/healthy

# Extract a repo
curl -X POST http://localhost:8080/api/extract-repo \
  -H "Content-Type: application/json" \
  -d '{"repo_url": "https://github.com/torvalds/linux"}'
```

## 🔐 Environment Variables

- `GROQ_API_KEY`: Your Groq API key for LLM features (optional, has default)

## 📝 Notes

- Cloned repositories are automatically cleaned up after extraction
- JSON files are saved with timestamps for versioning
- The extractor handles both web dev and general programming projects
- CORS is enabled for frontend communication
