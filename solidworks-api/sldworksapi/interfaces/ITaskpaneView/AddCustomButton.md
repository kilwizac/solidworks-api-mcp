---
type: method
interface: ITaskpaneView
member: AddCustomButton
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2011 SP0
categories: [ui]
---

# ITaskpaneView.AddCustomButton

Obsolete. Superseded by ITaskpaneView::AddCustomButton2.

## Signature

```csharp
System.Boolean AddCustomButton(System.String BitmapPath, System.String ToolTip)
```

## Parameters

- `BitmapPath` (System.String): Path and filename of the bitmap for the custom button
- `ToolTip` (System.String): ToolTip for the custom button

## Return Value

True if the custom button is added to the Task Pane, false if not

## Remarks

Button images can be either BMP (bitmap) or PNG and should be 16 pixels wide x 16 pixels high. The bitmap image can be 8-, 16-, 24-, or 32-bit depth.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `ITaskpaneView.AddStandardButton`
- `DTaskpaneViewEvents_TaskPaneToolbarButtonClickedEventHandler`
- `ITaskpaneView.GetButtonState`
- `ITaskpaneView.SetButtonState`
