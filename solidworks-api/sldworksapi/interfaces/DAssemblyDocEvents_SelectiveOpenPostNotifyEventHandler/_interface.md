---
type: event
interface: DAssemblyDocEvents_SelectiveOpenPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies, file-io, selections]
---

# DAssemblyDocEvents_SelectiveOpenPostNotifyEventHandler

Post-notifies the user program when assembly components are selected for Quick View/Selective Open.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_SelectiveOpenPostNotifyEventHandler(System.String NewAddedDisplayStateName, ref System.Object SelectedComponentNames)
```

## Parameters

- `NewAddedDisplayStateName` (System.String): Name of the new display state
- `SelectedComponentNames` (System.Object): Array of selected component names

## Remarks

If developing a C++ application, use swAssemblySelectiveOpenPostNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Selective Open Post-Notify Event (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Selective_Open_Post_Notify_Event_Example_VB.htm)
- [Selective Open Post-Notify Event (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Selective_Open_Post_Notify_Event_Example_VBNET.htm)
- [Selective Open Post-Notify Event (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Selective_Open_Post_Notify_Event_Example_CSharp.htm)
