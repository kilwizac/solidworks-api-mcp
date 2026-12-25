---
type: event
interface: DPartDocEvents_UndoPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [parts]
---

# DPartDocEvents_UndoPreNotifyEventHandler

Fired before an Undo operation occurs in a part document.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_UndoPreNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swPartUndoPreNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Fire Undo and Redo Pre- and Post-notifications in Part Document (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Undo_and_Redo_Pre-_and_Post-notifications_in_Part_Document_Example_CSharp.htm)
- [Fire Undo and Redo Pre- and Post-notifications in Part Document (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Undo_and_Redo_Pre_and_Post-notifications_in_Part_Document_Example_VBNET.htm)
- [Fire Undo and Redo Pre- and Post-notifications in Part Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Undo_and_Redo_Pre_and_Post-notifications_in_Part_Document_Example_VB6.htm)
