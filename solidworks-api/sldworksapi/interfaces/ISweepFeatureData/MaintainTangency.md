---
type: property
interface: ISweepFeatureData
member: MaintainTangency
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.MaintainTangency

Gets or sets whether to merge tangent faces in this sweep feature.

## Signature

```csharp
System.Boolean MaintainTangency {get; set;}
```

## Return Value

True to merge tangent faces, false to not (see Remarks)

## Remarks

If the sweep profile has tangent segments, true causes the corresponding surfaces in the resulting sweep to be tangent. Faces that can be represented as a plane, cylinder, or cone are maintained. Other adjacent faces are merged, and the profiles are approximated. Sketch arcs may be converted to splines.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.EndTangencyType`
- `ISweepFeatureData.StartTangencyType`
