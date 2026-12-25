---
type: property
interface: IBoundaryBossFeatureData
member: MergeResult
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IBoundaryBossFeatureData.MergeResult

Gets or sets whether to merge all boundary feature elements.

## Signature

```csharp
System.Boolean MergeResult {get; set;}
```

## Return Value

True to merge all boundary feature elements, false to not

## Remarks

This property is only available when the curves are faces or edges.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.MergeTangentFaces`
