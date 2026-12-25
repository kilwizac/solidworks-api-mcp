---
type: event
interface: DDrawingDocEvents_SaveToStorageNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings, file-io]
---

# DDrawingDocEvents_SaveToStorageNotifyEventHandler

Fired when it is safe to save data to third-party IStream storage.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_SaveToStorageNotifyEventHandler()
```

## Remarks

Call IModelDoc2::IGet3rdPartyStorage after receiving this notification.

If developing a C++ application, use swDrawingSaveToStorageNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
