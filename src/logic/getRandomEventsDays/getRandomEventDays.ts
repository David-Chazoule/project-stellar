export function getRandomEventDays(duration: number, count: number) {
  const availableDays = Array.from(
    { length: Math.max(0, duration - 1) },
    (_, index) => index + 1
  );

  const selectedDays: number[] = [];

  for (let i = 0; i < count; i++) {
    if (availableDays.length === 0) {
      selectedDays.push(Math.min(1, Math.max(0, duration - 1)));
      continue;
    }

    const randomIndex = Math.floor(
      Math.random() * availableDays.length
    );

    const [day] = availableDays.splice(randomIndex, 1);

    selectedDays.push(day);
  }

  return selectedDays.sort((a, b) => a - b);
}