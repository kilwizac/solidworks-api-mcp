---
type: event
interface: DAssemblyDocEvents_LightingDialogCreateNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_LightingDialogCreateNotifyEventHandler

Fired when a lighting dialog has been opened by the user.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_LightingDialogCreateNotifyEventHandler(System.Object dialog)
```

## Parameters

- `dialog` (System.Object): Light dialog

## Remarks

If developing a C++ application, use swAssemblyLightingDialogCreateNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
