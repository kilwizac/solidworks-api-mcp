---
type: event
interface: DAssemblyDocEvents_UserSelectionPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [assemblies, selections, ui]
---

# DAssemblyDocEvents_UserSelectionPostNotifyEventHandler

Fired after an entity is selected in an assembly document.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_UserSelectionPostNotifyEventHandler()
```

## Remarks

Only selections made interactively fire this event; selections made programmatically are ignored by this event.

If developing a C++ application, use swAssemblyUserSelectionPostNotify to register for this notification.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Fire Event After Selection Made (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Event_After_Selection_Made_Example_CSharp.htm)
- [Fire Event After Selection Made (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Event_After_Selection_Made_Example_VBNET.htm)
- [Fire Event After Selection Made (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Event_After_Selection_Made_Example_VB.htm)
