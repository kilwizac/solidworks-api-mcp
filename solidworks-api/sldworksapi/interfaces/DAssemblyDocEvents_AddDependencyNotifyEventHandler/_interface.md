---
type: event
interface: DAssemblyDocEvents_AddDependencyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2026 SP3
categories: [assemblies]
---

# DAssemblyDocEvents_AddDependencyNotifyEventHandler

Fired when the assembly references the specified document for the first time.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_AddDependencyNotifyEventHandler(System.String PathName)
```

## Parameters

- `PathName` (System.String): The full name and path of the newly referenced document.

## Remarks

If developing a C++ application, use swAssemblyAddDependencyNotify to register for this notification.

## Availability

SOLIDWORKS 2026 SP03, Revision Number 34.3
