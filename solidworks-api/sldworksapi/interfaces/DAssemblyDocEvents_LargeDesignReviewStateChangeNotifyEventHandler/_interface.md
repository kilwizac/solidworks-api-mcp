---
type: event
interface: DAssemblyDocEvents_LargeDesignReviewStateChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2024 SP2
categories: [assemblies]
---

# DAssemblyDocEvents_LargeDesignReviewStateChangeNotifyEventHandler

Fired when the Large Design Review state changes in this assembly.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_LargeDesignReviewStateChangeNotifyEventHandler(System.Int16 PreviousState, System.Int16 newState)
```

## Parameters

- `PreviousState` (System.Int16): Old LDR state as defined by swAssemblyMode_e
- `newState` (System.Int16): New LDR state as defined by swAssemblyMode_e

## Remarks

If developing a C++ application, use swAssemblyLargeDesignReviewStateChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2024 SP02, Revision Number 32.2

## Examples

- [Example on the help page of DAssemblyDocEvents_LargeDesignReviewStateChangeNotifyEventHandler](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.DAssemblyDocEvents_LargeDesignReviewStateChangeNotifyEventHandler.html)
