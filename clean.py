import os
import re

def clean_leading_spaces(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    # Fix spaces inside json strings like: "label": " Java Fundamentals"
    content = re.sub(r'\"([a-zA-Z0-9_-]+)\": \" +', r'"\1": "', content)
    # Fix frontmatter title leading space: title: " Java..." or title:  Java...
    content = re.sub(r'(title|sidebar_label):\s*\"? +', r'\1: ', content)
    
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f'Cleaned spaces in {filepath}')

def process_directory(directory):
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith(('.md', '.mdx', '.json')):
                clean_leading_spaces(os.path.join(root, file))

process_directory('docs')
process_directory('blog')
print('Done!')
