---
type: event
interface: DFeatMgrViewEvents_ActivateNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [ui]
---

# DFeatMgrViewEvents_ActivateNotifyEventHandler

Post-notifies the user program once a FeatureManager design tree view is activated and returns the view handle.

## Signature

```csharp
public delegate System.Int32 DFeatMgrViewEvents_ActivateNotifyEventHandler(ref System.Object View)
```

## Parameters

- `View` (System.Object): View

## Remarks

This notification is generated if you created the FeatureManager design tree view using IModelViewManager::CreateFeatureMgrView2 instead of IModelDoc2::AddFeatureMgrView3.

If developing a C++ application, use swFMViewActivateNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
