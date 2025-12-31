"""Gemini LLM Integration for README and Flowchart Generation."""

import os
import json
import re
import google.generativeai as genai
from typing import Tuple, Optional


def get_gemini_api_key() -> str:
    """Get Gemini API key from environment."""
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY environment variable is not set")
    return api_key.strip()


def configure_gemini():
    """Configure Gemini API with the API key."""
    api_key = get_gemini_api_key()
    genai.configure(api_key=api_key)


def clean_markdown_response(text: str) -> str:
    """Clean markdown code blocks from response."""
    # Remove ```markdown or ```md wrapper
    if text.startswith("```markdown"):
        text = text[len("```markdown"):].strip()
    elif text.startswith("```md"):
        text = text[len("```md"):].strip()
    elif text.startswith("```"):
        text = text[3:].strip()
    
    if text.endswith("```"):
        text = text[:-3].strip()
    
    return text


def extract_mermaid_code(text: str) -> list:
    """Extract all mermaid code blocks from response."""
    # Pattern to match mermaid code blocks
    pattern = r'```mermaid\s*([\s\S]*?)```'
    matches = re.findall(pattern, text, re.IGNORECASE)
    
    if matches:
        return [match.strip() for match in matches]
    
    # If no mermaid blocks found, try to extract raw flowchart/graph code
    # Look for flowchart or graph definitions
    flow_pattern = r'((?:flowchart|graph)\s+(?:TB|TD|BT|RL|LR)[\s\S]*?)(?=\n\n|\Z)'
    flow_matches = re.findall(flow_pattern, text, re.IGNORECASE)
    
    if flow_matches:
        return [match.strip() for match in flow_matches]
    
    return []


def generate_readme(features: dict, similar_readmes: list) -> str:
    """
    Generate a comprehensive README using Gemini LLM.
    
    Args:
        features: Extracted repository features
        similar_readmes: List of similar README documents from RAG
    
    Returns:
        Generated README markdown string
    """
    configure_gemini()
    
    # Build context from similar READMEs
    readme_examples = ""
    for i, readme in enumerate(similar_readmes[:3], 1):
        # Use full_content from RAG results, fallback to content
        content = readme.get('full_content', readme.get('content', ''))[:2000]  # Limit each example
        readme_examples += f"\n--- Example {i} (Similarity: {readme.get('similarity_score', 0):.2f}) ---\n{content}\n"
    
    # Build feature summary
    feature_summary = {
        "repo_url": features.get("repo_url", ""),
        "tech_stack": features.get("tech_stack", []),
        "project_observations": features.get("project_observations", {}),
        "package_data": {
            "name": features.get("package_data", {}).get("name", ""),
            "description": features.get("package_data", {}).get("description", ""),
            "scripts": features.get("package_data", {}).get("scripts", {})
        },
        "file_summaries": [
            {"file": s.get("file", ""), "summary": s.get("technical_summary", ""), "role": s.get("file_role", "")}
            for s in features.get("file_summaries", [])[:15]
        ],
        "installation_steps": features.get("installation_steps", []),
        "usage_examples": features.get("usage_examples", []),
        "api_endpoints": features.get("api_endpoints", [])[:10],
        "demo_url": features.get("demo_url", ""),
        "contributors": features.get("contributors", []),
        "test_info": features.get("test_info", {})
    }
    
    prompt = f"""You are an expert technical writer. Generate a comprehensive, professional README.md for a GitHub repository.

## Repository Features:
{json.dumps(feature_summary, indent=2)}

## Similar README Examples for Reference (use these as style/structure inspiration):
{readme_examples}

## Instructions:
1. Create a well-structured README with clear sections
2. Include relevant badges (build status, license, etc.)
3. Write a compelling project description
4. Include clear installation and usage instructions
5. Document the tech stack and features
6. Add contributing guidelines if appropriate
7. Use proper markdown formatting with headers, code blocks, and lists
8. Make it professional and engaging
9. Include any API documentation if endpoints are provided
10. Add screenshots section placeholder if applicable

Generate the complete README.md content:"""

    try:
        model = genai.GenerativeModel('gemini-2.5-flash')
        response = model.generate_content(
            prompt,
            generation_config=genai.types.GenerationConfig(
                max_output_tokens=4000,
                temperature=0.7,
            )
        )
        
        readme_content = response.text
        return clean_markdown_response(readme_content)
        
    except Exception as e:
        print(f"❌ Gemini README generation error: {e}")
        # Return a basic template if generation fails
        return generate_fallback_readme(features)


def generate_flowcharts(features: dict) -> list:
    """
    Generate Mermaid flowchart diagrams for the project architecture.
    
    Args:
        features: Extracted repository features
    
    Returns:
        List of mermaid flowchart code strings
    """
    configure_gemini()
    
    # Build context for flowchart generation
    file_structure = features.get("file_tree", "")
    file_summaries = features.get("file_summaries", [])
    tech_stack = features.get("tech_stack", [])
    api_endpoints = features.get("api_endpoints", [])
    
    # Group files by role
    file_roles = {}
    for summary in file_summaries:
        role = summary.get("file_role", "unknown")
        if role not in file_roles:
            file_roles[role] = []
        file_roles[role].append(summary.get("file", ""))
    
    prompt = f"""You are an expert software architect. Generate Mermaid flowchart diagrams to visualize this project's architecture.

## Project Information:
- Tech Stack: {', '.join(tech_stack)}
- File Structure Overview:
{file_structure[:1500]}

## File Organization by Role:
{json.dumps(file_roles, indent=2)}

## API Endpoints (if any):
{json.dumps(api_endpoints[:10], indent=2) if api_endpoints else "No API endpoints detected"}

## Instructions:
Generate 2-3 Mermaid diagrams that would help developers understand this project:

1. **Architecture Flowchart**: Show the overall system architecture, how different components interact (frontend, backend, database, APIs, etc.)

2. **Data Flow Diagram**: Show how data flows through the application (user actions -> components -> services -> database)

3. **Component Hierarchy** (if applicable): Show the main component/module structure

For each diagram:
- Use proper Mermaid syntax (flowchart TD or graph TD)
- Keep it clear and not too complex (max 15-20 nodes per diagram)
- Use meaningful node names
- Include proper styling if helpful
- Add comments to explain each diagram

Output each diagram in a separate ```mermaid code block with a descriptive comment above it.

Generate the Mermaid diagrams:"""

    try:
        model = genai.GenerativeModel('gemini-2.5-flash')
        response = model.generate_content(
            prompt,
            generation_config=genai.types.GenerationConfig(
                max_output_tokens=3000,
                temperature=0.5,
            )
        )
        
        flowcharts = extract_mermaid_code(response.text)
        
        if not flowcharts:
            # Generate basic fallback flowchart
            flowcharts = [generate_fallback_flowchart(features)]
        
        return flowcharts
        
    except Exception as e:
        print(f"❌ Gemini flowchart generation error: {e}")
        return [generate_fallback_flowchart(features)]


def generate_fallback_readme(features: dict) -> str:
    """Generate a basic README template when LLM fails."""
    name = features.get("package_data", {}).get("name", "Project")
    description = features.get("package_data", {}).get("description", "A software project")
    tech_stack = features.get("tech_stack", [])
    installation = features.get("installation_steps", [])
    usage = features.get("usage_examples", [])
    tech_stack_section = "\n".join([f"- {tech}" for tech in tech_stack]) if tech_stack else "- Not specified"
    
    installation_section = "\n".join([f"{i+1}. {step}" for i, step in enumerate(installation)]) if installation else """```bash
# Clone the repository
git clone <repo-url>

# Install dependencies
npm install
# or
pip install -r requirements.txt
```"""
    
    usage_section = "\n".join([f"- {example}" for example in usage]) if usage else "Run the application according to the framework documentation."
    
    readme = f"""# {name}

{description}

## 🛠️ Tech Stack

{tech_stack_section}
## 📦 Installation

{installation_section}
## 🚀 Usage

{usage_section}

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
"""
    return readme


def generate_fallback_flowchart(features: dict) -> str:
    """Generate a basic flowchart when LLM fails."""
    tech_stack = features.get("tech_stack", ["Frontend", "Backend", "Database"])
    
    flowchart = """flowchart TD
    subgraph Client
        A[User] --> B[Browser]
    end
    
    subgraph Frontend
        B --> C[UI Components]
        C --> D[State Management]
    end
    
    subgraph Backend
        D --> E[API Routes]
        E --> F[Controllers]
        F --> G[Services]
    end
    
    subgraph Database
        G --> H[(Database)]
    end
    
    style A fill:#e1f5fe
    style H fill:#fff3e0"""
    
    return flowchart


def generate_complete_documentation(features: dict, similar_readmes: list) -> Tuple[str, list]:
    """
    Generate complete documentation including README and flowcharts.
    
    Args:
        features: Extracted repository features
        similar_readmes: Similar README documents from RAG search
    
    Returns:
        Tuple of (readme_content, list_of_flowcharts)
    """
    print("📝 Generating README with Gemini...")
    readme = generate_readme(features, similar_readmes)
    
    print("📊 Generating flowcharts with Gemini...")
    flowcharts = generate_flowcharts(features)
    
    return readme, flowcharts
