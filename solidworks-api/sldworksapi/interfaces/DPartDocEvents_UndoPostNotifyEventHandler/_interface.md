---
type: event
interface: DPartDocEvents_UndoPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [parts]
---

# DPartDocEvents_UndoPostNotifyEventHandler

Fired after an Undo action occurs in a part document.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_UndoPostNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swPartUndoPostNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Undo Feature and Fire Undo Post-Notify Event (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Feature_and_Fire_Undo_Post-Notify_Event_Example_VB.htm)
- [Undo Feature and Fire Undo Post-Notify Event (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Feature_and_Fire_Undo_Post-Notify_Event_Example_VBNET.htm)
- [Undo Feature and Fire Undo Post-Notify Event (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Feature_and_Fire_Undo_Post-Notify_Event_Example_CSharp.htm)
