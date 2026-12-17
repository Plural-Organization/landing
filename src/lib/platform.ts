// The visitor's operating system from what the browser says about itself. Pure, so it can be checked without a
// browser. An iPad says it is a Mac, so a "Mac" with a touch screen counts as a phone or tablet.

export type Platform = "mac" | "windows" | "linux" | "mobile";

export function platformOf(ua: string, platform = "", touchPoints = 0): Platform | null {
  if (/android|iphone|ipad|ipod|mobile/i.test(ua)) return "mobile";
  const said = `${platform} ${ua}`;
  if (/mac/i.test(said)) return touchPoints > 1 ? "mobile" : "mac";
  if (/win/i.test(said)) return "windows";
  if (/cros/i.test(said)) return null;
  if (/linux|x11/i.test(said)) return "linux";
  return null;
}

/** Whether the user agent names an ARM chip (Linux browsers say aarch64). */
export const armOf = (ua: string) => /aarch64|arm64|armv8/i.test(ua);
