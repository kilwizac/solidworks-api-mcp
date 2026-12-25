---
type: method
interface: IPartingSurfaceFeatureData
member: ISetPartingLines
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IPartingSurfaceFeatureData.ISetPartingLines

Sets the parting lines for this parting surface feature.

## Signature

```csharp
void ISetPartingLines(System.Int32 Count, ref System.Object EntIn)
```

## Parameters

- `Count` (System.Int32): Number of parting lines
- `EntIn` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of edges or parting-line features used as parting lines

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IPartingSurfaceFeatureData.GetPartingLinesCount`
- `IPartingSurfaceFeatureData.GetPartingLinesType`
- `IPartingSurfaceFeatureData.IGetPartingLines`
- `IPartingSurfaceFeatureData.PartingLines`
