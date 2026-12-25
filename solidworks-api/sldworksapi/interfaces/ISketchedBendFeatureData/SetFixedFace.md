---
type: method
interface: ISketchedBendFeatureData
member: SetFixedFace
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry, sketches]
---

# ISketchedBendFeatureData.SetFixedFace

Sets the fixed face of this sketched bend.

## Signature

```csharp
void SetFixedFace(System.Double X, System.Double Y, System.Double Z, System.Object EdgeArray)
```

## Parameters

- `X` (System.Double): X location
- `Y` (System.Double): Y location
- `Z` (System.Double): Z location
- `EdgeArray` (System.Object): Array of edges

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `ISketchedBendFeatureData.GetFixedFace`
