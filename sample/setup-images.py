#!/usr/bin/env python3
"""
INSTRUCTIONS:
1. Save the headshot image from the chat to: c:\Users\YOUR_USERNAME\Downloads\profile-pic.jpg
2. Save the Inspire logo from the chat to: c:\Users\YOUR_USERNAME\Downloads\inspire-logo.jpg
3. Run this script: python setup-images.py
"""

import shutil
import os
from pathlib import Path

# Configure these paths
downloads = str(Path.home() / "Downloads")
source_profile = os.path.join(downloads, "profile-pic.jpg")
source_logo = os.path.join(downloads, "inspire-logo.jpg")

dest_public = r"c:\xampp\htdocs\projects\sample\public"
dest_profile = os.path.join(dest_public, "profile-pic.jpg")
dest_logo = os.path.join(dest_public, "sample", "inspire-logo.jpg")

# Ensure directories exist
os.makedirs(os.path.dirname(dest_profile), exist_ok=True)
os.makedirs(os.path.dirname(dest_logo), exist_ok=True)

# Copy files
try:
    if os.path.exists(source_profile):
        shutil.copy2(source_profile, dest_profile)
        print(f"✓ Profile picture copied to {dest_profile}")
    else:
        print(f"✗ Profile picture not found in {source_profile}")
        print(f"  Save it to: {source_profile}")
    
    if os.path.exists(source_logo):
        shutil.copy2(source_logo, dest_logo)
        print(f"✓ Logo copied to {dest_logo}")
    else:
        print(f"✗ Logo not found in {source_logo}")
        print(f"  Save it to: {source_logo}")
        
    print("\nDone! Check that both files were copied.")
except Exception as e:
    print(f"Error: {e}")
