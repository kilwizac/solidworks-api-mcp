---
type: method
interface: ICombineBodiesFeatureData
member: IGetBodiesToCombine
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ICombineBodiesFeatureData.IGetBodiesToCombine

Gets the bodies to combine.

## Signature

```csharp
Body2 IGetBodiesToCombine(System.Int32 NCount)
```

## Parameters

- `NCount` (System.Int32): Number of bodies to combine

## Return Value

- in-process, unmanaged C++: Pointer to an array of bodies

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call ICombineBodiesFeatureData::GetBodiesToCombineCount before calling this method to determine the size of the array.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## See Also

- `ICombineBodiesFeatureData.ISetBodiesToCombine`
- `ICombineBodiesFeatureData.BodiesToCombine`
