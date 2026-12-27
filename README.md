<p align="center">
  <a href="https://readmedaily.com/cheatsheets/"><img src="assets/banner.svg" alt="Developer cheat sheets: printable one-page summaries with tested examples" width="100%"></a>
</p>

# Developer Cheat Sheets

Short, printable cheat sheets for the languages and tools developers use every day. Each one fits on a single poster, and every example is small enough to read at a glance.

<!-- generated:summary -->
**4 cheat sheets · 62 cards · every one printable on a single page**
<!-- /generated:summary -->

- **Tested:** every JavaScript and Python example is run, and each `→ result` is checked against what the code really gives.
- **Printable:** each sheet comes as a one-page poster you can print or keep open beside your editor.
- **Linked:** every card links to its full version on [ReadMe Daily](https://readmedaily.com/cheatsheets/), with more examples and explanations.

⭐ If a sheet saves you a search, a star helps other developers find them.

## Contents

- [Cheat sheets](#cheat-sheets)
- [How to read the examples](#how-to-read-the-examples)
- [More free resources](#more-free-resources)
- [How this repository is organised](#how-this-repository-is-organised)

## Cheat sheets

Click a poster to open the sheet.

<!-- generated:gallery -->
### [Programming languages](sheets/languages/)

The syntax and built-in tools of a language.

<table>
<tr>
<td width="50%" valign="top"><a href="sheets/languages/javascript/"><img src="sheets/languages/javascript/poster.svg" alt="JavaScript cheat sheet poster" width="100%"></a><br><b><a href="sheets/languages/javascript/">JavaScript cheat sheet</a></b><br>Variables, strings, arrays, objects, functions, classes and async code.</td>
<td width="50%" valign="top"><a href="sheets/languages/python/"><img src="sheets/languages/python/poster.svg" alt="Python cheat sheet poster" width="100%"></a><br><b><a href="sheets/languages/python/">Python cheat sheet</a></b><br>Strings, slicing, f-strings, functions, comprehensions and dictionaries.</td>
</tr>
</table>

### [Frameworks and runtimes](sheets/frameworks-and-runtimes/)

Tools built on top of a language for making apps and servers.

<table>
<tr>
<td width="50%" valign="top"><a href="sheets/frameworks-and-runtimes/react/"><img src="sheets/frameworks-and-runtimes/react/poster.svg" alt="React cheat sheet poster" width="100%"></a><br><b><a href="sheets/frameworks-and-runtimes/react/">React cheat sheet</a></b><br>Components, JSX, state, effects, refs, context, custom Hooks and form actions.</td>
<td width="50%"></td>
</tr>
</table>

### [Databases](sheets/databases/)

Where the data lives, and the query language that gets it back.

<table>
<tr>
<td width="50%" valign="top"><a href="sheets/databases/mysql/"><img src="sheets/databases/mysql/poster.svg" alt="MySQL cheat sheet poster" width="100%"></a><br><b><a href="sheets/databases/mysql/">MySQL cheat sheet</a></b><br>Tables, SELECT, inserts and updates, joins, grouping, window functions and indexes.</td>
<td width="50%"></td>
</tr>
</table>
<!-- /generated:gallery -->

## How to read the examples

```js
[1, 2, 3].map((n) => n * 2); // → [2, 4, 6]
```

The value after `→` is what the line gives. Comments without an arrow explain the line. SQL and React examples are not run by the checks, because they need a database or a browser; they are written for MySQL 8 and React 19.

## More free resources

All on [ReadMe Daily](https://readmedaily.com):

- [All cheat sheets](https://readmedaily.com/cheatsheets/): more sheets, and every card in full
- [Coding interview patterns](https://readmedaily.com/patterns/): sliding window, two pointers, binary search and more, with diagrams
- [Interview questions](https://readmedaily.com/interview-questions/): JavaScript, Python, React, SQL and company guides
- [Algorithm visualiser](https://readmedaily.com/visualiser/): sorting, searching and pathfinding, animated step by step
- [Version directory](https://readmedaily.com/versions/): release and end-of-life dates for Python, Node.js, React, MySQL and others

## How this repository is organised

```text
sheets/
  <category>/               e.g. languages/
    README.md               the category's sheets with their posters
    <sheet>/                e.g. python/
      README.md             the cards, grouped under ## headings
      poster.svg            the printable one-page version
data/sheets.json            the list of categories and sheets
assets/                     banner and social preview image
scripts/                    build and check scripts
```

[CONTRIBUTING.md](CONTRIBUTING.md) explains how to fix a card or add a sheet.

## Licence

The text and posters are licensed under [CC BY 4.0](LICENSE): share and adapt them freely, with a credit and a link to [readmedaily.com](https://readmedaily.com). The code examples and scripts are under the [MIT licence](LICENSE-CODE).
# developer-cheat-sheets
