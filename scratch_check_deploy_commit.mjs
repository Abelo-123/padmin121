import fetch from 'node-fetch';

const RENDER_API_KEY = 'rnd_jGiasP5mGeM1P9sHBUzjUpamjy1o';
const DEPLOY_ID = 'dep-daenolad0e5s73991l20';
const SERVICE_ID = 'srv-da62fmmk1f9s738qt07g';

async function checkDeploy() {
    const res = await fetch(`https://api.render.com/v1/services/${SERVICE_ID}/deploys/${DEPLOY_ID}`, {
        headers: {
            'Authorization': `Bearer ${RENDER_API_KEY}`,
            'Accept': 'application/json'
        }
    });
    const data = await res.json();
    console.log('Deploy Details:', JSON.stringify(data, null, 2));
}

checkDeploy().catch(err => console.error(err));
