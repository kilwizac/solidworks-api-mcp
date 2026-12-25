---
type: event
interface: DPartDocEvents_RedoPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [parts]
---

# DPartDocEvents_RedoPostNotifyEventHandler

Fired after a Redo operation occurs in a part document.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_RedoPostNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swPartRedoPostNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Fire Undo and Redo Pre- and Post-notifications in a Part Document (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Undo_and_Redo_Pre-_and_Post-notifications_in_Part_Document_Example_CSharp.htm)
- [Fire Undo and Redo Pre- and Post-notifications in a Part Document (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_Display_State_Changes_in_Part_Document_Example_VBNET.htm)
- [Fire Undo and Redo Pre- and Post-notifications in a Part Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_Display_State_Changes_in_Part_Document_Example_VB6.htm)
