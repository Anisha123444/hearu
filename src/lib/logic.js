// JS equivalents of C++ logic (logic.cpp) — used until WebAssembly is compiled

export const calculateBiorhythm = (daysLived, cycleLength) => {
  return Math.sin((2.0 * Math.PI * daysLived) / cycleLength);
};

export const calculateCompatibility = (sign1Hash, sign2Hash) => {
  const combined = sign1Hash + sign2Hash;
  return (combined * 13) % 51 + 50; // Returns 50-100
};

export const calculateLifePath = (year, month, day) => {
  let sum = 0;
  let dateSum = year * 10000 + month * 100 + day;
  while (dateSum > 0 || sum > 9) {
    if (dateSum === 0) { dateSum = sum; sum = 0; }
    sum += dateSum % 10;
    dateSum = Math.floor(dateSum / 10);
  }
  return sum;
};

export const getRandomTarotSeed = (maxCards, salt) => {
  const x = Math.sin(salt++) * 10000;
  return Math.floor((x - Math.floor(x)) * maxCards);
};

// Helper: get zodiac sign from a Date object
export const getZodiacFromDate = (date) => {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return "Aries";
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return "Taurus";
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return "Gemini";
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return "Cancer";
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "Leo";
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return "Virgo";
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return "Libra";
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return "Scorpio";
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return "Sagittarius";
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return "Capricorn";
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "Aquarius";
  return "Pisces";
};

// Helper: days lived since birth
export const getDaysLived = (birthDate) => {
  const now = new Date();
  const birth = new Date(birthDate);
  const diffMs = now - birth;
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
};

// Helper: get sign index hash for compatibility
export const getSignHash = (signName) => {
  const signs = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
  return signs.indexOf(signName) + 1;
};
