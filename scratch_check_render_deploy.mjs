import fetch from 'node-fetch';

const RENDER_API_KEY = 'rnd_jGiasP5mGeM1P9sHBUzjUpamjy1o';
const SERVICE_ID = 'srv-da62fmmk1f9s738qt07g'; // padmin121-1

async function checkAndDeploy() {
    console.log('Fetching latest deploys for padmin121-1...');
    const res = await fetch(`https://api.render.com/v1/services/${SERVICE_ID}/deploys?limit=3`, {
        headers: {
            'Authorization': `Bearer ${RENDER_API_KEY}`,
            'Accept': 'application/json'
        }
    });
    const deploys = await res.json();
    console.log('Latest Deploys:', JSON.stringify(deploys, null, 2));

    const latest = deploys[0]?.deploy;
    if (latest?.status !== 'live' && latest?.status !== 'build_in_progress') {
        console.log('Triggering new deploy...');
        const triggerRes = await fetch(`https://api.render.com/v1/services/${SERVICE_ID}/deploys`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${RENDER_API_KEY}`,
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ clearCache: 'do_not_clear' })
        });
        const triggerData = await triggerRes.json();
        console.log('Trigger deploy result:', triggerData);
    }
}

checkAndDeploy().catch(err => console.error(err));
