export default function calcularPegadaEmissao(Emisao: number): string {

    if (Emisao < 5) {
        return "Pegada Sustentável! Você está dentro da meta consciente";
    } else {
        return "Pegada Alta! Tente reduzir o tempo ou frequência";
    }
}