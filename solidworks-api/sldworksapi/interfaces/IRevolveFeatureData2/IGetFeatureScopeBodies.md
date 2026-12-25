---
type: method
interface: IRevolveFeatureData2
member: IGetFeatureScopeBodies
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IRevolveFeatureData2.IGetFeatureScopeBodies

Gets the solid bodies that the revolve feature affects in a multibody part.

## Signature

```csharp
Body2 IGetFeatureScopeBodies(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of solid bodies to affect

## Return Value

- in-process, unmanaged C++: Pointer to an array of solid bodies of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IRevolveFeatureData2::GetFeatureScopeBodiesCount before calling this method to get the value of Count.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRevolveFeatureData2.ISetFeatureScopeBodies`
- `IRevolveFeatureData2.FeatureScope`
- `IRevolveFeatureData2.FeatureScopeBodies`
- `IRevolveFeatureData2.AutoSelect`
