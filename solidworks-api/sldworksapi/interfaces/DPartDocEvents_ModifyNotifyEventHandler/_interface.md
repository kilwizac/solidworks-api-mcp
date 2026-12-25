---
type: event
interface: DPartDocEvents_ModifyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [parts]
---

# DPartDocEvents_ModifyNotifyEventHandler

Notifies the user program when a document is marked as dirty for the first time.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_ModifyNotifyEventHandler()
```

## Remarks

If the user saves the document in the current SOLIDWORKS Design session, then the event is fired when the document is marked dirty again.

If developing a C++ application, use swPartModifyNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
