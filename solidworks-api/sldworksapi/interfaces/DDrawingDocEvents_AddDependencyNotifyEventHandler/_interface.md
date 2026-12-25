---
type: event
interface: DDrawingDocEvents_AddDependencyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2026 SP3
categories: [drawings]
---

# DDrawingDocEvents_AddDependencyNotifyEventHandler

Fired when the drawing references the specified document for the first time.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_AddDependencyNotifyEventHandler(System.String PathName)
```

## Parameters

- `PathName` (System.String): The full name and path of the newly referenced document.

## Remarks

If developing a C++ application, use swDrawingAddDepndencyNotify to register for this notification.

## Availability

SOLIDWORKS 2026 SP03, Revision Number 34.3
