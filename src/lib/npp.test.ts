// @ts-expect-error Modul tersedia saat pengujian dijalankan dengan Bun.
import { describe, expect, it } from 'bun:test';
import { groupNpp, nppOwnerValue, nppSummaryValue, sumNpp, type NppUnit } from './npp';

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
  it('menampilkan total mendekati 100 tepat dengan 19 desimal tanpa mengubah sumber', () => {
    const rows = [unit('A0107', 'PEMILIK', '100.000000000000004802')];
    expect(nppSummaryValue(rows)).toBe('100.0000000000000000000');
    expect(sumNpp(rows)).toBe('100.000000000000004802');
  });

  it('tidak memaksa total parsial atau selisih nyata menjadi 100', () => {
    expect(nppSummaryValue([unit('A0107', 'PEMILIK', '99.975334426840410076')]))
      .toBe('99.975334426840410076');
    expect(nppSummaryValue([unit('A0107', 'PEMILIK', '100.085')])).toBe('100.085');
  });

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
