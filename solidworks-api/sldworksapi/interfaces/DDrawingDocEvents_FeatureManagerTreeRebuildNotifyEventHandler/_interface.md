---
type: event
interface: DDrawingDocEvents_FeatureManagerTreeRebuildNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2003 SP3
categories: [drawings, features]
---

# DDrawingDocEvents_FeatureManagerTreeRebuildNotifyEventHandler

Post-notifies the user program when the active document's FeatureManager design tree is being rebuilt.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_FeatureManagerTreeRebuildNotifyEventHandler()
```

## Remarks

This notification is only used by SOLIDWORKS Animator.

If developing a C++ application, use swDrawingFeatureManagerTreeRebuildNotify to register for this notification.

## Availability

SOLIDWORKS 2003 SP3, Revision Number 11.3
