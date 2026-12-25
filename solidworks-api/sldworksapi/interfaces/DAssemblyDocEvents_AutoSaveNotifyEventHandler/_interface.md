---
type: event
interface: DAssemblyDocEvents_AutoSaveNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies, file-io]
---

# DAssemblyDocEvents_AutoSaveNotifyEventHandler

Fired when the assembly document is automatically saved.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_AutoSaveNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the saved file

## Remarks

If developing a C++ application, use swAssemblyAutoSaveNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
