interface NoteData {
    id: string
    title: string
    markdown: string
    tags: Array<{ id: string; label: string }>
}

export const downloadFormats = {
    MARKDOWN: 'md',
    TEXT: 'txt',
    JSON: 'json',
    HTML: 'html',
} as const;

export type DownloadFormat = typeof downloadFormats[keyof typeof downloadFormats];

export function downloadNote(note: NoteData, format: DownloadFormat) {
    let content: string;
    let filename: string;
    let mimeType = 'text/plain;charset=utf-8';

    const tagsText = note.tags.length > 0 
        ? `Tags: ${note.tags.map(tag => tag.label).join(', ')}\n\n`
        : '';

    switch (format) {
        case downloadFormats.MARKDOWN:
            content = `# ${note.title}\n\n${tagsText}${note.markdown}`;
            filename = `${note.title}.md`;
            break;
        case downloadFormats.TEXT:
            content = `${note.title}\n\n${tagsText}${note.markdown}`;
            filename = `${note.title}.txt`;
            break;
        case downloadFormats.JSON:
            content = JSON.stringify(note, null, 2);
            filename = `${note.title}.json`;
            break;
        case downloadFormats.HTML:
            content = `<!DOCTYPE html>
<html>
<head>
    <title>${note.title}</title>
    <meta charset="utf-8">
    <style>
        body { 
            max-width: 800px; 
            margin: 40px auto; 
            padding: 0 20px; 
            font-family: system-ui, -apple-system, sans-serif;
            line-height: 1.6;
        }
        .tags { 
            margin: 1em 0;
            display: flex;
            gap: 0.5em;
            flex-wrap: wrap;
        }
        .tag {
            background: #e9ecef;
            padding: 0.2em 0.6em;
            border-radius: 0.25em;
            font-size: 0.9em;
        }
    </style>
</head>
<body>
    <h1>${note.title}</h1>
    ${note.tags.length > 0 ? `
    <div class="tags">
        ${note.tags.map(tag => `<span class="tag">${tag.label}</span>`).join('')}
    </div>` : ''}
    ${note.markdown}
</body>
</html>`;
            filename = `${note.title}.html`;
            mimeType = 'text/html;charset=utf-8';
            break;
        default:
            throw new Error('Invalid format');
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}