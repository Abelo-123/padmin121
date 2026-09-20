import fetch from 'node-fetch';

async function testLiveSettings() {
    const adminUrl = 'https://padmin121-byc7.onrender.com';
    const token = 'paxyo2026';

    console.log('Testing GET /api/admin/dashboard...');
    const dashRes = await fetch(`${adminUrl}/api/admin/dashboard`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    console.log('Dashboard status:', dashRes.status);
    const dashData = await dashRes.json();
    console.log('Dashboard response:', JSON.stringify(dashData).slice(0, 300));

    console.log('\nTesting POST /api/admin/settings...');
    const setRes = await fetch(`${adminUrl}/api/admin/settings`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ key: 'rate_multiplier', value: '55' })
    });
    console.log('Settings POST status:', setRes.status);
    const setData = await setRes.json();
    console.log('Settings POST response:', setData);
}

testLiveSettings().catch(err => console.error(err));
