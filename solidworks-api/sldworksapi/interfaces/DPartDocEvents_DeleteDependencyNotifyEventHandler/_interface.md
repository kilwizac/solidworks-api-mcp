---
type: event
interface: DPartDocEvents_DeleteDependencyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2026 SP3
categories: [parts]
---

# DPartDocEvents_DeleteDependencyNotifyEventHandler

Fired when the part no longer references the specified document.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_DeleteDependencyNotifyEventHandler(System.String PathName)
```

## Parameters

- `PathName` (System.String): The full name and path of the document no longer referenced.

## Remarks

If developing a C++ application, use swPartDeleteDependencyNotify to register for this notification.

## Availability

SOLIDWORKS 2026 SP03, Revision Number 34.3
