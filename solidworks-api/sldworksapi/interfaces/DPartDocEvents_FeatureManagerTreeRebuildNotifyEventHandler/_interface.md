---
type: event
interface: DPartDocEvents_FeatureManagerTreeRebuildNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2003 SP3
categories: [features, parts]
---

# DPartDocEvents_FeatureManagerTreeRebuildNotifyEventHandler

Post-notifies the user program when the active document's FeatureManager design tree is being rebuilt.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FeatureManagerTreeRebuildNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swPartFeatureManagerTreeRebuildNotify to register for this notification.

## Availability

SOLIDWORKS 2003 SP3, Revision Number 11.3
