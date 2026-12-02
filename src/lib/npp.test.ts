// @ts-expect-error Modul tersedia saat pengujian dijalankan dengan Bun.
import { describe, expect, it } from 'bun:test';
import { groupNpp, nppOwnerValue, sumNpp, type NppUnit } from './npp';

const unit = (code: string, owner: string, nppExact: string): NppUnit => ({
  row: 1,
  unit: code,
  owner,
  area: 18.5,
  tower: 'A',
  type: 'hunian',
  description: 'UNIT',
  transfer: '',
  npp: Number(nppExact),
  nppExact,
  nppFormat: 'General',
  nppDisplay: nppExact,
  remark: '',
});

describe('ketepatan NPP dari dokumen sumber', () => {
  it('menjumlahkan dua unit SUSI SUPRIATIN tanpa kehilangan digit', () => {
    const groups = groupNpp([
      unit('A0109', 'SUSI SUPRIATIN', '0.024665573159589924'),
      unit('A0110', 'SUSI SUPRIATIN', '0.024665573159589924'),
    ], {});

    expect(groups).toHaveLength(1);
    expect(groups[0].units.map(item => item.unit)).toEqual(['A0109', 'A0110']);
    expect(nppOwnerValue(groups[0])).toBe('0.049331146319179848');
  });

  it('menjumlahkan nilai desimal panjang dari teks, bukan angka yang sudah dibulatkan', () => {
    expect(sumNpp([
      unit('A0107', 'RUDI MARYANTO', '0.024665573159589924'),
      unit('A0108', 'AGUS SUWARDI', '0.024665573159589924'),
      unit('A0109', 'SUSI SUPRIATIN', '0.024665573159589924'),
    ])).toBe('0.073996719478769772');
  });
});
