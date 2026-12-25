---
type: event
interface: DDrawingDocEvents_UndoPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings]
---

# DDrawingDocEvents_UndoPreNotifyEventHandler

Fired before an Undo action occurs in a drawing document.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_UndoPreNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swDrawingUndoPreNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Undo Deleted Note and Fire Pre- and Post-notify Events (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Deleted_Note_and_Fire_Undo_Post-Notify_Event_Example_CSharp.htm)
- [Undo Deleted Note and Fire Pre- and Post-notify Events (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Deleted_Note_and_Fire_Undo_Post-Notify_Event_Example_VBNET.htm)
- [Undo Deleted Note and Fire Pre- and Post-notify Events (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Deleted_Note_and_Fire_Undo_Post-Notify_Event_Example_VB.htm)
