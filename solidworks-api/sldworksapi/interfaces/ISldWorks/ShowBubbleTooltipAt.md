---
type: method
interface: ISldWorks
member: ShowBubbleTooltipAt
returns: void
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [core, documents, ui]
---

# ISldWorks.ShowBubbleTooltipAt

Obsolete. Superseded by ISldWorks::ShowBubbleTooltipAt2.

## Signature

```csharp
void ShowBubbleTooltipAt(System.Int32 PointX, System.Int32 PointY, System.Int32 ArrowPos, System.String TitleString, System.String MessageString, System.String UrlLoc)
```

## Parameters

- `PointX` (System.Int32): x coordinate in pixels relative to upper-left corner of screen
- `PointY` (System.Int32): y coordinate in pixels relative to upper-left corner of screen
- `ArrowPos` (System.Int32): Arrow position as defined in swArrowPosition
- `TitleString` (System.String): Title of bubble ToolTip
- `MessageString` (System.String): Message string of bubble ToolTip
- `UrlLoc` (System.String): Any valid Windows Internet Explorer file (see Remarks)

## Remarks

| If you specified a... | Then the ToolTip's bubble... |
|---|---|
| gif, .jpg, or .jpeg image for urlLoc | Is automatically expanded to accommodate the image |
| URL for urlLoc | Cannot be resized; if the URL is: an HTML file, then the contents of the HTML file are displayed in the bubble ToolTip; to a website, then the default or specified web page at that website is displayed in the bubble ToolTip |

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Example on the help page of ISldWorks.ShowBubbleTooltipAt](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~ShowBubbleTooltipAt.html)

## See Also

- `ISldWorks.ShowBubbleTooltip`
