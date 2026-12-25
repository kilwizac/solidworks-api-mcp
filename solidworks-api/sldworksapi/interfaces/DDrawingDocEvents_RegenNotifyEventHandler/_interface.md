---
type: event
interface: DDrawingDocEvents_RegenNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_RegenNotifyEventHandler

Pre-notifies the user program when a drawing document is about to be regenerated.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_RegenNotifyEventHandler()
```

## Remarks

You can also use IModelDoc2::GetUpdateStamp to determine when changes have taken place in this document.

If developing a C++ application, use swDrawingRegenNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
