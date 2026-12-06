const colorArray: string[] = [
  "#ca8a04",
  "#dc2626",
  "#16a34a",
  "#2563eb",
  "#8000ff",
  "#ff00ae",
  "#ff7b00",
  "#73ff00",
  "#00e1ff",
];
export const getColorByName = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % colorArray.length;
    return colorArray[index];
  };