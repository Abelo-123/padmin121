import fetch from 'node-fetch';

async function testAppSettings() {
    console.log('Testing GET https://padmin121-1.onrender.com/api/app/settings ...');
    const res = await fetch('https://padmin121-1.onrender.com/api/app/settings');
    console.log('Status:', res.status);
    const data = await res.json();
    console.log('Data:', JSON.stringify(data, null, 2));
}

testAppSettings().catch(err => console.error(err));
