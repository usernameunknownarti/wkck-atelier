// Mockowani użytkownicy. Logowanie ich nie weryfikuje — każdy poprawny e-mail
// + hasło ≥ 6 znaków loguje na pierwszego użytkownika z tablicy (symulacja).
export const users = [
  {
    id: 'u-julian',
    email: 'julian@atelier.com',
    name: 'Julian van der Berg',
    initial: 'J',
    address: {
      firstName: 'Julian',
      lastName: 'van der Berg',
      street: 'ul. Editorial 12',
      city: 'Warszawa',
      state: 'Mazowieckie',
      postalCode: '00-001',
    },
  },
];

export const promoCodes = {
  ATELIER10: { type: 'percent', value: 10, label: '−10% na całość' },
  RZEMIOSŁO: { type: 'percent', value: 15, label: '−15% kolekcja Zrównoważona' },
};
