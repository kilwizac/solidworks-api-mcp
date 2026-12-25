---
type: method
interface: ITaskpaneView
member: SetButtonState
returns: void
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# ITaskpaneView.SetButtonState

Sets whether the Task Pane button is enabled.

## Signature

```csharp
void SetButtonState(System.Int32 ButtonIndex, System.Boolean Enable)
```

## Parameters

- `ButtonIndex` (System.Int32): Index of Task Pane button
- `Enable` (System.Boolean): True to enable Task Pane button, false to disable it

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Add Buttons to Task Pane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_CSharp.htm)
- [Add Buttons to Task Pane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VBNET.htm)
- [Add Buttons to Task Pane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VB.htm)

## See Also

- `ITaskpaneView.GetButtonState`
- `ITaskpaneView.AddCustomButton`
- `ITaskpaneView.AddStandardButton`
- `DTaskpaneViewEvents_TaskPaneToolbarButtonClickedEventHandler`
