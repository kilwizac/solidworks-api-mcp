---
type: property
interface: ISplitBodyFeatureData
member: TrimTools
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
readonly: false
---

# ISplitBodyFeatureData.TrimTools

Gets the trimming surfaces used as trim tools in this Split feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Object TrimTools {get; set;}
```

## Return Value

Array of trimming surfaces used as trim tools:
- Planar and non-planar faces
- Reference planes
- Reference surfaces
- Sketches

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitBodyFeatureData.GetTrimToolsCount`
- `ISplitBodyFeatureData.IGetTrimTools`
- `ISplitBodyFeatureData.ISetTrimTools`
