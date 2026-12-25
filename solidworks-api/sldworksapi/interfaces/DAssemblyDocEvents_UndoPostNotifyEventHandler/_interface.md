---
type: event
interface: DAssemblyDocEvents_UndoPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_UndoPostNotifyEventHandler

Fired after an Undo operation occurs in an assembly document.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_UndoPostNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblyUndoPostNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Undo Hidden Component and Fire Post-Notify Event (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Hidden_Component_and_Fire_Undo_Post-Notify_Event_Example_VB.htm)
- [Undo Hidden Component and Fire Post-Notify Event (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Hidden_Component_and_Fire_Undo_Post-Notify_Event_Example_VBNET.htm)
- [Undo Hidden Component and Fire Post-Notify Event (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Hidden_Component_and_Fire_Undo_Post-Notify_Event_Example_CSharp.htm)
