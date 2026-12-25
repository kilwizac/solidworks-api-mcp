---
type: event
interface: DDrawingDocEvents_LoadFromStorageNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_LoadFromStorageNotifyEventHandler

Fired when it is safe to load data from third-party IStream storage.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_LoadFromStorageNotifyEventHandler()
```

## Remarks

Call IModelDoc2::IGet3rdPartyStorage after receiving this notification. This notification is sent even when the third-party storage node is empty.

If developing a C++ application, use swDrawingLoadFromStorageNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
