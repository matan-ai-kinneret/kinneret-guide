<div dir="rtl">

# עזרה ב-Git

קודם כול: `git status`. הוא כמעט תמיד כותב את הפקודה הבאה.

| מה קרה | מה עושים |
|---|---|
| לא יודע איפה אני | `pwd`, ‏`git status`, ‏`git branch` |
| שיניתי קובץ ורוצה לבטל (לא ב-staging) | `git restore <file>` (השינוי נמחק) |
| הכנסתי ל-staging בטעות | `git restore --staged <file>` |
| טעות בהודעת ה-commit, לפני push | `git commit --amend -m "new message"` |
| commit שכבר ב-GitHub היה טעות | `git revert <hash>`, ואז `git push` |
| עבדתי על `main` במקום על ענף, לפני commit | `git switch -c <branch>` (השינויים עוברים איתכם) |
| `switch` מסרב בגלל שינויים | commit, או `git stash` ואחר כך `git stash pop` |
| `Need to specify how to reconcile divergent branches` | `git config --global pull.rebase false`, ואז שוב `git pull` |
| נפתחה ב-VS Code לשונית `MERGE_MSG` או `COMMIT_EDITMSG` | שומרים (אם צריך, כותבים הודעה), וסוגרים את הלשונית. הפקודה מחכה לזה |
| `push` נדחה: fetch first | `git pull --no-rebase`, ואז `git push` |
| `no upstream branch` | `git push -u origin HEAD` |
| נפתח מסך עם `~` (vim) | `Esc`, מקלידים `:wq`, ‏Enter |
| נתקעתי ב-`(END)` או ב-`:` | `q` |

## קונפליקט

1. `git status` מראה אילו קבצים ב-`both modified`.
2. פותחים כל אחד ב-VS Code, מחליטים מה נשאר, מוחקים את שורות `<<<<<<<`, ‏`=======`, ‏`>>>>>>>`.
3. `git add <file>` לכל קובץ, ואז `git commit --no-edit`.
4. התחרטתם באמצע? `git merge --abort` מחזיר הכול לפני המיזוג.

**אף פעם בלי לשאול:** `git push --force`, ‏`git reset --hard`, ‏`git clean -f`. הן מוחקות עבודה.

</div>
