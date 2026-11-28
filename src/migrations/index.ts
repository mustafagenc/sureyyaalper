import * as migration_20261128_005415_ilk from './20261128_005415_ilk';
import * as migration_20261128_014540_dersler_aktif from './20261128_014540_dersler_aktif';

export const migrations = [
  {
    up: migration_20261128_005415_ilk.up,
    down: migration_20261128_005415_ilk.down,
    name: '20261128_005415_ilk',
  },
  {
    up: migration_20261128_014540_dersler_aktif.up,
    down: migration_20261128_014540_dersler_aktif.down,
    name: '20261128_014540_dersler_aktif'
  },
];
