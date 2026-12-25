---
type: method
interface: IThickenFeatureData
member: IGetFeatureScopeBodies
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IThickenFeatureData.IGetFeatureScopeBodies

Gets the solid bodies that the thicken feature affects in a multibody part.

## Signature

```csharp
Body2 IGetFeatureScopeBodies(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of solid bodies to affect

## Return Value

- in-process, unmanaged C++: Pointer to an array of solid bodies that the thicken feature affects in a multibody part of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

COM users must call IThickenFeatureData::GetFeatureScopeBodiesCount before calling this method.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IThickenFeatureData.ISetFeatureScopeBodies`
- `IThickenFeatureData.FeatureScope`
- `IThickenFeatureData.FeatureScopeBodies`
- `IThickenFeatureData.AutoSelect`
