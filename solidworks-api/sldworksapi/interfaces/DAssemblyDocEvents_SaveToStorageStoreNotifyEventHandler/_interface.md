---
type: event
interface: DAssemblyDocEvents_SaveToStorageStoreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies, file-io]
---

# DAssemblyDocEvents_SaveToStorageStoreNotifyEventHandler

Fired when it is safe to save data to third-party IStorage storage.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_SaveToStorageStoreNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblySaveToStorageStoreNotify to register for this notification.

Call IModelDocExtension::IGet3rdPartyStorageStore after receiving this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
