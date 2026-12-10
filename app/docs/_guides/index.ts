// The hand-written part of each component page lives in its own folder:
// <name>/guide.tsx fills in the Guide shape (see types.ts), next to one file per example.
// Components without a folder here get the generated page only.
import buttonGuide from "./button/guide"
import inputGuide from "./input/guide"
import textareaGuide from "./textarea/guide"
import labelGuide from "./label/guide"
import checkboxGuide from "./checkbox/guide"
import radioGroupGuide from "./radio-group/guide"
import switchGuide from "./switch/guide"
import selectGuide from "./select/guide"
import sliderGuide from "./slider/guide"
import toggleGuide from "./toggle/guide"
import toggleGroupGuide from "./toggle-group/guide"
import dialogGuide from "./dialog/guide"
import alertDialogGuide from "./alert-dialog/guide"
import sheetGuide from "./sheet/guide"
import drawerGuide from "./drawer/guide"
import popoverGuide from "./popover/guide"
import tooltipGuide from "./tooltip/guide"
import hoverCardGuide from "./hover-card/guide"
import dropdownMenuGuide from "./dropdown-menu/guide"
import contextMenuGuide from "./context-menu/guide"
import alertGuide from "./alert/guide"
import toastGuide from "./toast/guide"
import progressGuide from "./progress/guide"
import skeletonGuide from "./skeleton/guide"
import spinnerGuide from "./spinner/guide"
import badgeGuide from "./badge/guide"
import cardGuide from "./card/guide"
import separatorGuide from "./separator/guide"
import accordionGuide from "./accordion/guide"
import collapsibleGuide from "./collapsible/guide"
import tableGuide from "./table/guide"
import scrollAreaGuide from "./scroll-area/guide"
import avatarGuide from "./avatar/guide"
import kbdGuide from "./kbd/guide"
import tabsGuide from "./tabs/guide"
import breadcrumbGuide from "./breadcrumb/guide"
import paginationGuide from "./pagination/guide"
import pocketCardGuide from "./pocket-card/guide"
import patchGuide from "./patch/guide"
import stitchGuide from "./stitch/guide"
import type { Guide } from "./types"

export const guides: Record<string, Guide> = {
  "button": buttonGuide,
  "input": inputGuide,
  "textarea": textareaGuide,
  "label": labelGuide,
  "checkbox": checkboxGuide,
  "radio-group": radioGroupGuide,
  "switch": switchGuide,
  "select": selectGuide,
  "slider": sliderGuide,
  "toggle": toggleGuide,
  "toggle-group": toggleGroupGuide,
  "dialog": dialogGuide,
  "alert-dialog": alertDialogGuide,
  "sheet": sheetGuide,
  "drawer": drawerGuide,
  "popover": popoverGuide,
  "tooltip": tooltipGuide,
  "hover-card": hoverCardGuide,
  "dropdown-menu": dropdownMenuGuide,
  "context-menu": contextMenuGuide,
  "alert": alertGuide,
  "toast": toastGuide,
  "progress": progressGuide,
  "skeleton": skeletonGuide,
  "spinner": spinnerGuide,
  "badge": badgeGuide,
  "card": cardGuide,
  "separator": separatorGuide,
  "accordion": accordionGuide,
  "collapsible": collapsibleGuide,
  "table": tableGuide,
  "scroll-area": scrollAreaGuide,
  "avatar": avatarGuide,
  "kbd": kbdGuide,
  "tabs": tabsGuide,
  "breadcrumb": breadcrumbGuide,
  "pagination": paginationGuide,
  "pocket-card": pocketCardGuide,
  "patch": patchGuide,
  "stitch": stitchGuide,
}
