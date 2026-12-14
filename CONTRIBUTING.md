# Contributing to Sona UI

First off, thanks for taking the time to contribute! 

All types of contributions are encouraged and valued. See the [Table of Contents](#table-of-contents) for different ways to help and details about how this project handles them. Please make sure to read the relevant section before making your contribution. It will make it a lot easier for us maintainers and smooth out the experience for all involved. The community looks forward to your contributions. 🎉

> And if you like the project, but just don't have time to contribute, that's fine. There are other easy ways to support the project and show your appreciation, which we would also be very happy about:
>
> - Star the project
> - Tweet about it
> - Refer this project in your project's readme
> - Mention the project at local meetups and tell your friends/colleagues

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [I Have a Question](#i-have-a-question)
- [I Want To Contribute](#i-want-to-contribute)
  - [Reporting Bugs](#reporting-bugs)
  - [Suggesting Enhancements](#suggesting-enhancements)
  - [Your First Code Contribution](#your-first-code-contribution)
  - [Improving The Documentation](#improving-the-documentation)
- [Styleguides](#styleguides)
  - [Commit Messages](#commit-messages)
- [Join The Project Team](#join-the-project-team)

## Code of Conduct

This project and everyone participating in it is governed by the
[Sona UI Code of Conduct](CODE_OF_CONDUCT.md).
By participating, you are expected to uphold this code. Please report
unacceptable behavior privately through the repository's private reporting
channel. Do not include sensitive information in a public issue.

## I Have a Question

> If you want to ask a question, please first read the available [documentation](https://sonaui.com/docs/home).

Before you ask a question, it is best to search for existing [Issues](https://github.com/Dinil-Thilakarathne/sona-ui/issues) that might help you. In case you have found a suitable issue and still need clarification, you can write your question in this issue. It is also advisable to search the internet for answers first.

If you then still feel the need to ask a question and need clarification, we recommend the following:

- Open an [Issue](https://github.com/Dinil-Thilakarathne/sona-ui/issues/new).
- Provide as much context as you can about what you're running into.
- Provide project and platform versions (nodejs, npm, etc), depending on what seems relevant.

We will then take care of the issue as soon as possible.

## I Want To Contribute

> ### Legal Notice
>
> When contributing to this project, you must agree that you have authored the content, that you have the rights to the content and that the content you contribute may be provided under the project license.

### Reporting Bugs

#### Before Submitting a Bug Report

A good bug report shouldn't leave others needing to chase you up for more information. Therefore, we ask you to investigate carefully, collect information and describe the issue in detail in your report. Please complete the following steps in advance to help us fix any potential bug as fast as possible.

- Make sure that you are using the latest version.
- Determine if your bug is really a bug and not an error on your side, such as incompatible environment components or versions. Make sure that you have read the [documentation](https://sonaui.com/docs/home).
- To see if other users have experienced (and potentially already solved) the same issue you are having, check if there is not already a bug report existing for your bug or error in the [bug tracker](https://github.com/Dinil-Thilakarathne/sona-ui/issues?q=label%3Abug).
- Always make sure to check the console logs and add screenshots if possible.

#### How Do I Submit a Good Bug Report?

> Do not report security-related issues, vulnerabilities, or sensitive information in the public issue tracker. Follow the repository's [security policy](SECURITY.md) instead.

We use GitHub issues to track bugs and errors. If you run into an issue with the project:

- Open an [Issue](https://github.com/Dinil-Thilakarathne/sona-ui/issues/new). (Since we can't be sure at this point whether it is a bug or not, we ask you not to talk about a bug yet and not to label the issue.)
- Explain the behavior you would expect and the actual behavior.
- Please provide as much context as possible and describe the _reproduction steps_ that someone else can follow to recreate the issue on their own. This usually includes your code. For good bug reports you should isolate the problem and create a reduced test case.
- Provide the information you collected in the previous section.

### Suggesting Enhancements

This section guides you through submitting an enhancement suggestion for Sona UI, **including completely new features and minor improvements to existing functionality**. Following these guidelines will help maintainers and the community to understand your suggestion and find related suggestions.

#### Before Submitting an Enhancement

- Make sure that you are using the latest version.
- Read the [documentation](https://sonaui.com/docs/home) carefully and find out if the functionality is already covered, perhaps through an individual configuration.
- Perform a [search](https://github.com/Dinil-Thilakarathne/sona-ui/issues) to see if the enhancement has already been suggested. If it has, add a comment to the existing issue instead of opening a new one.
- Find out whether your idea fits with the scope and aims of the project. It's up to you to make a strong case to convince the project's developers of the merits of this feature. Keep in mind that we want features that will be useful to the majority of our users and not just a small subset. If you're just targeting a minority of users, consider writing an add-on/plugin library.

#### How Do I Submit a Good Enhancement Suggestion?

Enhancement suggestions are tracked as [GitHub issues](https://github.com/Dinil-Thilakarathne/sona-ui/issues).

- Use a **clear and descriptive title** for the issue to identify the suggestion.
- Provide a **step-by-step description of the suggested enhancement** in as many details as possible.
- **Describe the current behavior** and **explain which behavior you expected to see instead** and why. At this point you can also tell which alternatives you do not work for you.
- You may want to include **screenshots and animated GIFs** which help you demonstrate the steps or point out the part which the suggestion is related to. You can use [this tool](https://www.cockos.com/licecap/) to record GIFs on macOS and Windows, and [this tool](https://github.com/colinkeenan/silentcast) or [this tool](https://github.com/GNOME/byzanz) on Linux.
- **Explain why this enhancement would be useful** to most Sona UI users. You may also want to point out the other projects that solved it better and which could serve as inspiration.

### Your First Code Contribution

Unsure where to begin contributing to Sona UI? You can start by looking through these `good-first-issue` and `help-wanted` issues:

- [Good first issues](https://github.com/Dinil-Thilakarathne/sona-ui/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22) - issues which should only require a few lines of code, and a test or two.
- [Help wanted issues](https://github.com/Dinil-Thilakarathne/sona-ui/issues?q=is%3Aopen+is%3Aissue+label%3A%22help+wanted%22) - issues which should be a bit more involved than `good-first-issue` issues.

### Improving The Documentation

Documentation is just as important as code. If you find a typo or an explanation that is not clear, please open a PR to fix it.

## Component Admission Checklist

Every new or promoted component must pass this before it is built. The `/promote-to-sona` skill reads this section, so keep it the single source of truth. The full motion principles live in `docs/motion-idea-bank.md`.

1. **Job:** it solves a recurring job in at least three credible product contexts.
2. **Unique:** it adds something beyond a standard primitive or visual skin, and does not duplicate a listed component (see `docs/audit/fit-the-library.md`).
3. **Meaningful motion:** motion carries meaning, and transitions are interruptible.
4. **Accessibility:** keyboard, touch, screen reader, visible focus and reduced motion are part of the first version.
5. **Tokens:** no hardcoded colors or durations; use Sona tokens with CSS-variable fallbacks.
6. **Copy-and-use:** it installs cleanly into an empty project (`bun scripts/check-registry-closure.ts`).
7. **Small API:** composable, controlled state where coordination is needed, consumers own network and persistence.
8. **License:** the source is yours or permissively licensed, with credit given.
9. **Tests and docs:** regression tests, a realistic demo and an MDX page.

## Styleguides

### Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests liberally after the first line
- When only changing documentation, include `[ci skip]` in the commit title
