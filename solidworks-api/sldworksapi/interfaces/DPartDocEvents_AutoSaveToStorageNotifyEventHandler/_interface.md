---
type: event
interface: DPartDocEvents_AutoSaveToStorageNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [file-io, parts]
---

# DPartDocEvents_AutoSaveToStorageNotifyEventHandler

Fired when the part document is automatically saved to third-party IStream storage.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_AutoSaveToStorageNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAutoSaveToStorageNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
