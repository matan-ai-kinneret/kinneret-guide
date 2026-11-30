<div dir="rtl">

# Git 1 · הצעדים הראשונים (בבית לפני מפגש 2, כ-35 דקות)

עובדים בתיקיית ה-roombook שלכם, אחרי שחלק 8 ב-[README](../README.md) עבר. מקלידים כל פקודה, לא מדביקים. לפני כל פקודה: **מה לדעתכם יקרה?**

## ארבעת המקומות

<div dir="ltr">

```text
working folder  --git add-->  staging  --git commit-->  local history  --git push-->  GitHub (origin)
 files you edit               next commit                on your computer              everyone sees
```

</div>

`git status` אומר תמיד איפה אתם. כשלא בטוחים, מריצים אותו.

## א. commit ראשון

<div dir="ltr">

```bash
git switch main
mkdir -p notes
echo "# About us" > notes/about-us.md
git status                      # Untracked: Git sees the file but does not keep it yet
git add notes/about-us.md
git status                      # Changes to be committed
git commit -m "Add about-us page"
git status                      # ahead of 'origin/main' by 1 commit
git log --oneline -3
git push
gh browse
```

</div>

**בדקו:** הקובץ מופיע ב-GitHub? מה כתוב בהודעת ה-commit לידו?

## ב. לראות מה השתנה

פותחים את `notes/about-us.md` ב-VS Code, מוסיפים שורה באנגלית על מה שאתם רוצים ללמוד, ושומרים.

<div dir="ltr">

```bash
git diff                        # what changed and is not in staging
git add notes/about-us.md
git diff                        # empty. why?
git diff --staged               # what the next commit will contain
git commit -m "Say what we want to learn"
git push
```

</div>

## ג. לבטל

1. מוחקים בטעות שורה מ-`notes/about-us.md` ושומרים. ואז:

<div dir="ltr">

```bash
git diff
git restore notes/about-us.md   # back to the last commit. the edit is gone for good
git status
```

</div>

2. מכניסים ל-staging קובץ שלא רציתם:

<div dir="ltr">

```bash
echo test > scratch.txt
git add scratch.txt
git restore --staged scratch.txt
git status                      # still there, no longer staged
rm scratch.txt
```

</div>

## ד. Issue ראשון ב-GitHub

<div dir="ltr">

```bash
gh issue create --title "Git 1 done" --body "What was hardest: ..."
gh issue list
```

</div>

## ה. שותף במאגר (שני בני הזוג)

במפגש 2 בן הזוג סוקר את ה-PR הראשון שלכם, ולכן צריכה להיות לו גישה למאגר. **כל אחד** עושה את זה במאגר שלו:

<div dir="ltr">

```bash
gh browse --settings
```

</div>

1. בדפדפן: **Collaborators ← Add people**, שם המשתמש של בן הזוג ב-GitHub, ואז **Add to this repository**.
2. בן הזוג מאשר את ההזמנה במייל או ב-[github.com/notifications](https://github.com/notifications). ההזמנה תקפה 7 ימים.
3. בודקים שההזמנה אושרה. אמורים לראות את שם המשתמש של בן הזוג:

<div dir="ltr">

```bash
gh api repos/{owner}/{repo}/collaborators --jq ".[].login"
```

</div>

## סיימתם כש:

- [ ] ב-GitHub יש שני commits חדשים, והקובץ `setup-report.txt`.
- [ ] `git status` כותב `nothing to commit, working tree clean`.
- [ ] בן הזוג מופיע ברשימת השותפים במאגר שלכם, ואתם בשלו.
- [ ] פתחתם issue אחד, ויודעים להסביר במשפט מה ההבדל בין commit ל-push.

</div>
