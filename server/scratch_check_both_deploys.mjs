import fetch from 'node-fetch';

const RENDER_API_KEY = 'rnd_jGiasP5mGeM1P9sHBUzjUpamjy1o';
const DEPLOYS = [
    { serviceId: 'srv-d8u5550js32c739c3qmg', deployId: 'dep-dahukkqd0e5s7390rj4g', name: 'Admin Frontend (mini-app-admin)' },
    { serviceId: 'srv-da62fmmk1f9s738qt07g', deployId: 'dep-dahukl4s728c73dlmcjg', name: 'Admin Backend (padmin121-1)' }
];

async function checkDeploys() {
    let allLive = true;
    for (const d of DEPLOYS) {
        const res = await fetch(`https://api.render.com/v1/services/${d.serviceId}/deploys/${d.deployId}`, {
            headers: {
                'Authorization': `Bearer ${RENDER_API_KEY}`,
                'Accept': 'application/json'
            }
        });
        const data = await res.json();
        const status = data.status || data.deploy?.status || 'unknown';
        console.log(`[${d.name}] Status: ${status}`);
        if (status !== 'live') allLive = false;
    }
    return allLive;
}

checkDeploys().catch(err => console.error(err));
