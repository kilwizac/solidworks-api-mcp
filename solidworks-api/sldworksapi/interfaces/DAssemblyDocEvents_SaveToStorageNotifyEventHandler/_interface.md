---
type: event
interface: DAssemblyDocEvents_SaveToStorageNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies, file-io]
---

# DAssemblyDocEvents_SaveToStorageNotifyEventHandler

Fired when it is safe to save data to third-party IStream storage.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_SaveToStorageNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblySaveToStorageNotify to register for this notification.

Call IModelDoc2::IGet3rdPartyStorage after receiving this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
