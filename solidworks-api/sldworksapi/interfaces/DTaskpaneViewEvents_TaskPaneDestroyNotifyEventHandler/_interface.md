---
type: event
interface: DTaskpaneViewEvents_TaskPaneDestroyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
---

# DTaskpaneViewEvents_TaskPaneDestroyNotifyEventHandler

Pre-notifies the user program when an application-level Task Pane view is about to be destroyed.

## Signature

```csharp
public delegate System.Int32 DTaskpaneViewEvents_TaskPaneDestroyNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAppTaskPaneDestroyNotify to register for this notification.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Add Buttons to Task Pane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VB.htm)
- [Add Buttons to Task Pane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VBNET.htm)
- [Add Buttons to Task Pane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_CSharp.htm)
