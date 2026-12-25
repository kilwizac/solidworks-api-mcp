---
type: event
interface: DAssemblyDocEvents_DestroyNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_DestroyNotify2EventHandler

Pre-notifies the user program when an assembly document is about to be destroyed.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_DestroyNotify2EventHandler(System.Int32 DestroyType)
```

## Parameters

- `DestroyType` (System.Int32): Value as defined by swDestroyNotifyType_e

## Remarks

The DestroyType argument indicates whether the assembly is being removed from memory (swDestroyNotifyDestroy) or if it remains open due to an outside reference (swDestroyNotifyHidden).

If developing a C++ application, use swAssemblyDestroyNotify2 to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
