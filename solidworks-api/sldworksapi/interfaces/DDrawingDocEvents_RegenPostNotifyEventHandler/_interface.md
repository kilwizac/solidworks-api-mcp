---
type: event
interface: DDrawingDocEvents_RegenPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_RegenPostNotifyEventHandler

Post-notifies the user program when a drawing document has been regenerated.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_RegenPostNotifyEventHandler()
```

## Remarks

You can also use IModelDoc2::GetUpdateStamp to determine when changes have taken place in this document.

If developing a C++ application, use swDrawingRegenPostNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
