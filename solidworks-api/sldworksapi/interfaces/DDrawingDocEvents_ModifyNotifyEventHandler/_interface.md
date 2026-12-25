---
type: event
interface: DDrawingDocEvents_ModifyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_ModifyNotifyEventHandler

Fired when a document is marked as dirty for the first time.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_ModifyNotifyEventHandler()
```

## Remarks

If the user saves the document in the current SOLIDWORKS Design session, then the event is fired when the document is marked dirty again.

If developing a C++ application, use swDrawingModifyNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
