import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  alignmentDvbSubDestinationSettingsSchema,
  type AlignmentDvbSubDestinationSettings,
} from "./alignment-dvb-sub-destination-settings.js";
import { backgroundColorSchema, type BackgroundColor } from "./background-color.js";
import { fontColorSchema, type FontColor } from "./font-color.js";
import { inputLocationSchema, type InputLocation } from "./input-location.js";
import { outlineColorSchema, type OutlineColor } from "./outline-color.js";
import { shadowColorSchema, type ShadowColor } from "./shadow-color.js";
import { subtitleRowsSchema, type SubtitleRows } from "./subtitle-rows.js";
import { teletextGridControlSchema, type TeletextGridControl } from "./teletext-grid-control.js";

export type DvbSubDestinationSettings = {
  /**
   * If no explicit xPosition or yPosition is provided, setting alignment to centered will place the
   * captions at the bottom center of the output. Similarly, setting a left alignment will align
   * captions to the bottom left of the output. If x and y positions are given in conjunction with
   * the alignment parameter, the font will be justified (either left or centered) relative to those
   * coordinates. Selecting "smart" justification will left-justify live subtitles and
   * center-justify pre-recorded subtitles. This option is not valid for source captions that are
   * STL or 608/embedded. These source settings are
   */
  alignment?: AlignmentDvbSubDestinationSettings;
  /**
   * Specifies the color of the rectangle behind the captions. All burn-in and DVB-Sub font settings
   * must match.
   */
  backgroundColor?: BackgroundColor;
  /**
   * Specifies the opacity of the background rectangle. 255 is opaque; 0 is transparent. Leaving
   * this parameter blank is equivalent to setting it to 0 (transparent). All burn-in and DVB-Sub
   * font settings must match.
   */
  backgroundOpacity?: number;
  font?: InputLocation;
  /**
   * Specifies the color of the burned-in captions. This option is not valid for source captions
   * that are STL, 608/embedded or teletext. These source settings are already pre-defined by the
   * caption stream. All burn-in and DVB-Sub font settings must match.
   */
  fontColor?: FontColor;
  /**
   * Specifies the opacity of the burned-in captions. 255 is opaque; 0 is transparent. All burn-in
   * and DVB-Sub font settings must match.
   */
  fontOpacity?: number;
  /**
   * Font resolution in DPI (dots per inch); default is 96 dpi. All burn-in and DVB-Sub font
   * settings must match.
   */
  fontResolution?: number;
  /**
   * When set to auto fontSize will scale depending on the size of the output. Giving a positive
   * integer will specify the exact font size in points. All burn-in and DVB-Sub font settings must
   * match.
   */
  fontSize?: string;
  /**
   * Specifies font outline color. This option is not valid for source captions that are either
   * 608/embedded or teletext. These source settings are already pre-defined by the caption stream.
   * All burn-in and DVB-Sub font settings must match.
   */
  outlineColor?: OutlineColor;
  /**
   * Specifies font outline size in pixels. This option is not valid for source captions that are
   * either 608/embedded or teletext. These source settings are already pre-defined by the caption
   * stream. All burn-in and DVB-Sub font settings must match.
   */
  outlineSize?: number;
  /**
   * Specifies the color of the shadow cast by the captions. All burn-in and DVB-Sub font settings
   * must match.
   */
  shadowColor?: ShadowColor;
  /**
   * Specifies the opacity of the shadow. 255 is opaque; 0 is transparent. Leaving this parameter
   * blank is equivalent to setting it to 0 (transparent). All burn-in and DVB-Sub font settings
   * must match.
   */
  shadowOpacity?: number;
  /**
   * Specifies the horizontal offset of the shadow relative to the captions in pixels. A value of -2
   * would result in a shadow offset 2 pixels to the left. All burn-in and DVB-Sub font settings
   * must match.
   */
  shadowXOffset?: number;
  /**
   * Specifies the vertical offset of the shadow relative to the captions in pixels. A value of -2
   * would result in a shadow offset 2 pixels above the text. All burn-in and DVB-Sub font settings
   * must match.
   */
  shadowYOffset?: number;
  /**
   * Controls whether a fixed grid size will be used to generate the output subtitles bitmap. Only
   * applicable for Teletext inputs and DVB-Sub/Burn-in outputs.
   */
  teletextGridControl?: TeletextGridControl;
  /**
   * Specifies the horizontal position of the caption relative to the left side of the output in
   * pixels. A value of 10 would result in the captions starting 10 pixels from the left of the
   * output. If no explicit xPosition is provided, the horizontal caption position will be
   * determined by the alignment parameter. This option is not valid for source captions that are
   * STL, 608/embedded or teletext. These source settings are already pre-defined by the caption
   * stream. All burn-in and DVB-Sub font settings must match.
   */
  xPosition?: number;
  /**
   * Specifies the vertical position of the caption relative to the top of the output in pixels. A
   * value of 10 would result in the captions starting 10 pixels from the top of the output. If no
   * explicit yPosition is provided, the caption will be positioned towards the bottom of the
   * output. This option is not valid for source captions that are STL, 608/embedded or teletext.
   * These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub
   * font settings must match.
   */
  yPosition?: number;
  /**
   * Applies only when the input captions are Teletext and the output captions are DVB-Sub or
   * Burn-In. Choose the number of lines for the captions bitmap. The captions bitmap is 700 wide ×
   * 576 high and will be laid over the video. For example, a value of 16 divides the bitmap into 16
   * lines, with each line 36 pixels high (16 × 36 = 576). The default is 24 (24 pixels high). Enter
   * the same number in every encode in every output that converts the same Teletext source to
   * DVB-Sub or Burn-in.
   */
  subtitleRows?: SubtitleRows;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dvbSubDestinationSettingsSchema: Schema<DvbSubDestinationSettings> =
  s.object<DvbSubDestinationSettings>(
    {
      alignment: s.optional(s.lazy(() => alignmentDvbSubDestinationSettingsSchema)),
      backgroundColor: s.optional(s.lazy(() => backgroundColorSchema)),
      backgroundOpacity: s.optional(s.int()),
      font: s.optional(s.lazy(() => inputLocationSchema)),
      fontColor: s.optional(s.lazy(() => fontColorSchema)),
      fontOpacity: s.optional(s.int()),
      fontResolution: s.optional(s.int()),
      fontSize: s.optional(s.string()),
      outlineColor: s.optional(s.lazy(() => outlineColorSchema)),
      outlineSize: s.optional(s.int()),
      shadowColor: s.optional(s.lazy(() => shadowColorSchema)),
      shadowOpacity: s.optional(s.int()),
      shadowXOffset: s.optional(s.int()),
      shadowYOffset: s.optional(s.int()),
      teletextGridControl: s.optional(s.lazy(() => teletextGridControlSchema)),
      xPosition: s.optional(s.int()),
      yPosition: s.optional(s.int()),
      subtitleRows: s.optional(s.lazy(() => subtitleRowsSchema)),
      _keysMap: {
        alignment: "Alignment",
        backgroundColor: "BackgroundColor",
        backgroundOpacity: "BackgroundOpacity",
        font: "Font",
        fontColor: "FontColor",
        fontOpacity: "FontOpacity",
        fontResolution: "FontResolution",
        fontSize: "FontSize",
        outlineColor: "OutlineColor",
        outlineSize: "OutlineSize",
        shadowColor: "ShadowColor",
        shadowOpacity: "ShadowOpacity",
        shadowXOffset: "ShadowXOffset",
        shadowYOffset: "ShadowYOffset",
        teletextGridControl: "TeletextGridControl",
        xPosition: "XPosition",
        yPosition: "YPosition",
        subtitleRows: "SubtitleRows",
      },
    },
    { additionalProperties: s.json() },
  );
