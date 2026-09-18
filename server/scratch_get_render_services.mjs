import fetch from 'node-fetch';

const RENDER_API_KEY = 'rnd_jGiasP5mGeM1P9sHBUzjUpamjy1o';
const SERVICES = [
    { id: 'srv-d8u2hq7avr4c73a6ug2g', name: 'paxyoo' },
    { id: 'srv-d8kk5d7avr4c739jnob0', name: 'back9090-1' },
    { id: 'srv-d8u5550js32c739c3qmg', name: 'mini-app-admin' },
    { id: 'srv-da62fmmk1f9s738qt07g', name: 'padmin121-1' },
    { id: 'srv-d8p7gl37uimc739tc680', name: 'pax_bot121' }
];

async function getServiceDetails() {
    for (const s of SERVICES) {
        const res = await fetch(`https://api.render.com/v1/services/${s.id}`, {
            headers: {
                'Authorization': `Bearer ${RENDER_API_KEY}`,
                'Accept': 'application/json'
            }
        });
        const data = await res.json();
        console.log(`=== ${s.name} (${s.id}) ===`);
        console.log('Repo:', data.serviceDetails?.envSpecificDetails?.repo || data.repo);
        console.log('Branch:', data.serviceDetails?.envSpecificDetails?.branch || data.branch);
        console.log('Build Command:', data.serviceDetails?.envSpecificDetails?.buildCommand);
        console.log('Start Command:', data.serviceDetails?.envSpecificDetails?.startCommand);
    }
}

getServiceDetails().catch(err => console.error(err));
