# readme_converter.py - Convert escaped text to proper markdown README

def convert_to_markdown(content):
    """
    Convert text with escaped characters to proper markdown
    
    Args:
        content: String with escaped newlines (\n) and other escaped chars
    
    Returns:
        Properly formatted markdown string
    """
    if not content:
        return ""
    
    # Replace all escaped characters with actual characters
    content = content.replace('\\n', '\n')  # newlines
    content = content.replace('\\t', '\t')  # tabs
    content = content.replace('\\"', '"')   # quotes
    content = content.replace("\\'", "'")   # single quotes
    
    return content


def save_readme(content, output_path):
    """
    Save converted markdown content to a file
    
    Args:
        content: Markdown content (with escaped chars)
        output_path: Full path to save the README.md file
    
    Returns:
        Path to saved file
    """
    # Convert escaped characters
    proper_markdown = convert_to_markdown(content)
    
    # Write to file
    with open(output_path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(proper_markdown)
    
    return output_path
