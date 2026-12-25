---
type: event
interface: DAssemblyDocEvents_SolidBodyFolderReorderNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [assemblies, geometry]
---

# DAssemblyDocEvents_SolidBodyFolderReorderNotifyEventHandler

Fired with a solid body folder is reordered, e.g., using IModelDocExtension::ReorderFeature2.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_SolidBodyFolderReorderNotifyEventHandler(System.String Component, System.String Source, System.String Target, System.Int32 ReorderLocation)
```

## Parameters

- `Component` (System.String): Name of component
- `Source` (System.String): Item to move to a location with respect to the Target item
- `Target` (System.String): Item around which to move the Source item; could be a body folder
- `ReorderLocation` (System.Int32): Move location as defined by swMoveLocation_e

## Remarks

The Source and Target items can be these types:
- swSelectType_e.swSelBODYFOLDER
- swSelectType_e.swSelSUBWELDFOLDER
- swSelectType_e.swSelSUBATOMFOLDER
- swSelectType_e.swSelSOLIDBODIES

If developing a C++ application, use swAssemblySolidBodyFolderReorderNotify to register for this notification.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
