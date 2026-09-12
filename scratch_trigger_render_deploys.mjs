import fetch from 'node-fetch';

const RENDER_API_KEY = 'rnd_jGiasP5mGeM1P9sHBUzjUpamjy1o';
const ADMIN_FRONT_ID = 'srv-d8u5550js32c739c3qmg'; // mini-app-admin
const ADMIN_BACK_ID = 'srv-da62fmmk1f9s738qt07g';  // padmin121-1

async function triggerDeploy(serviceId, name) {
    console.log(`Triggering deploy for ${name} (${serviceId})...`);
    const res = await fetch(`https://api.render.com/v1/services/${serviceId}/deploys`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${RENDER_API_KEY}`,
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ clearCache: 'do_not_clear' })
    });
    const data = await res.json();
    console.log(`Result for ${name}:`, data.id || data.message || JSON.stringify(data));
    return data.id;
}

async function main() {
    await triggerDeploy(ADMIN_FRONT_ID, 'mini-app-admin (Admin Frontend)');
    await triggerDeploy(ADMIN_BACK_ID, 'padmin121-1 (Admin Backend)');
}

main().catch(err => console.error(err));
