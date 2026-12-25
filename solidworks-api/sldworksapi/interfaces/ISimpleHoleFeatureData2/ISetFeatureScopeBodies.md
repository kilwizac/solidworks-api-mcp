---
type: method
interface: ISimpleHoleFeatureData2
member: ISetFeatureScopeBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# ISimpleHoleFeatureData2.ISetFeatureScopeBodies

Sets the solid bodies that the simple hole feature affects in the multibody part.

## Signature

```csharp
void ISetFeatureScopeBodies(System.Int32 Count, ref Body2 BodyArr)
```

## Parameters

- `Count` (System.Int32): Number of bodies that this simple hole feature affects
- `BodyArr` (Body2): Array of bodies that this simple hole feature affects

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleHoleFeatureData2.GetFeatureScopeBodiesCount`
- `ISimpleHoleFeatureData2.IGetFeatureScopeBodies`
- `ISimpleHoleFeatureData2.AutoSelect`
- `ISimpleHoleFeatureData2.FeatureScope`
- `ISimpleHoleFeatureData2.FeatureScopeBodies`
