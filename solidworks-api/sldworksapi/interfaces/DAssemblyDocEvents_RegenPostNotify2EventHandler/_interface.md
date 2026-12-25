---
type: event
interface: DAssemblyDocEvents_RegenPostNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_RegenPostNotify2EventHandler

Post-notifies the user program when an assembly document is rebuilt.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_RegenPostNotify2EventHandler(System.Object stopFeature)
```

## Parameters

- `stopFeature` (System.Object):

  - If rolled back, the assembly feature below the rollback bar in the FeatureManager design tree

  - If rebuilt, Nothing or null

## Remarks

If developing a C++ application, use swAssemblyRegenPostNotify2 to register for this notification.

Use DAssemblyDocEvents RegenNotifyEventHandler to fire an event before the assembly is about to be rebuilt.

You can also use IModelDoc2::GetUpdateStamp to determine when changes take place in this document.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Fire Assembly Rebuild Events (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Regen_Post_Notify2_Event_Handler_Example_CSharp.htm)
- [Fire Assembly Rebuild Events (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Regen_Post_Notify2_Event_Handler_Example_VBNET.htm)
- [Fire Assembly Rebuild Events (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Regen_Post_Notify2_Event_Handler_Example_VB.htm)
