---
type: event
interface: DFeatMgrViewEvents_DeactivateNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [ui]
---

# DFeatMgrViewEvents_DeactivateNotifyEventHandler

Post-notifies the user program once a FeatureManager design tree view is deactivated and returns the view handle.

## Signature

```csharp
public delegate System.Int32 DFeatMgrViewEvents_DeactivateNotifyEventHandler(ref System.Object View)
```

## Parameters

- `View` (System.Object): View

## Remarks

This notification is generated if you created the FeatureManager design tree view using IModelViewManager::CreateFeatureMgrView2 instead of IModelDoc2::AddFeatureMgrView3.

If developing a C++ application, use swFMViewDeactivateNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
