// Crée environment.ts à partir du modèle s'il n'existe pas encore (jamais d'écrasement).
const { constants, copyFileSync } = require('node:fs');
const { join } = require('node:path');

const dir = join(__dirname, '..', 'src', 'environments');

try {
  copyFileSync(
    join(dir, 'environment.example.ts'),
    join(dir, 'environment.ts'),
    constants.COPYFILE_EXCL,
  );
  console.log('src/environments/environment.ts créé.');
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
}
