---
type: event
interface: DAssemblyDocEvents_FeatureManagerTreeRebuildNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2003 SP3
categories: [assemblies, features]
---

# DAssemblyDocEvents_FeatureManagerTreeRebuildNotifyEventHandler

Post-notifies the user program when the active document's FeatureManager design tree is being rebuilt.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FeatureManagerTreeRebuildNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblyFeatureManagerTreeRebuildNotify to register for this notification.

This notification is only used by SOLIDWORKS Animator.

## Availability

SOLIDWORKS 2003 SP3, Revision Number 11.3
