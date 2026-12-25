---
type: method
interface: ITaskpaneView
member: GetButtonState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# ITaskpaneView.GetButtonState

Gets whether the Task Pane button is enabled.

## Signature

```csharp
System.Boolean GetButtonState(System.Int32 ButtonIndex)
```

## Parameters

- `ButtonIndex` (System.Int32): Index of Task Pane button

## Return Value

True if the Task Pane button is enabled, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Add Buttons to Task Pane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_CSharp.htm)
- [Add Buttons to Task Pane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VBNET.htm)
- [Add Buttons to Task Pane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VB.htm)

## See Also

- `ITaskpaneView.SetButtonState`
- `ITaskpaneView.AddCustomButton`
- `ITaskpaneView.AddStandardButton`
- `DTaskpaneViewEvents_TaskPaneToolbarButtonClickedEventHandler`
