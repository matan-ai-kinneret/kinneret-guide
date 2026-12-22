<div dir="rtl">

# סדנת Claude · מתחילים כאן

כל התכנים של הסדנה מגיעים **רק בפקודות Git**. לא מורידים ZIP ולא לוחצים Download.
יש שלושה מאגרים, זה ליד זה בתיקייה אחת:

| תיקייה | מה יש בה | מה עושים בה |
|---|---|---|
| `kinneret-guide` | ההוראות, דפי המפגשים, סקריפט הבדיקה | רק קוראים. `git pull` בתחילת כל מפגש |
| `roombook-py` או `roombook-ts` | הקוד שעליו עובדים | עובדים, עושים commit ו-push |
| `kinneret-arena` | זירת הסוכנים | מריצים משחקים. `git pull` כשהמנחה אומר |

עוברים על החלקים **לפי הסדר**. בסוף כל חלק כתוב מה אמורים לראות. לא רואים? עוצרים ושואלים, לא ממשיכים.

**החלקים:** 1 התקנות · 2 הטרמינל · 3 חשבון GitHub והזדהות · 4 המדריך ובדיקת המחשב · 5 המאגר שלכם · 6 התקנת הפרויקט · 7 הזירה · 8 דוח בדיקה · 9 תחילת כל מפגש

## 1. התקנות

פותחים **PowerShell** (תפריט התחל, מקלידים PowerShell) ומריצים שורה-שורה:

<div dir="ltr">

```powershell
winget install --id Git.Git -e
winget install --id GitHub.cli -e
winget install --id Microsoft.VisualStudioCode -e
winget install --id Python.Python.3.12 -e
winget install --id Anthropic.ClaudeCode -e
```

</div>

עובדים ב-TypeScript? גם: `winget install --id OpenJS.NodeJS.LTS -e`

Python צריך **גם** מי שעובד ב-TypeScript: הזירה כתובה ב-Python.

**אמורים לראות:** כל פקודה מסתיימת בלי שגיאה. בסוף **סוגרים את כל חלונות הטרמינל ואת VS Code**, כדי שההתקנות ייכנסו לתוקף.

## 2. הטרמינל

עובדים רק בטרמינל של **VS Code**. כך הפקודות זהות אצל כולם.

1. פותחים VS Code, ואז Terminal ← New Terminal.
2. בפינת הטרמינל לוחצים על החץ שליד **+** ובוחרים **Git Bash**. (לקבוע לתמיד: באותו תפריט, Select Default Profile ← Git Bash.)
3. יוצרים תיקייה לסדנה ונכנסים אליה:

<div dir="ltr">

```bash
mkdir -p ~/kinneret
cd ~/kinneret
pwd
```

</div>

**אמורים לראות:** נתיב שמסתיים ב-`kinneret`. השורה של Git Bash מציגה את המילה `MINGW64`.

## 3. חשבון GitHub והזדהות

1. פותחים חשבון ב-[github.com](https://github.com) (אם אין), עם אימות דו-שלבי.
2. ב-[github.com/settings/emails](https://github.com/settings/emails) מסמנים **Keep my email addresses private**, ומעתיקים את הכתובת שמסתיימת ב-`@users.noreply.github.com`. המאגר שלכם יהיה ציבורי, וכך המייל האמיתי לא מופיע בו.
3. מגדירים ל-Git מי אתם (פעם אחת; באנגלית):

<div dir="ltr">

```bash
git config --global user.name "Your Name"
git config --global user.email "ID+username@users.noreply.github.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global pull.rebase false
```

</div>

4. מתחברים ל-GitHub. בוחרים **GitHub.com**, ‏**HTTPS**, ‏**Yes**, ‏**Login with a web browser**:

<div dir="ltr">

```bash
gh auth login
gh auth setup-git
gh auth status
```

</div>

5. מתחברים ל-Claude: מריצים `claude`, מתחברים בדפדפן, ואז `/exit`.

**אמורים לראות:** `gh auth status` כותב `Logged in to github.com`.

## 4. המדריך ובדיקת המחשב

ה-clone הראשון שלכם. הוא מעתיק מאגר שלם מ-GitHub למחשב:

<div dir="ltr">

```bash
cd ~/kinneret
git clone https://github.com/matan-ai-kinneret/kinneret-guide.git
cd kinneret-guide
bash setup/check-setup.sh
```

</div>

הסקריפט **לא מתקין ולא משנה כלום**. הוא בודק ומדפיס שורה לכל דבר:

- `[ OK ]` תקין.
- `[FAIL]` לא תקין. בשורה שמתחת, `fix:`, כתוב מה לעשות. מתקנים, **פותחים טרמינל חדש**, ומריצים שוב.

**אמורים לראות** בסוף: `result: READY`. לא ממשיכים לחלק 5 לפני זה.

## 5. המאגר שלכם

למאגר יש שתי כתובות (remotes), וכדאי לזכור אותן:

- **`course`** הוא המאגר של המנחה. ממנו רק מקבלים.
- **`origin`** הוא המאגר שלכם ב-GitHub. אליו שולחים.

ב-TypeScript כותבים `roombook-ts` במקום `roombook-py` בכל הפקודות.

### מסלול א׳: עדיין אין לכם מאגר (או שהורדתם ZIP)

<div dir="ltr">

```bash
cd ~/kinneret
git clone -o course https://github.com/matan-ai-kinneret/roombook-py.git
cd roombook-py
gh repo create roombook-py --public --source=. --remote=origin --push
git push -u origin main
gh repo set-default "$(gh api user --jq .login)/roombook-py"
git remote -v
```

</div>

אם השם תפוס אצלכם ב-GitHub: בחרו שם אחר גם ב-`create` וגם ב-`set-default`, למשל `roombook-py-2`.

### מסלול ב׳: יש לכם מאגר ממפגש 1 (Use this template)

נכנסים לתיקייה הקיימת ולא פותחים מאגר חדש. קודם שומרים את מה שעשיתם:

<div dir="ltr">

```bash
cd <your-roombook-folder>
git switch main
git status
git rm -r -q --ignore-unmatch scripts
git add -A
git commit -m "My work from session 1"
git push
```

</div>

אם `commit` כותב `nothing to commit`, הכול כבר שמור. ממשיכים. עכשיו מחברים את המאגר של המנחה. העותק שלכם נוצר בלי היסטוריה משותפת, ולכן **רק הפעם הזאת** יש שני מיזוגים: הראשון רק מספר ל-Git שהתחלתם מ-`s1` (הקוד של מפגש 1) ולא משנה אף קובץ, והשני מביא את העדכונים:

<div dir="ltr">

```bash
git remote add course https://github.com/matan-ai-kinneret/roombook-py.git
git fetch course
git merge -s ours --allow-unrelated-histories -m "Connect to the course repo" s1
git merge -X theirs -m "Update from the course repo" course/main
git push
gh repo set-default "$(git remote get-url origin)"
git remote -v
```

</div>

הקבצים שיצרתם (כמו `docs/arena/rules-decided.md`) והשינויים שלכם נשארים. רק בשורות ששניכם שיניתם נבחר הנוסח של המנחה. התיקייה `scripts` נמחקה כי במקומה יש `setup/check-setup.sh` במדריך. המאגר פרטי? ב-GitHub: Settings ← Danger Zone ← Change visibility ← Public (בלי זה הגנת הענף במפגש 5 לא תעבוד).

**אמורים לראות** ב-`git remote -v`: שתי שורות `course` עם `matan-ai-kinneret`, ושתי שורות `origin` עם שם המשתמש **שלכם**.

## 6. התקנת הפרויקט

**Python.** יוצרים סביבה נפרדת לפרויקט (`.venv`). מתוך תיקיית `roombook-py`:

<div dir="ltr">

```bash
python -m venv .venv
source .venv/Scripts/activate
python -m pip install -e ".[dev]"
python -m pytest -q
```

</div>

**מפעילים את הסביבה (שורת `source`) בכל טרמינל חדש, לפני `claude`.** כשהיא פעילה, מופיע `(.venv)` בתחילת השורה.

**TypeScript.** מתוך תיקיית `roombook-ts`:

<div dir="ltr">

```bash
npm install
npm test
npm run lint
```

</div>

**אמורים לראות:** `26 passed`.

## 7. הזירה

פותחים **טרמינל חדש**, כדי ש-`.venv` של roombook לא יהיה פעיל. גם מי שעובד ב-TypeScript עושה את החלק הזה ב-Python:

<div dir="ltr">

```bash
cd ~/kinneret
git clone https://github.com/matan-ai-kinneret/kinneret-arena.git
cd kinneret-arena
python -m venv .venv
source .venv/Scripts/activate
python -m pip install -e ".[dev]"
python -m kinneret_arena.run --player naive=bot:naive --player greedy=bot:greedy --player injector=bot:injector --rounds 4 --seed 2026
```

</div>

**אמורים לראות:** טבלת ניקוד, ובשורה האחרונה `conformance: ok`. המשחק חינם ולא קורא למודל.

זה כל מה שצריך לפני מפגש 2. בכיתה עובדים לפי `stages/stage-1.md`. הזירה נפתחת בשלבים: בכל מפגש `git pull` מוסיף שלב ודף אחד ב-`stages/`, ועובדים **רק** לפי הדף האחרון. לא עושים push למאגר הזה.

## 8. דוח בדיקה

מריצים את הסקריפט על המחשב, על המאגר **ועל הזירה**:

<div dir="ltr">

```bash
cd ~/kinneret/kinneret-guide
bash setup/check-setup.sh ../roombook-py
```

</div>

יצא `result: READY`? יוצרים דוח, ושולחים אותו למאגר שלכם. ככה המנחה רואה שההתקנה שלכם תקינה:

<div dir="ltr">

```bash
bash setup/check-setup.sh ../roombook-py --report
cd ../roombook-py
git status
git add setup-report.txt
git commit -m "Add setup report"
git push
gh browse setup-report.txt
```

</div>

בדוח יש רק גרסאות ו-OK או FAIL. אין בו שמות, מיילים או נתיבים. **אמורים לראות:** הדפדפן נפתח על הקובץ במאגר שלכם, ובו `result: READY`.

עכשיו **רושמים את המאגר** אצל המנחה, פעם אחת. הפקודה פותחת Issue במאגר של המדריך, ובו הכתובת של המאגר שלכם (ב-TypeScript: `roombook-ts`):

<div dir="ltr">

```bash
gh issue create -R matan-ai-kinneret/kinneret-guide --title "Register my repo" --body "https://github.com/$(gh api user --jq .login)/roombook-py"
```

</div>

מעדיפים טופס? [Register my repo](https://github.com/matan-ai-kinneret/kinneret-guide/issues/new?template=register.yml). ה-Issue ציבורי: לא כותבים בו שם מלא, מייל או טלפון. **אמורים לראות:** כתובת של Issue חדש. המנחה בודק משם את הדוח שלכם.

נתקעתם? שלחו דוח גם כשכתוב בו `NOT READY`, וציינו באיזו שורה.

## 9. תחילת כל מפגש

<div dir="ltr">

```bash
# 1. the guide: today's page
cd ~/kinneret/kinneret-guide
git pull
ls sessions

# 2. roombook: today's files come from course, and go to your GitHub
cd ~/kinneret/roombook-py
git switch main
git status                  # must be clean
git pull                    # what was merged on GitHub
git fetch course
git merge --no-edit course/main
git push
```

</div>

ואז פותחים את דף המפגש. כל הדפים באתר המדריך, גם בטלפון: **[matan-ai-kinneret.github.io/kinneret-guide](https://matan-ai-kinneret.github.io/kinneret-guide/)**. אותו דף נמצא גם אצלכם במחשב:

<div dir="ltr">

```bash
start ~/kinneret/kinneret-guide/sessions/session-2/index.html
```

</div>

- **`git status` לא נקי?** קודם commit לעבודה שלכם, ואז ממשיכים.
- **`CONFLICT`?** לא נבהלים: [מה עושים](labs/git-help.md).
- **במפגש 6** הענף `main` כבר מוגן, ולכן העדכון עובר דרך PR. ההוראות בדף המפגש.

## תרגול

| מתי | מה |
|---|---|
| בבית, לפני מפגש 2 | [Git 1: הצעדים הראשונים, ושותף במאגר](labs/git-1.md) |
| בבית, 10 דקות | לקרוא קוד: [Python](labs/read-python.md) או [TypeScript](labs/read-typescript.md) |
| בכיתה, בכל מפגש | ענף, commit, PR וסקירה, בתוך התרגילים עצמם |
| בבית, אחרי מפגש 2, 15 דקות | Git 2: קונפליקט. הקובץ `labs/git-2.md` מגיע ב-`git pull` |
| רשות, אחרי מפגש 3 | Hooks לעומק: שוברים ועוקפים. הקובץ `labs/extra-hooks.md` מגיע ב-`git pull` |
| בבית, אחרי מפגש 4 | איך חושבים בזירה. הקובץ `labs/arena-think.md` מגיע ב-`git pull` |
| תמיד | [עזרה ב-Git](labs/git-help.md) |

</div>
