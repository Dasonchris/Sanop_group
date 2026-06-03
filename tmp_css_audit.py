from pathlib import Path
files = [
    'src/pages/Home.jsx',
    'src/pages/Contact.jsx',
    'src/pages/NotFound.jsx',
    'src/pages/Organics.jsx',
    'src/pages/Beauty.jsx',
    'src/pages/Living.jsx',
    'src/pages/News.jsx',
    'src/pages/Shop.jsx',
    'src/pages/Team.jsx',
    'src/pages/Science.jsx',
    'src/pages/AdminLogin.jsx',
    'src/pages/AdminDashboard.jsx',
    'src/index.css'
]
for file in files:
    path = Path(file)
    if not path.exists():
        print(file, 'MISSING')
        continue
    text = path.read_text(encoding='utf-8')
    print(file, 'has' if 'style={{' in text else 'no', text.count('style={{'), 'inline styles')
    if file == 'src/index.css':
        if '}

}' in text or '\n}\n\n.dashboard-section' in text:
            print('index.css stray brace detected')
