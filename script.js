document.addEventListener('DOMContentLoaded', () => {
    // Sua data de nascimento
    const birthDate = new Date('2009-10-21T00:00:00');

    // Elementos do HTML para exibir o tempo
    const yearsElement = document.getElementById('years');
    const monthsElement = document.getElementById('months');
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');

    function updateLifeClock() {
        const now = new Date();
        const differenceInSeconds = Math.floor((now - birthDate) / 1000);

        // Convertendo a diferença de segundos para anos, meses, etc.
        const seconds = differenceInSeconds % 60;
        const minutes = Math.floor(differenceInSeconds / 60) % 60;
        const hours = Math.floor(differenceInSeconds / (60 * 60)) % 24;
        const totalDays = Math.floor(differenceInSeconds / (60 * 60 * 24));

        // Cálculo de anos e meses de forma mais precisa
        const years = Math.floor(totalDays / 365.25);
        const remainingDays = totalDays - Math.floor(years * 365.25);
        const months = Math.floor(remainingDays / 30.44); // Média de dias por mês

        // Atualiza os elementos na página
        yearsElement.textContent = years;
        monthsElement.textContent = months;
        daysElement.textContent = totalDays;
        hoursElement.textContent = hours;
        minutesElement.textContent = minutes;
        secondsElement.textContent = seconds;
    }

    // Chama a função a cada segundo para atualizar o relógio
    setInterval(updateLifeClock, 1000);

    // Chama a função uma vez no início para evitar atraso na exibição
    updateLifeClock();
});