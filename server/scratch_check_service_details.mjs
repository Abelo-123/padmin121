import fetch from 'node-fetch';

const RENDER_API_KEY = 'rnd_jGiasP5mGeM1P9sHBUzjUpamjy1o';
const SERVICE_ID = 'srv-da62fmmk1f9s738qt07g';

async function checkService() {
    const res = await fetch(`https://api.render.com/v1/services/${SERVICE_ID}`, {
        headers: {
            'Authorization': `Bearer ${RENDER_API_KEY}`,
            'Accept': 'application/json'
        }
    });
    const data = await res.json();
    console.log('Service details:', JSON.stringify(data, null, 2));
}

checkService().catch(err => console.error(err));
