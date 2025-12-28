"""
Batch Dataset Extractor - Paste GitHub links and process them all
"""
import subprocess
import sys

# Paste your GitHub links here (one per line)
LINKS = """
https://github.com/VishalBhat07/journal-website
https://github.com/VishalBhat07/CPU-scheduling-visualizer
https://github.com/VishalBhat07/roadmap-forge
https://github.com/Tharun151425/event_planner
https://github.com/VishalBhat07/neural-shield
https://github.com/Tharun151425/SmartBite-Calorie_Detection
https://github.com/withspectrum/spectrum
https://github.com/oldboyxx/jira_clone
https://github.com/cypress-io/cypress-realworld-app
https://github.com/zesty-io/manager-ui
https://github.com/rails/solid_queue
https://github.com/HospitalRun/hospitalrun
https://github.com/Thogaruchesti-hemanth/ProCalx
https://github.com/Unvanquished/Unvanquished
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
        cwd=r"c:\Users\tharu\Music\Nuclear Launch Codes\AutoDoc\LLM\LLM_Fine-tuning"
    )
    
    if result.returncode != 0:
        print(f"⚠️ Failed: {link}")
    
    print("="*60)

print(f"\n✅ Done! Processed {len(links)} repos")
print("Run: python dataset_extractor.py --stats")
