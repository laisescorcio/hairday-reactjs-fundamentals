export const getCurrentDate = () => {
  const today = new Date();
  const currentMonth = String(today.getMonth() + 1).padStart(2, "0");
  const currentDay = String(today.getDate()).padStart(2, "0");
  const currentDate = `${today.getFullYear()}-${currentMonth}-${currentDay}`;

  return currentDate;
};
