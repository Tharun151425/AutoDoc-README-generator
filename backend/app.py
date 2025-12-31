from flask import Flask, jsonify, request
from flask_cors import CORS
import os
from datetime import datetime
from pathlib import Path
from repo_extractor import extract_repo_features

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# Create output directory for storing extracted JSONs
OUTPUT_DIR = Path(__file__).parent / "extracted_repos"
OUTPUT_DIR.mkdir(exist_ok=True)

@app.route('/healthy', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Backend is running successfully'
    }), 200

@app.route('/api/extract-repo', methods=['POST'])
def extract_repo():
    """
    Extract repository features from a GitHub URL.
    Expects JSON: {"repo_url": "https://github.com/user/repo"}
    Returns: JSON with extracted features
    """
    try:
        # Get repo URL from request
        data = request.get_json()
        if not data or 'repo_url' not in data:
            return jsonify({
                'error': 'Missing repo_url in request body'
            }), 400
        
        repo_url = data['repo_url'].strip()
        if not repo_url:
            return jsonify({
                'error': 'repo_url cannot be empty'
            }), 400
        
        print(f"📡 Received request to extract: {repo_url}")
        
        # Generate output filename with timestamp
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        repo_name = repo_url.rstrip('/').rstrip('.git').split('/')[-1]
        output_filename = f"{repo_name}_{timestamp}.json"
        output_path = OUTPUT_DIR / output_filename
        
        # Extract features
        print(f"🔄 Starting extraction...")
        features = extract_repo_features(
            repo_url=repo_url,
            output_path=str(output_path),
            keep_repo=False  # Clean up cloned repo after extraction
        )
        
        print(f"✅ Extraction complete! Saved to: {output_path}")
        
        # Return the features along with the saved file path
        return jsonify({
            'success': True,
            'message': 'Repository extracted successfully',
            'output_file': output_filename,
            'data': features
        }), 200
        
    except Exception as e:
        print(f"❌ Error during extraction: {str(e)}")
        return jsonify({
            'error': f'Extraction failed: {str(e)}'
        }), 500

@app.route('/api/get-extracted/<filename>', methods=['GET'])
def get_extracted_file(filename):
    """
    Retrieve a previously extracted JSON file.
    """
    try:
        file_path = OUTPUT_DIR / filename
        if not file_path.exists():
            return jsonify({
                'error': 'File not found'
            }), 404
        
        import json
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        return jsonify({
            'success': True,
            'data': data
        }), 200
        
    except Exception as e:
        return jsonify({
            'error': f'Failed to read file: {str(e)}'
        }), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080, debug=True)
