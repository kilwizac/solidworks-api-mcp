---
type: method
interface: ICombineBodiesFeatureData
member: ISetBodiesToCombine
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ICombineBodiesFeatureData.ISetBodiesToCombine

Sets the bodies to combine.

## Signature

```csharp
void ISetBodiesToCombine(System.Int32 NCount, ref Body2 PBodiesToCombine)
```

## Parameters

- `NCount` (System.Int32): Number of bodies to combine
- `PBodiesToCombine` (Body2):

  - in-process, unmanaged C++: Pointer to an array of bodies

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Numjber 13

## See Also

- `ICombineBodiesFeatureData.GetBodiesToCombineCount`
- `ICombineBodiesFeatureData.IGetBodiesToCombine`
- `ICombineBodiesFeatureData.BodiesToCombine`
