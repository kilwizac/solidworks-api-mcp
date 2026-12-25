---
type: property
interface: ISurfaceTrimFeatureData
member: PiecesToKeep
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features]
readonly: false
---

# ISurfaceTrimFeatureData.PiecesToKeep

Gets the pieces to keep for this surface trim feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Object PiecesToKeep {get; set;}
```

## Return Value

Array of pieces to keep

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2

## See Also

- `ISurfaceTrimFeatureData.GetPiecesToKeepCount`
- `ISurfaceTrimFeatureData.IGetPiecesToKeep`
- `ISurfaceTrimFeatureData.ISetPiecesToKeep`
