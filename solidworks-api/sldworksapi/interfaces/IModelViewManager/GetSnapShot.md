---
type: method
interface: IModelViewManager
member: GetSnapShot
returns: SnapShot
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
---

# IModelViewManager.GetSnapShot

Gets the specified snapshot of an assembly.

## Signature

```csharp
SnapShot GetSnapShot(System.String SnapShotName)
```

## Parameters

- `SnapShotName` (System.String): Name of snapshot to get

## Return Value

ISnapShot

## Remarks

This method is valid only for assemblies.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IModelViewManager.AddSnapShot`
- `IModelViewManager.DeleteSnapShot`
- `IModelViewManager.GetSnapShots`
