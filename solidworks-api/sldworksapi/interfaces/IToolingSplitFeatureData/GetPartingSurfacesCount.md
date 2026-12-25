---
type: method
interface: IToolingSplitFeatureData
member: GetPartingSurfacesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IToolingSplitFeatureData.GetPartingSurfacesCount

Gets the number of parting surface bodies in this tooling split feature.

## Signature

```csharp
System.Int32 GetPartingSurfacesCount()
```

## Return Value

Number of parting surface bodies

## Remarks

Call this method before calling IToolingSplitFeatureData::IGetPartingSurfaces to get the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

See the IToolingSplitFeatureData examples.

## See Also

- `IToolingSplitFeatureData.ISetPartingSurfaces`
- `IToolingSplitFeatureData.PartingSurfaces`
