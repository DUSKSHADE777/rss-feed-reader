

export function GetHoursAgo(date:string)
{
    const itemTime = new Date(date).getTime() || 0;
    const Calculator: number = Math.floor(
      (Date.now() - itemTime) / 1000 / 3600,
    );
    const h_ago =
      Calculator < 24
        ? Calculator > 1
          ? String(Calculator) + " h ago"
          : "Just now"
        : String(Math.round(Calculator / 24)) + " D ago";
    const Time_check = itemTime === 0 ? "" : h_ago;


    return Time_check;
}