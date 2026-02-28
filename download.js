const https = require('https');
const fs = require('fs');

const download = (url, dest) => {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                fs.writeFileSync(dest, data);
                resolve();
            });
        }).on('error', err => reject(err));
    });
};

const screens = [
    { name: 'forecast', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzkzZGY3MDI3MDU5NDRkZGZiMzIzN2U1NDlmODRiZjY3EgsSBxDI16OX0BsYAZIBJAoKcHJvamVjdF9pZBIWQhQxMDM3NTE1MjEyMjExNTU5NDI5Nw&filename=&opi=89354086' },
    { name: 'weekly_summary', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzFhN2M2ODg0ZTUwOTRhMjdhZTgxNWVkNWI5MzA2MjlmEgsSBxDI16OX0BsYAZIBJAoKcHJvamVjdF9pZBIWQhQxMDM3NTE1MjEyMjExNTU5NDI5Nw&filename=&opi=89354086' },
    { name: 'calibration_home', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzlkNTc4OGFjOWE5YjQzNDVhMDA3YjA0MTgyZmI3ZjBmEgsSBxDI16OX0BsYAZIBJAoKcHJvamVjdF9pZBIWQhQxMDM3NTE1MjEyMjExNTU5NDI5Nw&filename=&opi=89354086' },
    { name: 'print_export', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzU1NTBkNDgwZjg0NzQ0YmQ4MDRhMmExZjY4NzBmYWMzEgsSBxDI16OX0BsYAZIBJAoKcHJvamVjdF9pZBIWQhQxMDM3NTE1MjEyMjExNTU5NDI5Nw&filename=&opi=89354086' },
];

Promise.all(screens.map(s => download(s.url, s.name + '.html'))).then(() => console.log('Done')).catch(console.error);
