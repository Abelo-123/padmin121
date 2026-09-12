import fetch from 'node-fetch';

const RENDER_API_KEY = 'rnd_jGiasP5mGeM1P9sHBUzjUpamjy1o';
const SERVICE_ID = 'srv-da62fmmk1f9s738qt07g';

async function waitForLive() {
    for (let i = 0; i < 20; i++) {
        const res = await fetch(`https://api.render.com/v1/services/${SERVICE_ID}/deploys?limit=1`, {
            headers: {
                'Authorization': `Bearer ${RENDER_API_KEY}`,
                'Accept': 'application/json'
            }
        });
        const data = await res.json();
        const latest = data[0]?.deploy;
        console.log(`[${i+1}/20] Deploy ID: ${latest?.id}, Status: ${latest?.status}`);

        if (latest?.status === 'live') {
            console.log('✅ Deploy is LIVE!');
            return true;
        }
        await new Promise(r => setTimeout(r, 6000));
    }
    return false;
}

waitForLive().catch(err => console.error(err));
