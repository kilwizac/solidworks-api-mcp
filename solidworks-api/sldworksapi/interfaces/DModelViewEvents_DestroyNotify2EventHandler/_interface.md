---
type: event
interface: DModelViewEvents_DestroyNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
---

# DModelViewEvents_DestroyNotify2EventHandler

Pre-notifies the user program when a model view is about to be destroyed.

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_DestroyNotify2EventHandler(System.Int32 DestroyType)
```

## Parameters

- `DestroyType` (System.Int32): Value as defined by swDestroyNotifyType_e

## Remarks

This event is sent when a view is being destroyed and will no longer be available to the end-user. In this case, the destroyType value is swDestroyNotifyDestroy.

This event is also sent for each view of a model when the document is closed, yet the view is not destroyed. This can happen when the model is being used by an open assembly or drawing document. In this case, the destroyType value is swDestroyNotifyHidden. This indicates that the view is still available for use, but is not visible.

If the part is then reopened, a IPartDoc ViewNewNotify2 event is again sent for all views in the part. At this point, you can recreate your link to these views, or if your application did not destroy the views, you can recognize that these views are no longer hidden. When the document and all referencing assemblies and drawings are finally closed, then the views are destroyed and this event is sent for each of the model views, with the destroyType = swDestroyNotifyDestroy.

If developing a C++ application, use swViewDestroyNotify2 to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
