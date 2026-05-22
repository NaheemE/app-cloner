export const maskPhoneNumber = (phoneNumber: string) => {
  if (!phoneNumber || phoneNumber.length < 4) return phoneNumber;

  const firstTwo = phoneNumber.slice(0, 2);
  const lastTwo = phoneNumber.slice(-2);
  const maskedPart = '*'.repeat(phoneNumber.length - 4);

  return `${firstTwo}${maskedPart}${lastTwo}`;
};
