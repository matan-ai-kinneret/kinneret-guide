<div dir="rtl">

# לקרוא TypeScript ב-10 דקות

לא לומדים כאן לתכנת ב-TypeScript. לומדים לקרוא מספיק כדי לבדוק את מה ש-Claude כתב.

| רואים | זה אומר |
|---|---|
| `function overlaps(a: Date): boolean { }` | פונקציה. אחרי `:` הסוג של הפרמטר ושל התוצאה |
| `(x) => x + 1` | פונקציה קצרה |
| `const n = 3` / `let n = 3` | ערך קבוע / ערך שמשתנה |
| `return x < y` | מחזירה את התוצאה של ההשוואה |
| `if (a && !b)` | תנאי. `&&` וגם, `!` לא |
| `for (const b of bookings)` | לולאה על כל איבר |
| `bookings.filter((b) => b.active)` | רשימה חדשה: רק מה שעומד בתנאי |
| `interface Room { id: string }` | צורה של אובייקט |
| `` `Room ${r.id}` `` | טקסט עם ערך בתוכו |
| `throw new BookingError(codes)` | זורקת שגיאה |
| `import { overlaps } from "./rules.js"` | משתמשת בפונקציה מקובץ אחר |
| `expect(x).toBe(3)` | בדיקה: אם זה לא נכון, נכשלים |

## תרגיל (7 דק׳)

פותחים את `src/rules.ts` ואת `tests/rules.test.ts` ב-VS Code. **בלי Claude:**

1. מצאו את `MAX_MINUTES`. כמה שעות זה?
2. מצאו את הפונקציה `validateBooking`. אילו קודי שגיאה היא יכולה להחזיר?
3. בחרו בדיקה אחת. כתבו במילים: מה היא מכינה, מה היא מפעילה, מה היא מצפה לקבל?
4. הריצו רק אותה. אחר כך שברו אותה בכוונה, הריצו שוב, קראו את השגיאה, והחזירו:

<div dir="ltr">

```bash
npx vitest run -t "part of the test name"
git diff
git restore tests/
```

</div>

## שלד לבדיקה

כשמבקשים מכם לכתוב בדיקה ביד, ממלאים את החסר:

<div dir="ltr">

```ts
it("describes the rule", () => {
  // prepare: which booking, which room
  // act: call the function
  const result = undefined;
  // check: what must be true
  expect(result).toBe("replace me");
});
```

</div>

</div>
