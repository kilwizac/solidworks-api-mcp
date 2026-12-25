---
type: event
interface: DDrawingDocEvents_ViewCreatePreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [drawings, ui]
---

# DDrawingDocEvents_ViewCreatePreNotifyEventHandler

Pre-notifies the user application when a drawing view is about to be created.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_ViewCreatePreNotifyEventHandler(System.Object modelDocBeingAdded)
```

## Parameters

- `modelDocBeingAdded` (System.Object): Model document used to create the drawing view

## Remarks

This notification occurs just before the drawing view is added as a feature to the drawing document. Use IModelDoc2::GetPathName and IConfigurationManager::ActiveConfiguration to get the model document's path, filename, and configuration to use to create the drawing view.

This notification also gets fired for empty drawing views. Because empty drawing views do not have a model document, the argument ModelDocBeingAdded is NULL or Nothing. Use the event handler to check ModelDocBeingAdded for NULL or Nothing before using this notification.

If developing a C++ application, then use swDrawingViewCreatePreNotify to register for this notification.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
