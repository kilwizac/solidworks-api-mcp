---
type: method
interface: ISldWorks
member: ShowBubbleTooltip
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP3
categories: [core, documents, ui]
---

# ISldWorks.ShowBubbleTooltip

Displays a bubble ToolTip and flashes the specified toolbar button.

## Signature

```csharp
void ShowBubbleTooltip(System.Int32 PointAt, System.String FlashButtonIDs, System.Int32 TitleResID, System.String TitleString, System.String MessageString)
```

## Parameters

- `PointAt` (System.Int32): Toolbar button ID
- `FlashButtonIDs` (System.String): Array of strings for the toolbar buttons
- `TitleResID` (System.Int32): Title resource ID of bubble Tooltip or 0
- `TitleString` (System.String): Title of bubble ToolTip
- `MessageString` (System.String): Message string of bubble ToolTip

## Availability

SOLIDWORKS 2006 SP3, Revision Number 14.3

## Examples

- [Flash an Add-in's Toolbar Button (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Flash_an_Add-in_s_Toolbar_Button_Example_VB.htm)

## See Also

- `ISldWorks.ShowBubbleTooltipAt2`
