---
type: event
interface: DTaskpaneViewEvents_TaskPaneToolbarButtonClickedEventHandler
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# DTaskpaneViewEvents_TaskPaneToolbarButtonClickedEventHandler

Fired when a toolbar button on the Task Pane is clicked.

## Signature

```csharp
public delegate System.Int32 DTaskpaneViewEvents_TaskPaneToolbarButtonClickedEventHandler(System.Int32 ButtonIndex)
```

## Parameters

- `ButtonIndex` (System.Int32): Index of the toolbar button on the Task Pane that was clicked

## Remarks

If developing a C++ application, use swAppTaskPaneToolbarButtonClicked to register for this notification.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Add Buttons to Task Pane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VB.htm)
- [Add Buttons to Task Pane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VBNET.htm)
- [Add Buttons to Task Pane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_CSharp.htm)
