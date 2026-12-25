---
type: event
interface: DAssemblyDocEvents_PublishTo3DPDFNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_PublishTo3DPDFNotifyEventHandler

Fired when publishing an assembly document to SOLIDWORKS MBD 3D PDF.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_PublishTo3DPDFNotifyEventHandler(System.String Path)
```

## Parameters

- `Path` (System.String): Path where SOLIDWORKS MBD 3D PDF is saved

## Remarks

If developing a C++ application, use swAssemblyPublishTo3DPDFNotify to register for this notification.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0
