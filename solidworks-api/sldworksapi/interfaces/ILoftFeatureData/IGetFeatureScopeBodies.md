---
type: method
interface: ILoftFeatureData
member: IGetFeatureScopeBodies
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ILoftFeatureData.IGetFeatureScopeBodies

Gets the solid bodies that the loft feature affects in a multibody part.

## Signature

```csharp
Body2 IGetFeatureScopeBodies(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of solid bodies to affect

## Return Value

- in-process, unmanaged C++: Pointer to an array of solid bodies of size count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ILoftFeatureData::GetFeatureScopeBodiesCount to get the size of Count.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ILoftFeatureData.ISetFeatureScopeBodies`
- `ILoftFeatureData.FeatureScope`
- `ILoftFeatureData.FeatureScopeBodies`
- `ILoftFeatureData.AutoSelect`
