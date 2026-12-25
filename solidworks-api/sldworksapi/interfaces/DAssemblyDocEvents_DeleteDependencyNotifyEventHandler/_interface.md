---
type: event
interface: DAssemblyDocEvents_DeleteDependencyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2026 SP3
categories: [assemblies]
---

# DAssemblyDocEvents_DeleteDependencyNotifyEventHandler

Fired when the assembly no longer references the specified document.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_DeleteDependencyNotifyEventHandler(System.String PathName)
```

## Parameters

- `PathName` (System.String): The full name and path of the document no longer referenced.

## Remarks

If developing a C++ application, use swAssemblyDeleteDependencyNotify to register for this notification.

## Availability

SOLIDWORKS 2026 SP03, Revision Number 34.3
