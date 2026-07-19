import os

def replace_em_dashes(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        return
    
    original = content
    # Replace em dash and en dash with regular hyphen
    content = content.replace('—', '-')
    content = content.replace('–', '-')
    
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f'Removed em dashes in {filepath}')

def process_directory(directory):
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith(('.md', '.mdx', '.json', '.js', '.ts', '.tsx')):
                replace_em_dashes(os.path.join(root, file))

process_directory('docs')
process_directory('blog')
replace_em_dashes('sidebars.js')
replace_em_dashes('docusaurus.config.js')
replace_em_dashes('src/pages/index.js')
print('Done!')
