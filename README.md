# dazzlingleone.com

One Cloudflare Worker serves the whole site. It works like neal.fun: a home page of tiles, and each item lives in its own folder.

```
dazzlingleone.com/                  -> home page: school | games | projects
dazzlingleone.com/school/420-313/   -> 420-313 study site
dazzlingleone.com/games/impostor/   -> Impostor game
dazzlingleone.com/games/who-am-i/   -> Who Am I? game
dazzlingleone.com/#projects/<id>    -> page for one GitHub project
```

The old subdomains still work. They redirect to the matching path: `420-313.dazzlingleone.com` goes to `/school/420-313/`, and `impostor.dazzlingleone.com` goes to `/games/impostor/`.

## Folder layout

```
wrangler.jsonc            Worker config: name, files folder, KV storage
src/index.js              router: subdomain redirects, /api/<app>/..., then files
src/impostor-api.js       Impostor backend (permanent categories in KV)
public/index.html         home page (you rarely touch this)
public/content.js         EVERYTHING listed on the home page  <- edit this
public/404.html           page shown for unknown URLs
public/school/420-313/    the 420-313 study site
public/games/impostor/    the Impostor game
public/games/who-am-i/    the Who Am I? game (characters.js = character lists)
```

Each folder in `public/` becomes a URL. Its `index.html` is the page.

## Add something

**A course:** create `public/school/420-xxx/index.html`, then add an entry under `school:` in `public/content.js`.

**A game:** create `public/games/<name>/index.html` (plus any JS/CSS next to it), then add an entry under `games:`. If the game needs to save data on the server, write `src/<name>-api.js` and add one line to `APIS` in `src/index.js`.

**A project:** add an entry under `projects:` with `id`, `repo`, `what`, `how` (and `code` if you want). It gets its own page at `/#projects/<id>`.

Commit. Cloudflare redeploys in about a minute.

## Impostor: permanent vs temporary categories

| | Stored where | Who sees it | Lasts |
|---|---|---|---|
| Built-in | `public/games/impostor/words.js` | everyone | until you edit the file |
| Permanent | Cloudflare KV (`impostor-categories`) | every device | until deleted |
| Temporary | the page's memory | this phone only | until you leave the page or press Reset |

Creating, editing or deleting a permanent category requires the **edit code**, a Worker secret called `EDIT_CODE`. Anyone can play, but only people with the code can change the shared list.

Custom words can have a hint: `football = popular game`. Without one, the impostor's hint is the category name.

In `words.js`, words are grouped by hint. In **In the dark** mode the impostor gets another word from the same group, so every group needs at least 2 similar words.

## Nothing is remembered

The games save nothing on the device. Leaving or reloading the page starts from zero, and so does the **Reset** button at the top (it only keeps the language). Permanent categories are on the server, so they stay.

## Languages (FR / EN / ES)

The home page is in English, except the course tiles. Both games start in English and have a language menu. Interface text is in `T` at the top of each `app.js`. Impostor words are `["français", "English", "español"]` in `words.js`. In `characters.js`, a name is `"Goku"` if it never changes, or `L("français", "English", "español")`. Custom categories and characters are never translated.

## Test locally (optional)

```
echo "EDIT_CODE=test" > .dev.vars
npx wrangler dev
```
Then open http://localhost:8787.
