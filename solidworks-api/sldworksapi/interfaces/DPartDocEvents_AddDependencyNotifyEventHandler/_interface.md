---
type: event
interface: DPartDocEvents_AddDependencyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2026 SP3
categories: [parts]
---

# DPartDocEvents_AddDependencyNotifyEventHandler

Fired when the part references the specified document for the first time.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_AddDependencyNotifyEventHandler(System.String PathName)
```

## Parameters

- `PathName` (System.String): The full name and path of the newly referenced document.

## Remarks

If developing a C++ application, use swPartAddDependencyNotify to register for this notification.

## Availability

SOLIDWORKS 2026 SP03, Revision Number 34.3
