
import { prices } from '../config/prices';

let conversionRate = prices.conversionRate;
let requestPromise = null;

export async function getExchangeRate() {
    // Ako je dohvat već pokrenut, koristi isti zahtjev
    if (requestPromise) {
        return requestPromise;
    }

    requestPromise = (async () => {
        try {
            const response = await fetch(
                'https://api.symappsys.com/srednji_kurs_na_dan.php'
            );

            if (!response.ok) {
                throw new Error('Greška prilikom dohvaćanja tečaja');
            }

            const rate = await response.text();
            const rateFloat = Number(rate.trim());

            if (!Number.isFinite(rateFloat) || rateFloat <= 0) {
                throw new Error('Neispravan tečaj');
            }

            conversionRate = rateFloat;

            console.log('Tečaj:', conversionRate);

        } catch (error) {
            console.warn(
                'Koristi se zadani tečaj:',
                error.message
            );
        }

        return conversionRate;
    })();

    return requestPromise;
}

export function getCurrentExchangeRate() {
    return conversionRate;
}

export function convertAndFormat(value) {
    const rsd = value * conversionRate;

    return new Intl.NumberFormat('sr-RS', {
        style: 'currency',
        currency: prices.currency,
        minimumFractionDigits: 2
    }).format(rsd);
}
