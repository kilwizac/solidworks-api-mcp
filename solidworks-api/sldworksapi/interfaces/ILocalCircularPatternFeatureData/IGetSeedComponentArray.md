---
type: method
interface: ILocalCircularPatternFeatureData
member: IGetSeedComponentArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
---

# ILocalCircularPatternFeatureData.IGetSeedComponentArray

Gets an array of seed component features for this circular component pattern feature.

## Signature

```csharp
System.Object IGetSeedComponentArray()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of seed component features (see Remarks)
- VBA, VB.NET, C#, and C++/CLI: Not supported

- See In-process Methods for details about this type of method.

## Remarks

You can use IFeature::GetSpecificFeature2 to get the IComponent2 object for each seed component represented by a feature.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `ILocalCircularPatternFeatureData.GetSeedComponentCount`
- `ILocalCircularPatternFeatureData.ISetSeedComponentArray`
- `ILocalCircularPatternFeatureData.SeedComponentArray`
