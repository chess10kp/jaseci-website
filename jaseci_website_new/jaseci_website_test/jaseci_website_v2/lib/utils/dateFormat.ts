import { formatInTimeZone } from "date-fns-tz";

export default function dateFormat(date: string | Date) {
  return formatInTimeZone(date, "America/New_York", "dd MMM yyyy");
}
