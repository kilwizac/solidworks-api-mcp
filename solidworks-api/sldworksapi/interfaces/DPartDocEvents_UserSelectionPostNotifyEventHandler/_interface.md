---
type: event
interface: DPartDocEvents_UserSelectionPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [parts, selections, ui]
---

# DPartDocEvents_UserSelectionPostNotifyEventHandler

Fired after an entity is selected in a part document.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_UserSelectionPostNotifyEventHandler()
```

## Remarks

Only selections made interactively fire this event; selections made programmatically are ignored by this event.

If developing a C++ application, use swPartUserSelectionPostNotify to register for this notification.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Fire Event After Selection Made (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Event_After_Selection_Made_Example_CSharp.htm)
- [Fire Event After Selection Made (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Event_After_Selection_Made_Example_VBNET.htm)
- [Fire Event After Selection Made (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Event_After_Selection_Made_Example_VB.htm)
