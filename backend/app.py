import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from groq import Groq
from dotenv import load_dotenv
from readme_service import edit_readme_section

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
CORS(app)
# Initialize Groq client
groq_client = Groq(api_key=os.getenv('GROQ_API_KEY'))


@app.route('/healthy', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Backend is running successfully'
    }), 200


@app.route('/edit-selection', methods=['POST'])
def edit_selection():
    """
    Surgically edit a section of a README.
    
    Expected JSON payload:
    {
        "full_readme": "The complete README content",
        "highlighted_text": "The section to edit",
        "start_index": 123,
        "instruction": "Make this section more concise"
    }
    """
    try:
        data = request.get_json()
        
        # Extract required fields
        full_readme = data.get('full_readme')
        highlighted_text = data.get('highlighted_text')
        start_index = data.get('start_index')
        instruction = data.get('instruction')
        
        # Validate required fields
        if not all([full_readme is not None, highlighted_text is not None, 
                    start_index is not None, instruction is not None]):
            return jsonify({
                'error': 'Missing required fields. Need: full_readme, highlighted_text, start_index, instruction'
            }), 400
        
        # Ensure start_index is an integer
        start_index = int(start_index)
        
        # Call the service function
        updated_readme = edit_readme_section(
            groq_client=groq_client,
            full_readme=full_readme,
            highlighted_text=highlighted_text,
            start_index=start_index,
            instruction=instruction
        )
        
        return jsonify({
            'updated_readme': updated_readme
        }), 200
        
    except ValueError as e:
        # Handle index mismatch or validation errors
        return jsonify({
            'error': str(e)
        }), 400
        
    except Exception as e:
        # Handle Groq API errors or other unexpected errors
        return jsonify({
            'error': f'Internal server error: {str(e)}'
        }), 500


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080, debug=True)
