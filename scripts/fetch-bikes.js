import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const targetDir = path.join(__dirname, '..', 'public', 'hero-bikes');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

async function searchWikimedia(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|mime|size|thumburl&iiurlwidth=1400&format=json`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Garage77MotorcycleApp/1.0 (info@garage77.id)' }
  });
  const data = await res.json();
  const items = [];
  if (data.query && data.query.pages) {
    for (const key of Object.keys(data.query.pages)) {
      const p = data.query.pages[key];
      if (p.imageinfo && p.imageinfo[0]) {
        const info = p.imageinfo[0];
        if (info.mime === 'image/jpeg' || info.mime === 'image/png') {
          items.push({
            title: p.title,
            url: info.thumburl || info.url
          });
        }
      }
    }
  }
  return items;
}

async function downloadFile(url, dest) {
  console.log(`Downloading: ${url}\n -> ${dest}`);
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Garage77MotorcycleApp/1.0 (info@garage77.id)' }
  });
  if (!res.ok) throw new Error(`HTTP error ${res.status}`);
  const arrayBuffer = await res.arrayBuffer();
  fs.writeFileSync(dest, Buffer.from(arrayBuffer));
  console.log(`Saved: ${dest} (${arrayBuffer.byteLength} bytes)`);
}

async function main() {
  const listToDownload = [
    {
      name: 'cbr250rr-racing.jpg',
      query: 'Honda CBR250RR ARRC AP250 Gerry Salim',
      fallback: 'Honda CBR250RR Gaikindo'
    },
    {
      name: 'cbr250rr-sp.jpg',
      query: '2023 Honda CBR250RR SP',
      fallback: '2021 Honda CBR250RR SP'
    },
    {
      name: 'ninja250-race.jpg',
      query: 'Kawasaki Ninja 250 2018',
      fallback: 'Kawasaki ninja 250'
    },
    {
      name: 'yamaha-r25.jpg',
      query: 'Yamaha YZF-R25 at Tokyo Motor Show 2013-1',
      fallback: '2015 Yamaha YZF-R25'
    },
    {
      name: 'suzuki-gsxr.jpg',
      query: 'Suzuki GSX-R150',
      fallback: 'Suzuki GSX-R'
    },
    {
      name: 'cbr250rr-red.jpg',
      query: 'Bagaimanapun juga HONDA lebih unggul - CBR 01',
      fallback: '2019 Honda CBR250RR'
    }
  ];

  for (const item of listToDownload) {
    try {
      let results = await searchWikimedia(item.query);
      if (!results.length && item.fallback) {
        results = await searchWikimedia(item.fallback);
      }
      if (results.length > 0) {
        const dest = path.join(targetDir, item.name);
        await downloadFile(results[0].url, dest);
      } else {
        console.warn(`No image found for ${item.name}`);
      }
    } catch (e) {
      console.error(`Error downloading ${item.name}:`, e.message);
    }
  }
}

main().catch(console.error);
