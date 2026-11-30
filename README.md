# Toby Clark's portfolio

A single-page React site with Home, About, Projects, Writing and Contact sections, plus a full write-up page for each project and article. Built with Create React App 5, Tailwind CSS and react-router. Hosted on Firebase Hosting.

## Run it

```
npm install
npm start
```

Opens on http://localhost:3000. To use another port, run `PORT=3100 npm start`.

## Build it

```
npm run build
```

The output goes to `build/`. `yarn install`, `yarn start` and `yarn build` work too (`go.sh` uses yarn).

Deploying is a separate step with the Firebase CLI (not part of the build). `firebase.json` rewrites every path to `index.html`, so links like `/projects/nsbl-manager` work on refresh.

## Where the content lives

Everything you read on the site is plain JavaScript objects in `src/content/`:

| File | What it holds |
| --- | --- |
| `projects.js` | The projects, as two lists (`featured`, `shorts`) shown in that order |
| `articles.js` | The articles in the Writing section |
| `profile.js` | The intro, roles, stack and contact links |

### Adding a project

Add one object to `featured` or `shorts` in `src/content/projects.js`:

```js
{
	id: "my-project",                 // the URL is /projects/my-project
	name: "My project",
	blurb: "One or two sentences for the card.",
	stack: ["React", "Node"],         // the blue tags
	links: [{ label: "Source on GitHub", href: "https://github.com/..." }],
	sourceNote: "The source is private.", // optional
	// img: myScreenshot,             // optional, see below
	sections: [
		{ heading: "What it is", blocks: [{ kind: "p", text: "..." }] },
	],
}
```

The card on the main page and the write-up page both come from that object. Nothing else needs editing.

Block kinds for `sections`: `p`, `list`, `flow`, `log`, `facts` and `excerpt` (a verbatim quote with its source file name). Inline text supports `` `code` ``, `**bold**` and `[label](https://url)` only. The block components are in `src/components/Blocks.js`.

### Adding a screenshot

Put the image in `src/images/`, import it at the top of `src/content/projects.js` and set `img` on the project. The card then switches to the layout with the image beside the text. Projects without `img` get a text-only card.

### Adding an article

Add an object to `articles` in `src/content/articles.js` (`id`, `title`, `blurb`, `sections`). It shows up in the Writing section and at `/writing/<id>`.

## Layout of the code

- `src/index.js`: routes (`/`, `/projects/:id`, `/writing/:id`)
- `src/components/Shell.js`: header, light and dark mode, page frame
- `src/components/App.js`: the main page and its scroll handling
- `src/components/pages/`: Home, About, Projects, Writing, Contact and the write-up pages
- `src/components/Blocks.js`, `Inline.js`: render the content blocks
