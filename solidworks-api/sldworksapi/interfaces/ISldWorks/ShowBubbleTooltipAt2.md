---
type: method
interface: ISldWorks
member: ShowBubbleTooltipAt2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, documents, ui]
---

# ISldWorks.ShowBubbleTooltipAt2

Displays a bubble ToolTip at the specified location.

## Signature

```csharp
void ShowBubbleTooltipAt2(System.Int32 PointX, System.Int32 PointY, System.Int32 ArrowPos, System.String TitleString, System.String MessageString, System.Int32 TitleBitmapID, System.String TitleBitmap, System.String UrlLoc, System.Int32 Cookie, System.Int32 LinkStringID, System.String LinkString, System.String CallBack)
```

## Parameters

- `PointX` (System.Int32): x coordinate in pixels relative to upper-left corner of the screen (see Remarks)
- `PointY` (System.Int32): y coordinate in pixels relative to upper-left corner of the screen (see Remarks)
- `ArrowPos` (System.Int32): Arrow position as defined in swArrowPosition
- `TitleString` (System.String): Title of bubble ToolTip
- `MessageString` (System.String): Message for bubble ToolTip
- `TitleBitmapID` (System.Int32): ID of the bitmap to display in the bubble ToolTip as defined in swBitMaps (see Remarks)
- `TitleBitmap` (System.String): Path and filename of the bitmap to display before TitleString in the bubble ToolTip
- `UrlLoc` (System.String): Any valid Windows Internet Explorer file to display in the body of the bubble ToolTip (see Remarks)
- `Cookie` (System.Int32): Add-in's application ID specified in ISwAddin::ConnectToSW
- `LinkStringID` (System.Int32): ID of the hyperlink as defined in swLinkString (see Remarks)
- `LinkString` (System.String): String to show as the hyperlink in the bubble ToolTip
- `CallBack` (System.String): Name of the callback function for the hyperlink

## Remarks

If PointX and PointY are both set to 0 and TitleBitmapID is swBitMapTreeError and a PropertyManager page is displayed, then the bubble ToolTip will appear in the same location as the SOLIDWORKS Design user-interface Rebuild Errors bubble ToolTip. You must specify both TitleBitmapID and TitleBitmap values.

| If you specified a... | Then the bubble ToolTip... |
|---|---|
| gif, .jpg, or .jpeg image for UrlLoc | is automatically expanded to accommodate the image. |
| URL for UrlLoc | cannot be resized; if the URL: is an HTML file, then the contents of the HTML file are displayed in the bubble ToolTip. links to a website, then the default or specified web page at that website is displayed in the bubble ToolTip. |

The Cookie, LinkStringID, LinkString, and Callback parameters are intended for use by add-in applications to display a hyperlink in the bubble ToolTip that, when clicked, calls a function to do something outside of the application; for example, open the add-in application's Help system.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Example on the help page of ISldWorks.ShowBubbleTooltipAt2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~ShowBubbleTooltipAt2.html)

## See Also

- `ISldWorks.ShowBubbleTooltip`
- `ISldWorks.HideBubbleTooltip`
