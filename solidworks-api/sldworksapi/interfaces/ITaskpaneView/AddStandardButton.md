---
type: method
interface: ITaskpaneView
member: AddStandardButton
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# ITaskpaneView.AddStandardButton

Adds a standard SOLIDWORKS button to the Task Pane.

## Signature

```csharp
System.Boolean AddStandardButton(System.Int32 BitmapOption, System.String ToolTip)
```

## Parameters

- `BitmapOption` (System.Int32): Type of standard SOLIDWORKS button as defined in swTaskPaneBitmapsOptions_e
- `ToolTip` (System.String): ToolTip for the standard SOLIDWORKS button

## Return Value

True if a standard SOLIDWORKS button is added to the Task Pane, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Add Buttons to Task Pane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VB.htm)
- [Add Buttons to Task Pane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VBNET.htm)
- [Add Buttons to Task Pane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_CSharp.htm)

## See Also

- `ITaskpaneView.AddCustomButton`
- `DTaskpaneViewEvents_TaskPaneToolbarButtonClickedEventHandler`
- `ITaskpaneView.GetButtonState`
- `ITaskpaneView.SetButtonState`
