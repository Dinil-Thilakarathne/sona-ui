# [3.1.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v3.0.0...v3.1.0) (2027-01-01)


### Bug Fixes

* **motion:** follow reduced motion changes live across components ([1ad554c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1ad554cd45f88179cb98f2d59076f8a72b3b939b))
* **styles:** name Geist fonts directly in theme tokens ([e3bce32](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e3bce326cb3331368b6a5a5c13cf42e662cf8ea4))
* **styles:** separate surface, hover and focus colors from their backgrounds ([2f054fb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2f054fb15d4e6295c86390ae4f3d8a4403734ebc))


### Features

* **blog:** add blog with four posts, RSS and structured data ([3802c62](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3802c62354ce7eb618ae6e040cdc188bf6ae9a2f))
* **recap:** add the 2026 year in review at /2026 ([2b2f5e1](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2b2f5e15e66177c927a430db0d2a89769f54cf6c))
* **registry:** add eight workflow components, publish stepper and live-activity ([c907489](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c90748948cb7ee768a06cbd00dda951f08742dfc))
* **studio:** add product film pages, renderer and score ([6172c3b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6172c3bb45c53c7a9087f6662fc4d10db27fb565))

# [3.0.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.28.0...v3.0.0) (2026-12-14)


* refactor!: remove circular-dock-menu and fan-view, merged into fan-menu ([e3e52bf](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e3e52bf4363ac14cf4f86d99eea511732b34c3dd))
* refactor!: retire animated-checkbox as a standalone component ([5f5d4b5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5f5d4b57f0511e83cf9a16a4fb4bdab90da9cec9))


### Bug Fixes

* **accordion:** respect reduced motion in item and sibling shifts ([fc85ccc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/fc85cccf0eceb83623881ad573570941128c958b))
* **activity-graph:** render a weekday-major grid with real rows ([bfa0571](https://github.com/Dinil-Thilakarathne/sona-ui/commit/bfa05713a451004e154e869bae54d37072ab2ce2))
* **activity-graph:** stop marking the selected date as aria-current ([f30dcbb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f30dcbb9199cffc23c213d16b4fce1f50370148f))
* **agent:** prune stale detail files for retired components ([45d858c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/45d858c649a2e990c9af8617f2a1e47ad5f2167c))
* **animated-checkbox:** animate the checkmark on every toggle, add disabled styling and a demo ([d0eb992](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d0eb99298e2831c91359ffa48e22caa5dd369224))
* **animated-dialog:** scroll tall content instead of clipping ([f0116d9](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f0116d9b059edfb8981f3adf9deb90fce8e06d59))
* **animated-dropdown:** add exit animation and forward trigger props ([a9eab6d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a9eab6ddf09a81192168cc05dc1c5cffe8009614))
* **bubble-up-button:** compose hover and focus handlers and export props type ([33063f3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/33063f3973421185b116b0ff873e06e9fd2adea5))
* **bubble-up-button:** ignore touch hover and narrow motionControls type ([839856e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/839856e7291325636d3aade5646b6a88b434f50f))
* **button:** default to type=button ([81243af](https://github.com/Dinil-Thilakarathne/sona-ui/commit/81243afabe71381bf4c2c55e77b0255e1b53667e))
* **circular-dock-menu,fan-view:** tab from trigger into items and close on Escape from anywhere ([febf876](https://github.com/Dinil-Thilakarathne/sona-ui/commit/febf87656cc80346189c51ba412cbc79b468921c))
* **expanding-action:** manage focus on expand and collapse, close on Escape ([2922986](https://github.com/Dinil-Thilakarathne/sona-ui/commit/29229863077096fd19ce753d2d7601e551702c09))
* **fluid-slider:** Escape cancels the value edit instead of committing it ([48c770a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/48c770ace0c417d47bf5d284b3f6553c71d54f00))
* **fluid-tabs:** fall back to standard tokens so it works outside this site ([5510ccd](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5510ccd14df674b2ba2aa9ec50a547a5ac14fe6f))
* **fluid-tabs:** only animate the indicator when the active tab changes ([0266c12](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0266c1205563d8c0009fc472685f47e1c81be52b))
* **hold-to-delete-button:** single accessible name and primary-button-only hold ([ed981a5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ed981a592fbf0e05eac4ced73cb1828534fc5fab))
* **image-trail:** ignore empty images and use a fresh container rect ([f90b45d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f90b45d00caf03fdf46a88f605b1ef8594311e6a))
* **live-activity:** do not report aria-expanded on the Close action ([4410bf6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4410bf6b99eb27d4a19562b420d8ad75ca8f7a4f))
* make danger menu items readable when highlighted ([bd0f426](https://github.com/Dinil-Thilakarathne/sona-ui/commit/bd0f4264ec99aa4d29028768152996028403631f))
* **marquee:** render the measured copy count and pause on focus ([8a35f4c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8a35f4c5afee6524f4dbfa1dbf2025b4e1ca1d58))
* **physics-scene:** keep bodies inside on resize and allow touch scroll without drag ([88a5ae7](https://github.com/Dinil-Thilakarathne/sona-ui/commit/88a5ae7bcc23340c540f2eb416e07b8fb59c98ac))
* render real demos in the smart-overflow and swipe-action-row playgrounds ([1f7dd0d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1f7dd0dc971dbd2df0bdbeec9fdd99e7bf9413e3))
* render saved theme on the server via cookie ([ed41212](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ed412121b99a1acd6939fd2ffe5abd1a73dacb51))
* return 404 for hidden component docs on every route ([bdff68e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/bdff68eaef451c4f23b6b4207dd219e20c19df08))
* return animated switch thumb to resting position after drag ([0800bf9](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0800bf9a73b16237b7a25354bc2648a9aba22611))
* **ripple-button:** default to type=button ([ec652dd](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ec652dd50a724e3337a6714cdbe617d36b0d6ed3))
* **search-select:** name the trigger and scan it in the a11y check ([3d2d181](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3d2d1812b5ba82469fce260e7e7577d4d4628fb2))
* **seo:** drop retired component docs from the sitemap and mark them noindex ([f21ee25](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f21ee253d424d2a0676221868eee5cd401d155a3))
* **showcase:** card previews for swipe-action-row and physics-scene ([2de8b73](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2de8b733e81475ee86314641e88daa60097491c1))
* **smart-overflow:** contain the measuring row and add a menu exit animation ([1ec110d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1ec110d38139f1d9cfa07fad65260b03eb92577c))
* **smart-overflow:** give the demo a draggable, keyboard-resizable container ([cdf4f07](https://github.com/Dinil-Thilakarathne/sona-ui/commit/cdf4f078e513e1a650917227173311de65fe831c))
* **smart-overflow:** keep the demo from resizing below its pinned action ([5ec9c0e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5ec9c0e6629cf13c0fbf989d09fbd6329ba4db6e))
* **smart-overflow:** pin primary actions so they never move into the menu ([83dd1ec](https://github.com/Dinil-Thilakarathne/sona-ui/commit/83dd1ecf6f4645796749c0f0dfbfa7a0e3c12a05))
* **smart-overflow:** render the resizable demo in the docs playground ([42d04e5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/42d04e515051c2585d2e5c23dc8700b0c2bb03e8))
* **spinning-text:** export SpinningTextProps ([750c965](https://github.com/Dinil-Thilakarathne/sona-ui/commit/750c965cab364c8e47cb77156ec233948a6fa7bc))
* **split-text:** re-run when start, autoSplit or markers change ([6e77658](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6e776588c09f056bd41290ecf0c2199399c667cb))
* **stagger-text:** expose text with sr-only content instead of aria-label ([2dcc880](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2dcc880fc333fe6b8118487624272e006cd737b8))
* **stepper:** restore forceMount as always-visible and add keepMounted for hidden state ([d26d0fa](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d26d0fac4d45e1685cae0046c1505d5630748a35))
* **stepper:** use aria-current only and hide force-mounted inactive content ([a5fe5f5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a5fe5f548e20bc5cb7ac7738f79c016cfbc234a3))
* **swipe-action-row:** full swipe left deletes instead of flagging ([477d679](https://github.com/Dinil-Thilakarathne/sona-ui/commit/477d67906e6ead8e18a2b61c1cbc9fd467bff31d))


### Features

* add copy-and-use dependency closure check ([b16a3e5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b16a3e5df51a5e2aa63db96ecabbf59eb8064ffd))
* add fan-menu with press-slide-release selection and a responsive fallback ([0fd47a4](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0fd47a4d3ef67ae937007dcfd47c00d4a9bf9a01))
* Add Matter.js Physics Scene and widget interaction prototypes ([a460b1f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a460b1f763b252ef7f36a48eab30210b38d56c06))
* add reel studio and render script ([68bb718](https://github.com/Dinil-Thilakarathne/sona-ui/commit/68bb71818d03b9fadff9cdaf4671241e2145f97d))
* add Search Select, a searchable single select on Base UI Combobox ([c2cb64b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c2cb64b756cfeca051026af5ef1830a14652e82a))
* add sona-collapse, a shared interruptible height collapse ([d8e4b17](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d8e4b17f40219f496cd7ed1dc64c744ba3570763))
* **arc-carousel:** add a focal-circle carousel with thumbnails on a curved track ([9789d50](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9789d509599ceb4e1209ce78fa9e128459d59426))
* flag undefined CSS variables in the closure check ([a49ff55](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a49ff553afcb5a9f0fa00cb4222028e3336f9b18))
* list activity-graph, smart-overflow and live-activity ([9031e71](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9031e716500542b41c260be49ed2635f8a372039))
* list animated-checkbox, swipe-action-row, circular-dock-menu, fan-view and stepper ([1ed0e59](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1ed0e59180fac1eeb1c46cc3ec7e04141187b025))
* **physics-scene:** add positioned bodies to demo and playground ([564cf30](https://github.com/Dinil-Thilakarathne/sona-ui/commit/564cf3059b2da7b35e89b9b0e0ed50cac3df5e37))
* **physics-scene:** referenceWidth scaling and start once a size is reported ([ac94727](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ac9472788d4f1ab384dbfadb514add2272986ea0))
* **radial-card-marquee:** add compound Track and Card API ([73ed8bf](https://github.com/Dinil-Thilakarathne/sona-ui/commit/73ed8bfd15b966a897c92b21a64fe5ead879c2ff))
* **search-select:** swipe-to-dismiss bottom sheet on Base UI drawer ([16c05c3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/16c05c31f41c6dc2d25e2100421f342399522991))
* **sona-theme:** add motion tokens with drift test ([517e593](https://github.com/Dinil-Thilakarathne/sona-ui/commit/517e593943cf58c252533486545d3b2e88e1feb9))
* **stepper:** step handoff with status, collapsing summaries and focus handoff ([a95fb42](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a95fb42292e121297f8940534bb00d7ad8b8b494))
* **swipe-action-row:** removal slot that collapses the row and leaves an undo placeholder ([7891b48](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7891b48b35866ca79599c9ae4e2f636a2a65de6c))


### BREAKING CHANGES

* animated-checkbox is removed. It was a 79-line wrapper over Base UI Checkbox with a drawn checkmark, in a space with many equivalents. Existing copies keep working; the registry entry no longer resolves for new installs. The stepper has its own drawn mark.

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01Aft2TyH7sS3ECFvVLCStSC
* circular-dock-menu and fan-view are replaced by fan-menu. The old arc is layout="arc" (default) and the old fan is layout="fan". Registry entries for the old names no longer resolve for new installs; existing copies keep working.

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01Aft2TyH7sS3ECFvVLCStSC

# [2.28.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.27.1...v2.28.0) (2026-09-29)


### Features

* Add motion lab and new animated components ([ee3129a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ee3129a3f5256f3f816cbbe102797fa2394b4db4))
* Add seven accessible, animated UI components and star history API ([fd923c2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/fd923c2bd2fb0a00e703155c7c25f9f37c2a15b0))
* Add Tracwell sponsor and enable sponsor section ([8afd04e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8afd04e795d3167f40452d0e639f58321e0c1067))
* Add Vercel as a project supporter ([814ea0a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/814ea0af92cfdb412f0a820d744ccbebb69c85ad))
* Expand agent resources and refine component demos and analytics ([63dc1a5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/63dc1a5d20e3b7f0b938bf00961b75f3bfdc19c4))
* Retire outdated registry entries and update marquee behavior ([02d02b8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/02d02b8845e7e965dfaf68c77907646ff7bb52d0))

## [2.27.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.27.0...v2.27.1) (2026-09-15)


### Bug Fixes

* Update sponsor slots and section borders ([4caa20c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4caa20cc4a41372481e4b3b821d153448852d50b))

# [2.27.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.26.0...v2.27.0) (2026-09-15)


### Features

* Add Tracwell to landing page sponsors ([32792da](https://github.com/Dinil-Thilakarathne/sona-ui/commit/32792da542cab09f136751397291e2e13f5e4f48))

# [2.26.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.25.0...v2.26.0) (2026-09-13)


### Bug Fixes

* Add animated checkbox and update component styling ([1226178](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1226178d2ad54bbd22bc25387cbba33139235d35))
* Add animated checkbox documentation and metadata ([6a16183](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6a16183e83effa28de0507ebacc46466e64d3d25))
* link copy ([b1e82e0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b1e82e05ac50dac3483fb6ed6b8aa37c1674d169))
* Refine documentation layout and sharing UI ([71b94fd](https://github.com/Dinil-Thilakarathne/sona-ui/commit/71b94fd69835a341698fc277878e454562d7e400))
* Update MorphSurface demo backgrounds ([43dc428](https://github.com/Dinil-Thilakarathne/sona-ui/commit/43dc428e035f584488a36ee0306cb23413010608))


### Features

* Add component registry and documentation system updates ([61f67b5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/61f67b59bb2bc18f44ed0fb0b31b054dd70df015))
* Refine site grid and component navigation ([98771d5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/98771d59f24d641e524f9f4c0788451fd03c3913))

# [2.25.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.24.2...v2.25.0) (2026-09-06)


### Bug Fixes

* **accordion:** remove ignored variant prop from AccordionItem ([3a15b2e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3a15b2e2e614515daa77ea4e4173a2078927cb07)), closes [#58](https://github.com/Dinil-Thilakarathne/sona-ui/issues/58)
* **action-rail:** Animate rail exit on dismiss ([7e42a7e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7e42a7e46072b5cfaab601277d3e6b7c3834aabf))
* **activity-graph:** keep the leftmost month label ([bfa9b42](https://github.com/Dinil-Thilakarathne/sona-ui/commit/bfa9b426ee44ce49ba4c7b4a0bbe8bb14dc82735))
* **animated-tabs:** keep indicator in sync with controlled value ([7ebb2cf](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7ebb2cf9725628927ba6772ec289a7789f7ccabf))
* **api:** re-point /api/read-file to in-repo registry sources ([cadc7c1](https://github.com/Dinil-Thilakarathne/sona-ui/commit/cadc7c169d047d3a40ccae8310c9b978f5e2d0c8))
* **code-block:** copy marker-stripped code when showDiff is on ([9cde881](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9cde881e5f680b674ac7cb5e128e237b9c39f606))
* **docs-focus:** Strip @sona-ui/ namespace resolving registry deps ([5305454](https://github.com/Dinil-Thilakarathne/sona-ui/commit/53054544e447605f72bacbf9a1093f7da04f5774))
* **expandable-tabs:** forward full motionConfig to MotionConfig ([8bda9ee](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8bda9eeecf1a79bc1dfe7aff106711d78581b359))
* **expanding-action:** prevent trigger clip during close animation ([df6cf1f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/df6cf1fa0ebd66773e90672c853b8e8a8eeb9f8e))
* **fluid-slider:** Gate drag threshold to track presses only ([54f2828](https://github.com/Dinil-Thilakarathne/sona-ui/commit/54f2828155f2e3154625d27808b2f035fee1a90c))
* **fluid-tabs:** snap indicator on keyboard activation ([ccaa1ca](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ccaa1ca2b3434349c419b71687c8398a8b3e5ab0))
* **hold-to-delete-button:** cancel keyboard hold on focus loss ([490b46b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/490b46b8fb26e8bdf3730bc7d7a266cf027ba06f))
* **landing:** repaint FireFrame on resize in reduced-motion mode ([3290a60](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3290a60baa665b7286dd13f539e277fceba90993)), closes [#80](https://github.com/Dinil-Thilakarathne/sona-ui/issues/80)
* **link-preview:** compose consumer handlers and merge className ([bfb487b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/bfb487b5e0c3a78955602a5a70ce3944446e724e))
* **magnetic-button:** re-zero pull on leave so button returns to rest ([a63452d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a63452de6ad0b0c0548f97d2c31ca5677101307f))
* **metadata:** emit per-route canonical and og:url on non-doc pages ([ee9232c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ee9232c8567caa1ec649c78df860f68d193c9f6d))
* **opengraph:** register all Helvetica Neue weights in OG image ([4646d6b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4646d6b41153db8851313c714f56af2a565c6de0))
* **playground:** make expandable-tabs tab clicks switch the active tab ([e20d166](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e20d1666229171d8954034d08d26f550378e47ec))
* **proxy:** fall through multi-segment docs paths to route handlers ([a30747a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a30747a7bb5362054b9f8f7baf04886906fc207d))
* remove conflicting border-red-300 in component showcase prototype ([ef8f22c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ef8f22c060973e1eae615633d8d73e119f2ca25d))
* **ripple-button:** add disabled styling and suppress hover cursor ([a59044a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a59044a9bf36e062fede980ad3fcfd2f623676d2))
* **split-text:** stop entrance reveal from replaying on ancestor re-render ([4a71a79](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4a71a799da662182fde5744efd815b57bb16564d))
* **spotlight-card:** reset glow when re-enabling disabled state ([ad5f64a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ad5f64a5d027aff06db1902b781c21c47cef8618))
* **stagger-text:** split by grapheme cluster so emoji render intact ([db252d3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/db252d32a29ef5607c57f13df9ca877c5b6529cb))
* wrap positive drift on scroll-up in Marquee for left/up directions ([60588be](https://github.com/Dinil-Thilakarathne/sona-ui/commit/60588bed4a44fe41539103c8504add08df3c9e8d))


### Features

* add live activity component ([83fe438](https://github.com/Dinil-Thilakarathne/sona-ui/commit/83fe438c54940220b2aac0b89323f062cf7dcea4))

## [2.24.2](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.24.1...v2.24.2) (2026-09-04)


### Bug Fixes

* layout padding ([c90be1e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c90be1e81d28d53c8aa608860c1bba6e64d4ec86))


### Performance Improvements

* reduce request overhead ([eddaa9a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/eddaa9a03728723e1bb62c82d5b7154336f44b20))

## [2.24.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.24.0...v2.24.1) (2026-09-04)


### Bug Fixes

* opimize cache ([06ee4ca](https://github.com/Dinil-Thilakarathne/sona-ui/commit/06ee4cad33bdf22ff58f303e4e6abefc6b39f47c))

# [2.24.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.23.0...v2.24.0) (2026-09-04)


### Features

* refine interactive registry components ([52936dc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/52936dc1c4bf465d731760a51c15afa3fd48f9b6))

# [2.23.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.22.4...v2.23.0) (2026-09-04)


### Bug Fixes

* remove legacy cli-tool ([59c2eee](https://github.com/Dinil-Thilakarathne/sona-ui/commit/59c2eee56e50cc4156c9cd7ad821a6a53100b7ce))


### Features

* add circular context menu and migrate domain ([7b36d0d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7b36d0d0428de5acefb07ca061dd0898863d2908))

## [2.22.4](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.22.3...v2.22.4) (2026-09-03)


### Bug Fixes

* dependabot actions ([6a88e07](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6a88e07af2da69b1631ae9d2538c3771536e6e65))

## [2.22.3](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.22.2...v2.22.3) (2026-09-03)


### Bug Fixes

* expanding actions animation ([5aeb1e1](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5aeb1e1e5e5bf0f0e1a6b9c4652f5c592be3ef96))

## [2.22.2](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.22.1...v2.22.2) (2026-09-03)


### Bug Fixes

* Add Smart Overflow component to registry ([c210ebb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c210ebb419e949f4724d03e5cf6a60d18cd30491))
* request-optimization ([d491492](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d491492f2a80d24dee518fcbaf036c7e815779a3))

## [2.22.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.22.0...v2.22.1) (2026-09-03)


### Bug Fixes

* Refactor ExpandingAction component layout animations ([362f8b7](https://github.com/Dinil-Thilakarathne/sona-ui/commit/362f8b7e4446f8bdc48377d978eb010acf86b66e))
* Update changelog with recent release history ([89ae317](https://github.com/Dinil-Thilakarathne/sona-ui/commit/89ae317da136b05e2e5edc87b9dddbe34505e1ae))

# [2.22.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.21.0...v2.22.0) (2026-09-02)


### Features

* update agent registry ([e92402e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e92402eb5a5298e230e9cb148e3122836d424da7))

# [2.21.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.20.1...v2.21.0) (2026-09-02)


### Bug Fixes

* Add className support to focus layout components ([b9cb2d6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b9cb2d62fac6b267883054f41c025e8ec3c4bcf6))
* Refactor landing hero and update documentation ([9279fd8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9279fd82e0b8d09d59b7af44eb49e4b96065f958))
* Remove source digest from agent manifest and resources ([d912801](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d9128010f61667e8b45a35f22fe01cad28a9ed93))
* Remove source digest from agent manifests and documentation ([585fee3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/585fee3f34e623b74ef03e714c04e9b376ff1b5d))
* Update source digest and sort directory files ([396444a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/396444aeae49e7ffc9934a82d6f9cc6b67d79582))


### Features

* Implement agent resource freshness protocol ([24644fb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/24644fb9eb8a7db048bc17602120f286613542ef))

## [2.20.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.20.0...v2.20.1) (2026-09-02)


### Bug Fixes

* remove source digest ([#90](https://github.com/Dinil-Thilakarathne/sona-ui/issues/90)) ([30a168c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/30a168c59a111b340b08156e90a3ded34d01d256))

# [2.20.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.19.6...v2.20.0) (2026-09-02)


### Features

* Refactor landing hero, enhance layout components, and implement agent protocol ([#89](https://github.com/Dinil-Thilakarathne/sona-ui/issues/89)) ([7a2f38d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7a2f38d3b7e0eec40d43e7fc03cfbc31e4b8f115))

## [2.19.6](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.19.5...v2.19.6) (2026-08-31)


### Bug Fixes

* Update documentation styles ([1e97d40](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1e97d4026db8593bf6007f0cb81a832efcc2ed0b))

## [2.19.5](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.19.4...v2.19.5) (2026-08-31)


### Bug Fixes

* hydration and improve responsive state management ([d69bc37](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d69bc375a4a770c6e87d6cd0ff157a2a2102d2e5))

## [2.19.4](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.19.3...v2.19.4) (2026-08-30)


### Bug Fixes

* Implement editorial changelog layout and GitHub link ([4022cc1](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4022cc119e06d14ff30291b6372973d69c9f1443))

## [2.19.3](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.19.2...v2.19.3) (2026-08-30)


### Bug Fixes

* preview container height in docs shell ([a1edf1f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a1edf1f790dd507a21a90d667a5b58cad1ca78a0))

## [2.19.2](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.19.1...v2.19.2) (2026-08-30)


### Bug Fixes

* Update CTA link to point to components page ([46d9985](https://github.com/Dinil-Thilakarathne/sona-ui/commit/46d9985ea5233b9bd299fa9fa3bade7776878f3a))

## [2.19.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.19.0...v2.19.1) (2026-08-30)


### Bug Fixes

* Update header navigation padding and changelog ([045bae7](https://github.com/Dinil-Thilakarathne/sona-ui/commit/045bae70b12248125278dbd8e5530909cc9d4829))
* Update hero button link to components page ([3c7ab63](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3c7ab633ee35d32644eb5151ad5414d07532a265))

# [2.19.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.18.0...v2.19.0) (2026-08-30)


### Bug Fixes

* Add border radius to docs focus panels ([4885b90](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4885b9001f4ba59297b06abf954c3d9a8dd7ad5d))
* Add data-component-preview attribute to preview container ([9bf9051](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9bf9051801f98570c5499320a0c7f5bfe8c0580e))
* Increase font size for sidebar navigation items ([2a80485](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2a80485d1963d2947789c7639fbbf25ab2eefd8d))


### Features

* Add component showcase page ([b6012be](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b6012bebdec0080ca71c34d1f6e637ac2c680a38))
* Add LandingFooter to components page ([6e9c264](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6e9c264df1125efc6a099772f7ce77e365d57b23))
* Add smooth-shadow-ring utility and component documentation shell ([da82f5c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/da82f5c2482ceaf7c22f2c6231266b494325eaa5))
* Refactor docs and site infrastructure ([fdddacc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/fdddacc397f9a03cee92ffc1af05af4ed9f59e3a))
* Refactor landing page and update dependencies ([44cbd14](https://github.com/Dinil-Thilakarathne/sona-ui/commit/44cbd146f0b2a5f05e8962abecc9b1a6388a9def))
* Refine theme colors and UI component styles ([3c97c76](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3c97c76bc6d71642cabba77f12769e6814da5aca))

# [2.18.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.17.0...v2.18.0) (2026-08-02)


### Features

* Add Avatar Showcase and Lightbox components ([2cae817](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2cae8171ff0384cb7b0ab4cebbada026a3397483))
* Add Expanding Action and Fluid Tooltip components ([84cdba6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/84cdba697449f70654f19a71056028f196bf0b55))
* Disable Lightbox and Avatar Showcase components ([9a1493d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9a1493d7e329052a57cfe75964bfd93da028bea6))
* Update Sona UI agent skill content and documentation ([818d036](https://github.com/Dinil-Thilakarathne/sona-ui/commit/818d036c4be9cc8d535d341aca3ac14823f301fe))

# [2.17.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.16.1...v2.17.0) (2026-07-30)


### Bug Fixes

* Refactor HoldToDeleteButton with improved animations ([c940962](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c94096238f5d2158a4017e5ad0b0c01a93553e16))


### Features

* Add animation audit and prototyping agent skills ([06aa237](https://github.com/Dinil-Thilakarathne/sona-ui/commit/06aa23772fc3ec1013e839c6da17195896e0e519))

## [2.16.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.16.0...v2.16.1) (2026-07-27)


### Bug Fixes

* Remove InteractionPreview from social image component ([f2a1796](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f2a179672c0f94157d396f410a70a8d61677dc90))

# [2.16.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.15.1...v2.16.0) (2026-07-27)


### Features

* Implement dynamic OpenGraph and Twitter images ([374e68b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/374e68bb806b06c0e2c001979400af414386753c))

## [2.15.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.15.0...v2.15.1) (2026-07-27)


### Bug Fixes

* Refactor registry to use package-based dependencies ([74799ef](https://github.com/Dinil-Thilakarathne/sona-ui/commit/74799efec32591d6d137f609621f475476bc0100))

# [2.15.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.14.0...v2.15.0) (2026-07-27)


### Bug Fixes

* Add content collections build step to typecheck ([b3bd00a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b3bd00aed7a5fa0c824d1eaaf4da5d731d8fca18))
* Add hover cursor pointer to dialog buttons ([01d3daf](https://github.com/Dinil-Thilakarathne/sona-ui/commit/01d3dafd64ffadbcfd622994a0d812bb1d7eeab5))
* Enhance search UI animations and update mobile components ([ae1fd09](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ae1fd094ee4240ba1ca3f505fee784afd1997b46))
* Refactor landing page and update component navigation ([be76c02](https://github.com/Dinil-Thilakarathne/sona-ui/commit/be76c02af1e5023e7555e8f687a1fc34b60c5fba))
* Refine SectionRail animation and layout ([d055669](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d05566975207c8b557188d0369d88e365243de37))
* Remove component audit document ([76c626f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/76c626f87e2020a72d53d4dcb4b7c8d2dcd6066d))
* Rename animated-button to button in accessibility script ([3bcf5c3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3bcf5c37940598e285e22146fa4d940563f838c6))
* Update primary foreground color to support light-dark mode ([8204e46](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8204e4678e03d0c7624bfac44d7e2f305cb72188))
* Update project description in package.json ([101e7a3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/101e7a33d9de21f0f33407b56cf77eb5402e103f))


### Features

* Add ActivityGraph component and GitHub contribution integration ([69b9bcd](https://github.com/Dinil-Thilakarathne/sona-ui/commit/69b9bcd087b243a68e0fb1914002a0425b2f525f))
* Add agent documentation and skills ([b630f4a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b630f4a5ff1ec446ede746198d06d27b6578e55f))
* Add documentation navigation and table of contents ([f878900](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f87890010bdce3635f0024eefc59b42dd1223ff0))
* Add Fluid Slider component ([66c8cec](https://github.com/Dinil-Thilakarathne/sona-ui/commit/66c8cec0b6ca03162e089088db4050090d1e623e))
* Add hover scale animation to Button and remove volume control ([3f08612](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3f086123f32e848bf8104b50fc170d28bb0ead1c))
* Add Image Trail and Split Text components ([9f5641b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9f5641b2ed65dede4de9ddc8e833ee69fb2c26fd))
* Improve AnimatedDropdown and internal component styling ([f1b16f9](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f1b16f9e90648c567195ba76630c42863a922dd6))
* Refactor codebase and update dependencies ([5530910](https://github.com/Dinil-Thilakarathne/sona-ui/commit/55309109176d3cbe5ea983464233357e5a819490))
* Refactor components and add new UI suite ([77d4cc7](https://github.com/Dinil-Thilakarathne/sona-ui/commit/77d4cc79f5d60d97a9e66deb99cdfd440cb8bcb4))
* Refactor landing page and UI components ([fae1ae9](https://github.com/Dinil-Thilakarathne/sona-ui/commit/fae1ae9e507e9181e9c706077aaddc8b945cf9dc))
* Refactor registry path aliases and add local build script ([22f1fc9](https://github.com/Dinil-Thilakarathne/sona-ui/commit/22f1fc900edc8e3e15105b371b3b1a25160f30f1))
* Refactor registry to Sona UI standard ([4697f62](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4697f62a8617541d989ed81b76b5f81bdc52f14e))

# [2.14.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.13.0...v2.14.0) (2026-07-06)


### Features

* **comp:** Add Dot Orbit and Mesh Gradient shader components ([e3041e2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e3041e2156e4e631d8cebf05658fd33cf95f0ee5))
* Refactor codebase for consistent import formatting and style ([29fb151](https://github.com/Dinil-Thilakarathne/sona-ui/commit/29fb151d324aff28d557c36fedb4ee98ac43cd9a))

# [2.13.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.12.1...v2.13.0) (2026-07-03)


### Features

* add animated accordion variant and preview example ([28104ee](https://github.com/Dinil-Thilakarathne/sona-ui/commit/28104ee59a8647cb3b4c3e3abd749fe6eba6a1bb))
* Add playground registry and auto-generate component prop types ([84da3fb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/84da3fbc1956c16368b75792d895757f2904a0bf))
* Add Spotlight Card component and skill documentation ([02f1ef9](https://github.com/Dinil-Thilakarathne/sona-ui/commit/02f1ef91bedc42ded26ecf068d8aaacf0981817b))
* **comp:** Add circular dock menu, fan view, and hold-to-delete ([e70fff8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e70fff83f990f84dc2d806175a4080dafc8af6d0))

## [2.12.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.12.0...v2.12.1) (2026-02-09)


### Bug Fixes

* update simili bot configurations ([a8c1a01](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a8c1a0171444a4ccfdcac9a99291ccdbd26cb328))

# [2.12.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.11.0...v2.12.0) (2026-02-07)


### Features

* Add apple-touch-icon and update Open Graph image. ([228e73a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/228e73a911537fab0ddf91d42efc856e77e74fc8))
* Implement chat history display and management with feature flag control ([59ea2b8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/59ea2b8d28df27c6d86155c852afa105366c1565))

# [2.11.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.10.0...v2.11.0) (2026-02-07)


### Features

* Add Simili bot configuration and workflow for automated issue triage. ([1bba8f8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1bba8f8f19be791a46314eb35667781bfe454e7e))

# [2.10.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.9.1...v2.10.0) (2026-02-04)


### Bug Fixes

* add theme provider ([#50](https://github.com/Dinil-Thilakarathne/sona-ui/issues/50)) ([654ac1c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/654ac1c734179f4a605cffb18c99b72549f6c871))
* duplicate files property ([8c59432](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8c594327405f39bd59eaee5f343fa95e1270be62))
* file naming issue ([6320a1a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6320a1a823ed9b41309dc364b3e1cc85bea36004))
* file naming issues ([fb56b6b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/fb56b6b87b1301f1c67f00758ee71398c620f7e0))
* improve sidebar layout ([#46](https://github.com/Dinil-Thilakarathne/sona-ui/issues/46)) ([c99249b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c99249b1b687ba9e966d7de1449f519f2a0b12a4))
* update core dependencies (fix CVE-2025-55182 issues). ([5a11917](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5a119171ec6ac4ccdd183f4bb6b358dc673860e6))
* update sidebar ui ([a15250d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a15250d57d19c30f9da5ad61588d9f6f812eca77))
* update site header ui ([#52](https://github.com/Dinil-Thilakarathne/sona-ui/issues/52)) ([d1fe0b0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d1fe0b0b02e4d77f6fda2752c254a40718d8f9b1))


### Features

* add component registry json files ([54af9a5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/54af9a5bcdeaff3b72a0492f08e799cf50fc4cb5))
* Add shadcn/ui registry integration with a new build script ([02788b0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/02788b06e9ca78141a8744f3b0a1f844cd6d2465))
* add site get started pages ([6b84ae8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6b84ae866847400328c330835a396e267869333d))
* add variants to `ScrollUpButton`, introduce a "Get started" button to the Hero section with updated text animations, and remove the "Documentation" navigation link. ([9bd21f8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9bd21f8661e4b6af684cd7ef2e3f1a09338d8fc1))
* Enhance theming with centralized CSS variables, update component installation to use named components, and remove CLI documentation. ([227989e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/227989e72df8e9e4ac34826dcca69595ce1d6670))
* implement global documentation search with command palette functionality ([6f0e601](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6f0e60164f6da9397438fbedcb9c141428719f25))
* impllment internal code block component ([b18f5b5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b18f5b5a7ddee000a151761cf8a07aa1561aefbe))
* migare camel case file names to the kebab case file naming ([b89c17f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b89c17f69958be226f4680b798bc297bbb7090c6))
* refactor code block styling. ([11fb8fd](https://github.com/Dinil-Thilakarathne/sona-ui/commit/11fb8fde072b7cd61e9d5f20e3f7aca3729d1511))
* update accordion comp ([e0f33a3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e0f33a3ff39c0542691f43c1885961a4e7e68a7a))
* update internal layout and style ([a2e31a1](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a2e31a131a4aeb1ccd3f7c6ee3a094224584956e))
* update library registry ([8e7779a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8e7779a04d59d5a85917b0d2a355acd355f71c56))
* update mdx content ([6912db9](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6912db99843ce4ac8a7df0afcb96695d16b04268))
* update registry prebuild command ([9e642ee](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9e642ee89d9dd7a75756f16f75ac69826141f8df))
* update site core ui components ([8c55932](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8c5593232b77671658022b79943159c4a9bbda88))
* update site styles ([a3efc0e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a3efc0ef98530f16434804c4a5482cbf3e5ebab3))
* update system config ([b39038c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b39038cd0a42bbc5b50c3b59cfe5caccd0474909))

## [2.9.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.9.0...v2.9.1) (2025-12-03)


### Bug Fixes

* improve site ui ([#55](https://github.com/Dinil-Thilakarathne/sona-ui/issues/55)) ([7788b5b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7788b5bcb1fcf829ffba0a1e50e3237727dd62f9)), closes [#46](https://github.com/Dinil-Thilakarathne/sona-ui/issues/46) [#48](https://github.com/Dinil-Thilakarathne/sona-ui/issues/48) [#50](https://github.com/Dinil-Thilakarathne/sona-ui/issues/50) [#52](https://github.com/Dinil-Thilakarathne/sona-ui/issues/52) [#53](https://github.com/Dinil-Thilakarathne/sona-ui/issues/53) [#54](https://github.com/Dinil-Thilakarathne/sona-ui/issues/54)

# [2.9.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.8.0...v2.9.0) (2025-11-30)


### Features

* add documentation searching feature ([#41](https://github.com/Dinil-Thilakarathne/sona-ui/issues/41)) ([4905767](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4905767635cb61abbcce29b9b0c13d63f14e9b93))

# [2.8.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.7.1...v2.8.0) (2025-11-23)


### Features

* add GitHub issue templates for bug reports, feature requests, and UI component requests. ([a3bd0eb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a3bd0eba35e352caacd188761d2ea1e43a650719))

## [2.7.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.7.0...v2.7.1) (2025-11-17)


### Bug Fixes

* remove ThemeProvider wrapper for cleaner layout structure ([d0ee8d6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d0ee8d604121380c9ec7686db871811ef1e34dfd))

# [2.7.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.6.0...v2.7.0) (2025-11-17)


### Bug Fixes

* add background color to Header component for improved visibility ([b047556](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b047556cb42083dd0af3e8256b9cd1fe309aaa5d))
* add missing border class to CodeSyntaxHighlighter component ([e268d3a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e268d3a4637237b13bae05cd9261253fba1f2768))
* add missing border class to ComponentWrapper component ([384596f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/384596f4a3ff72c179122b25cd7a6529fe9d48fb))
* correct color background value in globals.css ([2d768d0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2d768d09b3bb6a8c2ed582674c6e2b70f134d3d0))
* correct primary color values in globals.css for consistency ([ded6f8d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ded6f8d6ce72853f53d997e838a695cadefdedaf))
* remove redundant border class from Header component for cleaner styling ([ca18d20](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ca18d20102dab3a141b438f8359d7e56a89dcf65))
* remove redundant class names for improved readability in CodeSyntaxHighlighter, ComponentWrapper, and MDXComponents ([8313ece](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8313ecee5f9bbcf4627b2b8a4145c0acd6af3c6e))
* remove unnecessary heading from DocClient component ([acf0e70](https://github.com/Dinil-Thilakarathne/sona-ui/commit/acf0e700b3bb33ab0685ad81a0263744cdd22e8b))
* remove unnecessary text color class from ProfilePopover component ([23093bc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/23093bc7cc72295f56ba8a9afa19169b6b7a5a7f))
* remove unnecessary uppercase styling from StaggerItemSegment component ([3b9a5bb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3b9a5bb5c4de3b6a94da179c05e65cd941f2b384))
* update border classes for consistency in MDXComponents ([20ae9b0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/20ae9b0eca22016bbbd92cd57d29690efec497d3))
* update Hero component heading class for improved styling ([df89bd6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/df89bd6dcfc36acd9a7ec0138ad162f44ad2a695))
* update navLinks for consistency and clarity ([c6c9907](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c6c9907e8d4ab98bada9dfd4fdaf1c4d801d94c5))
* update tsconfig.json for improved formatting and jsx option ([c73359e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c73359e8139d2ffe195e5a9e33423e1fe9b8d585))


### Features

* add comprehensive CONTRIBUTING.md file with detailed guidelines ([71ae46d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/71ae46d649a955805739d0cc68b6c638d969ac52))
* add GSAP and GSAP React dependencies to enhance animation capabilities ([93fe628](https://github.com/Dinil-Thilakarathne/sona-ui/commit/93fe6288cf6c145335600ab349829f652915728c))
* add InfoCard component to display component and category counts ([674b6e4](https://github.com/Dinil-Thilakarathne/sona-ui/commit/674b6e47b0f573d1f7df40382e191022e46a6008))
* add new custom ui component ([0b5724e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0b5724ee128cf3a1f858ea614d724b9b8ee474de))
* enhance SidebarLink and StartCount components with improved styling and animations ([47a9f3d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/47a9f3d329412514ff63849fa472e8c402a6d7e2))
* implement DocsLayoutShell component and refactor ComponentLayout for improved structure ([8aa43c1](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8aa43c13a603303069de638f606e1d49e21efa01))
* implement GSAP animations in Hero component and refactor layout for improved structure ([951a16f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/951a16fb6a820d4bf9efe2f9d98b70fb4ae99d89))
* integrate GSAP for animations in FeatureGrid and refactor layout for improved structure ([433cf42](https://github.com/Dinil-Thilakarathne/sona-ui/commit/433cf42e1d99720b2b875ff987e6a18638377ef6))
* update FeatureGrid component with improved link styling and import adjustments ([ec7d75f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ec7d75fdd14bfef99209d26ef0bbbe8bed31b7ec))

# [2.6.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.5.1...v2.6.0) (2025-07-24)


### Bug Fixes

* add gradient background utility and keyframes for animation ([9bc248a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9bc248ae5eaee5f3a38fd2be217a0c80d4ac7eb5))
* clean up Hero component markup and comment out unused HeroGrid import ([f05df2c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f05df2c9ac16ec4b7922c6a04adfbfc2d967c4f9))
* correct import of ReactIcon in index.ts ([faa67ea](https://github.com/Dinil-Thilakarathne/sona-ui/commit/faa67eac976c5af2a593d51f76d572d124e2301e))
* correct typo in ReactIcon import in Marquee_ex.tsx ([2865c01](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2865c01809c734189877e3a73a7cdfd13ebf51fa))
* reorder clashDisplay import for consistency in layout.tsx ([23040aa](https://github.com/Dinil-Thilakarathne/sona-ui/commit/23040aa2d22309a356de388a3fd84434eccc2345))
* streamline markup and remove unnecessary uppercase styling in StaggerText component ([0d122b4](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0d122b48fc79f91a2ea3b5164468a4d1b29b99b5))


### Features

* add BgGradient component and integrate it into Hero section ([508e999](https://github.com/Dinil-Thilakarathne/sona-ui/commit/508e999703bf88d12e17aa69829d0cd04d299f0a))
* add ClashDisplay font files and update font import structure ([2f80d8a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2f80d8ac036e7a49343b87d906a78516f6f421d8))
* add FeatureGrid component to showcase technology stack with buttons ([b890790](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b890790b679ab1677ef9d6ed047d07f8f6b9cce1))
* enhance FeatureGrid component with dynamic component and category counts, and improve layout structure ([75047ec](https://github.com/Dinil-Thilakarathne/sona-ui/commit/75047ec404fc301728dd2f367fee6f59d47a04b7))
* enhance SVG icon components to accept customizable width, height, and className props ([1b63bcc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1b63bcc31b1aa7a684cc68176cd394478c18f721))
* implement FullWidthText component for responsive text sizing ([a57d87e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a57d87eec340451a4cad5b860f390e6748487d32))

## [2.5.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.5.0...v2.5.1) (2025-07-01)


### Bug Fixes

* add packageManager field to package.json ([cb05e2f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/cb05e2f2b4d305c5504f831759da84e60efa8042))
* add type annotation for variants and improve import statement in StaggerText ([9ba0b62](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9ba0b6272bea31d3c3af3eb342bc011fbf3db0e0))
* clean up imports and remove unused MotionConfig component in BubbleUpButton ([aece12d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/aece12d045d642b2723a0cc756228aef8ffc4ff9))
* enhance type safety in StaggerText component and simplify clipboard handling ([dd1ccce](https://github.com/Dinil-Thilakarathne/sona-ui/commit/dd1ccce87ae05346fbf0111ddd2793eb287966b3))
* enhance type safety in StaggerText component and update default element type ([b761811](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b761811da1051af959495f0f27652e05be9e678c))
* improve type annotations and formatting in SpinningText component ([d458ec5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d458ec5700ab46f97f4305bfb0022d765d07053c))
* refactor StaggerText component for improved type safety and performance ([ac07346](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ac07346ac8bc3bffc67d4eb841cd9a77b661361c))
* update default element type in StaggerText component and improve type definition ([5233e6c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5233e6c3de7aa129193eef2cfc1801207884ba20))
* update transitionConfig to motionConfig in ExpandableTabs component ([070b62f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/070b62f2248c95efe6f72a2b0c95b210a9ffee95))
* update transitionConfig to motionConfig in ExpandableTabs_ex component ([25e6853](https://github.com/Dinil-Thilakarathne/sona-ui/commit/25e685349a58b8962bfa9b3656158a8491459db8))

# [2.5.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.4.0...v2.5.0) (2025-06-23)


### Bug Fixes

* adjust positioning of ProfilePopover for improved layout ([093574d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/093574d6f0654227ab2cb1addbe56150c7c3b662))
* correct import path for BubbleUpButton in example file ([e5a403d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e5a403d77bd3e039469be1d32dc7d9f3b2294b07))
* remove unnecessary transition object in handleMouseEnter and reorder MotionConfig ([626e6d3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/626e6d347ea8c68579af0f0f99a758519b0896dc))
* remove uppercase styling from StaggerItemSegment for improved text readability ([4e1356b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4e1356b91e9a891ead5d1b73d1db95b38a5793d5))
* update default motionControls configuration for BubbleUpButton component ([c20a953](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c20a953421aa675b16f7fbe927d2465d11b07c62))
* update link in AnimatedLink component to point to the correct documentation page ([22dcb0b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/22dcb0b77dfc9d5fc2982bbd7e10f8e60a09feca))
* update sidebar width for improved layout consistency ([b8510ca](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b8510ca33d7634729bca622dd4a8668e36fec6f6))


### Features

* add Bubble Up Button to component navigation links ([6f5af42](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6f5af42cc5367fa995cb50bb4649fee9802a857b))
* add BubbleUpButton component to the components registry ([4d8c439](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4d8c439a2a5e292d5a391777b2898a291450b4d7))
* add BubbleUpButton component with animated hover effects ([a5dcf38](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a5dcf383703d41598227f6bf31225e7882431bc4))
* add documentation for BubbleUpButton component with usage examples and props details ([5360eeb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5360eebc08088a569acef59d4cff914272643f12))
* add example usage for BubbleUpButton component ([87874db](https://github.com/Dinil-Thilakarathne/sona-ui/commit/87874dbdb358b72100bea4793cf85d92bb26280f))
* enhance BubbleUpButton component with props for children and motion controls ([86984dd](https://github.com/Dinil-Thilakarathne/sona-ui/commit/86984ddbf2a47eaa27383c994ca68a336bf670ed))
* update BubbleUpButton component with default children and improved motion controls ([b39d4b2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b39d4b2d7f35830d338063805f751ce46677a22e))

# [2.4.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.3.1...v2.4.0) (2025-06-08)


### Bug Fixes

* add background color for code spans in preformatted text ([eda6989](https://github.com/Dinil-Thilakarathne/sona-ui/commit/eda6989a65568309868ccc6a4ef82160b6df5aa0))
* refactor Button component to remove href prop and use button element ([e25ef2d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e25ef2dcfb878c487e832c7b35f4296580536f81))
* update background class for consistency in ComponentWrapper component ([3cd14db](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3cd14dbce4f6d3d2b596e8d558d6916de2adc201))


### Features

* add AnimatedLink component for enhanced link styling and behavior ([f788a03](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f788a0315aab182bf46e9a2249fcf9c6e3230f52))

## [2.3.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.3.0...v2.3.1) (2025-06-07)


### Bug Fixes

* correct ref type in ProfilePopover and update Button props for consistency ([87aef4e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/87aef4e64f1b77ff42f28885d084a8cb6bd5d19c))
* format Sidebar component for improved readability and consistency ([b06c36f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b06c36f8c6b0f7781f17db4bac7d929459c10592))
* make href prop optional and update default variant styles for Button component ([4be89b5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4be89b5cb9f6491b0f413bddfde82f6f8ea49758))
* update background class for CodeSyntaxHighlighter component ([4652a6e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4652a6e38b429301ec543edb1cb368ef22d85e0c))
* update background class for consistency in ComponentWrapper component ([d206657](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d206657ed999ff7a625fd8ea7a9f60f47c52ebd6))
* update Button component to use href prop for navigation consistency ([497e52a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/497e52af0e5ff5921c232afc43218d98b64b531c))
* update Button component to use href prop instead of link for consistency ([3043f1f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3043f1fd2e4e4563ca9e36e2cbffc9c19124b4c6))
* update color variables for consistency in globals.css ([d06f106](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d06f106241113e11fe44340acf490354c19a7bf3))
* update shadow and border styles for consistency in ProfilePopover component ([309ef57](https://github.com/Dinil-Thilakarathne/sona-ui/commit/309ef5796e09c7f74eaf267a8bd086d97dd2b409))

# [2.3.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.2.0...v2.3.0) (2025-06-07)


### Bug Fixes

* add sidebar color variables for improved theme consistency ([71e6d6e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/71e6d6e01f11d37697399e0117e4af5511fea958))
* correct type definition for ComponentItemsProps and clean up TagProps export ([3ff7bd5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3ff7bd542e8b91adaa18b0814f25fcbc1b14fb9d))
* improve Tabs component layout and styling for better user experience ([4a46878](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4a4687895cec041cc60b2d529beb50f39c3932e5))
* refactor Sidebar component to remove props and integrate grouped components for improved structure ([b58ed69](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b58ed698fca09ad4f224613fbf2a2f30add258f4))
* refactor SidebarLink component to improve type definitions and remove unused props ([e8a5ae4](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e8a5ae47f0ee1cc6d5ed9bc15687c2bf4cd2a769))
* remove debug log and update hover state handling in Marquee component ([c2fc827](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c2fc827e97d1ece77a6dfe9f8df000259b938348))
* remove unnecessary tag properties and refactor component grouping logic ([8e00de6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8e00de6ce56e6d71cae0f20641116ab6939b04f6))
* remove unused props from Sidebar component in Hero section ([a25888d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a25888d86e158ad1b57b547e0dc61aceecc01d12))
* update Header component to restore fixed positioning and improve SidebarLink prop usage ([cf110dc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/cf110dc0c4ce254da621e1924cf1fe796174f1c6))
* update layout structure to use grid for improved responsiveness ([9db48b7](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9db48b75894a4825741ff8b729f1abfc62f65b36))
* update MarqueeExample spacing for improved layout consistency ([fe49854](https://github.com/Dinil-Thilakarathne/sona-ui/commit/fe4985460ae3c5f55eadd9f2682b9b73a69bb480))
* update Sidebar component usage and improve layout structure ([db21b57](https://github.com/Dinil-Thilakarathne/sona-ui/commit/db21b570576cc1679c6ee7fcf37c924d987b06d2))
* update Sidebar width to be responsive by changing from fixed to auto ([3ca8924](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3ca8924eb530d3671484a0e8489c51cdf589967d))


### Features

* add margin-top class to main element for layout consistency ([2122374](https://github.com/Dinil-Thilakarathne/sona-ui/commit/21223746a61164e279868f34e022e9d7951277a5))
* add ProfilePopover component to Sidebar for enhanced user interaction ([5bebe5b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5bebe5b5434be6ad57d700419b8e3211a531f347))
* add ProfilePopover component with user interaction features and profile image ([9230aea](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9230aeac7b1bc718e2dc09b8dd9924d71c7d9c73))
* add spacing variables for header and sidebar to improve layout consistency ([61592b8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/61592b80a6c9fcbef11424f9da817386948713b2))
* add usehooks-ts dependency for improved hooks functionality ([b196a23](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b196a23eede0219380d323e3d5d79966d80d53b3))
* update layout component to improve structure and layout consistency ([049391a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/049391a341d8b61c09397510a1f37e8b4a1084b4))

# [2.2.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.1.1...v2.2.0) (2025-06-05)


### Bug Fixes

* add background color to code spans for improved readability ([c370623](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c3706231b9fc49ededef3f6cd56c5ff984768ff4))
* add CLI usage examples for components ([7a2625e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7a2625e69b4d5caadc0fe466836483cfcc79dc5b))
* add FEATURE_FLAG constant to constants file ([a8fdb1b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a8fdb1b7d695b32e3a66d06aaef0562bb7e3d53d))
* add margin-top to CodeSyntaxHighlighter component for better spacing ([f8f3c5f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f8f3c5fa0ccd764ef2f60e28838675179daa26e7))
* add missing section header for Code in Accordion documentation ([627d89a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/627d89af1554643a7217fa6dd2749aa9a8bd3537))
* add missing sitemap entry for Marquee documentation ([af73cea](https://github.com/Dinil-Thilakarathne/sona-ui/commit/af73cea436249a2981c21446ea0590120126e0ae))
* add missing type properties to component navigation links ([feef860](https://github.com/Dinil-Thilakarathne/sona-ui/commit/feef8603d1b5681cdc844905364cbc46fc191530))
* add missing type property to ComponentItemsProps interface ([6388cd8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6388cd809867d1bf2610339626b7ce5de3e67cf0))
* add StaggerText component to components registry ([eac2c90](https://github.com/Dinil-Thilakarathne/sona-ui/commit/eac2c90b59e10c82da93bb13bff310dea1dc407a))
* conditionally render FeaturedBar based on FEATURE_FLAG in RootLayout ([ef467c2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ef467c23b65f853534118ea9477d4a86c2574424))
* correct type import for navLinksProps in data.ts ([c805b98](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c805b98fbd60deb718f10ddc48dc500f12a75b7d))
* remove max-width from ComponentWrapper in MarqueeExample for better responsiveness ([77d7505](https://github.com/Dinil-Thilakarathne/sona-ui/commit/77d7505f6b0f979cad22d0f1f32145d748106504))
* remove unnecessary container class  and improved layout consistency ([43e89b8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/43e89b855a81346dfd953062f21f117e02a318f9))
* remove unnecessary React import in CodeSyntaxHighlighter component ([f155b23](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f155b236fa7f5c98e39b948fdec1854dc2f13e96))
* remove unnecessary React import in ComponentPreview component ([235cc8d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/235cc8d9b96213761f2a0a930b172c671cd872ca))
* remove unnecessary React import in Tag component ([490eefc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/490eefc901b0308a1ff5cfbf4e04e7be55027427))
* remove unnecessary React imports from multiple components ([e25831d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e25831d9231421cb58253113c9bbe2a3814864f4))
* remove unnecessary space in className for LinkPreview_ex component ([cd07d9b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/cd07d9b25a93073841e1ff43cf7cd594f0e9a830))
* remove unused React import and redundant span in ModeToggle component ([900701d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/900701dc46738c8e03e8b5151ed39fc0adee830f))
* remove unused React imports from AnimatedPlusMinusButton component ([4cc9927](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4cc992723def7b4e3fda2c72381346ca02ee4975))
* reorder class names for consistency and improve paragraph component structure ([ce5ebf2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ce5ebf21447bea178866966dc64e9132095b34c9))
* replace SITE_METADATA with siteMetaData for layout metadata ([333ee9a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/333ee9ae4232bb60a8972fa127934ea0995fd6c2))
* restore background color in ComponentWrapper for improved visual consistency ([ede0198](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ede0198b1c22ec340d6e29d0febb4f9bd3ad4c9a))
* restore Marquee component entry in component navigation links ([2c26e5c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2c26e5c1ec83d31153fbbbfd09200d95eff6de88))
* simplify Marquee documentation by removing unused example code ([1d7e257](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1d7e257a5a260d1ef27c2889edc324be9a71f5ef))
* standardize spacing for Logo component in Header ([4974d1e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4974d1e1786d8579e74d4021b5c5429d3abb9eee))
* update CLI commands in documentation to use 'add' instead of 'download' ([52a1a15](https://github.com/Dinil-Thilakarathne/sona-ui/commit/52a1a159dd86e02701eff9b195aecaabe62e303a))
* update CodeSyntaxHighlighter background color for improved readability ([d50fba2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d50fba21a5373b1f87dd338cbbc814da62b58fee))
* update ComponentCard to use ComponentItemsPropsType for improved type safety ([0bdbd8e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0bdbd8e5efe3c8221f12a97fc2658039bc15654d))
* update ComponentLayout to use semantic HTML elements for improved accessibility ([dcd6824](https://github.com/Dinil-Thilakarathne/sona-ui/commit/dcd68249c949a5fced60e6c4fdb39e376e2a2273))
* update ComponentWrapper background color for improved visual consistency ([30900da](https://github.com/Dinil-Thilakarathne/sona-ui/commit/30900da13041a0beb1a37874d7ee1571a7689920))
* update default duration in Marquee component from 1 to 10 seconds ([46e4b3e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/46e4b3ea238f82b96228f60d9c09925291842dd0))
* update Docs link in navLinks for correct routing ([816b926](https://github.com/Dinil-Thilakarathne/sona-ui/commit/816b9268b3c763c6e6a413622fd2b46ae0ef8a3d))
* update documentation to use Tabs component for preview and usage sections ([0db235c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0db235c457c76eba05c4da561c7dca112fb5dd7d))
* update globals.css to define theme colors for improved styling consistency ([a1c67c7](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a1c67c79e4752b0a17dabbba388f5d2fdc89c6e1))
* update layout component to use Geist font for improved typography ([09e0178](https://github.com/Dinil-Thilakarathne/sona-ui/commit/09e0178a40e0df739f75149b32b205b3aa6a3a2f))
* update Logo component to use 'font-clash-display' for improved typography ([d33e0a0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d33e0a07cf13e6983384686be19a45a2b84442b7))
* update Sidebar component background color for improved visual consistency ([6c2b8e3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6c2b8e36f22f15d9d6222f386e02f10c7a6c4202))
* update Sidebar component to use ComponentItemsPropsType for improved type safety ([b3f1736](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b3f17367317b6866a986fc024e3730c6407b3754))
* update Tag component to use TagPropsType for improved type safety ([695955f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/695955fbf2faed441105a3ded805e5210cf38042))
* update title in home documentation to reflect correct value ([b11e9eb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b11e9eb0a58ed052940b907f707d62a99d737c55))
* update type import for componentNavigationLinks to use ComponentItemsPropsType for improved type safety ([86d9bf6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/86d9bf64d5e333f992edeef39a0337306247574a))
* update type import for SidebarLinkProps to use ComponentItemsPropsType ([d72c7b6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d72c7b626934e76a54b3632d30b1b2145ec8c1f5))


### Features

* add FeaturedBar component with example text ([1b2d24c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1b2d24c2fbfcbfbd634cba78ed2c371b0abc21e3))
* add site metadata configuration for SEO and social sharing ([8839153](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8839153a911545b4c467f53e3edf25fb1e81ab24))

## [2.1.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.1.0...v2.1.1) (2025-05-21)


### Bug Fixes

* add entry for testing files in .gitignore ([133d6fe](https://github.com/Dinil-Thilakarathne/sona-ui/commit/133d6fed10c187ad0be2e5bfaab8dd1f4210a1da))
* add type annotation for Metadata import and remove unnecessary blank line ([3cb5645](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3cb5645ff887744be81c8431316543c33508a8da))
* adjust padding in h3 component for improved spacing ([682ad60](https://github.com/Dinil-Thilakarathne/sona-ui/commit/682ad6047852d501eb83a0956b54ca4b688d2d5c))
* correct casing of 'as' prop in StaggerText component ([6ee4a3a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/6ee4a3a77ef8709bb2d03a8f498677a03fd6ee12))
* correct casing of 'as' prop in StaggerText component in SidebarLink ([d41fc90](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d41fc9081ca5563eed29a6058470edd1bb2337ed))
* refactor ExpandableTabs component to use TabsData type and improve transition configuration ([4a40e11](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4a40e119e58779594f77393b5e246202c58dfc96))
* remove unnecessary React import from SpinningText_ex and VerticalTab_ex examples ([78a7acd](https://github.com/Dinil-Thilakarathne/sona-ui/commit/78a7acdee6a97dc657e75a83fdd5d0b900049bc6))
* remove unused font imports and clean up class names in RootLayout ([ec1ac2b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ec1ac2b447e1da745897ffd45a896e59ddf7cb52))
* reorder import statements in Accordion_ex component for consistency ([bb9738f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/bb9738f4edc6f629eeee89250ca2043d7ae8ad22))
* restructure MagneticButton documentation for clarity and improved usage examples ([1d7e3ca](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1d7e3cabb83451e24186982a0130f55857811062))
* set default active index for ExpandableTabs component ([4b14191](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4b14191cda842a37edb3e65fac4d6ce264e8e028))
* spread linkProps in LinkPreview component ([bbf4d65](https://github.com/Dinil-Thilakarathne/sona-ui/commit/bbf4d65bb2880cd902c580a50984ae08b984abfd))
* update Accordion documentation with detailed usage example and code snippet ([d1ced51](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d1ced51540fc41bf5c46f88b5faa59d935379881))
* update background color in CodeSyntaxHighlighter component for better visibility ([3a406af](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3a406afb73d8431168be0d87d72dd2481b83043d))
* update ExpandableTabs_ex component to improve readability and ensure consistent prop usage ([2689194](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2689194f6d5b01ba55a2cd161243d9327812fff1))
* update LinkPreview documentation for improved usage clarity and example ([747304b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/747304b5c4a6c3590e2b4565c85d20a439ece930))
* update RippleButton documentation to improve usage clarity and example ([93e2edf](https://github.com/Dinil-Thilakarathne/sona-ui/commit/93e2edf5b995c8c46e2775eac11f69e2ba814096))
* update SpinningText documentation for improved usage clarity and example ([afa4510](https://github.com/Dinil-Thilakarathne/sona-ui/commit/afa4510df6442226265215f97085b55980f344ca))
* update StaggerText and VerticalTab documentation for improved usage clarity and examples ([24397ea](https://github.com/Dinil-Thilakarathne/sona-ui/commit/24397ea2b90845e0e4042981f6873da92b1c1dea))
* update usage example in ExpandableTabs documentation for clarity and consistency ([b1af632](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b1af6327c303d96077244e5e2541363207a072de))
* update user email in sync-components-json workflow ([66c7088](https://github.com/Dinil-Thilakarathne/sona-ui/commit/66c708852adb970f7fb2b24eb60f28e6b2777bb2))

# [2.1.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.0.2...v2.1.0) (2025-05-13)


### Bug Fixes

* adjust padding and heading size in Hero component ([094c9e9](https://github.com/Dinil-Thilakarathne/sona-ui/commit/094c9e96a7f373394fd48fbec5d9f5d05bfab9ec))
* change position style of LinkPreview component from fixed to absolute ([e2b1c69](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e2b1c690984f6ed2adaf601e87e7136a312f4d80))
* clean up commented-out Marquee component in navigation links ([cc24d10](https://github.com/Dinil-Thilakarathne/sona-ui/commit/cc24d10a48590696300a802998b8adfd6f44a13a))
* refactor LinkPreview component for improved hover behavior and responsiveness ([c99d62d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c99d62dd08d2e0a7b127ea61b9f417e647f489e5))
* remove 'tag' from Docs link and reorder navLinks ([c0513fc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c0513fc65798221a83e96a589247973e698e9cc2))
* remove debug log from CodeSyntaxHighlighter component ([7c57e88](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7c57e887455793e9147c73f8b1e94f9757d6cad3))
* reorder imports in NotFound component for better organization ([08ea02d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/08ea02de616b46a866328d34f94cd547335558ce))
* replace error throws with notFound calls for better error handling in document retrieval ([0ee37b7](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0ee37b7ec2cfa1bbb4be25093b0dd21ee1effbc6))
* update Accordion component paths and enhance documentation with variant prop details ([f0252ac](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f0252ac5b5631437ee2acda86f4392d286041032))
* update Accordion component styles and add variant prop ([073c5ad](https://github.com/Dinil-Thilakarathne/sona-ui/commit/073c5ad3b17df0e576e079b431484e3a544df494))
* update AccordionItem styles for improved visual consistency ([f662e70](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f662e70f23dd5ac97e14a4af26f110cda5e77193))
* update component navigation links to use sortedComponentNavigationLinks ([872a4a1](https://github.com/Dinil-Thilakarathne/sona-ui/commit/872a4a1ff29d06f39d5b8a16238ed79b2f0fa503))
* update tag for Accordion and remove tag from Ripple Button ([83781a0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/83781a0179af1d9b3266815fe955eb54e83bf6fc))
* update tag for Magnetic Button and Link Preview components ([9b39f49](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9b39f49e65da11659847c1c0cf2698e7654b94b1))


### Features

* add @number-flow/react dependency ([34228fa](https://github.com/Dinil-Thilakarathne/sona-ui/commit/34228fa32e681daacf32f993f24807c5c488cbeb))
* add main NotFound page ([9c013d6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9c013d63c5e57a98acbf5b34e184c989a1ab3326))
* add Marquee component documentation with features, props, and dependencies ([1a5d92c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1a5d92cab58cb6ab098fcf0a7771c762cedd4dbe))
* add Marquee component to components registry ([784569b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/784569bce8d2d4892f385e27959709dd919a6f88))
* add MarqueeExample component showcasing tech stack with icons ([b701bb8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b701bb82ba355d27e2cb8574860fc426185e174b))
* add ModeToggle component to Sidebar for theme switching ([3d46fcf](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3d46fcf8267f07f8633dc2df85f520fa55f3176b))
* add sorted component navigation links for improved organization ([e95fe89](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e95fe89111707bfcf22341f9ba214349dd0f7cc4))
* add useClock hook for managing time-based animations ([445f632](https://github.com/Dinil-Thilakarathne/sona-ui/commit/445f63241233990dd54a73968b5466675904945e))
* add useMediaQuery hook for responsive design handling ([8418475](https://github.com/Dinil-Thilakarathne/sona-ui/commit/841847558e3dbbb84e3bb96f04f3801424470d30))
* enhance Accordion component with variant support ([f53c4ce](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f53c4ce7d980695206f06d8aefcbdac3e1863072))
* implement dynamic star count display using NumberFlow component ([9527a32](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9527a325642b959574fe48d2ff43eed21b1bef41))
* implement Marquee component with dynamic scrolling and item duplication ([12f45dd](https://github.com/Dinil-Thilakarathne/sona-ui/commit/12f45dd688a14b6db9d16bb8c18b59deeee0de4f))
* implement NotFound component for docs route ([f7786ec](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f7786ec0e60bb88fa08200b92f4095a111c02db4))

## [2.0.2](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.0.1...v2.0.2) (2025-05-11)


### Bug Fixes

*  clean up transition properties ([988284f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/988284fc7dfad5a0884cecd65f104a95eb0ceee8))

## [2.0.1](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v2.0.0...v2.0.1) (2025-05-10)


### Bug Fixes

* update button link to point to the correct documentation home page ([3198621](https://github.com/Dinil-Thilakarathne/sona-ui/commit/31986210882286d02ad4cb10c77f00d9aa5905e5))

# [2.0.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v1.3.0...v2.0.0) (2025-05-10)


* feat!: new version released ([20cb49d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/20cb49d2fa784dd480a972ceb4d0661a754fba14))


### Features

* add manifest.json for PWA support ([f80cdd9](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f80cdd922fdc88c6451962e70e031d02719a2dd4))
* add robots.txt generation for SEO optimization ([0714dd2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0714dd2fc5f7a8c908d313db7b9fd00ecac201b4))
* add sitemap generation for improved SEO ([830db1f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/830db1fd7681ac1f591f26a7323728933f08daa7))


### BREAKING CHANGES

* new version released

# [1.3.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v1.2.0...v1.3.0) (2025-05-10)


### Bug Fixes

* update Sidebar title color for improved accessibility and consistency ([ebb7c11](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ebb7c11092aa4b264a1a7fc1277120a7b28669c9))


### Features

* add currentVersion field to SITE_METADATA for version tracking ([2b2dfee](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2b2dfeeed1008d3773cf7b1fe98c4deb5cf9920b))
* add custom variant for dark theme in globals.css ([f18f32f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f18f32f7d3ce4574ad192010a10133cb0a3e2fcf))
* add lucide-react and next-themes dependencies ([a05e231](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a05e231cd4cdd3ac82d8e3be023aed6cbc39789f))
* add ModeToggle component for theme switching ([799bb49](https://github.com/Dinil-Thilakarathne/sona-ui/commit/799bb49fe1a64626de7efabbf8a04e3dc6572d8b))
* add ModeToggle component to Header for theme switching ([68b1b54](https://github.com/Dinil-Thilakarathne/sona-ui/commit/68b1b547afc547d6def42a796189a39f56e5f02b))
* add new Open Graph images ([c958a66](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c958a664db7c29bf8d4e59559911f5111fdad364))
* add SVG icons for React, TypeScript, Tailwind, and Next.js ([99e9412](https://github.com/Dinil-Thilakarathne/sona-ui/commit/99e941222fa95fa7a612bec8565240454520bce7))
* create LayoutWrapper component and update Tag component for dark theme support ([ed371f4](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ed371f499d21264bdd0ca736b796116889e85743))
* implement HeroGrid component and integrate it into Hero section ([7708fd6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7708fd64427e92684ec16db33ab8232904cbcc0d))
* implement ThemeProvider and integrate it into RootLayout ([4fec934](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4fec9343f2a72e3dc96ba13888fefcb6ab5a97d1))
* refactor Hero component to use SVG icons and improve layout structure ([ae01365](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ae013659309ffdf75e0ce059b615c9afbcc26430))

# [1.2.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v1.1.0...v1.2.0) (2025-05-10)


### Bug Fixes

* update CLI repo URL in sync workflow ([15fb4fc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/15fb4fc99cb68d7328fe35b1769c465c026a07ff))


### Features

* add components.json to define UI component registry ([59eb7c1](https://github.com/Dinil-Thilakarathne/sona-ui/commit/59eb7c1d4297f0fc710c641b70724e89adf94ce0))

# [1.1.0](https://github.com/Dinil-Thilakarathne/sona-ui/compare/v1.0.0...v1.1.0) (2025-05-09)


### Bug Fixes

* enhance styling for StartCount component with group hover effects ([4e74ba4](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4e74ba49aaf415fdba07f0c4e522e9a95afd99c5))
* improve LinkPreview component styling and hover behavior ([a1e6f64](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a1e6f64b940892b6f42373307ad51c23b6f4dc58))
* remove 'new' tag from Vertical Tab and Expandable Tabs components ([563385d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/563385d00d639d8d5e98765b8a0b21d3ae1cbe48))
* update branch references from 'main' to 'master' in release configuration ([7744629](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7744629ddb80bd0d29f33dca531a7185102e82f4))
* update branch references from 'main' to 'master' in release workflow ([9e4807b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9e4807bdcec3188ce8de289289301e9cb106ac01))


### Features

* add GitHub Actions workflow to sync components.json to CLI repo ([3c35ce5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3c35ce598bc4f97688f0d140078f3883dc100162))

# 1.0.0 (2025-05-07)


### Bug Fixes

* add --no-ci flag to semantic-release command ([53c7ddb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/53c7ddb50ea9c7239121e939878e73d6e4bceb17))
* add 'default' variant to tagVariants type definition ([26405fd](https://github.com/Dinil-Thilakarathne/sona-ui/commit/26405fd54c6e5d815187a5344bf17dbf893fbea0))
* add local log files to .gitignore ([25367d4](https://github.com/Dinil-Thilakarathne/sona-ui/commit/25367d4b64543f6608d3a1279e903b5e9652be65))
* allow manual triggering of the release workflow and add dev branch to pull request triggers ([0c5027d](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0c5027d680715c5eae0dc8a3453e72ae2d6f3dd7))
* change file names ([e7be832](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e7be832000899599dbcd541e624321a16d73b6d2))
* **comp:** remove commented-out Tab Slider component from navigation links ([5b9225b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5b9225b81e30fbe0bcd0a31350a4cf67363a1b1a))
* **comps:** add background color to AccordionItem for better visibility ([23f3fef](https://github.com/Dinil-Thilakarathne/sona-ui/commit/23f3fef5bceefd54da4f16dd7309788087fe60ac))
* correct className order ([5c0caaa](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5c0caaac33a119cba06d9915799b4da8f9e7d510))
* correct directory and filename casing in documentation ([8413806](https://github.com/Dinil-Thilakarathne/sona-ui/commit/841380692f41344c76b0b8606ad678eac4a78e1a))
* **docs:** source code file paths ([39f15f2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/39f15f251da2bd65edddd5d5a58a581bc3a5ef6c))
* ensure content collections are ignored in .gitignore ([4f4e2be](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4f4e2be25af4f8fb8d2389c366da4c7329a20afd))
* **example:** update text in StaggerText component for consistency ([d1a2316](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d1a23163e6c6f89246afb0ab13c4df3a9c90685f))
* remove --ci flag from Bun installation command ([582dd04](https://github.com/Dinil-Thilakarathne/sona-ui/commit/582dd044167f1ee0235e728e1b7c3ac175a83b0b))
* remove dependency installation step from release workflow ([89bde5e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/89bde5e4d41794041d24c2508b265e175b3787df))
* remove unnecessary classes from ComponentWrapper in ExpandableTabs example ([db14d97](https://github.com/Dinil-Thilakarathne/sona-ui/commit/db14d9746d046d171329faf2f222a3e87d14e94a))
* reorder className for AccordionItemHeader component ([24d30f8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/24d30f8e176ab2b14097ca4000c16b7729e99949))
* restore Tab Slider component in navigation links ([57f42c8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/57f42c8a64a81215af482ca70bd63d4c00de6a65))
* update .gitignore to include component public registry ([cd8f2ef](https://github.com/Dinil-Thilakarathne/sona-ui/commit/cd8f2efa9fb610d8e16459ea6fc65c3b3bbda5c0))
* update component navigation links to reflect correct names and slugs ([d7488d7](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d7488d711c489ab001ff914c551f74c98d8e9acb))
* update component preview paths in documentation ([a902798](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a902798031ff52b849660674e8d1226a27b58338))
* update dependency installation command to use bun instead of npm ([a7b1812](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a7b18128af178f205c6f9f1dc6db11df0c601ec2))
* update Docs navigation link to point to the home page ([11002b0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/11002b0a8e9e21226be9625e270931738919e199))
* update getComponentMetadata function ([7b275be](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7b275be66535cb3acd17b28e424b6b6f398044bd))
* update heroContent text to reflect Sona UI v1.0 launch ([8b3245a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8b3245a46ed24487f3671049be8274abfd09a847))
* update import path for SITE_METADATA in layout component ([8a0b000](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8a0b0003b0cca3a6d0d719065c2073ddb7567ce7))
* update import paths from "@/libs/" to "@/lib/" ([230ff0b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/230ff0bcaea59c25f0b6f96a700c116762b2ef7d))
* update Logo version from beta to v1.0 in Header component ([70ba31b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/70ba31b4b2a5a4ea6cc50fc25f42123aa414e5ef))
* update next.config.ts to use withContentCollections and enhance tsconfig.json paths ([68218ad](https://github.com/Dinil-Thilakarathne/sona-ui/commit/68218adf7e61252a00e6ce646442d94759d51ae5))
* update Node.js version to 20.9.0 in release workflow ([77dab2f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/77dab2f829a47802df2d96ac1225c1b9e6d201c6))
* update package.json with missing metadata fields ([57c3e55](https://github.com/Dinil-Thilakarathne/sona-ui/commit/57c3e5502227d892190702731ce1095b11ee4211))
* update pull request trigger in GitHub Actions workflow and standardize node version syntax ([ead37e8](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ead37e8c22f776981981fe1f29c5268995287186))
* update release branches to include 'dev' ([ef04b38](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ef04b389f8d6a1f2ac6fd36f6bb7b8d8b33a7d2b))
* update release workflow to use Bun setup action and remove unnecessary commands ([55c3b80](https://github.com/Dinil-Thilakarathne/sona-ui/commit/55c3b808673756767173b1fafaa717379959ffb9))
* update Sidebar component to use correct navigation links ([e3f69c4](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e3f69c4335e2bc51a16fbe2852a7b48cda0616dd))
* update Tag component to include 'updated' variant and refactor type definitions ([ddd58c2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/ddd58c2433c938aa221befadef28d24b49eae181))
* update title from "Vertical Tab" to "Vertical Tabs" for consistency ([5cabc51](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5cabc516f3f3bec665551fe7426afed33dfc2c9e))


### Features

* add @types/react-syntax-highlighter dependency ([1ac7e77](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1ac7e77f1ea34e205b62e2436080fc3afd63083f))
* add Accordion component ([baca7e5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/baca7e5372e725838b5a956259fc9fa3bcc27563))
* add AnimatedPlusMinusButton component ([5a06cbd](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5a06cbd3fa60f36a345cd224e9d41a70d16bb496))
* add breakpoint-xs variable for responsive design ([8d9b7dc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8d9b7dcc976e2ea4ecc0f1ce29661d584109255d))
* add Bun installation step in release workflow ([702da8b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/702da8b7799d46fc0efe9d193b50032b0a0dc867))
* add ClashDisplay font files and configure local font import ([7fff730](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7fff7301def256722e999362dc24678ee590263b))
* add CodeSyntaxHighlighter component for displaying and copying code snippets ([60ff2a4](https://github.com/Dinil-Thilakarathne/sona-ui/commit/60ff2a4e8ea0351e23c7d8e2a3e2bff465ee14cc))
* add common components i ([04db43c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/04db43c51862463d9868381e8c0352fdf35ffb2b))
* add component metadata retrieval and enhance component item structure ([4285e12](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4285e1292f4942d72650d692f8401e46e98cac1e))
* add component navigation links and site metadata configuration ([78c6b59](https://github.com/Dinil-Thilakarathne/sona-ui/commit/78c6b591007d66ec55251399244024c19b508f63))
* add ComponentCard component with image and button functionality ([2bc76b0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2bc76b023cfb1495ccb4ab490ca2e52187593729))
* add content collection configuration for MDX documents ([1ff13a2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1ff13a2845f4b85f6a25f3284c2d94c33c33c245))
* add custom hook to fetch GitHub repository star count ([a3408e3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a3408e33a3e351565a87c6b6f00fb65332e858dc))
* add documentation for Accordion, Ripple Button, Spinning Text, and Stagger Text components ([7d158e6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7d158e698b3cb50c7a78006a092eb8574fbda243))
* add documentation pages and components for Sona UI ([9a4c346](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9a4c3469d1484f12ec38fa01f7593253060757cc))
* add example components for Accordion, RippleButton, SpinningText, and StaggerText ([dd13eac](https://github.com/Dinil-Thilakarathne/sona-ui/commit/dd13eac11df01382bc22b7eec5fbcf1715194161))
* add example for MagneticButton component ([13223d3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/13223d3938ad80d92633c4584e17733ce786cc2e))
* add ExpandableTabs component with customizable tabs and animations ([1cef909](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1cef909457953ab28ee49d8ccff7855b795606de))
* add Fade component for customizable fade animations ([e36d56f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e36d56fdad5607c67886b422153e4e2c0136afaf))
* add Feedback link to navigation ([84c0960](https://github.com/Dinil-Thilakarathne/sona-ui/commit/84c0960c125b622027e9a01d0b8f60aec2df0387))
* add file reading API and utility function for reading file content ([1a5d96e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/1a5d96e370d81af9501912f69cee7ac647552fb7))
* add GitHub Actions workflow for semantic release ([8b44d4b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8b44d4bfbfb5a858e33ae6e83f503abd5bd760a2))
* add Hero component with header, description, and tech stack display ([bc0bcf0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/bc0bcf085ddb0f644c06a1161027aa806d276dca))
* add hero content and navigation links constants, and utility function for class name merging ([63d40fd](https://github.com/Dinil-Thilakarathne/sona-ui/commit/63d40fd3fb93881a6ba2d924bba6560954068c18))
* add home documentation page for Sona UI ([67ad674](https://github.com/Dinil-Thilakarathne/sona-ui/commit/67ad6741a2c79621a424b3f2db032074316f11d7))
* add initial release configuration file ([d3a41d6](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d3a41d6f03876a1b030e7efd09fb828d23a966ce))
* add Magnetic Button component in navigation ([8767215](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8767215869b273823bb032d5af430a11404828c6))
* add MagneticButton component with customizable magnetic effects ([811ec65](https://github.com/Dinil-Thilakarathne/sona-ui/commit/811ec65062309a46dad6e484ff945225e2a1a8f1))
* add MagneticButton documentation with features, props, and usage examples ([aed9ca3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/aed9ca3672a030933657315fbfba3e1a62dd76d7))
* add metadata for Accordion and Ripple Button components ([eca0325](https://github.com/Dinil-Thilakarathne/sona-ui/commit/eca0325ee6994cf47c37ae6eda95b6a0e26c850c))
* add metadata for Spinning Text component ([0a1222e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0a1222ea5737754bd0b1cabe5ca99a080312fd30))
* add navLinks and ComponentSidebarItems with type definitions ([691e943](https://github.com/Dinil-Thilakarathne/sona-ui/commit/691e943fef60300eff883986ee7b8ae10af800d2))
* add playground page component with production notFound handling ([eadb5cb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/eadb5cbc5f4ef1104a5cac675336996919706d87))
* add pre build and pre dev commands ([434bb90](https://github.com/Dinil-Thilakarathne/sona-ui/commit/434bb90b1114deb356f93bdee68701efceee1e6d))
* add react-icons dependency ([e231a5e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e231a5ef6838107512ce973754da9e94bfdcaea3))
* add react-syntax-highlighter dependency ([a775ff2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a775ff27663919cf77c99d6345e1286348c4ff0c))
* add release configuration for semantic versioning and changelog generation ([720e0ad](https://github.com/Dinil-Thilakarathne/sona-ui/commit/720e0ad63f21fefa83537a68c5a33d377a15fe2c))
* add RippleButton component ([f8949a4](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f8949a4221ce818d688a8d7947bcd0be07d80c30))
* add RippleButton component and corresponding page with example usage ([2f33ea3](https://github.com/Dinil-Thilakarathne/sona-ui/commit/2f33ea37a7c537b358864802e5b42074f83d5dd0))
* add RippleButton component with ripple effect on hover ([20e3174](https://github.com/Dinil-Thilakarathne/sona-ui/commit/20e317452a6bba942f580b50f74d96cfd76fef29))
* add script to copy and convert .tsx files to .txt format ([7078788](https://github.com/Dinil-Thilakarathne/sona-ui/commit/70787888add762822b41c2c9cec5e6e1e51e0f37))
* add Sidebar and Header components with navigation and logo sections ([96a4d66](https://github.com/Dinil-Thilakarathne/sona-ui/commit/96a4d66512852ff91f6248886b3da64adca036d6))
* add SidebarLink component for conditional rendering of links ([b669d93](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b669d93cdca7df0e5c6dc5018722581912edfe1b))
* add Spinning Text component to ComponentItems with metadata ([cfe392f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/cfe392f7542f721ee0eeb18e336b24e85287db5a))
* add SpinningText component with animated character rotation ([5cf4cc9](https://github.com/Dinil-Thilakarathne/sona-ui/commit/5cf4cc97fa03a2a75ec4aec2b56a4d86620ea6e5))
* add SpinningText component with animation and example usage ([b7e7b19](https://github.com/Dinil-Thilakarathne/sona-ui/commit/b7e7b19319607c529a1f71974b9354ee5eee4a92))
* add StaggerText component with hover effects and animations ([951c298](https://github.com/Dinil-Thilakarathne/sona-ui/commit/951c298b0f5688533e508516b52c8328e000be46))
* add StaggerText component with staggered animation effects ([94b8f0e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/94b8f0e89439906cb58a3c16eea680137b2808ca))
* add TabSlider component with customizable tabs and animations ([0e51be2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/0e51be2b6729cdde1739c956ea4db56552236b98))
* **comp:** add LinkPreview component ([88b2880](https://github.com/Dinil-Thilakarathne/sona-ui/commit/88b28805a976f7345400fb9671f603adb619f129))
* **comps:** add PropTable component for displaying component properties ([f9809f5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f9809f5d8d0718c0b9711d9fde40da06616f2815))
* **comps:** add Vertical Tab component ([efe0014](https://github.com/Dinil-Thilakarathne/sona-ui/commit/efe00149bd68c48ebd066c3696b6541397e06920))
* **comps:** enhance layout and styling ([836cc2a](https://github.com/Dinil-Thilakarathne/sona-ui/commit/836cc2a0920b9707e7cbe324c705d3530c1fcf61))
* **deps:** add react-use-measure dependency ([dac0421](https://github.com/Dinil-Thilakarathne/sona-ui/commit/dac04211c61f78ca29ae93906a43fae0b295149c))
* **docs:** add Props section to comps documentation ([984e599](https://github.com/Dinil-Thilakarathne/sona-ui/commit/984e599de26c52bbcf1575db9f126e48426e67ac))
* **docs:** enhance SpinningText documentation with detailed features and props ([d36edbb](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d36edbbe3f640cd7799c251a73502c49a409a4f9))
* **docs:** update documentation ([d0c2389](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d0c23890bd9f4f4abb1f044a7d263c3bce8347f1))
* enhance  and update  components layout ([08c8c45](https://github.com/Dinil-Thilakarathne/sona-ui/commit/08c8c45dc8c619fbdbf25b5705294871be65048f))
* enhance Hero component with fade animations and button integration ([245c9bc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/245c9bc9753d61f47793272b52af79a101b89f45))
* enhance metadata for SEO and social sharing ([207149c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/207149c495e7dd77356598eadf99fa768f9829d3))
* enhance Sidebar component with mobile menu functionality and improved layout ([e1cb345](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e1cb345d10e824398846117d854d4759208e3d98))
* implement Accordion component ([45268d2](https://github.com/Dinil-Thilakarathne/sona-ui/commit/45268d21c2788a8553cc09f7c407f9011beaefb5))
* implement Accordion component with AnimatedPlusMinusButton ([958647b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/958647bcf059dcf235b1e82ae85f61f5dbbbc147))
* implement Button component and update layout with Header and metadata ([23a058b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/23a058b11f4950d818b51c4c777124588cabb73b))
* implement logging for file copy operations in copy-sources.js ([7be8bdf](https://github.com/Dinil-Thilakarathne/sona-ui/commit/7be8bdf29893089b482b2f4185c7c8aa415bc7f5))
* integrate PostHog for analytics tracking ([f320c4f](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f320c4fe0348e037457040b7c804cf2785e4975c))
* refactor CodeSyntaxHighlighter and add ComponentPreview and MDXComponents ([a11a345](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a11a345a939d3e5884889dd21fdd94506e16b225))
* refactor Header and Hero components for improved structure and styling ([e0c4617](https://github.com/Dinil-Thilakarathne/sona-ui/commit/e0c4617925937ff7dbe1972c2428f32b2cc35263))
* refactor layout and styles for better visibility ([368c3cc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/368c3ccbdd3581f30c0f5d307ec533fd24622a82))
* refactor metadata handling by introducing SITE_METADATA constants ([9b06ea0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/9b06ea0777a28ec7087c1d1b35ffbdc40f3b2f21))
* refine component styles for improved responsiveness and consistency ([413ffd5](https://github.com/Dinil-Thilakarathne/sona-ui/commit/413ffd530a78861816300fd5e3ea7140fad18776))
* remove Accordion, AnimatedPlusMinusButton, RippleButton, SpinningText, and StaggerText components ([3a19081](https://github.com/Dinil-Thilakarathne/sona-ui/commit/3a190815a719af231661eae907ffca58ae241319))
* update Button component to support link rendering and improve default styling ([aebb0a0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/aebb0a00ae977b58341351216bcfc51b53efa4ed))
* update ComponentItems ([64406fa](https://github.com/Dinil-Thilakarathne/sona-ui/commit/64406face46d71b340ed6b3dadf43ec50c3771f4))
* update favicon.ico for improved branding ([4f2b302](https://github.com/Dinil-Thilakarathne/sona-ui/commit/4f2b3028e9d6312b2eae61a503da205ec5e85059))
* update fetch function ([c6e86dc](https://github.com/Dinil-Thilakarathne/sona-ui/commit/c6e86dc9beff2e701e0a07b68cb92f210f0dcbf5))
* update layout and page components for improved structure and styling ([62e3d77](https://github.com/Dinil-Thilakarathne/sona-ui/commit/62e3d77385168ff84752f56027ffa0fd8610a82e))
* update layout styles for CodeSyntaxHighlighter and ComponentWrapper for improved responsiveness ([a46f4e4](https://github.com/Dinil-Thilakarathne/sona-ui/commit/a46f4e48c504dc1cbf8353db948c2e00956f9f6c))
* update layout to include ClashDisplay font and clean up globals.css ([d3f231e](https://github.com/Dinil-Thilakarathne/sona-ui/commit/d3f231eeda99917031a602eec818642d1dbeab54))
* update README.md with enhanced features and getting started instructions ([8950a9b](https://github.com/Dinil-Thilakarathne/sona-ui/commit/8950a9bb06e1d1865fee34c995676286812eb7fc))
* update responsive styles for Sidebar and Header components ([eeeb6f0](https://github.com/Dinil-Thilakarathne/sona-ui/commit/eeeb6f00679a9535363285c303183c74745fa566))
* update server function ([f7fbe59](https://github.com/Dinil-Thilakarathne/sona-ui/commit/f7fbe5946a6c9e48ec4de815e8d23f5158750f5a))
* update sidebar items to use ComponentItems for consistency ([57f2a18](https://github.com/Dinil-Thilakarathne/sona-ui/commit/57f2a18192f376d25fe070d3ef83fbc65eca5c7c))
* update utils ([452747c](https://github.com/Dinil-Thilakarathne/sona-ui/commit/452747cbcaa14f024cf3c373c389f7300b1ca9f3))
