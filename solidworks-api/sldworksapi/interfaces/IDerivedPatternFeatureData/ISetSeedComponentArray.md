---
type: method
interface: IDerivedPatternFeatureData
member: ISetSeedComponentArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
---

# IDerivedPatternFeatureData.ISetSeedComponentArray

Sets an array of the seed component features for this derived pattern feature.

## Signature

```csharp
void ISetSeedComponentArray(System.Int32 FeatCount, ref System.Object ArrayDataIn)
```

## Parameters

- `FeatCount` (System.Int32): Number of seed features
- `ArrayDataIn` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of seed component features (see Remarks)
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  - See In-process Methods for details about this type of method.

## Remarks

You can pass a mixed array of IComponent2 and IFeature objects representing components.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IDerivedPatternFeatureData.GetSeedComponentCount`
- `IDerivedPatternFeatureData.IGetSeedComponentArray`
- `IDerivedPatternFeatureData.SeedComponentArray`
