import fetch from 'node-fetch';

const ADMIN_URL = 'https://padmin121-byc7.onrender.com';
const ADMIN_PASS = 'paxyo2026';

async function testLiveHolidays() {
    console.log('Testing GET /api/admin/holidays...');
    const res = await fetch(`${ADMIN_URL}/api/admin/holidays`, {
        headers: {
            'Authorization': `Bearer admin:${ADMIN_PASS}`
        }
    });
    console.log('HTTP Status:', res.status);
    const data = await res.json();
    console.log('Response:', JSON.stringify(data, null, 2));

    if (data.success && (!data.holidays || data.holidays.length === 0)) {
        console.log('\nSeeding presets on live DB...');
        const seedRes = await fetch(`${ADMIN_URL}/api/admin/holidays/seed-presets`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer admin:${ADMIN_PASS}`
            }
        });
        const seedData = await seedRes.json();
        console.log('Seed response:', seedData);
    }
}

testLiveHolidays().catch(err => console.error(err));
