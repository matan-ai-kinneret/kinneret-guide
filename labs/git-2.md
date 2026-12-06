<div dir="rtl">

# Git 2 · קונפליקט, בכוונה (בבית, אחרי מפגש 2, כ-15 דקות)

בכיתה כבר עשיתם ענף, PR, סקירה ומיזוג. כאן יוצרים קונפליקט בכוונה ופותרים אותו. אפשר לבד: את הצד השני עושים אתם, באתר GitHub. כל הקבצים וההודעות באנגלית. עושים **לפני מפגש 5**: משם `main` מוגן, ואי אפשר לדחוף אליו ישירות.

## 1. קובץ אחד על `main`

<div dir="ltr">

```bash
cd ~/kinneret/roombook-py
git switch main
git status                      # must be clean
git pull
mkdir -p notes
echo "Motto: tests first" > notes/team.md
git add notes/team.md
git commit -m "Add the team page"
git push
```

</div>

## 2. שני צדדים משנים את אותה שורה

במחשב, בענף:

<div dir="ltr">

```bash
git switch -c docs/motto
echo "Motto: small commits" > notes/team.md
git commit -am "Change the motto"
gh browse notes/team.md --branch main
```

</div>

בדפדפן שנפתח, על `main`: העיפרון ← משנים **אותה שורה** ל-`Motto: read the diff` ← Commit changes ← **Commit directly to the main branch**.

## 3. הקונפליקט

לפני שמריצים: מה לדעתכם יקרה?

<div dir="ltr">

```bash
git fetch origin
git merge origin/main           # CONFLICT
git status                      # both modified: notes/team.md
code notes/team.md
```

</div>

זה מה שרואים:

<div dir="ltr">

```text
<<<<<<< HEAD
Motto: small commits
=======
Motto: read the diff
>>>>>>> origin/main
```

</div>

**אתם מחליטים** מה נשאר. כותבים שורה אחת שלוקחת משני הצדדים, מוחקים את שלוש שורות הסימון, שומרים, ואז:

<div dir="ltr">

```bash
git add notes/team.md
git commit -m "Merge main and settle the motto"
git push -u origin docs/motto
gh pr create --base main --title "Change the motto" --body "Resolves the conflict with main."
gh pr view --web
```

</div>

## 4. ממזגים ומנקים

כשה-CI ירוק: Merge pull request ← Confirm. (בן הזוג זמין? שיקרא ויאשר קודם.) ואז:

<div dir="ltr">

```bash
git switch main
git pull
git branch -d docs/motto
git log --oneline --graph -6
git status
```

</div>

## סיימתם כש:

- [ ] פתרתם קונפליקט אחד ביד, וה-PR ממוזג.
- [ ] יודעים להסביר במשפט: למה Git לא החליט לבד?
- [ ] אתם על `main`, נקי ומעודכן.

</div>
