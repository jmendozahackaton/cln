import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

const outputDir = './public/images';

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const zai = await ZAI.create();

const imageConfigs = [
  {
    name: 'hero-logistics',
    prompt: 'Modern warehouse logistics operations, automated conveyor systems, workers managing inventory, professional photography, high quality, bright lighting, wide angle',
    size: '1440x720'
  },
  {
    name: 'warehouse-operations',
    prompt: 'Large automated warehouse with rows of shelving, forklifts moving pallets, organized inventory system, industrial setting, professional photography, high quality',
    size: '1344x768'
  },
  {
    name: 'distribution-center',
    prompt: 'Distribution center hub, trucks loading and unloading, shipping containers, logistics operations, professional photography, high quality',
    size: '1344x768'
  },
  {
    name: 'supply-chain-network',
    prompt: 'Global supply chain visualization, world map with shipping routes, connected nodes representing logistics network, professional illustration, high quality',
    size: '1344x768'
  },
  {
    name: 'automated-warehouse',
    prompt: 'State-of-the-art automated warehouse with robotic systems, barcode scanners, modern technology, clean environment, professional photography, high quality',
    size: '1024x1024'
  },
  {
    name: 'logistics-team',
    prompt: 'Professional logistics team meeting in modern office, discussing supply chain strategy, diverse group, business environment, professional photography, high quality',
    size: '1344x768'
  },
  {
    name: 'shipping-containers',
    prompt: 'Port with colorful shipping containers, cranes loading cargo, maritime logistics, industrial scene, professional photography, high quality',
    size: '1344x768'
  },
  {
    name: 'inventory-management',
    prompt: 'Warehouse inventory management system, digital screens showing stock levels, barcode scanning, modern warehouse interior, professional photography, high quality',
    size: '1024x1024'
  }
];

console.log('Generating logistics images...\n');

for (const config of imageConfigs) {
  try {
    console.log(`Generating: ${config.name}...`);

    const response = await zai.images.generations.create({
      prompt: config.prompt,
      size: config.size
    });

    const imageBase64 = response.data[0].base64;
    const buffer = Buffer.from(imageBase64, 'base64');

    const outputPath = path.join(outputDir, `${config.name}.png`);
    fs.writeFileSync(outputPath, buffer);

    console.log(`✓ Saved: ${outputPath}`);
    console.log(`  Size: ${config.size}, File size: ${buffer.length} bytes\n`);

  } catch (error) {
    console.error(`✗ Failed to generate ${config.name}:`, error.message);
  }
}

console.log('\nImage generation complete!');
