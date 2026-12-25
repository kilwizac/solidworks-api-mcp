---
type: event
interface: DAssemblyDocEvents_AddMatePostNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_AddMatePostNotify2EventHandler

Fired after one or more mates are created in an assembly.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_AddMatePostNotify2EventHandler(ref System.Object Mates)
```

## Parameters

- `Mates` (System.Object): Array of new mates

## Remarks

If developing a C++ application, use swAssemblyAddMatePostNotify2 to register for this notification.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Fire Notification After Adding a Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_After_Adding_a_Mate_Example_VB.htm)
- [Fire Notification After Adding a Mate (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_After_Adding_a_Mate_Example_VBNET.htm)
- [Fire Notification After Adding a Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_After_Adding_a_Mate_Example_CSharp.htm)
