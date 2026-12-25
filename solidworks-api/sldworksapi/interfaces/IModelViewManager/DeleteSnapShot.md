---
type: method
interface: IModelViewManager
member: DeleteSnapShot
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
---

# IModelViewManager.DeleteSnapShot

Deletes the specified snapshot from an assembly.

## Signature

```csharp
System.Boolean DeleteSnapShot(System.String SnapShotName)
```

## Parameters

- `SnapShotName` (System.String): Name of snapshot to delete

## Return Value

True if successful, false if not

## Remarks

This method is valid only for assemblies.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IModelViewManager.AddSnapShot`
- `IModelViewManager.GetSnapShot`
- `IModelViewManager.GetSnapShots`
