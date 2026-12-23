# Three views: Alert, scenarios

The scenarios of the check by eye: `typical` (the usual use), `middle` (a use in between) and `edge` (an attempt to
break it), first the usual, then the middle, then the edge. An edge scenario names its attacks, as
`edge [long-text, paste]`; the attacks are those of `scripts/three-views.mjs` (ATTACKS). At least: an example has
2 typical, 1 middle and 3 edge scenarios with 3 different attacks; a property or a method that shows something has
1 typical and 2 edge scenarios with 2 different attacks, one of them its own: it covers no other property. There a
text, a color and a number get the attacks of their kind (KINDS). `Covers` names what a scenario checks: `basic` (an
example), `value` (api) (a property of a table), `focus` (method); one scenario may cover several. The steps are in
`steps.mjs`; `npm run three-views:cases` runs them in the ten views, makes a sheet of pictures per scenario, to be
looked at, and writes `ok` and the line of runs at the end. `Result` is `ok` or the number of a fault described under
"Found" of `blocks.md`; no fault found is a fine result.

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| types-1 | typical | `types`, `type` (api), `title` (api), `showIcon` (api) | Look at the four alerts | every part inside its alert, in order, nothing past the frame | ok |
| types-2 | typical | `types`, `type` (api), `title` (api), `showIcon` (api) | Read the roles, colors and icons | status for success and information, alert for the other two; four colors, four icons | ok |
| types-3 | middle | `types` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| types-4 | edge [rtl] | `types` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| types-5 | edge [forced-colors] | `types` | The example in forced colors | every alert has a visible border | ok |
| types-6 | edge [zoom-200, large-font] | `types` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| description-1 | typical | `description`, `description` (api) | Look at the two large alerts | every part inside its alert, in order, nothing past the frame | ok |
| description-2 | typical | `description`, `description` (api) | Focus the link in the description | a 24 px icon; the link takes the focus | ok |
| description-3 | middle | `description` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| description-4 | edge [rtl] | `description` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| description-5 | edge [forced-colors] | `description` | The example in forced colors | every alert has a visible border | ok |
| description-6 | edge [zoom-200, large-font] | `description` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| icon-1 | typical | `icon`, `icon` (api) | Look at the three icons | every part inside its alert, in order, nothing past the frame | ok |
| icon-2 | typical | `icon`, `icon` (api) | Read the icons | two drawings and the sign § | ok |
| icon-3 | middle | `icon` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| icon-4 | edge [rtl] | `icon` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| icon-5 | edge [forced-colors] | `icon` | The example in forced colors | every alert has a visible border | ok |
| icon-6 | edge [zoom-200, large-font] | `icon` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| closable-1 | typical | `closable`, `closable` (api), `onclose` (api), `onafterclose` (api) | Look at the two closable alerts | every part inside its alert, in order, nothing past the frame | ok |
| closable-2 | typical | `closable`, `closable` (api), `onclose` (api), `onafterclose` (api) | Press the second cross, tick the box, press it again, then the first cross | the second alert stays until the box is ticked; after the first the focus is on "Show the notice again" | ok |
| closable-3 | middle | `closable` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| closable-4 | edge [rtl] | `closable` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| closable-5 | edge [forced-colors] | `closable` | The example in forced colors | every alert has a visible border | ok |
| closable-6 | edge [zoom-200, large-font] | `closable` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| close-button-1 | typical | `close-button`, `closeIcon` (closable), `disabled` (closable) | Look at the three close buttons | every part inside its alert, in order, nothing past the frame | ok |
| close-button-2 | typical | `close-button`, `closeIcon` (closable), `disabled` (closable) | Press "Got it" | the first alert goes; the check mark is named, the last button is disabled | ok |
| close-button-3 | middle | `close-button` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| close-button-4 | edge [rtl] | `close-button` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| close-button-5 | edge [forced-colors] | `close-button` | The example in forced colors | every alert has a visible border | ok |
| close-button-6 | edge [zoom-200, large-font] | `close-button` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| action-1 | typical | `action`, `action` (api) | Look at the three alerts with buttons | every part inside its alert, in order, nothing past the frame | ok |
| action-2 | typical | `action`, `action` (api) | Press "Undo" | the title changes in place, nothing overlaps | ok |
| action-3 | middle | `action` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| action-4 | edge [rtl] | `action` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| action-5 | edge [forced-colors] | `action` | The example in forced colors | every alert has a visible border | ok |
| action-6 | edge [zoom-200, large-font] | `action` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| banner-1 | typical | `banner`, `banner` (api) | Look at the two strips | every part inside its alert, in order, nothing past the frame | ok |
| banner-2 | typical | `banner`, `banner` (api) | Close the first strip | no border; the page under it moves up | ok |
| banner-3 | middle | `banner` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| banner-4 | edge [rtl] | `banner` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| banner-5 | edge [forced-colors] | `banner` | The example in forced colors | every alert has a visible border | ok |
| banner-6 | edge [zoom-200, large-font] | `banner` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| variant-1 | typical | `variant`, `variant` (api) | Look at the outlined and the filled alerts | every part inside its alert, in order, nothing past the frame | ok |
| variant-2 | typical | `variant`, `variant` (api) | Compare their sizes | the same height, no visible border on the filled one | ok |
| variant-3 | middle | `variant` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| variant-4 | edge [rtl] | `variant` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| variant-5 | edge [forced-colors] | `variant` | The example in forced colors | every alert has a visible border | ok |
| variant-6 | edge [zoom-200, large-font] | `variant` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| speech-1 | typical | `speech`, `labels` (api) | Look at the two alerts | every part inside its alert, in order, nothing past the frame | ok |
| speech-2 | typical | `speech`, `labels` (api) | Read the hidden word and the role | "Upload failed: " before the title; a note | ok |
| speech-3 | middle | `speech` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| speech-4 | edge [rtl] | `speech` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| speech-5 | edge [forced-colors] | `speech` | The example in forced colors | every alert has a visible border | ok |
| speech-6 | edge [zoom-200, large-font] | `speech` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| global-1 | typical | `global`, `closable` (api), `variant` (api) | Look at the three alerts | every part inside its alert, in order, nothing past the frame | ok |
| global-2 | typical | `global`, `closable` (api), `variant` (api) | Close the first one | two of three have a cross; the first goes | ok |
| global-3 | middle | `global` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| global-4 | edge [rtl] | `global` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| global-5 | edge [forced-colors] | `global` | The example in forced colors | every alert has a visible border | ok |
| global-6 | edge [zoom-200, large-font] | `global` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| error-boundary-1 | typical | `error-boundary`, `title` (boundary), `description` (boundary), `onerror` (boundary), `children` (boundary) | Look at the two contents before a failure | every part inside its alert, in order, nothing past the frame | ok |
| error-boundary-2 | typical | `error-boundary`, `title` (boundary), `description` (boundary), `onerror` (boundary), `children` (boundary) | Break both, load the first again | an alert in place of each; the first content comes back | ok |
| error-boundary-3 | middle | `error-boundary` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| error-boundary-4 | edge [rtl] | `error-boundary` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| error-boundary-5 | edge [forced-colors] | `error-boundary` | The example in forced colors | every alert has a visible border | ok |
| error-boundary-6 | edge [zoom-200, large-font] | `error-boundary` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the two alerts | every part inside its alert, in order, nothing past the frame | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Read the styles of the parts | a bold title; square corners | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site while the example is shown | every background takes the color of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic` | The example in `dir="rtl"` | icon on the right, cross on the left, nothing cut | ok |
| semantic-5 | edge [forced-colors] | `semantic` | The example in forced colors | every alert has a visible border | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px) | nothing cut, overlapping or past the frame | ok |
| p-type-live | edge [live-change] | `type` (api) | Change `type` from success to error with a button | colors, icon and role change in place | ok |
| p-type-forced | edge [forced-colors] | `type` (api) | Two types in forced colors | a border and an icon on both | ok |
| p-title-empty | edge [empty, only-spaces] | `title` (api) | Title: an empty string, then three spaces | the alert keeps the height of a line, no hole | ok |
| p-title-long | edge [long-text, no-spaces, rtl] | `title` (api) | Title: a long sentence, one long word, an Arabic text right to left | the text wraps or breaks, nothing overlaps or leaves the alert, the title stays at the first line | ok |
| p-title-number | edge [zero, negative, huge] | `title` (api) | Title: 0, -5 and 123456789012345 | each number is drawn | ok |
| p-description-empty | edge [empty, only-spaces] | `description` (api) | Description: an empty string, then three spaces | the alert keeps the height of a line, no hole | ok |
| p-description-long | edge [long-text, no-spaces, rtl] | `description` (api) | Description: a long sentence, one long word, an Arabic text right to left | the text wraps or breaks, nothing overlaps or leaves the alert, the title stays at the first line | ok |
| p-description-number | edge [zero, negative, huge] | `description` (api) | Description: 0, -5 and 123456789012345 | each number is drawn | ok |
| p-icon-empty | edge [empty, only-spaces] | `icon` (api) | Icon: an empty string, then three spaces | the alert keeps the height of a line, no hole | ok |
| p-icon-long | edge [long-text, no-spaces, rtl] | `icon` (api) | Icon: a long sentence, one long word, an Arabic text right to left | the text wraps or breaks, nothing overlaps or leaves the alert, the title stays at the first line | ok |
| p-icon-number | edge [zero, negative, huge] | `icon` (api) | Icon: 0, -5 and 123456789012345 | each number is drawn | ok |
| p-action-empty | edge [empty, only-spaces] | `action` (api) | Action: an empty string, then three spaces | the alert keeps the height of a line, no hole | ok |
| p-action-long | edge [long-text, no-spaces, rtl] | `action` (api) | Action: a long sentence, one long word, an Arabic text right to left | the text wraps or breaks, nothing overlaps or leaves the alert, the title stays at the first line | ok |
| p-action-number | edge [zero, negative, huge] | `action` (api) | Action: 0, -5 and 123456789012345 | each number is drawn | ok |
| p-showIcon-live | edge [live-change] | `showIcon` (api) | Show the icon with a button, a long title | the text moves aside and wraps again | ok |
| p-showIcon-rtl | edge [rtl] | `showIcon` (api) | An Arabic title with an icon | the icon on the right | ok |
| p-banner-rtl | edge [rtl] | `banner` (api) | An Arabic banner | icon on the right, cross on the left | ok |
| p-banner-long | edge [long-text] | `banner` (api) | A banner of two long sentences | the text wraps, the cross stays at the first line | ok |
| p-variant-forced | edge [forced-colors] | `variant` (api) | A filled alert and a banner in forced colors | both have a border | ok |
| p-variant-live | edge [live-change] | `variant` (api) | Change `variant` with a button | the size does not change | ok |
| p-closable-keyboard | edge [keyboard-only] | `closable` (api) | Close the first of two with Enter | only the first goes; the focus ring on the next | ok |
| p-closable-row | edge [long-text, no-spaces] | `closable` (api) | In a flex row, alone in a row, in a paragraph with a long word | nothing leaves its host | ok |
| p-onclose-double | edge [double-click] | `onclose` (api) | A double click with `preventDefault` | called twice, the alert stays | ok |
| p-onclose-keyboard | edge [keyboard-only] | `onclose` (api) | Space on the close button | called once, the alert goes | ok |
| p-onafterclose-mid | edge [mid-animation] | `onafterclose` (api) | A second press while the alert folds up | called once | ok |
| p-onafterclose-rapid | edge [rapid] | `onafterclose` (api) | Close three alerts at once | called three times, nothing is left | ok |
| p-labels-empty | edge [empty] | `labels` (api) | An empty word | only the title is read | ok |
| p-labels-long | edge [long-text] | `labels` (api) | A word that is a long sentence | it stays hidden and moves nothing | ok |
| p-classNames-rtl | edge [rtl] | `classNames` (api) | Classes on title and close, right to left | the order is mirrored | ok |
| p-classNames-forced | edge [forced-colors] | `classNames` (api) | Classes on root and icon, in forced colors | the border stays | ok |
| p-styles-huge | edge [large-font, zero] | `styles` (api) | A title of 40 px and no padding | icon and cross on the line of the title, nothing cut | ok |
| p-styles-long | edge [long-text] | `styles` (api) | A section 120 px wide with a long title | the text wraps in 120 px | ok |
| p-closeIcon-empty | edge [empty, only-spaces] | `closeIcon` (closable) | Close text: an empty string, then three spaces | the alert keeps the height of a line, no hole | ok |
| p-closeIcon-long | edge [long-text, no-spaces, rtl] | `closeIcon` (closable) | Close text: a long sentence, one long word, an Arabic text right to left | the text wraps or breaks, nothing overlaps or leaves the alert, the title stays at the first line | ok |
| p-closeIcon-number | edge [zero, negative, huge] | `closeIcon` (closable) | Close text: 0, -5 and 123456789012345 | each number is drawn | ok |
| p-disabled-press | edge [rapid] | `disabled` (closable) | A click sent by a script to the disabled button | the alert stays | ok |
| p-disabled-forced | edge [forced-colors] | `disabled` (closable) | A disabled and a working button in forced colors | the disabled cross has the disabled color of the system, the other the button color | ok |
| p-boundary-title-empty | edge [empty, only-spaces] | `title` (boundary) | Title of the boundary: an empty string, then three spaces | the alert keeps the height of a line, no hole | ok |
| p-boundary-title-long | edge [long-text, no-spaces, rtl] | `title` (boundary) | Title of the boundary: a long sentence, one long word, an Arabic text right to left | the text wraps or breaks, nothing overlaps or leaves the alert, the title stays at the first line | ok |
| p-boundary-title-number | edge [zero, negative, huge] | `title` (boundary) | Title of the boundary: 0, -5 and 123456789012345 | each number is drawn | ok |
| p-boundary-description-empty | edge [empty, only-spaces] | `description` (boundary) | Description of the boundary: an empty string, then three spaces | the alert keeps the height of a line, no hole | ok |
| p-boundary-description-long | edge [long-text, no-spaces, rtl] | `description` (boundary) | Description of the boundary: a long sentence, one long word, an Arabic text right to left | the text wraps or breaks, nothing overlaps or leaves the alert, the title stays at the first line | ok |
| p-boundary-description-number | edge [zero, negative, huge] | `description` (boundary) | Description of the boundary: 0, -5 and 123456789012345 | each number is drawn | ok |
| p-onerror-rapid | edge [rapid] | `onerror` (boundary) | Draw again three times, it fails each time | told four times, one alert | ok |
| p-onerror-throw | edge [wrong-value] | `onerror` (boundary) | The content throws `null` | told once, an alert is drawn | ok |
| p-children-empty | edge [empty] | `children` (boundary) | No content, then an empty string | nothing is drawn, no alert | ok |
| p-children-nested | edge [live-change] | `children` (boundary) | A boundary in a boundary, the inner content fails | only the inner part is replaced | ok |

<!-- three-views runs: types-1=54f743ef0922 types-2=c0447970b527 types-3=607d337e8a77 types-4=c0314daaa6a5 types-5=b3670c3889c5 types-6=5bb9c9b2fc18 description-1=a49e13443dd7 description-2=e179da543b54 description-3=6cfccaf0d618 description-4=f20b2ee5d405 description-5=0cc8ad3f10b8 description-6=99afc1ea1191 icon-1=f11431889f74 icon-2=0b4acb8018c9 icon-3=539534e032f0 icon-4=39b40e9cf646 icon-5=37218c517ab6 icon-6=776ca7ab6c9e closable-1=4c36114f0f84 closable-2=79d39623a446 closable-3=1e5a501b904b closable-4=d40509ea017d closable-5=1ff25696169d closable-6=bbc2c3ac28c0 close-button-1=f52e034d833f close-button-2=efe9e4e8e854 close-button-3=7373bf416a1c close-button-4=2aad75c3820f close-button-5=38fe42a73846 close-button-6=0c6c78667a40 action-1=5baa1fa66be4 action-2=54aa8467296b action-3=71206e7104e4 action-4=d53e83eaf9cf action-5=cbfd5aa2f770 action-6=7ab5160e028b banner-1=9840d243814b banner-2=c037e4c0a990 banner-3=1cba4bb14942 banner-4=118914e1a470 banner-5=cb6b38d09bfc banner-6=4ee741ddb62a variant-1=9e25acfa16b7 variant-2=becf6b8673df variant-3=8a45d37f3e75 variant-4=5319880b1524 variant-5=7b8730cb84f2 variant-6=f6f5705557fe speech-1=ddc0c873d5d5 speech-2=7fc5591e37f4 speech-3=ffc3b75b9551 speech-4=d3470b07e95d speech-5=11f93f925cef speech-6=7646e02bd69c global-1=9df54894d35e global-2=a7226b9b1f17 global-3=03be4cc0e5de global-4=15f345ea6562 global-5=5d575e11e0a5 global-6=78ef2dad3066 error-boundary-1=6fe72ac10003 error-boundary-2=45616973407e error-boundary-3=7a6ba72a38c0 error-boundary-4=2854707dd279 error-boundary-5=da27936cdcc7 error-boundary-6=1d62fbe8f7ee semantic-1=e389a0476d42 semantic-2=3202f5ed922d semantic-3=eba66938eb9e semantic-4=5a8bf1bfee7e semantic-5=f927fce41270 semantic-6=2c762f30924c p-type-live=e4657117eaa7 p-type-forced=d343d2ea485d p-title-empty=fb4a93fcb6e2 p-title-long=f2debbb4f9d0 p-title-number=fcf51418e838 p-description-empty=e68c9351f535 p-description-long=3d4efb040b20 p-description-number=043c488e76f5 p-icon-empty=9726145bc716 p-icon-long=a2c6bfd477ae p-icon-number=51e2c67300ba p-action-empty=d7aad9fb14d3 p-action-long=f24c05ddde82 p-action-number=1c489e34f9f3 p-showIcon-live=5e86a93735c4 p-showIcon-rtl=8f5c18a575ee p-banner-rtl=1c742e9d7529 p-banner-long=7bc1afae30a3 p-variant-forced=87a9147c2619 p-variant-live=421e010ac83b p-closable-keyboard=79ff09ecae7f p-closable-row=d281603e204c p-onclose-double=817438ada89a p-onclose-keyboard=3480c95e31a8 p-onafterclose-mid=513030dc0996 p-onafterclose-rapid=7360327e6fa3 p-labels-empty=d50bba184ecc p-labels-long=536b369c9008 p-classNames-rtl=22b294724d66 p-classNames-forced=3fdb2b9a6592 p-styles-huge=b4e5e7c55098 p-styles-long=386f34ec635e p-closeIcon-empty=796c4a943f73 p-closeIcon-long=0d5e1a38c1de p-closeIcon-number=65663f558827 p-disabled-press=b876b994ccc3 p-disabled-forced=22d352101ebd p-boundary-title-empty=b9385839171a p-boundary-title-long=eff3d0417eeb p-boundary-title-number=aa15e47c5388 p-boundary-description-empty=0f8804b8325a p-boundary-description-long=0cb141d2cf84 p-boundary-description-number=f11faeca9cf8 p-onerror-rapid=50d3294acc5d p-onerror-throw=dc491d89c3fb p-children-empty=40a589f65c61 p-children-nested=302417bc7700 -->
