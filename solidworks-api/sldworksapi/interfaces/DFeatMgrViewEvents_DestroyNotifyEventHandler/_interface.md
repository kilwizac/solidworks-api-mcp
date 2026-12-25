---
type: event
interface: DFeatMgrViewEvents_DestroyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [ui]
---

# DFeatMgrViewEvents_DestroyNotifyEventHandler

Pre-notifies the user program when a FeatureManager design tree view is about to be destroyed and returns the view handle.

## Signature

```csharp
public delegate System.Int32 DFeatMgrViewEvents_DestroyNotifyEventHandler(ref System.Object View)
```

## Parameters

- `View` (System.Object): View

## Remarks

If developing a C++ application, use swFMViewDestroyNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
