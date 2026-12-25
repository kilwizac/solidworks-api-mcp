---
type: property
interface: IPartingSurfaceFeatureData
member: PartingLines
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IPartingSurfaceFeatureData.PartingLines

Gets or sets the entities for the parting lines for this parting surface feature.

## Signature

```csharp
System.Object PartingLines {get; set;}
```

## Return Value

Array of edges or parting-line features to use as parting lines

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IPartingSurfaceFeatureData.GetPartingLinesCount`
- `IPartingSurfaceFeatureData.GetPartingLinesType`
- `IPartingSurfaceFeatureData.IGetPartingLines`
- `IPartingSurfaceFeatureData.ISetPartingLines`
