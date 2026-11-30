<div dir="rtl">

# לקרוא Python ב-10 דקות

לא לומדים כאן לתכנת ב-Python. לומדים לקרוא מספיק כדי לבדוק את מה ש-Claude כתב.

| רואים | זה אומר |
|---|---|
| `def overlaps(a, b):` | פונקציה. מה ששייך לה **מוזח** פנימה, אין סוגריים מסולסלים |
| `def f(x: int) -> bool:` | סוגים: מקבלת מספר שלם, מחזירה True או False |
| `return x < y` | מחזירה את התוצאה של ההשוואה |
| `if a and not b:` | תנאי. `and`, ‏`or`, ‏`not` במילים |
| `for b in bookings:` | לולאה על כל איבר |
| `[b for b in bookings if b.active]` | רשימה חדשה: רק מה שעומד בתנאי |
| `{"R101": 4}` | מילון: מפתח וערך |
| `f"Room {r.id}"` | טקסט עם ערך בתוכו |
| `raise BookingError(codes)` | זורקת שגיאה |
| `from .rules import overlaps` | משתמשת בפונקציה מקובץ אחר |
| `assert x == 3` | בדיקה: אם זה לא נכון, נכשלים |

## תרגיל (7 דק׳)

פותחים את `src/roombook/rules.py` ואת `tests/test_rules.py` ב-VS Code. **בלי Claude:**

1. מצאו את `MAX_MINUTES`. כמה שעות זה?
2. מצאו את הפונקציה `validate_booking`. אילו קודי שגיאה היא יכולה להחזיר?
3. בחרו בדיקה אחת. כתבו במילים: מה היא מכינה, מה היא מפעילה, מה היא מצפה לקבל?
4. הריצו רק אותה. אחר כך שברו אותה בכוונה, הריצו שוב, קראו את השגיאה, והחזירו:

<div dir="ltr">

```bash
python -m pytest -q -k "part_of_the_test_name"
git diff
git restore tests/
```

</div>

## שלד לבדיקה

כשמבקשים מכם לכתוב בדיקה ביד, ממלאים את החסר:

<div dir="ltr">

```python
def test_describe_the_rule():
    # prepare: which booking, which room
    ...
    # act: call the function
    result = ...
    # check: what must be true
    assert result == ...
```

</div>

</div>
