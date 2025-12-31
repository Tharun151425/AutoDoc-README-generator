"""
Batch Dataset Extractor - Paste GitHub links and process them all
"""
import subprocess
import sys

# Paste your GitHub links here (one per line)
LINKS = """
https://github.com/chicago-tool-library/circulate
https://github.com/gesteves/denali
""".strip().split('\n')

# Filter empty lines
links = [link.strip() for link in LINKS if link.strip()]

print(f"\n🚀 Processing {len(links)} repositories...\n")
print("="*60)

for i, link in enumerate(links, 1):
    print(f"\n[{i}/{len(links)}] Processing: {link}")
    print("-"*60)
    
    result = subprocess.run(
        [sys.executable, "dataset_extractor.py", link],
        cwd=r"C:\Users\vssre\projects\autodoc\LLM\LLM_Fine-tuning"
    )
    
    if result.returncode != 0:
        print(f"⚠️ Failed: {link}")
    
    print("="*60)

print(f"\n✅ Done! Processed {len(links)} repos")
print("Run: python dataset_extractor.py --stats")
