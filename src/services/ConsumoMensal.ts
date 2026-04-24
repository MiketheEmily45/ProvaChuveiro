export default function consumoMensal(tempo: number, pordia: number): number {
    let consumo: number = ((5.5 * tempo) / 60) * pordia * 30;
    return consumo;
}