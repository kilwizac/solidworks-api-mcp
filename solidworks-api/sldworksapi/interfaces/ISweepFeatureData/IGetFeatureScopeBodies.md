---
type: method
interface: ISweepFeatureData
member: IGetFeatureScopeBodies
returns: Body2
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [features]
---

# ISweepFeatureData.IGetFeatureScopeBodies

Obsolete. Gets the solid bodies that the sweep feature affects in a multibody part.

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

Call ISweepFeatureData::GetFeatureScopeBodiesCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISweepFeatureData.ISetFeatureScopeBodies`
- `ISweepFeatureData.FeatureScope`
- `ISweepFeatureData.FeatureScopeBodies`
- `ISweepFeatureData.AutoSelect`
